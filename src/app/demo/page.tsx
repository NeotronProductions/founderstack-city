import { loadScoutPlan } from "@/lib/demo/runPipeline";

import { DemoClient } from "./DemoClient";

export default async function DemoPage() {
  const { scoutPlan, manifestVariant } = await loadScoutPlan({ manifest: "core" });

  return (
    <div className="space-y-6">
      <header>
        <p className="text-xs font-medium uppercase tracking-wide text-foreground/60">
          Demo
        </p>
        <h2 className="text-2xl font-semibold tracking-tight">
          Pipeline workspace
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-foreground/80">
          Trigger the mocked dependency engine, inspect Scout&apos;s planned
          roads, and review in-memory adapter snapshots — same contracts as L4,
          no live secrets required.
        </p>
      </header>
      <DemoClient
        initialScoutPlan={scoutPlan}
        initialManifest={manifestVariant}
      />
    </div>
  );
}
