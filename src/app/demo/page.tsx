export default function DemoPage() {
  return (
    <div className="space-y-4">
      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-foreground/60">
          Demo
        </p>
        <h2 className="text-2xl font-semibold tracking-tight">
          Pipeline workspace
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-foreground/80">
          This route will host the mocked end-to-end pipeline UI: manifest load,
          dependency engine runs, Scout plan, and adapter surfaces. Wiring
          arrives in later prompts; the shell is ready.
        </p>
      </div>
      <div className="rounded-lg border border-dashed border-black/20 px-4 py-12 text-center text-sm text-foreground/60 dark:border-white/20">
        Placeholder — pipeline controls and results will render here.
      </div>
    </div>
  );
}
