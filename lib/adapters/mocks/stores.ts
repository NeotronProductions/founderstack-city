/** In-memory stores shared across mock adapters for demo snapshots. */
export interface LedgerRow {
  rowId: string;
  signalBatchId: string;
  payload: Record<string, unknown>;
  correlationId: string;
  text: string;
}

export interface VectorPoint {
  pointId: string;
  metadata: Record<string, unknown>;
}

export interface WebhookDelivery {
  deliveryId: string;
  path: string;
  body: Record<string, unknown>;
  accepted: boolean;
}

export interface MockAdapterStores {
  ledger: Map<string, LedgerRow>;
  vectors: Map<string, VectorPoint>;
  webhooks: WebhookDelivery[];
  signalBatches: Map<string, Record<string, unknown>>;
}

export function createMockAdapterStores(): MockAdapterStores {
  return {
    ledger: new Map(),
    vectors: new Map(),
    webhooks: [],
    signalBatches: new Map(),
  };
}

export function snapshotMockStores(stores: MockAdapterStores) {
  return {
    ledger: [...stores.ledger.values()],
    vectors: [...stores.vectors.values()],
    webhooks: [...stores.webhooks],
    signalBatches: Object.fromEntries(stores.signalBatches),
  };
}
