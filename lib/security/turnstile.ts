import { env } from "@/lib/env";

interface TurnstileResponse {
  success: boolean;
  "error-codes"?: string[];
  challenge_ts?: string;
  hostname?: string;
}

const TURNSTILE_TIMEOUT_MS = 5_000;

function getAllowedHostnames(): Set<string> {
  const hosts = new Set<string>();
  for (const raw of [
    process.env.NEXT_PUBLIC_DOMAIN,
    process.env.DOMAIN,
    process.env.NEXT_PUBLIC_SITE_URL,
  ]) {
    const trimmed = raw?.trim();
    if (!trimmed) continue;
    try {
      const parsed = /^https?:\/\//i.test(trimmed)
        ? new URL(trimmed)
        : new URL(`https://${trimmed}`);
      const h = parsed.hostname.toLowerCase();
      hosts.add(h);
      if (h.startsWith("www.")) hosts.add(h.slice(4));
      else hosts.add(`www.${h}`);
    } catch {
      // Ignore malformed env values
    }
  }
  return hosts;
}

export async function verifyTurnstileToken(token: string): Promise<boolean> {
  const secretKey = env.TURNSTILE_SECRET_KEY;
  if (!secretKey) {
    if (process.env.NODE_ENV === "development") {
      console.warn(
        "⚠️ Turnstile verification is disabled. TURNSTILE_SECRET_KEY is not set.",
      );
      return true;
    }
    // In production, if we require Turnstile but lack the key, we should fail closed.
    return false;
  }

  try {
    const formData = new URLSearchParams();
    formData.append("secret", secretKey);
    formData.append("response", token);

    const result = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        body: formData,
        method: "POST",
        signal: AbortSignal.timeout(TURNSTILE_TIMEOUT_MS),
      },
    );

    const outcome = (await result.json()) as TurnstileResponse;
    if (!outcome.success) {
      console.error("Turnstile verification failed:", outcome["error-codes"]);
      return false;
    }

    if (process.env.NODE_ENV === "production" && outcome.hostname) {
      const allowed = getAllowedHostnames();
      if (allowed.size > 0 && !allowed.has(outcome.hostname.toLowerCase())) {
        console.error(
          "Turnstile hostname mismatch:",
          outcome.hostname,
        );
        return false;
      }
    }

    return true;
  } catch (err) {
    console.error("Error verifying Turnstile token:", err);
    return false;
  }
}
