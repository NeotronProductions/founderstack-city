import { describe, expect, it } from "vitest";

import { discoverRoadIds } from "../city/scout/discover";
import { loadManifestFromString } from "../city/engine/loadManifest";

const baseYaml = `
apiVersion: founderstack.city/v1
kind: CityManifest
metadata:
  name: scout-depth-test
  version: 0.0.0
spec:
  zones:
    - id: intake
      title: Intake
      services: [scout]
    - id: ledger
      title: Ledger
      services: [supabase]
    - id: memory
      title: Memory
      services: [qdrant]
    - id: automations
      title: Automations
      services: [n8n]
  roads:
    - id: r1
      from: intake
      to: ledger
      contract: contracts/ingest-to-ledger@v1
    - id: r2
      from: ledger
      to: memory
      contract: contracts/embed-and-upsert@v1
    - id: r3
      from: memory
      to: automations
      contract: contracts/notify-automation@v1
  dependencyEngine:
    executionOrder: [r1, r2, r3]
    onFailure: halt
  scout:
    entrypoints: [intake]
    maxDepth: {{maxDepth}}
`;

describe("discoverRoadIds", () => {
  it("discovers all roads when maxDepth allows full walk", () => {
    const manifest = loadManifestFromString(baseYaml.replace("{{maxDepth}}", "4"));
    expect(discoverRoadIds(manifest)).toEqual(["r1", "r2", "r3"]);
  });

  it("stops expanding past maxDepth", () => {
    const manifest = loadManifestFromString(baseYaml.replace("{{maxDepth}}", "0"));
    expect(discoverRoadIds(manifest)).toEqual(["r1"]);
  });
});
