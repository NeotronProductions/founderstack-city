export type MockProfile = "stable" | "mock-stable" | "chaos" | "mock-chaos";

export function normalizeMockProfile(
  value: string | undefined
): "stable" | "chaos" {
  if (value === "chaos" || value === "mock-chaos") {
    return "chaos";
  }
  return "stable";
}

export function mockProfileFromEnv(): "stable" | "chaos" {
  return normalizeMockProfile(process.env.MOCK_PROFILE);
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/** SQ3 preview: optional latency + rare transient error, same AdapterBag surface. */
export async function withMockProfile<T>(
  profile: "stable" | "chaos",
  label: string,
  fn: () => Promise<T>
): Promise<T> {
  if (profile === "stable") {
    return fn();
  }

  await sleep(40 + Math.floor(Math.random() * 40));

  if (label === "bifrost:ingest" && Math.random() < 0.12) {
    throw new Error("mock-chaos: transient gateway error (retry in L4)");
  }

  return fn();
}
