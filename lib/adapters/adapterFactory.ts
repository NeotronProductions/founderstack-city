import { getEnv, hasRealBifrost, hasRealN8n, hasRealQdrant, hasRealSupabase } from "../config/env";
import type { AdapterBag } from "./types";
import { createMockAdapters, type MockAdapterOptions } from "./mocks";
import { mockProfileFromEnv } from "./mocks/mockProfile";

/**
 * Returns mock adapters when credentials/URLs are absent (L3 weekend default).
 * L4: branch to real SDK clients here; return types must match AdapterBag.
 */
export function createAdapters(options?: MockAdapterOptions): AdapterBag {
  const env = getEnv();

  if (
    hasRealSupabase(env) ||
    hasRealBifrost(env) ||
    hasRealQdrant(env) ||
    hasRealN8n(env)
  ) {
    // TODO L4: instantiate Supabase/Bifrost/Qdrant/n8n clients from env
    if (env.SCOUT_LOG_LEVEL === "debug") {
      console.debug(
        "[adapterFactory] partial real env detected — still using mocks until L4 wiring"
      );
    }
  }

  return createMockAdapters({
    ...options,
    profile: options?.profile ?? mockProfileFromEnv(),
  });
}
