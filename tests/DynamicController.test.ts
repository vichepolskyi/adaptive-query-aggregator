import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { DynamicController } from "../src/core/DynamicController";

describe("DynamicController", () => {
  it("returns default minimum batchSize and maximum waitTimeMs at zero load", (t) => {
    let now = 1_000_000;
    t.mock.method(Date, "now", () => now);

    const controller = new DynamicController();
    assert.deepEqual(controller.getOptimalParams(), {
      batchSize: 10,
      waitTimeMs: 25,
    });
  });

  it("respects custom bounds options at zero load and full load", (t) => {
    let now = 1_000_000;
    t.mock.method(Date, "now", () => now);

    const controller = new DynamicController(0.2, {
      minBatchSize: 5,
      maxBatchSize: 505,
      minWaitTimeMs: 4,
      maxWaitTimeMs: 44,
      peakRpsThreshold: 2000,
    });

    assert.deepEqual(controller.getOptimalParams(), {
      batchSize: 5,
      waitTimeMs: 44,
    });

    now += 50;
    for (let i = 0; i < 999; i++) {
      controller.registerRequest();
    }
    now += 50;
    controller.registerRequest();

    assert.deepEqual(controller.getOptimalParams(), {
      batchSize: 505,
      waitTimeMs: 4,
    });
  });

  it("computes EMA RPS after tickIntervalMs (100ms) and linearly scales batchSize up and waitTimeMs down", (t) => {
    let now = 1_000_000;
    t.mock.method(Date, "now", () => now);

    const controller = new DynamicController(0.2, {
      minBatchSize: 10,
      maxBatchSize: 1010,
      minWaitTimeMs: 5,
      maxWaitTimeMs: 25,
      peakRpsThreshold: 1000,
    });

    now = 1_000_050;
    for (let i = 0; i < 99; i++) {
      controller.registerRequest();
    }
    assert.deepEqual(controller.getOptimalParams(), {
      batchSize: 10,
      waitTimeMs: 25,
    });

    now = 1_000_100;
    controller.registerRequest();
    const afterTick1 = controller.getOptimalParams();
    assert.deepEqual(afterTick1, {
      batchSize: 210,
      waitTimeMs: 21,
    });

    now = 1_000_150;
    for (let i = 0; i < 99; i++) {
      controller.registerRequest();
    }
    now = 1_000_200;
    controller.registerRequest();
    const afterTick2 = controller.getOptimalParams();
    assert.deepEqual(afterTick2, {
      batchSize: 370,
      waitTimeMs: 18,
    });

    assert.ok(afterTick2.batchSize > afterTick1.batchSize);
    assert.ok(afterTick2.waitTimeMs < afterTick1.waitTimeMs);
  });

  it("clamps loadFactor at 1.0 when EMA RPS exceeds peakRpsThreshold", (t) => {
    let now = 2_000_000;
    t.mock.method(Date, "now", () => now);

    const controller = new DynamicController(0.2, {
      minBatchSize: 10,
      maxBatchSize: 200,
      minWaitTimeMs: 2,
      maxWaitTimeMs: 25,
      peakRpsThreshold: 1000,
    });

    now += 50;
    for (let i = 0; i < 1999; i++) {
      controller.registerRequest();
    }
    now += 50;
    controller.registerRequest();

    assert.deepEqual(controller.getOptimalParams(), {
      batchSize: 200,
      waitTimeMs: 2,
    });
  });

  it("exponentially decays EMA RPS toward 0 during idle periods when timeDelta > 200ms", (t) => {
    let now = 3_000_000;
    t.mock.method(Date, "now", () => now);

    const controller = new DynamicController(0.2, {
      minBatchSize: 10,
      maxBatchSize: 1010,
      minWaitTimeMs: 5,
      maxWaitTimeMs: 25,
      peakRpsThreshold: 1000,
    });

    now += 50;
    for (let i = 0; i < 499; i++) {
      controller.registerRequest();
    }
    now += 50;
    controller.registerRequest();

    assert.deepEqual(controller.getOptimalParams(), {
      batchSize: 1010,
      waitTimeMs: 5,
    });

    now += 200;
    assert.deepEqual(controller.getOptimalParams(), {
      batchSize: 1010,
      waitTimeMs: 5,
    });

    now += 100;
    assert.deepEqual(controller.getOptimalParams(), {
      batchSize: 522,
      waitTimeMs: 15,
    });

    now += 5000;
    assert.deepEqual(controller.getOptimalParams(), {
      batchSize: 10,
      waitTimeMs: 25,
    });
  });
});
