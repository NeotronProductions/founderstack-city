// L4: replace with real implementation; signature must match.

import type { SupabaseAdapter } from "../types";
import { withMockProfile } from "./mockProfile";
import type { MockAdapterStores } from "./stores";

export class MockSupabaseAdapter implements SupabaseAdapter {
  constructor(
    private readonly stores: MockAdapterStores,
    private readonly options?: { profile?: "stable" | "chaos" }
  ) {}

  async insertLedgerRow(
    input: Parameters<SupabaseAdapter["insertLedgerRow"]>[0]
  ): Promise<{ rowId: string }> {
    return withMockProfile(
      this.options?.profile ?? "stable",
      "supabase:insert",
      async () => this.insertLedgerRowInner(input)
    );
  }

  private async insertLedgerRowInner(
    input: Parameters<SupabaseAdapter["insertLedgerRow"]>[0]
  ): Promise<{ rowId: string }> {
    const rowId = `ledger-${this.stores.ledger.size + 1}`;
    const text = JSON.stringify(input.payload);
    this.stores.ledger.set(rowId, {
      rowId,
      signalBatchId: input.signalBatchId,
      payload: input.payload,
      correlationId: input.correlationId,
      text,
    });
    if (process.env.SCOUT_LOG_LEVEL === "debug") {
      console.debug("[mock:supabase] insertLedgerRow", rowId);
    }
    return { rowId };
  }

  async fetchLedgerText(input: {
    rowId: string;
  }): Promise<{ text: string }> {
    return withMockProfile(
      this.options?.profile ?? "stable",
      "supabase:fetch",
      async () => this.fetchLedgerTextInner(input)
    );
  }

  private async fetchLedgerTextInner(input: {
    rowId: string;
  }): Promise<{ text: string }> {
    const row = this.stores.ledger.get(input.rowId);
    if (!row) {
      throw new Error(`Mock ledger row not found: ${input.rowId}`);
    }
    if (process.env.SCOUT_LOG_LEVEL === "debug") {
      console.debug("[mock:supabase] fetchLedgerText", input.rowId);
    }
    return { text: row.text };
  }
}
