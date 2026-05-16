# FounderStack City

**Thesis (one line):** A founder operating system modeled as a manifest-driven **city**—roads, a dependency engine, and Scout—with **L3** mocked adapters today and **L4-ready** seams tomorrow (contracts fixed; only env + adapter construction changes).

Next.js 15 (App Router) thesis demo: manifest-driven orchestration with mocked Supabase, Bifrost, Qdrant, and n8n surfaces.

## Repository

```bash
# Replace YOUR_ORG with your GitHub user or org after creating the remote repo
git clone https://github.com/YOUR_ORG/founderstack-city.git
cd founderstack-city
pnpm install
pnpm dev
```

Demo UI: [http://localhost:3000/demo](http://localhost:3000/demo) (after `pnpm dev`).

## L3 vs L4 (≤10 lines)

- **L3 (weekend):** YAML manifest + dependency engine + Scout run entirely on **mock** Supabase, Bifrost, Qdrant, and n8n adapters. No live credentials required.
- **L4 (lift):** Copy `.env.example` → `.env.local`, fill real URLs/keys, and implement the `// TODO L4` branches in `lib/adapters/adapterFactory.ts`. **Handlers, contracts, and `AdapterBag` types stay fixed** — only adapter construction changes.

## Prerequisites

- **Node.js** 20+ (`engines.node`)
- **pnpm** 9.x (`corepack enable` if needed)

## Development

```bash
pnpm install
cp .env.example .env.local   # optional; mocks work with no secrets
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). Demo pipeline UI: [http://localhost:3000/demo](http://localhost:3000/demo).

## Sunday demo (quick path)

1. `pnpm test && pnpm exec tsx scripts/run-city-once.ts`
2. `pnpm dev` → `/demo` → **Run mocked E2E**, then **Run halt demo** (dev only)
3. Walk `city/manifests/founderstack-city.core.yaml` and `docs/DEFENSE.md`
4. Pack PRD (read-only reference):  
   `…/ai-agent-dashaboard/founderstack-city/PRD.md` on your machine

## Scripts

| Script | Description |
|--------|-------------|
| `pnpm dev` | Dev server (Turbopack) |
| `pnpm build` | Production build |
| `pnpm lint` | ESLint |
| `pnpm typecheck` | `tsc --noEmit` |
| `pnpm test` | Vitest (manifest, engine, scout) |
| `pnpm verify-manifest` | Load core + invalid fixture |
| `pnpm run-city` | One mocked pipeline run (CLI) |
| `pnpm run-scout` | Print Scout plan (CLI) |

## Folder map

```text
city/
  manifests/     # founderstack-city.core.yaml (+ failure demo)
  engine/        # loadManifest, dependencyEngine
  roads/         # RunContext, handlers, runRoad
  scout/         # discoverRoadIds, planNextRoads
lib/
  adapters/      # types, mocks, adapterFactory
  config/        # env validation
  contracts/     # road contract ids + DTOs
src/app/         # Next.js routes (/demo, API)
tests/           # Vitest unit tests
docs/DEFENSE.md  # Sunday checklist
```

The portable briefing pack (PRD, CURSOR_PROMPTS, `setup.sh`) lives in your monorepo under `founderstack-city/`; **this repo** is the implementation target created by `setup.sh`.
