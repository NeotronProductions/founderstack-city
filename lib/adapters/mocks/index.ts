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

let lastStores: MockAdapterStores | null = null;

export function createMockAdapters(): AdapterBag {
  const stores = createMockAdapterStores();
  lastStores = stores;
  return {
    supabase: new MockSupabaseAdapter(stores),
    bifrost: new MockBifrostAdapter(stores),
    qdrant: new MockQdrantAdapter(stores),
    n8n: new MockN8nAdapter(stores),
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
