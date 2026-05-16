import {
  createMockAdapters,
  getMockStoreSnapshots,
} from "../lib/adapters/mocks";
import { ROAD_CONTRACT_IDS } from "../lib/contracts/ids";
import { contractHandlers } from "../city/roads/handlers";
import { createRunContext } from "../city/roads/runContext";
import type { CityRoad } from "../city/schema/manifest";

const stubRoad = (contract: string): CityRoad => ({
  id: "smoke",
  from: "intake",
  to: "ledger",
  contract,
});

async function main() {
  const adapters = createMockAdapters();
  const ctx = createRunContext("smoke-handlers");

  await contractHandlers[ROAD_CONTRACT_IDS.INGEST_TO_LEDGER](
    ctx,
    adapters,
    stubRoad(ROAD_CONTRACT_IDS.INGEST_TO_LEDGER)
  );
  await contractHandlers[ROAD_CONTRACT_IDS.EMBED_AND_UPSERT](
    ctx,
    adapters,
    stubRoad(ROAD_CONTRACT_IDS.EMBED_AND_UPSERT)
  );
  await contractHandlers[ROAD_CONTRACT_IDS.NOTIFY_AUTOMATION](
    ctx,
    adapters,
    stubRoad(ROAD_CONTRACT_IDS.NOTIFY_AUTOMATION)
  );

  const snap = getMockStoreSnapshots();
  if (
    snap.ledger.length === 0 ||
    snap.vectors.length === 0 ||
    snap.webhooks.length === 0
  ) {
    console.error("smoke-handlers: mock stores not updated");
    process.exit(1);
  }
  console.log("smoke-handlers: ok", {
    ledgerRows: snap.ledger.length,
    vectors: snap.vectors.length,
    webhooks: snap.webhooks.length,
  });
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
