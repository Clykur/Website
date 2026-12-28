"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import {
  CONSENT_STORAGE_KEY,
  CONSENT_UPDATED_EVENT,
  type ConsentRecord,
  clearAnalyticsCookies,
  isValidClarityId,
  isValidGaId,
  isValidPosthogHost,
  isValidPosthogKey,
  parseConsent,
  readConsentFromBrowser,
  shouldLoadAnalytics,
} from "@/lib/privacy/consent";

type AnalyticsWindow = Window &
  Record<string, unknown> & {
    gtag?: (...args: unknown[]) => void;
    clarity?: (...args: unknown[]) => void;
    posthog?: {
      opt_in_capturing?: () => void;
      opt_out_capturing?: () => void;
      reset?: () => void;
    };
  };

function applyConsentSignal(allowed: boolean, gaId?: string) {
  if (typeof window === "undefined") return;
  const win = window as unknown as AnalyticsWindow;

  if (gaId) {
    win[`ga-disable-${gaId}`] = !allowed;
  }

  if (typeof win.gtag === "function") {
    win.gtag("consent", "update", {
      analytics_storage: allowed ? "granted" : "denied",
      ad_storage: "denied",
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
  }

  if (typeof win.clarity === "function") {
    win.clarity("consent", allowed);
  }

  if (win.posthog) {
    if (allowed) {
      win.posthog.opt_in_capturing?.();
    } else {
      win.posthog.opt_out_capturing?.();
      win.posthog.reset?.();
    }
  }

  if (!allowed) {
    clearAnalyticsCookies();
  }
}

/**
 * Loads non-essential analytics ONLY after explicit opt-in consent.
 * No idle timers, scroll listeners, or browsing actions trigger tracking.
 * Env: NEXT_PUBLIC_GA_MEASUREMENT_ID, NEXT_PUBLIC_CLARITY_PROJECT_ID,
 * NEXT_PUBLIC_POSTHOG_KEY, NEXT_PUBLIC_POSTHOG_HOST
 */
export function SiteAnalytics() {
  const [analyticsAllowed, setAnalyticsAllowed] = useState(false);

  const rawGaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  const rawClarityId = process.env.NEXT_PUBLIC_CLARITY_PROJECT_ID;
  const rawPosthogKey = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  const posthogHost = isValidPosthogHost(process.env.NEXT_PUBLIC_POSTHOG_HOST);

  const gaId = isValidGaId(rawGaId) ? rawGaId.trim() : undefined;
  const clarityId = isValidClarityId(rawClarityId)
    ? rawClarityId.trim()
    : undefined;
  const posthogKey = isValidPosthogKey(rawPosthogKey)
    ? rawPosthogKey.trim()
    : undefined;

  useEffect(() => {
    const syncConsent = (record: ConsentRecord | null) => {
      const allowed = shouldLoadAnalytics(record);
      setAnalyticsAllowed(allowed);
      applyConsentSignal(allowed, gaId);
    };

    syncConsent(readConsentFromBrowser());

    const handleConsentUpdate = (event: Event) => {
      const custom = event as CustomEvent<ConsentRecord>;
      syncConsent(custom.detail ?? readConsentFromBrowser());
    };

    const handleStorage = (event: StorageEvent) => {
      if (event.key === CONSENT_STORAGE_KEY) {
        syncConsent(parseConsent(event.newValue));
      }
    };

    window.addEventListener(CONSENT_UPDATED_EVENT, handleConsentUpdate);
    window.addEventListener("storage", handleStorage);
    return () => {
      window.removeEventListener(CONSENT_UPDATED_EVENT, handleConsentUpdate);
      window.removeEventListener("storage", handleStorage);
    };
  }, [gaId]);

  if (!analyticsAllowed) return null;

  return (
    <>
      {gaId ? (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('consent', 'default', {
                analytics_storage: 'granted',
                ad_storage: 'denied',
                ad_user_data: 'denied',
                ad_personalization: 'denied'
              });
              gtag('js', new Date());
              gtag('config', '${gaId}', {
                anonymize_ip: true,
                allow_google_signals: false,
                allow_ad_personalization_signals: false
              });
            `}
          </Script>
        </>
      ) : null}
      {clarityId ? (
        <Script id="ms-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "${clarityId}");
            window.clarity("consent", true);
          `}
        </Script>
      ) : null}
      {posthogKey ? (
        <Script id="posthog-init" strategy="afterInteractive">
          {`
            !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="init capture register register_once register_for_session unregister unregister_for_session getFeatureFlag getFeatureFlagPayload isFeatureEnabled reloadFeatureFlags updateEarlyAccessFeatureEnrollment getEarlyAccessFeatures on onFeatureFlags onSessionId getSurveys getActiveMatchingSurveys renderSurvey canRenderSurvey getNextSurveyStep identify setPersonProperties group resetGroups setPersonPropertiesForFlags resetPersonPropertiesForFlags setGroupPropertiesForFlags resetGroupPropertiesForFlags reset get_distinct_id getGroups get_session_id get_session_replay_url alias set_config startSessionRecording stopSessionRecording sessionRecordingStarted captureException loadToolbar get_property getSessionProperty createPersonProfile opt_in_capturing opt_out_capturing has_opted_in_capturing has_opted_out_capturing clear_opt_in_out_capturing debug".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);
            posthog.init('${posthogKey}', {
              api_host: '${posthogHost}',
              autocapture: false,
              disable_session_recording: true,
              person_profiles: 'identified_only',
              mask_all_text: true,
              mask_all_element_attributes: true,
              capture_pageview: true
            });
            posthog.opt_in_capturing();
          `}
        </Script>
      ) : null}
    </>
  );
}
