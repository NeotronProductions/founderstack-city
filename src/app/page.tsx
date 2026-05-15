import Link from "next/link";

export default function Home() {
  return (
    <div className="space-y-8">
      <div className="space-y-3">
        <h2 className="text-2xl font-semibold tracking-tight">
          What is FounderStack City?
        </h2>
        <p className="text-sm leading-relaxed text-foreground/85">
          FounderStack City models a founder operating system as a{" "}
          <strong className="font-semibold text-foreground">city</strong>: zones
          hold capabilities,{" "}
          <strong className="font-semibold text-foreground">roads</strong> move
          data and control between them, a{" "}
          <strong className="font-semibold text-foreground">
            dependency engine
          </strong>{" "}
          runs roads in declared order with explicit failure policy, and{" "}
          <strong className="font-semibold text-foreground">Scout</strong>{" "}
          discovers what is buildable next from a versioned manifest—not from
          tribal knowledge.
        </p>
        <p className="text-sm leading-relaxed text-foreground/85">
          This repository is the{" "}
          <span className="font-medium text-foreground">implementation</span>{" "}
          target. The portable briefing pack (PRD, prompts, runbook) lives
          beside your monorepo; the footer shows the canonical{" "}
          <code className="rounded bg-black/[.06] px-1 py-0.5 font-mono text-[13px] dark:bg-white/[.08]">
            PRD.md
          </code>{" "}
          path on your machine.
        </p>
      </div>
      <div className="rounded-lg border border-black/10 bg-black/[.02] p-5 dark:border-white/10 dark:bg-white/[.03]">
        <h3 className="text-sm font-semibold uppercase tracking-wide text-foreground/70">
          Next step
        </h3>
        <p className="mt-2 text-sm text-foreground/80">
          The interactive pipeline UI will live on the demo route. For now it is
          a styled placeholder wired into the same shell as the rest of the app.
        </p>
        <Link
          href="/demo"
          className="mt-4 inline-flex items-center justify-center rounded-md bg-foreground px-4 py-2 text-sm font-medium text-background transition hover:opacity-90"
        >
          Open demo shell
        </Link>
      </div>
    </div>
  );
}
