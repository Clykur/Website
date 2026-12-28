import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import {
  PayloadTooLargeError,
  readJsonWithLimit,
} from "../lib/security/api-request-limits";
import { isAllowedChatOrigin } from "../lib/security/chat-guard";
import { getChatClientKey } from "../lib/ai/chat-rate-limit";
import { getRoleBySlug } from "../lib/careers-roles";
import { getProductionConfigIssues } from "../lib/env";

let passed = 0;
async function test(name: string, fn: () => void | Promise<void>) {
  await fn();
  passed += 1;
  console.log(`PASS ${name}`);
}

const repoRoot = path.resolve(__dirname, "..");

function makeMockRequest(opts: {
  headers?: Record<string, string>;
  body?: ReadableStream<Uint8Array> | null;
}): Request {
  const headerMap = new Map<string, string>();
  for (const [k, v] of Object.entries(opts.headers ?? {})) {
    headerMap.set(k.toLowerCase(), v);
  }
  return {
    headers: {
      get: (name: string) => headerMap.get(name.toLowerCase()) ?? null,
    },
    body: opts.body ?? null,
  } as unknown as Request;
}

function streamFromChunks(chunks: string[]): ReadableStream<Uint8Array> {
  const encoder = new TextEncoder();
  return new ReadableStream<Uint8Array>({
    start(controller) {
      for (const chunk of chunks) {
        controller.enqueue(encoder.encode(chunk));
      }
      controller.close();
    },
  });
}

async function main() {
  // 1. Chunked body limit tests (no Content-Length header)
  await test("readJsonWithLimit accepts valid JSON within byte cap", async () => {
    const req = makeMockRequest({
      headers: { "content-type": "application/json" },
      body: streamFromChunks(['{"hello":', '"world"}']),
    });
    const parsed = await readJsonWithLimit(req, 1024);
    assert.deepEqual(parsed, { hello: "world" });
  });

  await test("readJsonWithLimit blocks oversized chunked stream without Content-Length", async () => {
    const req = makeMockRequest({
      headers: { "content-type": "application/json" },
      body: streamFromChunks(["x".repeat(600), "y".repeat(600)]),
    });
    assert.equal(req.headers.get("content-length"), null);
    await assert.rejects(() => readJsonWithLimit(req, 1000), PayloadTooLargeError);
  });

  // 2. Chat origin tests (in production mode)
  await test("isAllowedChatOrigin fails closed in prod with missing domain & rejects localhost", () => {
    const mutableEnv = process.env as Record<string, string | undefined>;
    const prevNodeEnv = mutableEnv.NODE_ENV;
    const prevDomain = mutableEnv.NEXT_PUBLIC_DOMAIN;
    const prevSiteUrl = mutableEnv.NEXT_PUBLIC_SITE_URL;
    try {
      assert.equal(
        process.env.NODE_ENV,
        "production",
        "Run with NODE_ENV=production",
      );
      delete mutableEnv.NEXT_PUBLIC_DOMAIN;
      delete mutableEnv.NEXT_PUBLIC_SITE_URL;

      // Missing domain -> fail closed
      assert.equal(
        isAllowedChatOrigin(
          makeMockRequest({ headers: { origin: "https://clykur.com" } }),
        ),
        false,
      );

      mutableEnv.NEXT_PUBLIC_DOMAIN = "clykur.com";

      // Valid HTTPS production origin (apex & www)
      assert.equal(
        isAllowedChatOrigin(
          makeMockRequest({ headers: { origin: "https://clykur.com" } }),
        ),
        true,
      );
      assert.equal(
        isAllowedChatOrigin(
          makeMockRequest({ headers: { origin: "https://www.clykur.com" } }),
        ),
        true,
      );

      // Reject localhost in production
      assert.equal(
        isAllowedChatOrigin(
          makeMockRequest({ headers: { origin: "http://localhost:3000" } }),
        ),
        false,
      );

      // Reject HTTP downgrade in production
      assert.equal(
        isAllowedChatOrigin(
          makeMockRequest({ headers: { origin: "http://clykur.com" } }),
        ),
        false,
      );

      // Reject foreign origin
      assert.equal(
        isAllowedChatOrigin(
          makeMockRequest({ headers: { origin: "https://evil.example" } }),
        ),
        false,
      );

      // Reject missing Origin + Referer in production
      assert.equal(isAllowedChatOrigin(makeMockRequest({})), false);
    } finally {
      mutableEnv.NODE_ENV = prevNodeEnv;
      if (prevDomain === undefined) delete mutableEnv.NEXT_PUBLIC_DOMAIN;
      else mutableEnv.NEXT_PUBLIC_DOMAIN = prevDomain;
      if (prevSiteUrl === undefined) delete mutableEnv.NEXT_PUBLIC_SITE_URL;
      else mutableEnv.NEXT_PUBLIC_SITE_URL = prevSiteUrl;
    }
  });

  // 3. Env validation helper tests (never leaks secret values)
  await test("getProductionConfigIssues flags unpaired/missing config without printing secret values", () => {
    const secretVal = "SUPER_SECRET_DO_NOT_LOG_12345";
    const issues = getProductionConfigIssues({
      NODE_ENV: "production",
      UPSTASH_REDIS_REST_URL: "https://upstash.example",
      TURNSTILE_SECRET_KEY: secretVal,
      CHAT_REQUIRE_TURNSTILE: "1",
    });
    assert.ok(issues.some((i) => i.includes("UPSTASH_REDIS_REST_URL")));
    assert.ok(issues.some((i) => i.includes("NEXT_PUBLIC_TURNSTILE_SITE_KEY")));
    assert.ok(issues.some((i) => i.includes("CHAT_REQUIRE_TURNSTILE=1")));
    assert.ok(issues.some((i) => i.includes("GOOGLE_GENERATIVE_AI_API_KEY")));
    assert.ok(issues.every((i) => !i.includes(secretVal)));
  });

  // 4. Dead routes removed & no service-role key in client components
  await test("dead /api/email routes and middleware.ts are removed", () => {
    assert.equal(
      fs.existsSync(path.join(repoRoot, "app/api/email/route.ts")),
      false,
    );
    assert.equal(
      fs.existsSync(path.join(repoRoot, "app/api/email/[id]/route.ts")),
      false,
    );
    assert.equal(fs.existsSync(path.join(repoRoot, "middleware.ts")), false);
    assert.equal(fs.existsSync(path.join(repoRoot, "proxy.ts")), true);
  });

  await test("SUPABASE_SERVICE_ROLE_KEY is never referenced in client components", () => {
    const scanDirs = ["app", "components", "hooks"];
    const offending: string[] = [];
    function walk(dir: string) {
      if (!fs.existsSync(dir)) return;
      for (const entry of fs.readdirSync(dir)) {
        const full = path.join(dir, entry);
        if (fs.statSync(full).isDirectory()) {
          walk(full);
        } else if (/\.(ts|tsx)$/.test(full)) {
          const src = fs.readFileSync(full, "utf8");
          if (
            /["']use client["']/.test(src) &&
            src.includes("SUPABASE_SERVICE_ROLE_KEY")
          ) {
            offending.push(full);
          }
        }
      }
    }
    scanDirs.forEach((d) => walk(path.join(repoRoot, d)));
    assert.deepEqual(offending, []);
  });

  await test("getChatClientKey ignores rotating x-chat-session header for IP rate limits", () => {
    const req1 = makeMockRequest({
      headers: {
        "x-forwarded-for": "203.0.113.10",
        "x-chat-session": "attacker_session_11111111",
      },
    });
    const req2 = makeMockRequest({
      headers: {
        "x-forwarded-for": "203.0.113.10",
        "x-chat-session": "attacker_session_22222222",
      },
    });
    assert.equal(getChatClientKey(req1), "ip:203.0.113.10");
    assert.equal(getChatClientKey(req2), "ip:203.0.113.10");
  });

  await test("submitApplication enforces open role allowlist (ROLES = [])", () => {
    assert.equal(getRoleBySlug("fake-injected-role-abc"), undefined);
    const src = fs.readFileSync(
      path.join(repoRoot, "lib/careers/apply-actions.ts"),
      "utf8",
    );
    assert.match(src, /getRoleBySlug\(data\.role_slug\)/);
  });

  await test("email-service.ts HTML-escapes dynamic fields and strips subject newlines", () => {
    const src = fs.readFileSync(
      path.join(repoRoot, "lib/services/email-service.ts"),
      "utf8",
    );
    assert.match(src, /escapeHtml\(name\)/);
    assert.match(src, /escapeHtml\(roleTitle\)/);
    assert.match(src, /escapeHtml\(jobId\)/);
    assert.match(src, /stripHeaderNewlines\(/);
  });

  await test("chat-widget.tsx enforces safe markdown link protocols (no // or javascript:)", () => {
    const src = fs.readFileSync(
      path.join(repoRoot, "components/ui/chat-widget.tsx"),
      "utf8",
    );
    assert.match(src, /!safeHref\.startsWith\("\/\/"\)/);
    assert.match(src, /mailto:/);
  });

  await test("turnstile.ts enforces fetch timeout and production hostname check", () => {
    const src = fs.readFileSync(
      path.join(repoRoot, "lib/security/turnstile.ts"),
      "utf8",
    );
    assert.match(src, /AbortSignal\.timeout\(/);
    assert.match(src, /outcome\.hostname/);
  });

  await test("next.config.js gates unsafe-eval to non-production CSP only", () => {
    const src = fs.readFileSync(
      path.join(repoRoot, "next.config.js"),
      "utf8",
    );
    assert.match(src, /process\.env\.NODE_ENV\s*!==\s*"production"\s*\?\s*" 'unsafe-eval'"/);
  });

  await test("app/api/contact/route.ts enforces Origin/Referer and HTTPS in production", () => {
    const src = fs.readFileSync(
      path.join(repoRoot, "app/api/contact/route.ts"),
      "utf8",
    );
    assert.match(src, /parsed\.protocol\s*!==\s*"https:"/);
    assert.match(src, /if \(referer\) return checkUrl\(referer\);/);
  });

  await test("app/api/chat/route.ts fails closed when optional Turnstile token fails", () => {
    const src = fs.readFileSync(
      path.join(repoRoot, "app/api/chat/route.ts"),
      "utf8",
    );
    assert.match(src, /const ok = await verifyTurnstileToken\(parsed\.turnstileToken\);/);
    assert.match(src, /if \(!ok\)/);
  });

  await test("keepalive cron route fails closed with timingSafeEqual and no-store", () => {
    const src = fs.readFileSync(
      path.join(repoRoot, "app/api/cron/keepalive/route.ts"),
      "utf8",
    );
    assert.match(src, /crypto\.timingSafeEqual/);
    assert.match(src, /CRON_SECRET/);
    assert.match(src, /status: 503/);
    assert.match(src, /status: 401/);
    assert.match(src, /"Cache-Control": "no-store"/);
  });

  console.log(`\nALL ${passed} TECH & SECURITY TESTS PASSED`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
