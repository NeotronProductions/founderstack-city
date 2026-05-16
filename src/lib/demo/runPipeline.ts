import path from "node:path";

import { runCityPipeline, type EngineResult } from "../../../city/engine/dependencyEngine";
import { loadManifest } from "../../../city/engine/loadManifest";
import { planNextRoads } from "../../../city/scout/discover";
import { createAdapters } from "../../../lib/adapters/adapterFactory";

export interface DemoRunDto {
  status: EngineResult["status"];
  correlationId: string;
  roadsExecuted: EngineResult["roadsExecuted"];
  failedRoad?: string;
  error?: string;
  pipelineState: Record<string, unknown>;
  mockSnapshots: EngineResult["mockSnapshots"];
}

function manifestPath(failureDemo?: boolean) {
  const file = failureDemo
    ? "founderstack-city.failure.yaml"
    : "founderstack-city.core.yaml";
  return path.join(process.cwd(), "city/manifests", file);
}

export async function loadScoutPlan(failureDemo = false): Promise<string[]> {
  const manifest = await loadManifest(manifestPath(failureDemo));
  return planNextRoads(manifest);
}

export async function executeDemoPipeline(options?: {
  failureDemo?: boolean;
}): Promise<{
  scoutPlan: string[];
  run: DemoRunDto;
}> {
  const filePath = manifestPath(options?.failureDemo);
  const manifest = await loadManifest(filePath);
  const scoutPlan = planNextRoads(manifest);
  const adapters = createAdapters({
    failEmbedAndUpsert: options?.failureDemo,
  });
  const result = await runCityPipeline(manifest, adapters);

  const run: DemoRunDto = {
    status: result.status,
    correlationId: result.correlationId,
    roadsExecuted: result.roadsExecuted,
    pipelineState: result.context.state as Record<string, unknown>,
    mockSnapshots: result.mockSnapshots,
  };

  if (result.status === "failed") {
    run.failedRoad = result.failedRoad;
    run.error = result.error;
  }

  return { scoutPlan, run };
}
