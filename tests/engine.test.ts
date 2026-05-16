import path from "node:path";
import { describe, expect, it } from "vitest";

import { runCityPipeline } from "../city/engine/dependencyEngine";
import { loadManifest } from "../city/engine/loadManifest";
import { createMockAdapters } from "../lib/adapters/mocks";

const corePath = path.join(
  process.cwd(),
  "city/manifests/founderstack-city.core.yaml"
);
const minimalPath = path.join(
  process.cwd(),
  "city/manifests/founderstack-city.minimal.yaml"
);

describe("runCityPipeline", () => {
  it("runs happy path in executionOrder", async () => {
    const manifest = await loadManifest(corePath);
    const result = await runCityPipeline(manifest, createMockAdapters());

    expect(result.status).toBe("ok");
    expect(result.roadsExecuted.map((r) => r.roadId)).toEqual([
      "intake-to-ledger",
      "ledger-to-memory",
      "memory-to-automations",
    ]);
  });

  it("runs minimal manifest with a single road", async () => {
    const manifest = await loadManifest(minimalPath);
    const result = await runCityPipeline(manifest, createMockAdapters());

    expect(result.status).toBe("ok");
    expect(result.roadsExecuted).toHaveLength(1);
    expect(result.roadsExecuted[0]?.roadId).toBe("intake-to-ledger");
  });

  it("halts on second road when mock embed-and-upsert fails", async () => {
    const manifest = await loadManifest(corePath);
    const result = await runCityPipeline(
      manifest,
      createMockAdapters({ failEmbedAndUpsert: true })
    );

    expect(result.status).toBe("failed");
    if (result.status === "failed") {
      expect(result.failedRoad).toBe("ledger-to-memory");
      expect(result.roadsExecuted).toHaveLength(1);
      expect(result.roadsExecuted[0]?.roadId).toBe("intake-to-ledger");
      expect(result.context.aborted).toBe(true);
    }
  });
});
