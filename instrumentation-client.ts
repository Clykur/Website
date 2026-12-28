// This file configures the initialization of Sentry on the client.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import * as Sentry from "@sentry/nextjs";
import {
  sanitizeSentryBreadcrumb,
  sanitizeSentryEvent,
} from "@/lib/security/sentry-privacy";

if (process.env.NODE_ENV === "production") {
  Sentry.init({
    dsn: "https://e165d67fe64d83b6efcc83bae16a5969@o4511382839230464.ingest.us.sentry.io/4511382844080128",
    // Privacy hardening: Session Replay disabled, no default PII, low trace sampling,
    // no raw console log forwarding, and strict event/breadcrumb scrubbing.
    integrations: [],
    tracesSampleRate: 0.1,
    enableLogs: false,
    replaysSessionSampleRate: 0,
    replaysOnErrorSampleRate: 0,
    sendDefaultPii: false,
    beforeSend: sanitizeSentryEvent,
    beforeBreadcrumb: sanitizeSentryBreadcrumb,
  });
}

export const onRouterTransitionStart =
  process.env.NODE_ENV === "production"
    ? Sentry.captureRouterTransitionStart
    : () => {};
