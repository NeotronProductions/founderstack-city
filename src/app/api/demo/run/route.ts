import { NextResponse } from "next/server";

import { executeDemoPipeline } from "@/lib/demo/runPipeline";

export async function POST(request: Request) {
  const url = new URL(request.url);
  const failureFromQuery = url.searchParams.get("failure") === "1";
  const manifest = url.searchParams.get("manifest") ?? undefined;
  const mockProfile = url.searchParams.get("mockProfile") ?? undefined;

  let failureFromBody = false;
  let manifestFromBody: string | undefined;
  let mockProfileFromBody: string | undefined;

  if (request.headers.get("content-type")?.includes("application/json")) {
    const body = (await request.json().catch(() => ({}))) as {
      failure?: boolean;
      manifest?: string;
      mockProfile?: string;
    };
    failureFromBody = body.failure === true;
    manifestFromBody = body.manifest;
    mockProfileFromBody = body.mockProfile;
  }

  const failureDemo =
    process.env.NODE_ENV !== "production" &&
    (failureFromQuery || failureFromBody);

  try {
    const payload = await executeDemoPipeline({
      failureDemo,
      manifest: manifest ?? manifestFromBody,
      mockProfile: mockProfile ?? mockProfileFromBody,
    });
    return NextResponse.json(payload);
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
