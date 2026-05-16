"use client";

import { useCallback, useState } from "react";

import type { DemoRunDto } from "@/lib/demo/runPipeline";

import type { ManifestVariant } from "../../../city/engine/manifestRegistry";

interface DemoClientProps {
  initialScoutPlan: string[];
  initialManifest: ManifestVariant;
}

export function DemoClient({
  initialScoutPlan,
  initialManifest,
}: DemoClientProps) {
  const [manifest, setManifest] = useState<ManifestVariant>(initialManifest);
  const [mockProfile, setMockProfile] = useState<"stable" | "chaos">("stable");
  const [scoutPlan, setScoutPlan] = useState(initialScoutPlan);
  const [loading, setLoading] = useState(false);
  const [lastRun, setLastRun] = useState<DemoRunDto | null>(null);
  const [error, setError] = useState<string | null>(null);

  const refreshScoutPlan = useCallback(async (nextManifest: ManifestVariant) => {
    const res = await fetch(`/api/demo/scout?manifest=${nextManifest}`);
    const data = await res.json();
    if (res.ok && Array.isArray(data.scoutPlan)) {
      setScoutPlan(data.scoutPlan);
    }
  }, []);

  async function onManifestChange(next: ManifestVariant) {
    setManifest(next);
    await refreshScoutPlan(next);
  }

  async function runPipeline(failure = false) {
    setLoading(true);
    setError(null);
    try {
      const params = new URLSearchParams({
        manifest,
        mockProfile,
      });
      if (failure) {
        params.set("failure", "1");
      }
      const res = await fetch(`/api/demo/run?${params.toString()}`, {
        method: "POST",
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error ?? "Pipeline request failed");
      }
      setLastRun(data.run);
      if (Array.isArray(data.scoutPlan)) {
        setScoutPlan(data.scoutPlan);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : String(err));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <section className="flex flex-wrap gap-4">
        <label className="flex flex-col gap-1 text-xs font-medium uppercase tracking-wide text-foreground/70">
          Manifest (SQ2)
          <select
            value={manifest}
            onChange={(e) => onManifestChange(e.target.value as ManifestVariant)}
            className="rounded-md border border-black/15 bg-transparent px-2 py-1.5 text-sm font-normal normal-case dark:border-white/20"
          >
            <option value="core">core — full pipeline</option>
            <option value="minimal">minimal — ledger road only</option>
          </select>
        </label>
        <label className="flex flex-col gap-1 text-xs font-medium uppercase tracking-wide text-foreground/70">
          Mock profile (SQ3)
          <select
            value={mockProfile}
            onChange={(e) =>
              setMockProfile(e.target.value as "stable" | "chaos")
            }
            className="rounded-md border border-black/15 bg-transparent px-2 py-1.5 text-sm font-normal normal-case dark:border-white/20"
          >
            <option value="stable">mock-stable</option>
            <option value="chaos">mock-chaos</option>
          </select>
        </label>
      </section>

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
          {mockProfile === "chaos"
            ? " Chaos adds latency and rare transient Bifrost errors."
            : null}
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