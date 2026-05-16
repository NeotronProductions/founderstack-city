# FounderStack City — defense checklist

Aligns with pack **PRD.md §5** success criteria. Check each item before the Sunday demo.

## Build and quality

- [ ] `pnpm install` on Node 20+
- [ ] `pnpm lint` clean
- [ ] `pnpm typecheck` clean
- [ ] `pnpm test` green (manifest, engine halt, scout depth)
- [ ] `pnpm build` succeeds

## Manifest and engine

- [ ] `pnpm exec tsx scripts/verify-manifest.ts` — core loads; invalid fixture fails with road + zone ids
- [ ] `pnpm exec tsx scripts/run-city-once.ts` exits 0 with `status: ok`
- [ ] Halt demo: `createMockAdapters({ failEmbedAndUpsert: true })` stops before third road
- [ ] `/demo` → **Run halt demo** (development only) shows `Pipeline halted at ledger-to-memory`

## Scout

- [ ] `pnpm exec tsx scripts/run-scout-once.ts` prints ordered plan from `intake`
- [ ] Scout respects `maxDepth` (see `tests/scout.test.ts`)

## Adapters and seams

- [ ] Mocks implement `AdapterBag` interfaces (`lib/adapters/types.ts`)
- [ ] `lib/adapters/adapterFactory.ts` returns mocks with zero secrets in `.env.local`
- [ ] `.env.example` names documented; L4 swap is env + factory branches only

## Demo narrative (PRD §6)

1. Thesis frame: roads, dependency engine, Scout, manifest-driven L3→L4
2. Walk `city/manifests/founderstack-city.core.yaml`
3. CLI: `run-city-once` / `verify-manifest`
4. CLI: `run-scout-once`
5. UI: `/demo` → pick **core** or **minimal** manifest → **Run mocked E2E** + mock snapshots in JSON
6. UI: **Run halt demo** (`pnpm dev` only) → halts at `ledger-to-memory`
7. Point at `lib/adapters/` and `adapterFactory.ts` for L4 lift

## Stretch (optional)

- [ ] **SQ2:** `founderstack-city.minimal.yaml` loads via `--manifest=minimal` or `/demo` dropdown
- [ ] **SQ3:** `/demo` mock profile `stable` vs `chaos`, or `MOCK_PROFILE=chaos` in `.env.local`

## Traceability

- [ ] Commits map to CURSOR_PROMPTS 1–14 (one atomic commit per prompt where possible)

*Pack reference:* `founderstack-city/PRD.md` in the Cursor thesis folder beside your monorepo.
