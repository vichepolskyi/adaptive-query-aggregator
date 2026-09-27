import { OptimalParams, AggregatorOptions } from './interfaces';

export class DynamicController {
    private alpha: number;
    private emaRps: number = 0;
    
    private currentRequestCount: number = 0;
    private lastTickTime: number = Date.now();
    private readonly tickIntervalMs: number = 100; 

    private readonly minBatchSize: number;
    private readonly maxBatchSize: number;
    private readonly minWaitTimeMs: number;
    private readonly maxWaitTimeMs: number;
    private readonly peakRpsThreshold: number; 

    constructor(alpha: number = 0.2, options: AggregatorOptions = {}) {
        this.alpha = alpha;
        this.minBatchSize = options.minBatchSize ?? 10;
        this.maxBatchSize = options.maxBatchSize ?? 1000;
        this.minWaitTimeMs = options.minWaitTimeMs ?? 2;
        this.maxWaitTimeMs = options.maxWaitTimeMs ?? 25;
        this.peakRpsThreshold = options.peakRpsThreshold ?? 5000;
    }

    public registerRequest(): void {
        this.currentRequestCount++;
        const now = Date.now();
        const timeDelta = now - this.lastTickTime;

        if (timeDelta >= this.tickIntervalMs) {
            this.updateEMA(timeDelta);
        }
    }

    private updateEMA(timeDelta: number): void {
        const currentRps = (this.currentRequestCount / timeDelta) * 1000;
        
        const intervals = timeDelta / this.tickIntervalMs;
        const decayFactor = Math.pow(1 - this.alpha, intervals);
        
        this.emaRps = (currentRps * (1 - decayFactor)) + (this.emaRps * decayFactor);
        
        this.currentRequestCount = 0;
        this.lastTickTime = Date.now();
    }

    public getOptimalParams(): OptimalParams {
        const timeDelta = Date.now() - this.lastTickTime;
        
        if (timeDelta > this.tickIntervalMs * 2 && this.currentRequestCount === 0) {
            this.updateEMA(timeDelta);
        }

        const loadFactor = Math.min(this.emaRps / this.peakRpsThreshold, 1.0);

        const batchSize = Math.round(
            this.minBatchSize + loadFactor * (this.maxBatchSize - this.minBatchSize)
        );
        
        const waitTimeMs = Math.round(
            this.maxWaitTimeMs - loadFactor * (this.maxWaitTimeMs - this.minWaitTimeMs)
        );

        return { batchSize, waitTimeMs };
    }
}