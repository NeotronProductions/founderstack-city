import type {
  EmbedAndUpsertInput,
  IngestToLedgerInput,
  NotifyAutomationInput,
} from "../contracts/types";

/**
 * Minimal adapter surfaces the road handlers call. L4 implementations must
 * preserve method names and DTO shapes.
 */
export interface SupabaseAdapter {
  insertLedgerRow(
    input: IngestToLedgerInput & { correlationId: string }
  ): Promise<{ rowId: string }>;
  fetchLedgerText(input: { rowId: string }): Promise<{ text: string }>;
}

export interface BifrostAdapter {
  fetchSignalBatch(input: {
    batchId: string;
    correlationId: string;
  }): Promise<Record<string, unknown>>;
}

export interface QdrantAdapter {
  upsertPoints(input: {
    ids: string[];
    vectors: number[][];
    metadata: Record<string, unknown>;
  }): Promise<{ pointIds: string[] }>;
}

export interface N8nAdapter {
  postWebhook(input: {
    path: string;
    body: NotifyAutomationInput & { correlationId: string };
  }): Promise<{ deliveryId: string; accepted: boolean }>;
}

export interface AdapterBag {
  supabase: SupabaseAdapter;
  bifrost: BifrostAdapter;
  qdrant: QdrantAdapter;
  n8n: N8nAdapter;
}
