// L4: replace with real implementation; signature must match.

import type { BifrostAdapter } from "../types";

import type { MockAdapterStores } from "./stores";

export class MockBifrostAdapter implements BifrostAdapter {
  constructor(private readonly stores: MockAdapterStores) {}

  async fetchSignalBatch(input: {
    batchId: string;
    correlationId: string;
  }): Promise<Record<string, unknown>> {
    const existing = this.stores.signalBatches.get(input.batchId);
    if (existing) {
      return existing;
    }
    const payload = {
      batchId: input.batchId,
      correlationId: input.correlationId,
      signals: [{ type: "intake", at: new Date().toISOString() }],
    };
    this.stores.signalBatches.set(input.batchId, payload);
    if (process.env.SCOUT_LOG_LEVEL === "debug") {
      console.debug("[mock:bifrost] fetchSignalBatch", input.batchId);
    }
    return payload;
  }
}
