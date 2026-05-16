import { NextResponse } from "next/server";

import { executeDemoPipeline } from "@/lib/demo/runPipeline";

export async function POST(request: Request) {
  const url = new URL(request.url);
  const failureFromQuery = url.searchParams.get("failure") === "1";
  let failureFromBody = false;
  if (
    !failureFromQuery &&
    request.headers.get("content-type")?.includes("application/json")
  ) {
    const body = (await request.json().catch(() => ({}))) as {
      failure?: boolean;
    };
    failureFromBody = body.failure === true;
  }
  const failureDemo =
    process.env.NODE_ENV !== "production" &&
    (failureFromQuery || failureFromBody);

  try {
    const payload = await executeDemoPipeline({ failureDemo });
    return NextResponse.json(payload);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
