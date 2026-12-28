import type { Breadcrumb, ErrorEvent } from "@sentry/nextjs";

const SENSITIVE_KEY_PATTERN =
  /(email|phone|mobile|full_?name|first_?name|last_?name|password|passwd|secret|token|authorization|cookie|set-cookie|resume|file|cover_?note|message|prompt|question|content|api[-_]?key|turnstile|x-chat-session|x-forwarded-for|x-real-ip|cf-connecting-ip|remote_addr|ip_?address|linkedin|portfolio)/i;

const SENSITIVE_HEADERS = new Set([
  "authorization",
  "proxy-authorization",
  "cookie",
  "set-cookie",
  "x-api-key",
  "x-auth-token",
  "x-chat-session",
  "x-forwarded-for",
  "x-real-ip",
  "cf-connecting-ip",
  "true-client-ip",
  "forwarded",
  "referer",
  "origin",
]);

const EMAIL_PATTERN = /[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}/g;
const BEARER_PATTERN = /\bBearer\s+[A-Za-z0-9\-._~+/]+=*/gi;
const API_KEY_PATTERN =
  /\b(sk-[A-Za-z0-9]{16,}|AIza[A-Za-z0-9_-]{20,}|re_[A-Za-z0-9_]{16,}|phc_[A-Za-z0-9]{16,})\b/g;

export function scrubSensitiveString(value: string): string {
  return value
    .replace(EMAIL_PATTERN, "[redacted-email]")
    .replace(BEARER_PATTERN, "Bearer [redacted]")
    .replace(API_KEY_PATTERN, "[redacted-key]");
}

function stripUrlQuery(url: string): string {
  const queryIndex = url.indexOf("?");
  const hashIndex = url.indexOf("#");
  let end = url.length;
  if (queryIndex !== -1 && queryIndex < end) end = queryIndex;
  if (hashIndex !== -1 && hashIndex < end) end = hashIndex;
  return scrubSensitiveString(url.slice(0, end));
}

export function scrubSensitiveHeaders(
  headers: Record<string, string> | undefined,
): Record<string, string> | undefined {
  if (!headers) return undefined;
  const cleaned: Record<string, string> = {};
  for (const [key, value] of Object.entries(headers)) {
    const lower = key.toLowerCase();
    if (SENSITIVE_HEADERS.has(lower) || SENSITIVE_KEY_PATTERN.test(lower)) {
      cleaned[key] = "[redacted]";
    } else if (typeof value === "string") {
      cleaned[key] = scrubSensitiveString(value);
    }
  }
  return cleaned;
}

export function scrubSensitiveValue(
  value: unknown,
  depth = 0,
): unknown {
  if (depth > 5) return "[truncated]";
  if (typeof value === "string") return scrubSensitiveString(value);
  if (
    value === null ||
    value === undefined ||
    typeof value === "number" ||
    typeof value === "boolean"
  ) {
    return value;
  }
  if (Array.isArray(value)) {
    return value.slice(0, 20).map((item) => scrubSensitiveValue(item, depth + 1));
  }
  if (typeof value === "object") {
    const result: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (SENSITIVE_KEY_PATTERN.test(k)) {
        result[k] = "[redacted]";
      } else {
        result[k] = scrubSensitiveValue(v, depth + 1);
      }
    }
    return result;
  }
  return "[redacted]";
}

export function sanitizeSentryBreadcrumb(
  breadcrumb: Breadcrumb,
): Breadcrumb | null {
  // Never capture raw keystrokes/form field values or console output that may hold PII/chat text.
  if (breadcrumb.category === "ui.input" || breadcrumb.category === "console") {
    return null;
  }

  const next: Breadcrumb = { ...breadcrumb };

  if (typeof next.message === "string") {
    next.message = scrubSensitiveString(next.message);
  }

  if (next.data && typeof next.data === "object") {
    const cleanedData: Record<string, unknown> = {};
    for (const [key, val] of Object.entries(next.data)) {
      if (key === "url" && typeof val === "string") {
        cleanedData[key] = stripUrlQuery(val);
      } else if (key === "from" || key === "to") {
        cleanedData[key] = typeof val === "string" ? stripUrlQuery(val) : val;
      } else if (SENSITIVE_KEY_PATTERN.test(key) || key === "value" || key === "input") {
        cleanedData[key] = "[redacted]";
      } else {
        cleanedData[key] = scrubSensitiveValue(val);
      }
    }
    next.data = cleanedData;
  }

  return next;
}

export function sanitizeSentryEvent(event: ErrorEvent): ErrorEvent {
  // Never retain user identity or IP address fields.
  delete event.user;

  if (event.message) {
    event.message = scrubSensitiveString(event.message);
  }

  if (event.request) {
    delete event.request.cookies;
    delete event.request.data;
    delete event.request.query_string;

    if (typeof event.request.url === "string") {
      event.request.url = stripUrlQuery(event.request.url);
    }

    if (event.request.headers && typeof event.request.headers === "object") {
      event.request.headers = scrubSensitiveHeaders(
        event.request.headers as Record<string, string>,
      );
    }

    if (event.request.env) {
      delete event.request.env;
    }
  }

  if (event.exception?.values) {
    event.exception.values = event.exception.values.map((ex) => ({
      ...ex,
      value: typeof ex.value === "string" ? scrubSensitiveString(ex.value) : ex.value,
    }));
  }

  if (event.extra) {
    event.extra = scrubSensitiveValue(event.extra) as Record<string, unknown>;
  }

  if (event.contexts) {
    event.contexts = scrubSensitiveValue(event.contexts) as typeof event.contexts;
  }

  if (event.breadcrumbs) {
    event.breadcrumbs = event.breadcrumbs
      .map((b) => sanitizeSentryBreadcrumb(b))
      .filter((b): b is Breadcrumb => b !== null);
  }

  return event;
}
