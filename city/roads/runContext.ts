import { createPipelineState, type PipelineState } from "./pipelineState";

export interface RunLogger {
  debug(message: string, meta?: Record<string, unknown>): void;
}

export interface RunContext {
  correlationId: string;
  aborted: boolean;
  state: PipelineState;
  logger?: RunLogger;
}

export function createRunContext(correlationId?: string): RunContext {
  return {
    correlationId: correlationId ?? `run-${Date.now()}`,
    aborted: false,
    state: createPipelineState(),
  };
}

export function debugLog(
  ctx: RunContext,
  message: string,
  meta?: unknown
): void {
  if (process.env.SCOUT_LOG_LEVEL === "debug") {
    if (meta && typeof meta === "object") {
      ctx.logger?.debug(message, meta as Record<string, unknown>);
    } else {
      ctx.logger?.debug(message);
    }
    console.debug(`[scout] ${message}`, meta ?? "");
  }
}
