import { NextResponse } from "next/server";

import { executeDemoPipeline } from "@/lib/demo/runPipeline";

export async function POST() {
  try {
    const payload = await executeDemoPipeline();
    return NextResponse.json(payload);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
