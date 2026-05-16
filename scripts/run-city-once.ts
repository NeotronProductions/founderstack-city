import path from "node:path";

import { runCityPipeline } from "../city/engine/dependencyEngine";
import { loadManifest } from "../city/engine/loadManifest";
import { createMockAdapters } from "../lib/adapters/mocks";

async function main() {
  const manifestPath = path.join(
    process.cwd(),
    "city/manifests/founderstack-city.core.yaml"
  );
  const manifest = await loadManifest(manifestPath);
  const adapters = createMockAdapters();
  const result = await runCityPipeline(manifest, adapters);

  console.log(JSON.stringify(result, null, 2));
  process.exit(result.status === "ok" ? 0 : 1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
