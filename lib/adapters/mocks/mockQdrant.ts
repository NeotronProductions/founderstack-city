// L4: replace with real implementation; signature must match.

import type { QdrantAdapter } from "../types";

import type { MockAdapterStores } from "./stores";

export class MockQdrantAdapter implements QdrantAdapter {
  constructor(private readonly stores: MockAdapterStores) {}

  async upsertPoints(
    input: Parameters<QdrantAdapter["upsertPoints"]>[0]
  ): Promise<{ pointIds: string[] }> {
    const pointIds = input.ids.length
      ? input.ids
      : [`vec-${this.stores.vectors.size + 1}`];
    for (const pointId of pointIds) {
      this.stores.vectors.set(pointId, {
        pointId,
        metadata: input.metadata,
      });
    }
    if (process.env.SCOUT_LOG_LEVEL === "debug") {
      console.debug("[mock:qdrant] upsertPoints", pointIds);
    }
    return { pointIds };
  }
}
