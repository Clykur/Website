import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z
    .enum(["development", "test", "production"])
    .default("development"),
  NEXT_PUBLIC_DOMAIN: z.string().min(1, "NEXT_PUBLIC_DOMAIN is required"),
  DOMAIN: z.string().min(1).optional(),
  NEXT_PUBLIC_SITE_URL: z
    .string()
    .url("NEXT_PUBLIC_SITE_URL must be a valid URL")
    .optional(),
  NEXT_PUBLIC_ADMIN_EMAIL: z
    .string()
    .email("NEXT_PUBLIC_ADMIN_EMAIL must be a valid email")
    .optional(),

  // Supabase
  NEXT_PUBLIC_SUPABASE_URL: z
    .string()
    .url("NEXT_PUBLIC_SUPABASE_URL must be a valid URL"),
  NEXT_PUBLIC_SUPABASE_ANON_KEY: z
    .string()
    .min(1, "NEXT_PUBLIC_SUPABASE_ANON_KEY is required"),
  SUPABASE_SERVICE_ROLE_KEY: z
    .string()
    .min(1, "SUPABASE_SERVICE_ROLE_KEY is required"),
  RESUMES_BUCKET: z.string().min(1).optional(),

  // Resend
  RESEND_API_KEY: z.string().min(1, "RESEND_API_KEY is required"),

  // AI Assistant (Google Gemini)
  GOOGLE_GENERATIVE_AI_API_KEY: z.string().min(1).optional(),
  GOOGLE_GENERATIVE_AI_CHAT_MODEL: z.string().min(1).optional(),

  // Upstash Redis (paired)
  UPSTASH_REDIS_REST_URL: z
    .string()
    .url("UPSTASH_REDIS_REST_URL must be a valid URL")
    .optional(),
  UPSTASH_REDIS_REST_TOKEN: z.string().min(1).optional(),

  // Cloudflare Turnstile (paired)
  NEXT_PUBLIC_TURNSTILE_SITE_KEY: z.string().min(1).optional(),
  TURNSTILE_SECRET_KEY: z.string().min(1).optional(),
  CHAT_REQUIRE_TURNSTILE: z.enum(["0", "1"]).optional(),
  CHAT_REQUIRE_SAME_ORIGIN: z.enum(["0", "1"]).optional(),

  // Sentry / Cron
  CRON_SECRET: z.string().min(16).optional(),

  // Optional consent-gated analytics
  NEXT_PUBLIC_GA_MEASUREMENT_ID: z.string().min(1).optional(),
  NEXT_PUBLIC_CLARITY_PROJECT_ID: z.string().min(1).optional(),
  NEXT_PUBLIC_POSTHOG_KEY: z.string().min(1).optional(),
  NEXT_PUBLIC_POSTHOG_HOST: z
    .string()
    .url("NEXT_PUBLIC_POSTHOG_HOST must be a valid URL")
    .optional(),
});

/**
 * Checks paired/conditional configuration issues without ever logging secret values.
 * Returns human-readable variable names / issues only.
 */
export function getProductionConfigIssues(
  source: Record<string, string | undefined>,
): string[] {
  const issues: string[] = [];

  if (Boolean(source.UPSTASH_REDIS_REST_URL) !== Boolean(source.UPSTASH_REDIS_REST_TOKEN)) {
    issues.push(
      "UPSTASH_REDIS_REST_URL and UPSTASH_REDIS_REST_TOKEN must both be set together.",
    );
  }

  if (
    Boolean(source.NEXT_PUBLIC_TURNSTILE_SITE_KEY) !==
    Boolean(source.TURNSTILE_SECRET_KEY)
  ) {
    issues.push(
      "NEXT_PUBLIC_TURNSTILE_SITE_KEY and TURNSTILE_SECRET_KEY must both be set together.",
    );
  }

  if (
    source.CHAT_REQUIRE_TURNSTILE === "1" &&
    (!source.NEXT_PUBLIC_TURNSTILE_SITE_KEY || !source.TURNSTILE_SECRET_KEY)
  ) {
    issues.push(
      "CHAT_REQUIRE_TURNSTILE=1 requires both NEXT_PUBLIC_TURNSTILE_SITE_KEY and TURNSTILE_SECRET_KEY.",
    );
  }

  if (source.NODE_ENV === "production" && !source.NEXT_PUBLIC_DOMAIN && !source.DOMAIN) {
    issues.push("DOMAIN or NEXT_PUBLIC_DOMAIN must be set in production.");
  }

  if (source.NODE_ENV === "production" && !source.GOOGLE_GENERATIVE_AI_API_KEY) {
    issues.push(
      "GOOGLE_GENERATIVE_AI_API_KEY is missing (chatbot LLM responses will fail).",
    );
  }

  if (
    source.NODE_ENV === "production" &&
    (!source.UPSTASH_REDIS_REST_URL || !source.UPSTASH_REDIS_REST_TOKEN)
  ) {
    issues.push(
      "Upstash Redis env vars are missing (rate limiting falls back to per-instance memory).",
    );
  }

  return issues;
}

function validateEnv() {
  const parsed = envSchema.safeParse(process.env);
  if (!parsed.success) {
    const missingVars = parsed.error.issues.map((i) => i.path.join(".")).join(", ");
    console.error(`❌ Invalid environment variables: ${missingVars}`);
  }

  if (process.env.VERCEL === "1" || process.env.NODE_ENV === "production") {
    const issues = getProductionConfigIssues(process.env);
    if (issues.length > 0) {
      console.error(`⚠️ Production config warnings:\n- ${issues.join("\n- ")}`);
    }
  }

  return (parsed.success ? parsed.data : process.env) as unknown as z.infer<
    typeof envSchema
  >;
}

export const env = validateEnv();
