import type { AdapterBag } from "../../lib/adapters/types";
import {
  ROAD_CONTRACT_IDS,
  type RoadContractId,
} from "../../lib/contracts/ids";
import type { CityRoad } from "../schema/manifest";
import { contractHandlers } from "./handlers";
import type { RunContext } from "./runContext";

export type RoadHandlerFn = (
  ctx: RunContext,
  adapters: AdapterBag,
  road: CityRoad
) => Promise<unknown>;

const handlerRegistry: Record<RoadContractId, RoadHandlerFn> = {
  [ROAD_CONTRACT_IDS.INGEST_TO_LEDGER]:
    contractHandlers[ROAD_CONTRACT_IDS.INGEST_TO_LEDGER],
  [ROAD_CONTRACT_IDS.EMBED_AND_UPSERT]:
    contractHandlers[ROAD_CONTRACT_IDS.EMBED_AND_UPSERT],
  [ROAD_CONTRACT_IDS.NOTIFY_AUTOMATION]:
    contractHandlers[ROAD_CONTRACT_IDS.NOTIFY_AUTOMATION],
};

export function resolveRoadHandler(contract: string): RoadHandlerFn {
  const handler = handlerRegistry[contract as RoadContractId];
  if (!handler) {
    throw new Error(`No handler registered for contract "${contract}"`);
  }
  return handler;
}

export async function runRoad(
  ctx: RunContext,
  adapters: AdapterBag,
  road: CityRoad
): Promise<unknown> {
  if (ctx.aborted) {
    throw new Error(`Run aborted before road "${road.id}"`);
  }
  const handler = resolveRoadHandler(road.contract);
  return handler(ctx, adapters, road);
}
