import path from "node:path";

/** Loadable manifest variants (SQ2: same engine, different graphs). */
export const MANIFEST_VARIANTS = {
  core: "founderstack-city.core.yaml",
  minimal: "founderstack-city.minimal.yaml",
  failure: "founderstack-city.failure.yaml",
} as const;

export type ManifestVariant = keyof typeof MANIFEST_VARIANTS;

export function isManifestVariant(value: string): value is ManifestVariant {
  return value in MANIFEST_VARIANTS;
}

export function resolveManifestPath(
  variant: ManifestVariant = "core",
  cwd = process.cwd()
): string {
  const file = MANIFEST_VARIANTS[variant];
  return path.join(cwd, "city/manifests", file);
}
