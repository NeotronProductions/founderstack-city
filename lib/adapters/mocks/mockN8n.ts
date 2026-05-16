// L4: replace with real implementation; signature must match.

import type { N8nAdapter } from "../types";

import { withMockProfile } from "./mockProfile";
import type { MockAdapterStores } from "./stores";

export class MockN8nAdapter implements N8nAdapter {
  constructor(
    private readonly stores: MockAdapterStores,
    private readonly options?: { profile?: "stable" | "chaos" }
  ) {}

  async postWebhook(
    input: Parameters<N8nAdapter["postWebhook"]>[0]
  ): Promise<{ deliveryId: string; accepted: boolean }> {
    return withMockProfile(
      this.options?.profile ?? "stable",
      "n8n:webhook",
      async () => this.postWebhookInner(input)
    );
  }

  private async postWebhookInner(
    input: Parameters<N8nAdapter["postWebhook"]>[0]
  ): Promise<{ deliveryId: string; accepted: boolean }> {
    const deliveryId = `n8n-${this.stores.webhooks.length + 1}`;
    const delivery = {
      deliveryId,
      path: input.path,
      body: { ...input.body },
      accepted: true,
    };
    this.stores.webhooks.push(delivery);
    if (process.env.SCOUT_LOG_LEVEL === "debug") {
      console.debug("[mock:n8n] postWebhook", deliveryId);
    }
    return { deliveryId, accepted: true };
  }
}
