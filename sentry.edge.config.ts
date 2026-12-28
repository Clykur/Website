// This file configures the initialization of Sentry for edge features (middleware, edge routes, and so on).
// The config you add here will be used whenever one of the edge features is loaded.
// Note that this config is unrelated to the Vercel Edge Runtime and is also required when running locally.
// https://docs.sentry.io/platforms/javascript/guides/nextjs/

import * as Sentry from "@sentry/nextjs";
import {
  sanitizeSentryBreadcrumb,
  sanitizeSentryEvent,
} from "@/lib/security/sentry-privacy";

Sentry.init({
  dsn: "https://e165d67fe64d83b6efcc83bae16a5969@o4511382839230464.ingest.us.sentry.io/4511382844080128",

  // Production tracing sample rate (10%) to limit telemetry volume and exposure.
  tracesSampleRate: 0.1,

  // Do not forward arbitrary console logs that may contain user input or emails.
  enableLogs: false,

  // Disable automatic PII collection (IPs, cookies, headers, user details).
  sendDefaultPii: false,

  beforeSend: sanitizeSentryEvent,
  beforeBreadcrumb: sanitizeSentryBreadcrumb,
});
