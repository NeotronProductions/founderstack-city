// L4: replace with real implementation; signature must match.

import type { AdapterBag } from "../types";
import { MockBifrostAdapter } from "./mockBifrost";
import { MockN8nAdapter } from "./mockN8n";
import { MockQdrantAdapter } from "./mockQdrant";
import { MockSupabaseAdapter } from "./mockSupabase";
import {
  createMockAdapterStores,
  snapshotMockStores,
  type MockAdapterStores,
} from "./stores";

export interface MockAdapterOptions {
  /** Simulates failure on ledger-to-memory (embed-and-upsert road). */
  failEmbedAndUpsert?: boolean;
  /** SQ3 preview: stable (default) or chaos (latency / transient errors). */
  profile?: "stable" | "chaos";
}

let lastStores: MockAdapterStores | null = null;

export function createMockAdapters(options?: MockAdapterOptions): AdapterBag {
  const stores = createMockAdapterStores();
  const profile = options?.profile ?? "stable";
  lastStores = stores;
  return {
    supabase: new MockSupabaseAdapter(stores, { profile }),
    bifrost: new MockBifrostAdapter(stores, { profile }),
    qdrant: new MockQdrantAdapter(stores, {
      failUpsert: options?.failEmbedAndUpsert,
      profile,
    }),
    n8n: new MockN8nAdapter(stores, { profile }),
  };
}

/** Snapshot of in-memory mock state after the latest `createMockAdapters()` call. */
export function getMockStoreSnapshots() {
  if (!lastStores) {
    return { ledger: [], vectors: [], webhooks: [], signalBatches: {} };
  }
  return snapshotMockStores(lastStores);
}

export { createMockAdapterStores, snapshotMockStores };
export type { MockAdapterStores };
