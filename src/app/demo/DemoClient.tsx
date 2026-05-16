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

  async function runPipeline(failure = false) {
    setLoading(true);
    setError(null);
    try {
      const endpoint = failure ? "/api/demo/run?failure=1" : "/api/demo/run";
      const res = await fetch(endpoint, { method: "POST" });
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

      <section className="flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={() => runPipeline(false)}
          disabled={loading}
          className="inline-flex items-center justify-center rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background transition hover:opacity-90 disabled:opacity-50"
        >
          {loading ? "Running…" : "Run mocked E2E"}
        </button>
        {process.env.NODE_ENV !== "production" ? (
          <button
            type="button"
            onClick={() => runPipeline(true)}
            disabled={loading}
            className="inline-flex items-center justify-center rounded-md border border-black/15 px-4 py-2 text-sm font-medium transition hover:bg-black/[.04] disabled:opacity-50 dark:border-white/20 dark:hover:bg-white/[.06]"
          >
            Run halt demo
          </button>
        ) : null}
        <p className="w-full text-xs text-foreground/60">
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
