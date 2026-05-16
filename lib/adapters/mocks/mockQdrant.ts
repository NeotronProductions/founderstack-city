// L4: replace with real implementation; signature must match.

import type { QdrantAdapter } from "../types";

import { withMockProfile } from "./mockProfile";
import type { MockAdapterStores } from "./stores";

export class MockQdrantAdapter implements QdrantAdapter {
  constructor(
    private readonly stores: MockAdapterStores,
    private readonly options?: { failUpsert?: boolean; profile?: "stable" | "chaos" }
  ) {}

  async upsertPoints(
    input: Parameters<QdrantAdapter["upsertPoints"]>[0]
  ): Promise<{ pointIds: string[] }> {
    return withMockProfile(
      this.options?.profile ?? "stable",
      "qdrant:upsert",
      async () => this.upsertPointsInner(input)
    );
  }

  private async upsertPointsInner(
    input: Parameters<QdrantAdapter["upsertPoints"]>[0]
  ): Promise<{ pointIds: string[] }> {
    if (this.options?.failUpsert) {
      throw new Error("mock: forced failure on embed-and-upsert (ledger-to-memory)");
    }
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
