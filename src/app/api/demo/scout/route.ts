import { NextResponse } from "next/server";

import { loadScoutPlan } from "@/lib/demo/runPipeline";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const manifest = url.searchParams.get("manifest") ?? undefined;

  try {
    const { scoutPlan, manifestVariant } = await loadScoutPlan({ manifest });
    return NextResponse.json({ scoutPlan, manifestVariant });
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
