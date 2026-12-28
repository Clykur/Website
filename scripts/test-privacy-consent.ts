import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import type { Breadcrumb, ErrorEvent } from "@sentry/nextjs";
import {
  CONSENT_VERSION,
  buildConsentCookieString,
  createConsentRecord,
  isValidClarityId,
  isValidGaId,
  isValidPosthogHost,
  isValidPosthogKey,
  parseConsent,
  readConsentCookieValue,
  serializeConsent,
  shouldLoadAnalytics,
} from "../lib/privacy/consent";
import {
  sanitizeSentryBreadcrumb,
  sanitizeSentryEvent,
} from "../lib/security/sentry-privacy";

let passed = 0;
function test(name: string, fn: () => void) {
  fn();
  passed += 1;
  console.log(`PASS ${name}`);
}

const repoRoot = path.resolve(__dirname, "..");

// 1. Consent gating (fail-closed) tests
test("shouldLoadAnalytics returns false for null/undefined/unset", () => {
  assert.equal(shouldLoadAnalytics(null), false);
  assert.equal(shouldLoadAnalytics(undefined), false);
});

test("shouldLoadAnalytics returns false when rejected", () => {
  const rejected = createConsentRecord(false, "rejected");
  assert.equal(shouldLoadAnalytics(rejected), false);
});

test("shouldLoadAnalytics returns false for stale consent version", () => {
  const stale = {
    version: CONSENT_VERSION - 1,
    status: "accepted" as const,
    necessary: true as const,
    analytics: true,
    updatedAt: "2026-01-01T00:00:00.000Z",
  };
  assert.equal(shouldLoadAnalytics(stale), false);
});

test("shouldLoadAnalytics returns true ONLY for explicit current-version opt-in", () => {
  const accepted = createConsentRecord(true, "accepted");
  const customOn = createConsentRecord(true, "custom");
  const customOff = createConsentRecord(false, "custom");
  assert.equal(shouldLoadAnalytics(accepted), true);
  assert.equal(shouldLoadAnalytics(customOn), true);
  assert.equal(shouldLoadAnalytics(customOff), false);
});

test("parseConsent fails closed on malformed or spoofed values", () => {
  assert.equal(parseConsent(null), null);
  assert.equal(parseConsent(""), null);
  assert.equal(parseConsent("{bad json"), null);
  assert.equal(parseConsent("true"), null);
  assert.equal(
    parseConsent(
      JSON.stringify({
        version: CONSENT_VERSION,
        status: "accepted",
        necessary: true,
        analytics: "true", // string instead of boolean
        updatedAt: "2026-12-28T00:00:00.000Z",
      }),
    ),
    null,
  );
  assert.equal(
    parseConsent(
      JSON.stringify({
        version: 999,
        status: "accepted",
        necessary: true,
        analytics: true,
        updatedAt: "2026-12-28T00:00:00.000Z",
      }),
    ),
    null,
  );
});

test("consent serializes and round-trips through cookie helper", () => {
  const rec = createConsentRecord(false, "rejected");
  const parsed = parseConsent(serializeConsent(rec));
  assert.deepEqual(parsed, rec);

  const cookieStr = buildConsentCookieString(rec, true);
  assert.match(cookieStr, /SameSite=Lax/);
  assert.match(cookieStr, /Secure/);
  assert.match(cookieStr, /Max-Age=/);

  const rawVal = readConsentCookieValue(`other=1; ${cookieStr.split(";")[0]}`);
  assert.deepEqual(parseConsent(rawVal), rec);
});

test("provider ID validators reject unsafe/malformed values", () => {
  assert.equal(isValidGaId("G-ABC12345"), true);
  assert.equal(isValidGaId("G-ABC';alert(1)//"), false);
  assert.equal(isValidClarityId("abc123def456"), true);
  assert.equal(isValidClarityId("bad-id!"), false);
  assert.equal(isValidPosthogKey("phc_abcdefghijklmnop123"), true);
  assert.equal(isValidPosthogKey("evil'key"), false);
  assert.equal(
    isValidPosthogHost("https://eu.i.posthog.com/path"),
    "https://eu.i.posthog.com",
  );
  assert.equal(
    isValidPosthogHost("https://evil.example.com"),
    "https://us.i.posthog.com",
  );
});

// 2. SiteAnalytics static guard — ensures zero auto-init triggers exist
test("SiteAnalytics has no idle/scroll/interaction auto-activation", () => {
  const src = fs.readFileSync(
    path.join(repoRoot, "components/analytics/site-analytics.tsx"),
    "utf8",
  );
  assert.equal(src.includes("requestIdleCallback"), false);
  assert.equal(src.includes("setTimeout(activate"), false);
  assert.equal(src.includes('"pointerdown"'), false);
  assert.equal(src.includes('"touchstart"'), false);
  assert.equal(src.includes('"scroll"'), false);
  assert.equal(src.includes('"keydown"'), false);
  assert.match(src, /if \(!analyticsAllowed\) return null;/);
  assert.match(src, /disable_session_recording:\s*true/);
  assert.match(src, /autocapture:\s*false/);
  assert.match(src, /allow_google_signals:\s*false/);
});

// 3. Sentry config hardening guards
for (const cfgFile of [
  "instrumentation-client.ts",
  "sentry.server.config.ts",
  "sentry.edge.config.ts",
]) {
  test(`${cfgFile} disables PII, replay, logs, and caps traces at 0.1`, () => {
    const src = fs.readFileSync(path.join(repoRoot, cfgFile), "utf8");
    assert.match(src, /sendDefaultPii:\s*false/);
    assert.match(src, /tracesSampleRate:\s*0\.1\b/);
    assert.match(src, /enableLogs:\s*false/);
    assert.equal(src.includes("replayIntegration"), false);
    assert.match(src, /beforeSend:\s*sanitizeSentryEvent/);
    assert.match(src, /beforeBreadcrumb:\s*sanitizeSentryBreadcrumb/);
  });
}

// 4. Sentry scrubber runtime tests
test("sanitizeSentryEvent strips user, cookies, body, query, sensitive headers, emails, and keys", () => {
  const dirty = {
    type: undefined,
    message: "Failed sending to alice@example.com with Bearer secretToken12345",
    user: { id: "u1", email: "alice@example.com", ip_address: "203.0.113.9" },
    request: {
      url: "https://clykur.com/contact?email=alice@example.com",
      query_string: "email=alice@example.com",
      cookies: { session: "secret" },
      data: { message: "Private brief" },
      headers: {
        authorization: "Bearer abcdef",
        cookie: "session=xyz",
        "x-chat-session": "sess_12345678",
        "x-forwarded-for": "203.0.113.9",
        accept: "application/json",
      },
    },
    exception: {
      values: [
        {
          type: "Error",
          value: "Dup error for bob@corp.io token phc_secretkey1234567890",
        },
      ],
    },
    extra: {
      cover_note: "my resume note",
      resume_path: "role/123/resume.pdf",
      safeField: "ok",
    },
  } as unknown as ErrorEvent;

  const clean = sanitizeSentryEvent(dirty);
  assert.equal(clean.user, undefined);
  assert.equal(clean.request?.cookies, undefined);
  assert.equal(clean.request?.data, undefined);
  assert.equal(clean.request?.query_string, undefined);
  assert.equal(clean.request?.url, "https://clykur.com/contact");
  assert.equal(clean.request?.headers?.authorization, "[redacted]");
  assert.equal(clean.request?.headers?.cookie, "[redacted]");
  assert.equal(clean.request?.headers?.["x-chat-session"], "[redacted]");
  assert.equal(clean.request?.headers?.["x-forwarded-for"], "[redacted]");
  assert.equal(clean.request?.headers?.accept, "application/json");
  assert.equal(clean.message?.includes("alice@example.com"), false);
  assert.equal(clean.message?.includes("secretToken12345"), false);
  assert.equal(clean.exception?.values?.[0]?.value?.includes("bob@corp.io"), false);
  assert.equal(clean.extra?.cover_note, "[redacted]");
  assert.equal(clean.extra?.resume_path, "[redacted]");
  assert.equal(clean.extra?.safeField, "ok");
});

test("sanitizeSentryBreadcrumb drops ui.input and console and redacts URL queries", () => {
  const inputCrumb: Breadcrumb = {
    category: "ui.input",
    message: "input#email[value]",
    data: { value: "alice@example.com" },
  };
  const consoleCrumb: Breadcrumb = {
    category: "console",
    message: "User typed secret message",
  };
  const navCrumb: Breadcrumb = {
    category: "navigation",
    data: {
      from: "https://clykur.com/contact?email=alice@example.com",
      to: "https://clykur.com/about#top",
    },
  };
  assert.equal(sanitizeSentryBreadcrumb(inputCrumb), null);
  assert.equal(sanitizeSentryBreadcrumb(consoleCrumb), null);
  const cleanedNav = sanitizeSentryBreadcrumb(navCrumb);
  assert.equal(cleanedNav?.data?.from, "https://clykur.com/contact");
  assert.equal(cleanedNav?.data?.to, "https://clykur.com/about");
});

console.log(`\nALL ${passed} PRIVACY & CONSENT TESTS PASSED`);
