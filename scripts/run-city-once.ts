import { runCityPipeline } from "../city/engine/dependencyEngine";
import { loadManifest } from "../city/engine/loadManifest";
import {
  isManifestVariant,
  resolveManifestPath,
  type ManifestVariant,
} from "../city/engine/manifestRegistry";
import { createMockAdapters } from "../lib/adapters/mocks";

function manifestFromArgv(): ManifestVariant {
  const flag = process.argv.find((arg) => arg.startsWith("--manifest="));
  if (!flag) {
    return "core";
  }
  const value = flag.split("=")[1] ?? "core";
  return isManifestVariant(value) ? value : "core";
}

async function main() {
  const variant = manifestFromArgv();
  const manifestPath = resolveManifestPath(variant);
  const manifest = await loadManifest(manifestPath);
  const adapters = createMockAdapters();
  const result = await runCityPipeline(manifest, adapters);

  console.log(JSON.stringify({ manifest: variant, ...result }, null, 2));
  process.exit(result.status === "ok" ? 0 : 1);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
