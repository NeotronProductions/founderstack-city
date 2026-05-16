import path from "node:path";

import { runCityPipeline, type EngineResult } from "../../../city/engine/dependencyEngine";
import { loadManifest } from "../../../city/engine/loadManifest";
import { planNextRoads } from "../../../city/scout/discover";
import { createMockAdapters } from "../../../lib/adapters/mocks";

export interface DemoRunDto {
  status: EngineResult["status"];
  correlationId: string;
  roadsExecuted: EngineResult["roadsExecuted"];
  failedRoad?: string;
  error?: string;
  pipelineState: Record<string, unknown>;
  mockSnapshots: EngineResult["mockSnapshots"];
}

function coreManifestPath() {
  return path.join(process.cwd(), "city/manifests/founderstack-city.core.yaml");
}

export async function loadScoutPlan(): Promise<string[]> {
  const manifest = await loadManifest(coreManifestPath());
  return planNextRoads(manifest);
}

export async function executeDemoPipeline(): Promise<{
  scoutPlan: string[];
  run: DemoRunDto;
}> {
  const manifestPath = coreManifestPath();
  const manifest = await loadManifest(manifestPath);
  const scoutPlan = planNextRoads(manifest);
  const adapters = createMockAdapters();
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
