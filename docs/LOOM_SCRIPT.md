# FounderStack City — ~90s Loom rehearsal

**Goal:** One continuous take for Sunday. Keep terminal + browser side-by-side; no live credentials.

| Block | ~sec | Action | Say (short) |
|-------|------|--------|-------------|
| **1. Frame** | 15 | Home or README visible; optional `.env.example` tab | “FounderStack City is a manifest-driven city: roads between zones, a dependency engine, and Scout. Weekend is L3 mocks; L4 swaps env + adapters only—contracts stay fixed.” |
| **2. Manifest** | 15 | Open `city/manifests/founderstack-city.core.yaml` | “Zones are capabilities; roads are directed contracts. `executionOrder` is the engine’s truth—halt on failure, no silent skips.” |
| **3. Engine** | 15 | Terminal: `pnpm verify-manifest` then `pnpm run-city` | “Loader validates topology; CLI run walks intake → ledger → memory → automations on mocks—exit 0.” |
| **4. Scout** | 15 | Terminal: `pnpm run-scout` | “Scout discovers buildable roads from `intake` within `maxDepth`—same graph, discovery lens.” |
| **5. E2E (UI)** | 15 | Browser `/demo` → **core** manifest → **Run mocked E2E**; scroll JSON snapshots | “Same pipeline in the app: mock ledger row, memory IDs, automation payload—no external services.” |
| **6. Halt** | 10 | `/demo` → **Run halt demo** (dev only) or mention `failEmbedAndUpsert` | “Mid-pipeline failure stops at `ledger-to-memory`; downstream roads never run.” |
| **7. L4 bridge** | 5 | Open `lib/adapters/adapterFactory.ts` + `lib/adapters/types.ts` | “L4: copy `.env.example`, fill keys, replace mock branches—handlers and `AdapterBag` unchanged.” |

## Pre-roll (30s before record)

- `pnpm test && pnpm build` green; `pnpm dev` running.
- Tabs: manifest YAML, terminal, `/demo`, `adapterFactory.ts`.
- Optional stretch: `/demo` dropdown **minimal** manifest; mock profile **stable** vs **chaos**.

## If something breaks on camera

- Fall back to terminal: `pnpm run-city` + `pnpm run-scout`.
- Cite `docs/DEFENSE.md` checklist; do not debug live integrations.

*Full narrative:* pack `PRD.md` §6 (7-step, ~20 min). This script is the compressed Loom cut.
