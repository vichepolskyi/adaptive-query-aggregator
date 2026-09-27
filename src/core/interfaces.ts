export interface AggregatorOptions {
    minBatchSize?: number;
    maxBatchSize?: number;
    minWaitTimeMs?: number;
    maxWaitTimeMs?: number;
    peakRpsThreshold?: number;
    deduplicateReads?: boolean;
}

export interface RequestItem<T> {
    id: number;
    resolve: (value: T | { error: string } | { status: string }) => void;
    reject: (reason?: unknown) => void;
}

export interface OptimalParams {
    batchSize: number;
    waitTimeMs: number;
}