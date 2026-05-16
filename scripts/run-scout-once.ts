import path from "node:path";

import { loadManifest } from "../city/engine/loadManifest";
import { planNextRoads } from "../city/scout/discover";

async function main() {
  const manifestPath = path.join(
    process.cwd(),
    "city/manifests/founderstack-city.core.yaml"
  );
  const manifest = await loadManifest(manifestPath);
  console.log(planNextRoads(manifest).join(","));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
