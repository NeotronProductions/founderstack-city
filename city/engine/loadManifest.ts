import { readFile } from "node:fs/promises";
import { parse as parseYaml } from "yaml";
import { z } from "zod";

import type { CityManifest } from "../schema/manifest";

/** Registered contract ids (PRD core manifest + Prompt 5 registry). */
export const MANIFEST_CONTRACT_IDS = [
  "contracts/ingest-to-ledger@v1",
  "contracts/embed-and-upsert@v1",
  "contracts/notify-automation@v1",
] as const;

const contractIdSchema = z.enum(MANIFEST_CONTRACT_IDS);

const zoneServiceSchema = z.enum([
  "supabase",
  "bifrost",
  "qdrant",
  "n8n",
  "scout",
]);

const zoneSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  services: z.array(zoneServiceSchema),
});

const roadSchema = z.object({
  id: z.string().min(1),
  from: z.string().min(1),
  to: z.string().min(1),
  contract: contractIdSchema,
});

const dependencyEngineSchema = z.object({
  executionOrder: z.array(z.string().min(1)),
  onFailure: z.enum(["halt", "continue"]),
});

const scoutSchema = z.object({
  entrypoints: z.array(z.string().min(1)),
  maxDepth: z.number().int().nonnegative(),
});

const cityManifestSchema = z
  .object({
    apiVersion: z.literal("founderstack.city/v1"),
    kind: z.literal("CityManifest"),
    metadata: z.object({
      name: z.string().min(1),
      version: z.string().min(1),
      labels: z.record(z.string(), z.string()).optional(),
    }),
    spec: z.object({
      roads: z.array(roadSchema),
      zones: z.array(zoneSchema),
      dependencyEngine: dependencyEngineSchema,
      scout: scoutSchema,
    }),
  })
  .superRefine((doc, ctx) => {
    const zoneIds = new Set(doc.spec.zones.map((z) => z.id));
    const roadIdSet = new Set<string>();

    for (const road of doc.spec.roads) {
      if (roadIdSet.has(road.id)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `Duplicate road id "${road.id}" — road ids must be unique.`,
          path: ["spec", "roads"],
        });
      } else {
        roadIdSet.add(road.id);
      }

      if (!zoneIds.has(road.from)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `Road "${road.id}" references unknown zone "${road.from}" in "from" (not listed in spec.zones).`,
          path: ["spec", "roads"],
        });
      }
      if (!zoneIds.has(road.to)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `Road "${road.id}" references unknown zone "${road.to}" in "to" (not listed in spec.zones).`,
          path: ["spec", "roads"],
        });
      }
    }

    const order = doc.spec.dependencyEngine.executionOrder;
    const orderCounts = new Map<string, number>();
    for (const id of order) {
      orderCounts.set(id, (orderCounts.get(id) ?? 0) + 1);
    }

    for (const id of roadIdSet) {
      const count = orderCounts.get(id) ?? 0;
      if (count === 0) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `Road "${id}" is missing from dependencyEngine.executionOrder (weekend rule: each road appears exactly once).`,
          path: ["spec", "dependencyEngine", "executionOrder"],
        });
      } else if (count > 1) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `Road "${id}" appears ${count} times in dependencyEngine.executionOrder — duplicates are not allowed.`,
          path: ["spec", "dependencyEngine", "executionOrder"],
        });
      }
    }

    for (const id of order) {
      if (!roadIdSet.has(id)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          message: `dependencyEngine.executionOrder references unknown road id "${id}" (no matching spec.roads[].id).`,
          path: ["spec", "dependencyEngine", "executionOrder"],
        });
      }
    }
  });

export class ManifestLoadError extends Error {
  readonly issues: string[];

  constructor(issues: string[]) {
    super(issues.join("\n"));
    this.name = "ManifestLoadError";
    this.issues = issues;
  }
}

function formatZodIssues(error: z.ZodError): string[] {
  return error.issues.map((issue) => {
    const path = issue.path.length ? issue.path.join(".") : "(root)";
    return `${path}: ${issue.message}`;
  });
}

/**
 * Load a City manifest from disk: parse YAML, validate structure and weekend
 * cross-field rules, return a typed manifest.
 */
export async function loadManifest(filePath: string): Promise<CityManifest> {
  let raw: unknown;
  try {
    const text = await readFile(filePath, "utf8");
    raw = parseYaml(text);
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    throw new ManifestLoadError([
      `Failed to read or parse YAML at ${filePath}: ${msg}`,
    ]);
  }

  const parsed = cityManifestSchema.safeParse(raw);
  if (!parsed.success) {
    throw new ManifestLoadError(formatZodIssues(parsed.error));
  }

  return parsed.data as CityManifest;
}

/**
 * Parse manifest YAML from an in-memory string (tests / server handlers).
 */
export function loadManifestFromString(yamlText: string): CityManifest {
  const raw = parseYaml(yamlText);
  const parsed = cityManifestSchema.safeParse(raw);
  if (!parsed.success) {
    throw new ManifestLoadError(formatZodIssues(parsed.error));
  }
  return parsed.data as CityManifest;
}
