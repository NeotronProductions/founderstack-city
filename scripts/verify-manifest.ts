import path from "node:path";

import { loadManifest, ManifestLoadError } from "../city/engine/loadManifest";

const root = process.cwd();

async function main() {
  const corePath = path.join(root, "city/manifests/founderstack-city.core.yaml");
  const minimalPath = path.join(
    root,
    "city/manifests/founderstack-city.minimal.yaml"
  );
  const invalidPath = path.join(
    root,
    "city/manifests/__fixtures__/invalid-unknown-zone.yaml"
  );

  await loadManifest(corePath);
  await loadManifest(minimalPath);

  try {
    await loadManifest(invalidPath);
    console.error(
      "verify-manifest: expected invalid fixture to fail validation"
    );
    process.exit(1);
  } catch (err) {
    if (!(err instanceof ManifestLoadError)) {
      console.error(err);
      process.exit(1);
    }
    const message = err.message;
    console.error(message);
    const mentionsRoad = message.includes("intake-to-ledger");
    const mentionsZone = message.includes("not-a-real-zone");
    if (!mentionsRoad || !mentionsZone) {
      console.error(
        "verify-manifest: error text must mention offending road id and unknown zone id"
      );
      process.exit(1);
    }
  }

  process.exit(0);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
