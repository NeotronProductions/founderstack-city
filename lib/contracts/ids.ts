/**
 * Stable contract identifiers (mirror manifest `roads[].contract`).
 * L4: keep these strings fixed at call sites; swap adapter implementations only.
 */
export const ROAD_CONTRACT_IDS = {
  INGEST_TO_LEDGER: "contracts/ingest-to-ledger@v1",
  EMBED_AND_UPSERT: "contracts/embed-and-upsert@v1",
  NOTIFY_AUTOMATION: "contracts/notify-automation@v1",
} as const;

export const ROAD_CONTRACT_ID_LIST = Object.values(ROAD_CONTRACT_IDS);

/** Tuple for Zod `z.enum` and manifest validation. */
export const ROAD_CONTRACT_ID_TUPLE = [
  ROAD_CONTRACT_IDS.INGEST_TO_LEDGER,
  ROAD_CONTRACT_IDS.EMBED_AND_UPSERT,
  ROAD_CONTRACT_IDS.NOTIFY_AUTOMATION,
] as const;

export type RoadContractId = (typeof ROAD_CONTRACT_ID_TUPLE)[number];
