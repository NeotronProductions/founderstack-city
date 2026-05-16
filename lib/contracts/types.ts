/**
 * Shared DTOs and handler seam. RunContext expands in Prompt 7; keep fields
 * minimal so handlers stay pure at the type level.
 */
export interface RoadExecutionContext {
  correlationId: string;
}

export interface IngestToLedgerInput {
  signalBatchId: string;
  payload: Record<string, unknown>;
}

export interface IngestToLedgerOutput {
  ledgerRowId: string;
  status: "written";
}

export interface EmbedAndUpsertInput {
  ledgerRowId: string;
  text: string;
}

export interface EmbedAndUpsertOutput {
  pointIds: string[];
}

export interface NotifyAutomationInput {
  pointIds: string[];
  event: string;
}

export interface NotifyAutomationOutput {
  deliveryId: string;
  accepted: boolean;
}

export interface RoadHandler<Input, Output> {
  execute(ctx: RoadExecutionContext, input: Input): Promise<Output>;
}

export type IngestToLedgerHandler = RoadHandler<
  IngestToLedgerInput,
  IngestToLedgerOutput
>;

export type EmbedAndUpsertHandler = RoadHandler<
  EmbedAndUpsertInput,
  EmbedAndUpsertOutput
>;

export type NotifyAutomationHandler = RoadHandler<
  NotifyAutomationInput,
  NotifyAutomationOutput
>;
