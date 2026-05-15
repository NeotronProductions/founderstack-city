# FounderStack City

Next.js 15 (App Router) thesis demo: manifest-driven “city” orchestration with mocked adapters (L3) and production-shaped seams for L4.

## Prerequisites

- **Node.js** 20 or newer (`engines.node` is enforced)
- **pnpm** 9.x (see `packageManager` in `package.json`; use `corepack enable` if needed)

## Development

From this directory:

```bash
pnpm install
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000). The app runs with Turbopack in dev.

### Other scripts

| Script           | Description             |
| ---------------- | ----------------------- |
| `pnpm build`     | Production build        |
| `pnpm lint`      | ESLint                  |
| `pnpm typecheck` | `tsc --noEmit` (strict) |
| `pnpm format`    | Prettier write          |

## Environment

Weekend mocks: copy `.env.example` to `.env.local` and adjust when wiring real adapters (see pack `PRD.md`).

The portable briefing pack (PRD, CURSOR prompts, setup) lives alongside your monorepo; this repo is the **implementation target** created by `setup.sh`.
