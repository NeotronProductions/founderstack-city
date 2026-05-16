import type { AdapterBag } from "../../lib/adapters/types";
import { ROAD_CONTRACT_IDS } from "../../lib/contracts/ids";
import type {
  EmbedAndUpsertOutput,
  IngestToLedgerOutput,
  NotifyAutomationOutput,
} from "../../lib/contracts/types";
import type { CityRoad } from "../schema/manifest";
import { debugLog, type RunContext } from "./runContext";

export async function handleIngestToLedger(
  ctx: RunContext,
  adapters: AdapterBag,
  road: CityRoad
): Promise<IngestToLedgerOutput> {
  void road;
  const signalBatchId = `batch-${ctx.correlationId}`;
  const payload = await adapters.bifrost.fetchSignalBatch({
    batchId: signalBatchId,
    correlationId: ctx.correlationId,
  });
  const { rowId } = await adapters.supabase.insertLedgerRow({
    signalBatchId,
    payload,
    correlationId: ctx.correlationId,
  });
  ctx.state.ledgerRowId = rowId;
  debugLog(ctx, "ingest-to-ledger complete", { rowId });
  return { ledgerRowId: rowId, status: "written" };
}

export async function handleEmbedAndUpsert(
  ctx: RunContext,
  adapters: AdapterBag,
  road: CityRoad
): Promise<EmbedAndUpsertOutput> {
  void road;
  const ledgerRowId = ctx.state.ledgerRowId;
  if (!ledgerRowId) {
    throw new Error("embed-and-upsert: missing ledgerRowId in pipeline state");
  }
  const { text } = await adapters.supabase.fetchLedgerText({ rowId: ledgerRowId });
  const { pointIds } = await adapters.qdrant.upsertPoints({
    ids: [],
    vectors: [[0.1, 0.2, 0.3]],
    metadata: { ledgerRowId, correlationId: ctx.correlationId },
  });
  ctx.state.pointIds = pointIds;
  debugLog(ctx, "embed-and-upsert complete", { pointIds, textLength: text.length });
  return { pointIds };
}

export async function handleNotifyAutomation(
  ctx: RunContext,
  adapters: AdapterBag,
  road: CityRoad
): Promise<NotifyAutomationOutput> {
  void road;
  const pointIds = ctx.state.pointIds ?? [];
  const { deliveryId, accepted } = await adapters.n8n.postWebhook({
    path: "/webhook/founderstack-city",
    body: {
      pointIds,
      event: "pipeline.complete",
      correlationId: ctx.correlationId,
    },
  });
  debugLog(ctx, "notify-automation complete", { deliveryId, accepted });
  return { deliveryId, accepted };
}

export const contractHandlers = {
  [ROAD_CONTRACT_IDS.INGEST_TO_LEDGER]: handleIngestToLedger,
  [ROAD_CONTRACT_IDS.EMBED_AND_UPSERT]: handleEmbedAndUpsert,
  [ROAD_CONTRACT_IDS.NOTIFY_AUTOMATION]: handleNotifyAutomation,
} as const;
