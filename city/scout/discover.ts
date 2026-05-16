import type { CityManifest } from "../schema/manifest";

/**
 * BFS from scout entrypoint zones along road edges; returns deduped road ids
 * in discovery order, capped by `spec.scout.maxDepth` (zone depth).
 */
export function discoverRoadIds(manifest: CityManifest): string[] {
  const { entrypoints, maxDepth } = manifest.spec.scout;
  const roads = manifest.spec.roads;
  const discovered: string[] = [];
  const seenRoads = new Set<string>();

  type QueueItem = { zoneId: string; depth: number };
  const queue: QueueItem[] = entrypoints.map((zoneId) => ({
    zoneId,
    depth: 0,
  }));

  while (queue.length > 0) {
    const { zoneId, depth } = queue.shift()!;

    for (const road of roads) {
      if (road.from !== zoneId) {
        continue;
      }
      if (!seenRoads.has(road.id)) {
        seenRoads.add(road.id);
        discovered.push(road.id);
      }
      if (depth < maxDepth) {
        queue.push({ zoneId: road.to, depth: depth + 1 });
      }
    }
  }

  return discovered;
}

/** Human-readable Scout plan for UI and CLI. */
export function planNextRoads(manifest: CityManifest): string[] {
  const ids = discoverRoadIds(manifest);
  return ids.map((id) => {
    const road = manifest.spec.roads.find((r) => r.id === id);
    if (!road) {
      return id;
    }
    return `${id} (${road.from} → ${road.to}, ${road.contract})`;
  });
}
