/** Mutable state threaded through sequential road execution. */
export interface PipelineState {
  ledgerRowId?: string;
  pointIds?: string[];
}

export function createPipelineState(): PipelineState {
  return {};
}
