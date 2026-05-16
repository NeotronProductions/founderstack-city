"use client";

import { useState } from "react";

import type { DemoRunDto } from "@/lib/demo/runPipeline";

interface DemoClientProps {
  initialScoutPlan: string[];
}

export function DemoClient({ initialScoutPlan }: DemoClientProps) {
  const [scoutPlan] = useState(initialScoutPlan);
  const [loading, setLoading] = useState(false);
  const [lastRun, setLastRun] = useState<DemoRunDto | null>(null);
  const [error, setError] = useState<string | null>(null);

  async function runPipeline() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/demo/run", { method: "POST" });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error ?? "Pipeline request failed");
      }
      setLastRun(data.run);
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <section className="space-y-2">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-foreground/70">
          Scout plan
        </h3>
        <pre className="overflow-x-auto rounded-md border border-black/10 bg-black/[.03] p-3 font-mono text-xs leading-relaxed dark:border-white/10 dark:bg-white/[.04]">
          {scoutPlan.join("\n")}
        </pre>
      </section>

      <section>
        <button
          type="button"
          onClick={runPipeline}
          disabled={loading}
          className="inline-flex items-center justify-center rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background transition hover:opacity-90 disabled:opacity-50"
        >
          {loading ? "Running…" : "Run mocked E2E"}
        </button>
        <p className="mt-2 text-xs text-foreground/60">
          L3 path: mock adapters only — no live Supabase, Qdrant, or n8n.
        </p>
      </section>

      {error ? (
        <p className="text-sm text-red-600 dark:text-red-400">{error}</p>
      ) : null}

      {lastRun?.status === "failed" && lastRun.failedRoad ? (
        <p className="text-sm font-medium text-red-600 dark:text-red-400">
          Pipeline halted at {lastRun.failedRoad}
          {lastRun.error ? `: ${lastRun.error}` : ""}
        </p>
      ) : null}

      {lastRun ? (
        <section className="space-y-2">
          <h3 className="text-sm font-semibold uppercase tracking-wide text-foreground/70">
            Last engine result
          </h3>
          <pre className="overflow-x-auto rounded-md border border-black/10 bg-black/[.03] p-3 font-mono text-xs leading-relaxed dark:border-white/10 dark:bg-white/[.04]">
            {JSON.stringify(lastRun, null, 2)}
          </pre>
        </section>
      ) : null}
    </div>
  );
}
