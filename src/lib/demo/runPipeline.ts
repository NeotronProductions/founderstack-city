import {
  isManifestVariant,
  resolveManifestPath,
  type ManifestVariant,
} from "../../../city/engine/manifestRegistry";
import { runCityPipeline, type EngineResult } from "../../../city/engine/dependencyEngine";
import { loadManifest } from "../../../city/engine/loadManifest";
import { planNextRoads } from "../../../city/scout/discover";
import { createAdapters } from "../../../lib/adapters/adapterFactory";
import {
  mockProfileFromEnv,
  normalizeMockProfile,
} from "../../../lib/adapters/mocks/mockProfile";

export interface DemoRunDto {
  status: EngineResult["status"];
  correlationId: string;
  roadsExecuted: EngineResult["roadsExecuted"];
  failedRoad?: string;
  error?: string;
  pipelineState: Record<string, unknown>;
  mockSnapshots: EngineResult["mockSnapshots"];
  manifestVariant: ManifestVariant;
  mockProfile: "stable" | "chaos";
}

export interface DemoPipelineOptions {
  failureDemo?: boolean;
  manifest?: string;
  mockProfile?: string;
}

function resolveVariant(options?: DemoPipelineOptions): ManifestVariant {
  if (options?.failureDemo) {
    return "failure";
  }
  const requested = options?.manifest ?? "core";
  if (isManifestVariant(requested)) {
    return requested;
  }
  return "core";
}

function resolveMockProfile(options?: DemoPipelineOptions): "stable" | "chaos" {
  if (options?.mockProfile) {
    return normalizeMockProfile(options.mockProfile);
  }
  return mockProfileFromEnv();
}

export async function loadScoutPlan(options?: DemoPipelineOptions): Promise<{
  scoutPlan: string[];
  manifestVariant: ManifestVariant;
}> {
  const manifestVariant = resolveVariant(options);
  const manifest = await loadManifest(resolveManifestPath(manifestVariant));
  return { scoutPlan: planNextRoads(manifest), manifestVariant };
}

export async function executeDemoPipeline(options?: DemoPipelineOptions): Promise<{
  scoutPlan: string[];
  run: DemoRunDto;
}> {
  const manifestVariant = resolveVariant(options);
  const mockProfile = resolveMockProfile(options);
  const filePath = resolveManifestPath(manifestVariant);
  const manifest = await loadManifest(filePath);
  const scoutPlan = planNextRoads(manifest);
  const adapters = createAdapters({
    failEmbedAndUpsert: options?.failureDemo,
    profile: mockProfile,
  });
  const result = await runCityPipeline(manifest, adapters);

  const run: DemoRunDto = {
    status: result.status,
    correlationId: result.correlationId,
    roadsExecuted: result.roadsExecuted,
    pipelineState: result.context.state as Record<string, unknown>,
    mockSnapshots: result.mockSnapshots,
    manifestVariant,
    mockProfile,
  };

  if (result.status === "failed") {
    run.failedRoad = result.failedRoad;
    run.error = result.error;
  }

  return { scoutPlan, run };
}
