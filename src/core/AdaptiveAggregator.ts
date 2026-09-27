import { RequestItem, AggregatorOptions } from './interfaces';
import { DynamicController } from './DynamicController';

export type BatchExecutor<T> = (ids: number[]) => Promise<Map<number, T> | void>;

class QueueNode<T> {
    constructor(public value: RequestItem<T>, public next: QueueNode<T> | null = null) {}
}

class FastQueue<T> {
    private head: QueueNode<T> | null = null;
    private tail: QueueNode<T> | null = null;
    public length: number = 0;

    push(item: RequestItem<T>) {
        const node = new QueueNode(item);
        if (this.tail) {
            this.tail.next = node;
            this.tail = node;
        } else {
            this.head = this.tail = node;
        }
        this.length++;
    }

    shift(): RequestItem<T> | undefined {
        if (!this.head) return undefined;
        const item = this.head.value;
        this.head = this.head.next;
        if (!this.head) {
            this.tail = null;
        }
        this.length--;
        return item;
    }
}

export class AdaptiveAggregator<T> {
    private controller: DynamicController;
    private queue: FastQueue<T> = new FastQueue<T>();
    private timer: NodeJS.Timeout | null = null;
    private flushing: boolean = false;
    private executor: BatchExecutor<T>;
    private deduplicateReads: boolean;

    constructor(executor: BatchExecutor<T>, options: AggregatorOptions = {}) {
        this.controller = new DynamicController(0.2, options);
        this.executor = executor;
        this.deduplicateReads = options.deduplicateReads ?? true;
    }

    async fetch(id: number): Promise<T | { error: string } | { status: string }> {
        this.controller.registerRequest();

        return new Promise((resolve, reject) => {
            this.queue.push({ id, resolve, reject });
            this.scheduleIfNeeded();
        });
    }

    private scheduleIfNeeded(): void {
        if (this.flushing) return;

        const { batchSize, waitTimeMs } = this.controller.getOptimalParams();

        if (this.queue.length >= batchSize) {
            if (this.timer) {
                clearTimeout(this.timer);
                this.timer = null;
            }
            this.runFlush();
        } else if (this.queue.length > 0 && !this.timer) {
            this.timer = setTimeout(() => {
                this.timer = null;
                this.runFlush();
            }, waitTimeMs);
        }
    }

    private runFlush(): void {
        this.flushing = true;
        this.flush()
            .catch(err => console.error('[AdaptiveAggregator] Unhandled flush error:', err))
            .finally(() => {
                this.flushing = false;
                this.scheduleIfNeeded();
            });
    }

    private async flush(): Promise<void> {
        if (this.queue.length === 0) return;

        const { batchSize } = this.controller.getOptimalParams();
        const batch: RequestItem<T>[] = [];
        
        for (let i = 0; i < batchSize && this.queue.length > 0; i++) {
            const item = this.queue.shift();
            if (item) batch.push(item);
        }

        const ids = batch.map(req => req.id);
        const queryIds = this.deduplicateReads ? [...new Set(ids)] : ids;

        try {
            const resultMap = await this.executor(queryIds);

            for (const req of batch) {
                if (resultMap instanceof Map) {
                    const result = resultMap.get(req.id);
                    req.resolve(result !== undefined ? result : { error: 'Not found' });
                } else {
                    req.resolve({ status: 'success' });
                }
            }
        } catch (error) {
            for (const req of batch) {
                req.reject(error);
            }
        }
    }
}