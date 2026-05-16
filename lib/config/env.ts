import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .optional()
    .default("development"),
  NEXT_PUBLIC_APP_URL: z.string().url().optional(),
  NEXT_PUBLIC_SUPABASE_URL: z.string().url().optional(),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z.string().min(1).optional(),
  SUPABASE_SERVICE_ROLE_KEY: z.string().min(1).optional(),
  BIFROST_BASE_URL: z.string().url().optional(),
  BIFROST_API_KEY: z.string().min(1).optional(),
  QDRANT_URL: z.string().url().optional(),
  QDRANT_API_KEY: z.string().min(1).optional(),
  N8N_BASE_URL: z.string().url().optional(),
  N8N_WEBHOOK_PATH: z.string().min(1).optional(),
  SCOUT_LOG_LEVEL: z.enum(["debug", "info", "warn", "error"]).optional(),
  MOCK_PROFILE: z
    .enum(["stable", "mock-stable", "chaos", "mock-chaos"])
    .optional(),
});

export type AppEnv = z.infer<typeof envSchema>;

let cached: AppEnv | null = null;

/** Parsed process.env; optional fields absent → mock adapters in factory. */
export function getEnv(): AppEnv {
  if (cached) {
    return cached;
  }
  cached = envSchema.parse(process.env);
  return cached;
}

export function hasRealSupabase(env: AppEnv = getEnv()): boolean {
  return Boolean(
    env.NEXT_PUBLIC_SUPABASE_URL &&
      env.NEXT_PUBLIC_SUPABASE_ANON_KEY &&
      env.SUPABASE_SERVICE_ROLE_KEY
  );
}

export function hasRealQdrant(env: AppEnv = getEnv()): boolean {
  return Boolean(env.QDRANT_URL);
}

export function hasRealN8n(env: AppEnv = getEnv()): boolean {
  return Boolean(env.N8N_BASE_URL);
}

export function hasRealBifrost(env: AppEnv = getEnv()): boolean {
  return Boolean(env.BIFROST_BASE_URL && env.BIFROST_API_KEY);
}
