export const CONSENT_VERSION = 1;
export const CONSENT_COOKIE_NAME = "clykur_consent";
export const CONSENT_STORAGE_KEY = "clykur_consent_v1";
export const CONSENT_MAX_AGE_SECONDS = 60 * 60 * 24 * 180; // 180 days

export const CONSENT_UPDATED_EVENT = "clykur:consent-updated";
export const OPEN_PRIVACY_PREFERENCES_EVENT = "clykur:open-privacy-preferences";

export type ConsentStatus = "accepted" | "rejected" | "custom";

export type ConsentRecord = {
  version: number;
  status: ConsentStatus;
  necessary: true;
  analytics: boolean;
  updatedAt: string;
};

export type AnalyticsProviderInfo = {
  id: "ga4" | "clarity" | "posthog";
  name: string;
  purpose: string;
  configured: boolean;
};

export function createConsentRecord(
  analytics: boolean,
  status?: ConsentStatus,
): ConsentRecord {
  const resolvedStatus: ConsentStatus =
    status ?? (analytics ? "accepted" : "rejected");
  return {
    version: CONSENT_VERSION,
    status: resolvedStatus,
    necessary: true,
    analytics: Boolean(analytics),
    updatedAt: new Date().toISOString(),
  };
}

/**
 * Strictly validates a serialized consent string.
 * Any missing, malformed, stale-version, or non-boolean value fails closed (returns null).
 */
export function parseConsent(raw: string | null | undefined): ConsentRecord | null {
  if (!raw || typeof raw !== "string") return null;
  try {
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return null;
    }
    const obj = parsed as Record<string, unknown>;
    if (obj.version !== CONSENT_VERSION) return null;
    if (typeof obj.analytics !== "boolean") return null;
    if (obj.necessary !== true) return null;
    if (
      obj.status !== "accepted" &&
      obj.status !== "rejected" &&
      obj.status !== "custom"
    ) {
      return null;
    }
    if (typeof obj.updatedAt !== "string" || obj.updatedAt.length === 0) {
      return null;
    }
    return {
      version: CONSENT_VERSION,
      status: obj.status,
      necessary: true,
      analytics: obj.analytics,
      updatedAt: obj.updatedAt,
    };
  } catch {
    return null;
  }
}

export function serializeConsent(record: ConsentRecord): string {
  return JSON.stringify(record);
}

/**
 * Single source of truth for non-essential analytics gating.
 * Returns true ONLY for an explicit, current-version opt-in record.
 * Never treats unset, browsing, malformed, stale, or rejected state as consent.
 */
export function shouldLoadAnalytics(
  record: ConsentRecord | null | undefined,
): boolean {
  if (!record) return false;
  return (
    record.version === CONSENT_VERSION &&
    record.necessary === true &&
    record.analytics === true
  );
}

export function buildConsentCookieString(
  record: ConsentRecord,
  isHttps: boolean,
): string {
  const encoded = encodeURIComponent(serializeConsent(record));
  const parts = [
    `${CONSENT_COOKIE_NAME}=${encoded}`,
    `Max-Age=${CONSENT_MAX_AGE_SECONDS}`,
    "Path=/",
    "SameSite=Lax",
  ];
  if (isHttps) parts.push("Secure");
  return parts.join("; ");
}

export function readConsentCookieValue(cookieHeader: string): string | null {
  if (!cookieHeader) return null;
  const pairs = cookieHeader.split(";");
  for (const pair of pairs) {
    const idx = pair.indexOf("=");
    if (idx === -1) continue;
    const key = pair.slice(0, idx).trim();
    if (key === CONSENT_COOKIE_NAME) {
      const value = pair.slice(idx + 1).trim();
      try {
        return decodeURIComponent(value);
      } catch {
        return null;
      }
    }
  }
  return null;
}

export function getConfiguredAnalyticsProviders(env?: {
  gaId?: string;
  clarityId?: string;
  posthogKey?: string;
}): AnalyticsProviderInfo[] {
  const gaId = env?.gaId ?? process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  const clarityId = env?.clarityId ?? process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID;
  const posthogKey = env?.posthogKey ?? process.env.NEXT_PUBLIC_POSTHOG_KEY;

  return [
    {
      id: "ga4",
      name: "Google Analytics 4",
      purpose: "Aggregated page-view and traffic measurement (ad signals off).",
      configured: Boolean(gaId?.trim()),
    },
    {
      id: "clarity",
      name: "Microsoft Clarity",
      purpose: "Interaction heatmaps and usability diagnostics.",
      configured: Boolean(clarityId?.trim()),
    },
    {
      id: "posthog",
      name: "PostHog",
      purpose: "Product event analytics (session recording and autocapture off).",
      configured: Boolean(posthogKey?.trim()),
    },
  ];
}

export function readConsentFromBrowser(): ConsentRecord | null {
  if (typeof window === "undefined") return null;

  try {
    const fromStorage = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    const parsedStorage = parseConsent(fromStorage);
    if (parsedStorage) return parsedStorage;
  } catch {
    // Ignore storage access errors (private browsing, disabled storage).
  }

  try {
    const rawCookie = readConsentCookieValue(document.cookie);
    return parseConsent(rawCookie);
  } catch {
    return null;
  }
}

export function writeConsentToBrowser(record: ConsentRecord): void {
  if (typeof window === "undefined") return;

  const serialized = serializeConsent(record);
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, serialized);
  } catch {
    // Ignore storage access errors.
  }

  try {
    const isHttps = window.location.protocol === "https:";
    document.cookie = buildConsentCookieString(record, isHttps);
  } catch {
    // Ignore cookie write errors.
  }

  if (!record.analytics) {
    clearAnalyticsCookies();
  }

  window.dispatchEvent(
    new CustomEvent<ConsentRecord>(CONSENT_UPDATED_EVENT, { detail: record }),
  );
}

export function openPrivacyPreferences(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(OPEN_PRIVACY_PREFERENCES_EVENT));
}

const ANALYTICS_COOKIE_PREFIXES = [
  "_ga",
  "_gid",
  "_gat",
  "_clck",
  "_clsk",
  "CLID",
  "ANONCHK",
  "MR",
  "MUID",
  "SM",
  "ph_",
];

export function clearAnalyticsCookies(): void {
  if (typeof document === "undefined" || typeof window === "undefined") return;
  const hostname = window.location.hostname;
  const domains = [hostname, hostname.startsWith(".") ? hostname : `.${hostname}`];

  const parts = hostname.split(".");
  if (parts.length > 2) {
    domains.push(`.${parts.slice(-2).join(".")}`);
  }

  const cookies = document.cookie.split(";");
  for (const cookie of cookies) {
    const eqIndex = cookie.indexOf("=");
    const name = (eqIndex === -1 ? cookie : cookie.slice(0, eqIndex)).trim();
    if (!name) continue;
    const isAnalytics = ANALYTICS_COOKIE_PREFIXES.some(
      (prefix) => name === prefix || name.startsWith(prefix),
    );
    if (!isAnalytics) continue;

    document.cookie = `${name}=; Max-Age=0; Path=/; SameSite=Lax`;
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; Path=/; Domain=${domain}; SameSite=Lax`;
    }
  }
}

export function isValidGaId(id: string | undefined): id is string {
  return Boolean(id && /^G-[A-Z0-9]{4,20}$/.test(id.trim()));
}

export function isValidClarityId(id: string | undefined): id is string {
  return Boolean(id && /^[a-zA-Z0-9]{6,24}$/.test(id.trim()));
}

export function isValidPosthogKey(key: string | undefined): key is string {
  return Boolean(key && /^phc_[a-zA-Z0-9_-]{12,120}$/.test(key.trim()));
}

export function isValidPosthogHost(host: string | undefined): string {
  const fallback = "https://us.i.posthog.com";
  if (!host) return fallback;
  try {
    const parsed = new URL(host.trim());
    if (parsed.protocol !== "https:") return fallback;
    if (
      parsed.hostname.endsWith(".posthog.com") ||
      parsed.hostname === "posthog.com"
    ) {
      return parsed.origin;
    }
    return fallback;
  } catch {
    return fallback;
  }
}
