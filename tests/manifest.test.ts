import path from "node:path";
import { describe, expect, it } from "vitest";

import {
  loadManifest,
  loadManifestFromString,
  ManifestLoadError,
} from "../city/engine/loadManifest";

const root = process.cwd();
const corePath = path.join(root, "city/manifests/founderstack-city.core.yaml");
const minimalPath = path.join(
  root,
  "city/manifests/founderstack-city.minimal.yaml"
);
const invalidPath = path.join(
  root,
  "city/manifests/__fixtures__/invalid-unknown-zone.yaml"
);

describe("loadManifest", () => {
  it("loads the core manifest", async () => {
    const manifest = await loadManifest(corePath);
    expect(manifest.metadata.name).toBe("founderstack-city-core");
    expect(manifest.spec.roads).toHaveLength(3);
  });

  it("loads the minimal manifest with a shorter executionOrder", async () => {
    const manifest = await loadManifest(minimalPath);
    expect(manifest.metadata.name).toBe("founderstack-city-minimal");
    expect(manifest.spec.dependencyEngine.executionOrder).toEqual([
      "intake-to-ledger",
    ]);
  });

  it("rejects invalid fixture with road and zone ids in errors", async () => {
    await expect(loadManifest(invalidPath)).rejects.toSatisfy((err: unknown) => {
      if (!(err instanceof ManifestLoadError)) {
        return false;
      }
      const text = err.message;
      return text.includes("intake-to-ledger") && text.includes("not-a-real-zone");
    });
  });

  it("rejects duplicate road ids from string", () => {
    const yaml = `
apiVersion: founderstack.city/v1
kind: CityManifest
metadata:
  name: dup-roads
  version: 0.0.0
spec:
  zones:
    - id: a
      title: A
      services: [scout]
    - id: b
      title: B
      services: [supabase]
  roads:
    - id: same-road
      from: a
      to: b
      contract: contracts/ingest-to-ledger@v1
    - id: same-road
      from: a
      to: b
      contract: contracts/ingest-to-ledger@v1
  dependencyEngine:
    executionOrder: [same-road]
    onFailure: halt
  scout:
    entrypoints: [a]
    maxDepth: 1
`;
    expect(() => loadManifestFromString(yaml)).toThrow(ManifestLoadError);
    try {
      loadManifestFromString(yaml);
    } catch (err) {
      expect((err as ManifestLoadError).message).toContain("same-road");
    }
  });
});
