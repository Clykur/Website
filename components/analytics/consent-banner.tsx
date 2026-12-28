"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { X } from "lucide-react";
import {
  CONSENT_STORAGE_KEY,
  CONSENT_UPDATED_EVENT,
  type ConsentRecord,
  OPEN_PRIVACY_PREFERENCES_EVENT,
  createConsentRecord,
  getConfiguredAnalyticsProviders,
  readConsentFromBrowser,
  writeConsentToBrowser,
} from "@/lib/privacy/consent";

const secondaryBtnClass =
  "inline-flex min-h-[40px] items-center justify-center rounded-xl border border-foreground/[0.14] bg-surface-base px-4 text-[13px] font-semibold tracking-[-0.01em] text-foreground transition-colors hover:border-brand/40 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30";

const acceptBtnClass =
  "inline-flex min-h-[40px] items-center justify-center rounded-xl bg-foreground px-4 text-[13px] font-semibold tracking-[-0.01em] text-white transition-colors hover:bg-foreground/[0.88] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30";

function subscribeHydration() {
  return () => {};
}

function subscribeConsent(callback: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key === CONSENT_STORAGE_KEY) callback();
  };
  window.addEventListener(CONSENT_UPDATED_EVENT, callback);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(CONSENT_UPDATED_EVENT, callback);
    window.removeEventListener("storage", onStorage);
  };
}

let cachedRawConsent: string | null = null;
let cachedParsedConsent: ConsentRecord | null = null;

function getConsentSnapshot(): ConsentRecord | null {
  const current = readConsentFromBrowser();
  const serialized = current ? JSON.stringify(current) : null;
  if (serialized !== cachedRawConsent) {
    cachedRawConsent = serialized;
    cachedParsedConsent = current;
  }
  return cachedParsedConsent;
}

export function ConsentBanner() {
  const hydrated = useSyncExternalStore(
    subscribeHydration,
    () => true,
    () => false,
  );
  const consent = useSyncExternalStore(
    subscribeConsent,
    getConsentSnapshot,
    () => null,
  );
  const [prefsOpen, setPrefsOpen] = useState(false);
  const [analyticsDraft, setAnalyticsDraft] = useState(false);

  const providers = getConfiguredAnalyticsProviders();
  const configuredProviders = providers.filter((p) => p.configured);

  useEffect(() => {
    const handleOpen = () => {
      const current = readConsentFromBrowser();
      setAnalyticsDraft(current?.analytics ?? false);
      setPrefsOpen(true);
    };

    window.addEventListener(OPEN_PRIVACY_PREFERENCES_EVENT, handleOpen);
    return () => {
      window.removeEventListener(OPEN_PRIVACY_PREFERENCES_EVENT, handleOpen);
    };
  }, []);

  useEffect(() => {
    if (!prefsOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPrefsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [prefsOpen]);

  if (!hydrated) return null;

  const save = (record: ConsentRecord) => {
    writeConsentToBrowser(record);
    setAnalyticsDraft(record.analytics);
    setPrefsOpen(false);
  };

  const handleAcceptAll = () => save(createConsentRecord(true, "accepted"));
  const handleRejectAll = () => save(createConsentRecord(false, "rejected"));
  const handleSaveCustom = () =>
    save(createConsentRecord(analyticsDraft, "custom"));

  const showBanner = consent === null && !prefsOpen;

  return (
    <>
      {showBanner ? (
        <div
          role="region"
          aria-label="Privacy and cookie preferences"
          className="fixed bottom-4 left-4 right-4 z-[80] mx-auto max-w-xl overflow-hidden rounded-2xl border border-foreground/[0.1] bg-surface-base/[0.98] shadow-[0_24px_60px_-28px_rgba(10,10,10,0.24)] backdrop-blur-md sm:bottom-6 sm:left-6 sm:right-auto"
        >
          <div className="border-b border-foreground/[0.07] bg-secondary/70 px-5 py-3">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-brand">
              Cookies &amp; privacy
            </p>
          </div>
          <div className="p-5 sm:px-5 sm:py-4">
            <p className="text-[13px] leading-[1.65] text-foreground/[0.68]">
              CLYKUR uses essential storage for security, consent, and your{" "}
              <strong className="font-semibold text-foreground/[0.88]">
                India / Global
              </strong>{" "}
              market selection. Optional analytics are{" "}
              <strong className="font-semibold text-foreground/[0.88]">
                off by default
              </strong>{" "}
              and never run from browsing alone. See our{" "}
              <Link
                href="/privacy-policy#cookies"
                className="font-medium text-brand underline underline-offset-2 hover:opacity-85"
              >
                Privacy Policy
              </Link>
              .
            </p>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={handleRejectAll}
                className={secondaryBtnClass}
              >
                Reject optional
              </button>
              <button
                type="button"
                onClick={handleAcceptAll}
                className={acceptBtnClass}
              >
                Accept analytics
              </button>
              <button
                type="button"
                onClick={() => {
                  setAnalyticsDraft(false);
                  setPrefsOpen(true);
                }}
                className="inline-flex min-h-[40px] items-center justify-center rounded-xl px-3 text-[12.5px] font-medium text-foreground/[0.62] underline-offset-2 transition-colors hover:text-brand hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30"
              >
                Manage preferences
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {prefsOpen ? (
        <div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-foreground/[0.28] p-4 backdrop-blur-[2px]"
          onClick={() => setPrefsOpen(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="privacy-prefs-title"
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-foreground/[0.1] bg-surface-base shadow-[0_24px_60px_-24px_rgba(10,10,10,0.28)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-foreground/[0.08] bg-secondary/70 px-6 py-5">
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-brand">
                  Privacy
                </p>
                <h2
                  id="privacy-prefs-title"
                  className="mt-1 font-poppins text-lg font-medium tracking-[-0.02em] text-foreground"
                >
                  Privacy preferences
                </h2>
                <p className="mt-1 text-[13px] leading-relaxed text-foreground/[0.6]">
                  Choose whether optional analytics may load in this browser.
                  You can change or withdraw consent at any time.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPrefsOpen(false)}
                aria-label="Close privacy preferences"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-foreground/[0.08] bg-surface-base text-foreground/55 transition-colors hover:border-brand/35 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30"
              >
                <X className="h-4 w-4" strokeWidth={2} />
              </button>
            </div>

            <div className="space-y-4 p-6">
              <div className="rounded-xl border border-foreground/[0.08] bg-secondary/60 p-4">
                <div className="flex items-center justify-between gap-3">
                  <p className="font-poppins text-[14px] font-medium text-foreground">
                    Strictly necessary
                  </p>
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-foreground/[0.48]">
                    Always on
                  </span>
                </div>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-foreground/[0.58]">
                  Stores your consent choice (
                  <code className="rounded bg-foreground/[0.06] px-1 py-0.5 font-mono text-[11px]">
                    clykur_consent
                  </code>
                  ), remembers your India / Global market selection (
                  <code className="rounded bg-foreground/[0.06] px-1 py-0.5 font-mono text-[11px]">
                    clykur_market
                  </code>
                  ), keeps the opening animation to once per tab session (
                  <code className="rounded bg-foreground/[0.06] px-1 py-0.5 font-mono text-[11px]">
                    clykur_intro_brush_seen
                  </code>
                  ), and supports essential security checks such as Cloudflare
                  Turnstile when enabled.
                </p>
              </div>

              <div className="rounded-xl border border-foreground/[0.08] bg-surface-base p-4">
                <div className="flex items-center justify-between gap-3">
                  <label
                    htmlFor="toggle-analytics-consent"
                    className="cursor-pointer font-poppins text-[14px] font-medium text-foreground"
                  >
                    Optional analytics
                  </label>
                  <input
                    id="toggle-analytics-consent"
                    type="checkbox"
                    checked={analyticsDraft}
                    onChange={(e) => setAnalyticsDraft(e.target.checked)}
                    className="h-5 w-5 cursor-pointer rounded border-foreground/25 accent-brand"
                  />
                </div>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-foreground/[0.58]">
                  Off by default. When enabled, allows configured analytics
                  scripts to measure site usage and usability.
                </p>
                {configuredProviders.length > 0 ? (
                  <ul className="mt-3 space-y-1.5 border-t border-foreground/[0.07] pt-3 text-[12px] text-foreground/[0.62]">
                    {configuredProviders.map((provider) => (
                      <li key={provider.id}>
                        <strong className="font-medium text-foreground/[0.82]">
                          {provider.name}:
                        </strong>{" "}
                        {provider.purpose}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="mt-3 border-t border-foreground/[0.07] pt-3 text-[12px] text-foreground/[0.5]">
                    No optional analytics providers are currently active in this
                    environment.
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2 border-t border-foreground/[0.08] pt-5 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={handleRejectAll}
                  className={secondaryBtnClass}
                >
                  Reject non-essential
                </button>
                <button
                  type="button"
                  onClick={handleSaveCustom}
                  className={acceptBtnClass}
                >
                  Save preferences
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
}
