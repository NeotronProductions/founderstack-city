import type { AdapterBag } from "../../lib/adapters/types";
import { getMockStoreSnapshots } from "../../lib/adapters/mocks";
import type { CityManifest } from "../schema/manifest";
import { runRoad } from "../roads/runRoad";
import {
  createRunContext,
  debugLog,
  type RunContext,
} from "../roads/runContext";

export interface EngineRoadRecord {
  roadId: string;
  contract: string;
  from: string;
  to: string;
}

export type EngineResult =
  | {
      status: "ok";
      correlationId: string;
      roadsExecuted: EngineRoadRecord[];
      context: RunContext;
      mockSnapshots: ReturnType<typeof getMockStoreSnapshots>;
    }
  | {
      status: "failed";
      correlationId: string;
      failedRoad: string;
      error: string;
      roadsExecuted: EngineRoadRecord[];
      context: RunContext;
      mockSnapshots: ReturnType<typeof getMockStoreSnapshots>;
    };

function findRoad(manifest: CityManifest, roadId: string) {
  const road = manifest.spec.roads.find((r) => r.id === roadId);
  if (!road) {
    throw new Error(`Road "${roadId}" not found in manifest`);
  }
  return road;
}

function errorMessage(err: unknown): string {
  return err instanceof Error ? err.message : String(err);
}

/**
 * Execute roads in `spec.dependencyEngine.executionOrder` with shared RunContext.
 */
export async function runCityPipeline(
  manifest: CityManifest,
  adapters: AdapterBag,
  options?: { correlationId?: string }
): Promise<EngineResult> {
  const ctx = createRunContext(options?.correlationId);
  const order = manifest.spec.dependencyEngine.executionOrder;
  const onFailure = manifest.spec.dependencyEngine.onFailure;
  const roadsExecuted: EngineRoadRecord[] = [];

  debugLog(ctx, "pipeline start", { order, onFailure });

  for (const roadId of order) {
    if (ctx.aborted) {
      break;
    }

    const road = findRoad(manifest, roadId);
    const record: EngineRoadRecord = {
      roadId: road.id,
      contract: road.contract,
      from: road.from,
      to: road.to,
    };

    try {
      debugLog(ctx, `executing road ${roadId}`, record);
      await runRoad(ctx, adapters, road);
      roadsExecuted.push(record);
    } catch (err) {
      const message = errorMessage(err);
      if (onFailure === "halt") {
        ctx.aborted = true;
        return {
          status: "failed",
          correlationId: ctx.correlationId,
          failedRoad: roadId,
          error: message,
          roadsExecuted,
          context: ctx,
          mockSnapshots: getMockStoreSnapshots(),
        };
      }
      roadsExecuted.push({ ...record, roadId: `${roadId} (error)` });
      debugLog(ctx, `road ${roadId} failed (continue)`, { message });
    }
  }

  return {
    status: "ok",
    correlationId: ctx.correlationId,
    roadsExecuted,
    context: ctx,
    mockSnapshots: getMockStoreSnapshots(),
  };
}
