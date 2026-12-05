import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { AdaptiveAggregator } from "../src/core/AdaptiveAggregator";

function createDeferred<T>() {
  let resolve!: (value: T | PromiseLike<T>) => void;
  let reject!: (reason?: unknown) => void;
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

describe("AdaptiveAggregator", () => {
  it("flushes via timer when queue length stays below batchSize", async () => {
    const executedBatches: number[][] = [];
    const aggregator = new AdaptiveAggregator<{ id: number; name: string }>(
      async (ids) => {
        executedBatches.push([...ids]);
        return new Map(ids.map((id) => [id, { id, name: `user_${id}` }]));
      },
      {
        minBatchSize: 10,
        maxBatchSize: 100,
        minWaitTimeMs: 5,
        maxWaitTimeMs: 30,
      },
    );

    const p1 = aggregator.fetch(1);
    const p2 = aggregator.fetch(2);
    const p3 = aggregator.fetch(3);

    assert.equal(executedBatches.length, 0);
    await Promise.resolve();
    assert.equal(executedBatches.length, 0);

    const results = await Promise.all([p1, p2, p3]);
    assert.deepEqual(executedBatches, [[1, 2, 3]]);
    assert.deepEqual(results, [
      { id: 1, name: "user_1" },
      { id: 2, name: "user_2" },
      { id: 3, name: "user_3" },
    ]);
  });

  it("flushes immediately when queue length reaches batchSize without waiting for timer", async () => {
    const executedBatches: number[][] = [];
    const aggregator = new AdaptiveAggregator<{ id: number }>(
      async (ids) => {
        executedBatches.push([...ids]);
        return new Map(ids.map((id) => [id, { id }]));
      },
      {
        minBatchSize: 4,
        maxBatchSize: 4,
        minWaitTimeMs: 500,
        maxWaitTimeMs: 500,
      },
    );

    const start = performance.now();
    const p1 = aggregator.fetch(10);
    const p2 = aggregator.fetch(20);
    const p3 = aggregator.fetch(30);

    assert.equal(executedBatches.length, 0);

    const p4 = aggregator.fetch(40);
    assert.equal(executedBatches.length, 1);
    assert.deepEqual(executedBatches[0], [10, 20, 30, 40]);

    const results = await Promise.all([p1, p2, p3, p4]);
    const elapsedMs = performance.now() - start;

    assert.deepEqual(results, [{ id: 10 }, { id: 20 }, { id: 30 }, { id: 40 }]);
    assert.ok(
      elapsedMs < 200,
      `Expected immediate flush (<200ms), got ${elapsedMs.toFixed(1)}ms`,
    );
  });

  it("enforces single-flight concurrency lock and queues incoming requests for subsequent batches", async () => {
    let activeExecutors = 0;
    let maxActiveExecutors = 0;
    const executedBatches: number[][] = [];
    const gates: Array<
      ReturnType<typeof createDeferred<Map<number, { id: number }>>>
    > = [];

    const aggregator = new AdaptiveAggregator<{ id: number }>(
      async (ids) => {
        activeExecutors++;
        maxActiveExecutors = Math.max(maxActiveExecutors, activeExecutors);
        executedBatches.push([...ids]);

        const gate = createDeferred<Map<number, { id: number }>>();
        gates.push(gate);
        try {
          return await gate.promise;
        } finally {
          activeExecutors--;
        }
      },
      {
        minBatchSize: 2,
        maxBatchSize: 2,
        minWaitTimeMs: 10,
        maxWaitTimeMs: 10,
      },
    );

    const p1 = aggregator.fetch(1);
    const p2 = aggregator.fetch(2);
    assert.equal(activeExecutors, 1);
    assert.equal(executedBatches.length, 1);
    assert.deepEqual(executedBatches[0], [1, 2]);

    const p3 = aggregator.fetch(3);
    const p4 = aggregator.fetch(4);
    const p5 = aggregator.fetch(5);
    const p6 = aggregator.fetch(6);

    assert.equal(activeExecutors, 1);
    assert.equal(maxActiveExecutors, 1);
    assert.equal(executedBatches.length, 1);

    gates[0].resolve(
      new Map([
        [1, { id: 1 }],
        [2, { id: 2 }],
      ]),
    );
    assert.deepEqual(await Promise.all([p1, p2]), [{ id: 1 }, { id: 2 }]);

    assert.equal(activeExecutors, 1);
    assert.equal(maxActiveExecutors, 1);
    assert.equal(executedBatches.length, 2);
    assert.deepEqual(executedBatches[1], [3, 4]);

    gates[1].resolve(
      new Map([
        [3, { id: 3 }],
        [4, { id: 4 }],
      ]),
    );
    assert.deepEqual(await Promise.all([p3, p4]), [{ id: 3 }, { id: 4 }]);

    assert.equal(activeExecutors, 1);
    assert.equal(maxActiveExecutors, 1);
    assert.equal(executedBatches.length, 3);
    assert.deepEqual(executedBatches[2], [5, 6]);

    gates[2].resolve(
      new Map([
        [5, { id: 5 }],
        [6, { id: 6 }],
      ]),
    );
    assert.deepEqual(await Promise.all([p5, p6]), [{ id: 5 }, { id: 6 }]);

    assert.equal(activeExecutors, 0);
    assert.equal(maxActiveExecutors, 1);
  });

  it("deduplicates read IDs (deduplicateReads: true) and resolves missing IDs as Not found", async () => {
    const executedBatches: number[][] = [];
    const aggregator = new AdaptiveAggregator<{ id: number; value: string }>(
      async (ids) => {
        executedBatches.push([...ids]);
        const map = new Map<number, { id: number; value: string }>();
        for (const id of ids) {
          if (id !== 999) {
            map.set(id, { id, value: `val_${id}` });
          }
        }
        return map;
      },
      { minBatchSize: 5, maxBatchSize: 5, deduplicateReads: true },
    );

    const results = await Promise.all([
      aggregator.fetch(1),
      aggregator.fetch(2),
      aggregator.fetch(1),
      aggregator.fetch(999),
      aggregator.fetch(2),
    ]);

    assert.deepEqual(executedBatches, [[1, 2, 999]]);
    assert.deepEqual(results, [
      { id: 1, value: "val_1" },
      { id: 2, value: "val_2" },
      { id: 1, value: "val_1" },
      { error: "Not found" },
      { id: 2, value: "val_2" },
    ]);
  });

  it("preserves duplicate IDs for writes (deduplicateReads: false) and supports void executors", async () => {
    const executedBatches: number[][] = [];
    const aggregator = new AdaptiveAggregator<{ status: string }>(
      async (ids) => {
        executedBatches.push([...ids]);
      },
      { minBatchSize: 4, maxBatchSize: 4, deduplicateReads: false },
    );

    const results = await Promise.all([
      aggregator.fetch(7),
      aggregator.fetch(7),
      aggregator.fetch(8),
      aggregator.fetch(7),
    ]);

    assert.deepEqual(executedBatches, [[7, 7, 8, 7]]);
    assert.deepEqual(results, [
      { status: "success" },
      { status: "success" },
      { status: "success" },
      { status: "success" },
    ]);
  });

  it("rejects all callers in a failed batch and recovers cleanly for subsequent batches", async () => {
    let attempt = 0;
    const executedBatches: number[][] = [];

    const aggregator = new AdaptiveAggregator<{ id: number }>(
      async (ids) => {
        attempt++;
        executedBatches.push([...ids]);
        if (attempt === 1) {
          throw new Error("DB connection lost");
        }
        return new Map(ids.map((id) => [id, { id }]));
      },
      {
        minBatchSize: 3,
        maxBatchSize: 3,
        minWaitTimeMs: 10,
        maxWaitTimeMs: 10,
      },
    );

    const failedResults = await Promise.allSettled([
      aggregator.fetch(1),
      aggregator.fetch(2),
      aggregator.fetch(3),
    ]);

    assert.equal(failedResults.length, 3);
    for (const outcome of failedResults) {
      if (outcome.status !== "rejected") {
        assert.fail(`Expected rejected promise, got ${outcome.status}`);
      }
      assert.ok(outcome.reason instanceof Error);
      assert.match(outcome.reason.message, /DB connection lost/);
    }

    const recoveredResults = await Promise.all([
      aggregator.fetch(4),
      aggregator.fetch(5),
      aggregator.fetch(6),
    ]);

    assert.deepEqual(executedBatches, [
      [1, 2, 3],
      [4, 5, 6],
    ]);
    assert.deepEqual(recoveredResults, [{ id: 4 }, { id: 5 }, { id: 6 }]);
  });
});
