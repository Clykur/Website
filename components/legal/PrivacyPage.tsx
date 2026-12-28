import Link from "next/link";
import { LEGAL_ENTITY, LEGAL_MAILTO } from "@/lib/legal-entity";
import { SITE_URL } from "@/lib/site-config";
import { PrivacyPreferencesButton } from "@/components/analytics/privacy-preferences-button";
import {
  LEGAL_VENUE_CITY,
  LegalPageShell,
  LegalSection,
  legalCalloutClass,
  legalDividerClass,
  legalH3Class,
  legalPClass,
  legalUlClass,
} from "./legal-page-shell";

const UPDATED = "29 December 2026 (draft pending owner & legal review)";

const PROCESSORS = [
  {
    provider: "Vercel",
    role: "Hosting, CDN, serverless & edge execution, operational request logs",
    status: "Active in production",
    data: "IP address, HTTP request metadata, server logs, static/SSR delivery",
    region: "Global edge & configured deployment region (confirm in dashboard)",
  },
  {
    provider: "Supabase",
    role: "PostgreSQL database, RAG knowledge vector store, private resume file storage",
    status: "Active when env vars are set",
    data: "RAG chunks (public site content); careers application rows & private resume files (if hiring is open)",
    region: "Configured Supabase project region (confirm in dashboard)",
  },
  {
    provider: "Resend",
    role: "Transactional email delivery for contact inquiries and careers acknowledgments",
    status: "Active when env vars are set",
    data: "Sender/recipient name, email address, message content, inquiry metadata",
    region: "USA / global email infrastructure (verify DPA)",
  },
  {
    provider: "Google Gemini API",
    role: "AI chatbot embeddings and streaming response generation",
    status: "Active when API key is set and a visitor uses chat",
    data: "User-submitted chat prompts and retrieved public site context (do not enter confidential or sensitive data)",
    region: "USA / Google global infrastructure",
  },
  {
    provider: "Cloudflare Turnstile",
    role: "Bot and spam verification on contact, chat, and careers forms",
    status: "Optional / active when Turnstile keys are set",
    data: "Challenge token, browser/device risk signals, IP address",
    region: "Global Cloudflare edge network",
  },
  {
    provider: "Upstash Redis",
    role: "Distributed rate limiting for contact, chat, and careers submissions",
    status: "Optional / active when Upstash vars are set (in-memory fallback otherwise)",
    data: "IP address / hashed rate-limit keys, optional chat session key, request counts (Ratelimit analytics enabled)",
    region: "Configured Upstash database region (confirm in dashboard)",
  },
  {
    provider: "Sentry",
    role: "Error reporting and limited performance tracing (10% sample rate)",
    status: "Configured in client, server, and edge runtimes",
    data: "Sanitized error messages, stack traces, route paths. sendDefaultPii is false, Session Replay is disabled, console logs are not forwarded, and sensitive headers/inputs/emails are scrubbed before send.",
    region: "USA (ingest.us.sentry.io)",
  },
  {
    provider: "Google Analytics 4",
    role: "Aggregated traffic and page-view analytics (ad signals disabled)",
    status: "Optional; loads ONLY if env ID is set AND visitor opts in",
    data: "Page views, pseudonymous client ID, device/browser metadata, approximate location (anonymize_ip enabled)",
    region: "USA / Google global infrastructure",
  },
  {
    provider: "Microsoft Clarity",
    role: "Interaction heatmaps and usability diagnostics",
    status: "Optional; loads ONLY if env ID is set AND visitor opts in",
    data: "Aggregated interaction events, scroll/click patterns, device/viewport metadata",
    region: "USA / Microsoft global infrastructure",
  },
  {
    provider: "PostHog",
    role: "Product event analytics (autocapture and session recording disabled)",
    status: "Optional; loads ONLY if env key is set AND visitor opts in",
    data: "Page-view events, pseudonymous distinct ID, masked text/attributes",
    region: "Configured PostHog host (default: us.i.posthog.com)",
  },
] as const;

export function PrivacyPage() {
  return (
    <LegalPageShell
      title="Privacy Policy"
      introSummary="Draft policy describing what personal data CLYKUR processes, which service providers are wired into this website, how consent works, and your rights."
      intro={`This Privacy Policy explains how CLYKUR, a one-person, founder-led Indian sole proprietorship operated by ${LEGAL_ENTITY.proprietorName}, handles personal data when you visit ${SITE_URL}, submit an inquiry, use the website assistant, or contact us by email or WhatsApp. It is prepared as a transparent operational draft aligned with India's Digital Personal Data Protection Act, 2023 (DPDP Act), Digital Personal Data Protection Rules, 2025 (Gazette Notification G.S.R. 846(E)), transitional IT Act / SPDI Rules, 2011, and applicable international privacy principles. This page does not constitute legal certification.`}
      lastUpdated={UPDATED}
    >
      <LegalSection id="controller" title="1. Data fiduciary and contact">
        <p className={legalPClass}>
          <strong className="text-foreground/[0.78]">
            {LEGAL_ENTITY.legalName}
          </strong>{" "}
          ({LEGAL_ENTITY.businessStructure}, trade name{" "}
          <strong className="text-foreground/[0.78]">
            {LEGAL_ENTITY.tradeName}
          </strong>
          ) operates from{" "}
          <strong className="text-foreground/[0.78]">{LEGAL_VENUE_CITY}</strong>.
          For personal data collected through this website and direct project
          inquiries, CLYKUR acts as the{" "}
          <strong className="text-foreground/[0.78]">data fiduciary</strong> (or
          controller under GDPR/UK GDPR where applicable).
        </p>
        <p className={legalPClass}>
          For privacy requests, questions about this Policy, or data-related
          concerns, email{" "}
          <a
            href="mailto:info@clykur.com?subject=Privacy%20request"
            className="font-medium text-brand underline-offset-2 hover:underline"
          >
            info@clykur.com
          </a>{" "}
          with the subject line &quot;Privacy request&quot;. Reasonable identity
          verification may be requested before fulfilling access, correction, or
          erasure requests.
        </p>
        <div className={legalCalloutClass}>
          <p className="text-[13.5px] leading-relaxed text-foreground/[0.72]">
            <strong className="font-semibold text-foreground/[0.9]">
              Owner input required (DPDP Grievance Contact):
            </strong>{" "}
            A separate named Grievance Officer or Data Protection Officer has not
            yet been appointed or published. Until the business owner designates
            a dedicated contact (required ahead of DPDP Rules Phase 3
            enforcement on 13 May 2027), privacy inquiries are routed to{" "}
            <a
              href="mailto:info@clykur.com?subject=Privacy%20grievance"
              className="font-medium text-brand hover:underline"
            >
              info@clykur.com
            </a>{" "}
            for review by Chandu Kalluru.
          </p>
        </div>
      </LegalSection>

      <hr className={legalDividerClass} />

      <LegalSection id="collect" title="2. Data we collect and sources">
        <p className={legalPClass}>
          We follow data minimisation and collect only what is relevant to each
          website interaction:
        </p>
        <ul className={legalUlClass}>
          <li>
            <strong className="text-foreground/[0.78]">
              Contact form &amp; direct inquiries:
            </strong>{" "}
            name, email address, optional company name, optional timeline and
            budget band, and project message details you submit through{" "}
            <Link href="/contact" className="text-brand hover:underline">
              /contact
            </Link>{" "}
            or send directly via email or WhatsApp.
          </li>
          <li>
            <strong className="text-foreground/[0.78]">
              Website AI assistant (/api/chat):
            </strong>{" "}
            messages you type into the chat widget and an ephemeral chat session
            identifier used solely for rate limiting. Chat messages are sent to
            the Google Gemini API to generate responses grounded in public site
            content. Please do not submit passwords, payment details, government
            IDs, health records, or confidential business information in the
            chat.
          </li>
          <li>
            <strong className="text-foreground/[0.78]">
              Careers applications (when hiring is open):
            </strong>{" "}
            CLYKUR currently has{" "}
            <strong className="text-foreground/[0.78]">no open positions</strong>
            . If a role is opened in the future, application submissions collect
            name, email, phone, optional LinkedIn/portfolio URLs, optional cover
            note, and an uploaded resume (PDF, DOC, or DOCX, max 5 MB) stored in
            a private bucket.
          </li>
          <li>
            <strong className="text-foreground/[0.78]">
              Security &amp; operational logs:
            </strong>{" "}
            IP address and request metadata processed transiently for rate
            limiting, origin checks, spam mitigation, and sanitized error
            diagnostics.
          </li>
          <li>
            <strong className="text-foreground/[0.78]">
              Optional analytics (only with explicit consent):
            </strong>{" "}
            if you click Accept on the privacy banner or enable analytics in
            Privacy Preferences, configured analytics tools may collect
            pseudonymous page-view, device, browser, and interaction metrics.
            Without opt-in consent, these scripts do not initialize.
          </li>
        </ul>
      </LegalSection>

      <hr className={legalDividerClass} />

      <LegalSection id="bases" title="3. Purposes and lawful grounds">
        <ul className={legalUlClass}>
          <li>
            <strong className="text-foreground/[0.78]">
              Responding to inquiries &amp; pre-contract steps:
            </strong>{" "}
            reviewing project briefs, replying to emails, and preparing proposals
            when you voluntarily contact us.
          </li>
          <li>
            <strong className="text-foreground/[0.78]">
              Contract performance:
            </strong>{" "}
            delivering agreed software engineering services, invoicing, and
            project communication.
          </li>
          <li>
            <strong className="text-foreground/[0.78]">
              Explicit consent (opt-in):
            </strong>{" "}
            optional website analytics (GA4, Microsoft Clarity, PostHog). You
            may withdraw consent at any time; continued browsing is never
            treated as consent.
          </li>
          <li>
            <strong className="text-foreground/[0.78]">
              Security, abuse prevention &amp; site reliability:
            </strong>{" "}
            rate limiting, honeypot/Turnstile checks, and PII-scrubbed Sentry
            error monitoring (Session Replay disabled; 10% trace sampling).
          </li>
          <li>
            <strong className="text-foreground/[0.78]">
              Legal obligations:
            </strong>{" "}
            Indian tax, MSME, accounting records, and lawful regulatory or court
            requests.
          </li>
        </ul>
        <p className={legalPClass}>
          The website assistant provides automated informational replies only.
          We do not use automated decision-making or profiling that produces
          legal or similarly significant effects.
        </p>
      </LegalSection>

      <hr className={legalDividerClass} />

      <LegalSection id="cookies" title="4. Cookies, storage, and preferences">
        <p className={legalPClass}>
          Non-essential analytics cookies and scripts are{" "}
          <strong className="text-foreground/[0.78]">
            blocked by default
          </strong>{" "}
          until you affirmatively opt in. Rejecting non-essential cookies
          prevents analytics scripts from loading and clears known analytics
          cookies if previously set.
        </p>
        <h3 className={legalH3Class}>Strictly necessary</h3>
        <ul className={legalUlClass}>
          <li>
            <code className="rounded bg-foreground/[0.05] px-1 py-0.5 font-mono text-[12px]">
              clykur_consent
            </code>{" "}
            cookie and{" "}
            <code className="rounded bg-foreground/[0.05] px-1 py-0.5 font-mono text-[12px]">
              clykur_consent_v1
            </code>{" "}
            localStorage entry (180-day duration,{" "}
            <code className="rounded bg-foreground/[0.05] px-1 py-0.5 font-mono text-[12px]">
              SameSite=Lax
            </code>
            ) recording your consent choice.
          </li>
          <li>
            <code className="rounded bg-foreground/[0.05] px-1 py-0.5 font-mono text-[12px]">
              clykur_market
            </code>{" "}
            cookie (1-year duration,{" "}
            <code className="rounded bg-foreground/[0.05] px-1 py-0.5 font-mono text-[12px]">
              SameSite=Lax
            </code>
            ) remembering your selected India or Global market experience so
            pages render consistently with matching INR or USD qualification
            defaults.
          </li>
          <li>
            <code className="rounded bg-foreground/[0.05] px-1 py-0.5 font-mono text-[12px]">
              clykur_intro_brush_seen
            </code>{" "}
            sessionStorage flag (current browser tab session only) so the
            opening brand animation plays once per session instead of repeating
            on every navigation.
          </li>
          <li>
            Security and bot-mitigation tokens set by Cloudflare Turnstile when
            enabled on forms or chat.
          </li>
        </ul>
        <h3 className={legalH3Class}>Optional analytics (off by default)</h3>
        <ul className={legalUlClass}>
          <li>
            Google Analytics 4, Microsoft Clarity, and PostHog load only if both
            (a) the corresponding environment ID is configured in production,
            and (b) you explicitly choose to accept analytics.
          </li>
          <li>
            PostHog is configured with autocapture disabled, session recording
            disabled, text/attribute masking enabled, and{" "}
            <code className="rounded bg-foreground/[0.05] px-1 py-0.5 font-mono text-[12px]">
              person_profiles: &apos;identified_only&apos;
            </code>
            . Google Analytics ad signals and personalization signals are
            disabled.
          </li>
        </ul>
        <p className={legalPClass}>
          You can review, accept, reject, or withdraw analytics consent at any
          time:{" "}
          <PrivacyPreferencesButton className="font-semibold text-brand underline underline-offset-2 hover:opacity-85" />
          .
        </p>
      </LegalSection>

      <hr className={legalDividerClass} />

      <LegalSection
        id="sharing"
        title="5. Service providers (processors) in this application"
      >
        <p className={legalPClass}>
          The table below lists every third-party provider referenced in the
          CLYKUR codebase, its role, and whether processing is conditional on
          environment configuration or visitor consent. The business owner must
          verify which optional environment variables are actively set in the
          live hosting dashboard before treating any optional provider as active
          in production.
        </p>
        <div className="overflow-x-auto rounded-xl border border-foreground/[0.08]">
          <table className="w-full min-w-[640px] border-collapse text-left text-[13px] leading-relaxed">
            <thead>
              <tr className="border-b border-foreground/[0.08] bg-secondary/70 text-[11px] font-semibold uppercase tracking-[0.12em] text-foreground/[0.62]">
                <th className="px-4 py-3">Provider</th>
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Activation status</th>
                <th className="px-4 py-3">Data handled</th>
                <th className="px-4 py-3">Region / notes</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-foreground/[0.06] text-foreground/[0.68]">
              {PROCESSORS.map((row) => (
                <tr key={row.provider} className="align-top">
                  <td className="px-4 py-3 font-semibold text-foreground/[0.86]">
                    {row.provider}
                  </td>
                  <td className="px-4 py-3">{row.role}</td>
                  <td className="px-4 py-3">{row.status}</td>
                  <td className="px-4 py-3">{row.data}</td>
                  <td className="px-4 py-3">{row.region}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={legalPClass}>
          We do not sell personal data. When CLYKUR acts as a processor for a
          client&apos;s own project data, a Data Processing Agreement (DPA) can
          be requested via{" "}
          <a
            href={LEGAL_MAILTO.dpa}
            className="font-medium text-brand hover:underline"
          >
            info@clykur.com
          </a>
          . See our{" "}
          <Link
            href="/compliance"
            className="font-medium text-brand hover:underline"
          >
            Compliance
          </Link>{" "}
          page for registration details.
        </p>
        <p className={legalPClass}>
          <strong className="text-foreground/[0.78]">
            International transfers:
          </strong>{" "}
          Using global cloud providers means personal data submitted through
          this website may be processed outside India (including in the United
          States or other regions where providers operate). We rely on vendor
          terms, contractual safeguards where available (such as Standard
          Contractual Clauses for EEA/UK transfers), and will align with any
          Government of India cross-border restrictions notified under Rule 15
          of the DPDP Rules.
        </p>
      </LegalSection>

      <hr className={legalDividerClass} />

      <LegalSection
        id="resumes"
        title="6. Contact inquiries, resumes, and retention"
      >
        <p className={legalPClass}>
          Uploaded resumes are stored in a{" "}
          <strong className="text-foreground/[0.78]">private</strong> Supabase
          Storage bucket (service-role-only Row Level Security; never publicly
          listed). Files are validated for extension, magic-byte signature, and
          a 5 MB size cap before upload. If saving an application record fails,
          the uploaded file is deleted automatically. Internal signed download
          links expire after 15 minutes.
        </p>
        <p className={legalPClass}>
          Proposed operational retention targets (manual review; automated
          scheduled deletion jobs are not yet implemented in code):
        </p>
        <ul className={legalUlClass}>
          <li>
            <strong className="text-foreground/[0.78]">
              Contact inquiries &amp; emails:
            </strong>{" "}
            retained while discussing or delivering a project and up to 24
            months after the last substantive exchange if no engagement proceeds
            (or longer where required for tax/accounting records, typically up
            to 7 to 8 years under Indian law).
          </li>
          <li>
            <strong className="text-foreground/[0.78]">
              Careers applications &amp; resumes:
            </strong>{" "}
            retained only while evaluating an active role and up to 6 to 12
            months thereafter unless earlier deletion is requested or longer
            retention is explicitly consented to.
          </li>
          <li>
            <strong className="text-foreground/[0.78]">
              AI chat messages:
            </strong>{" "}
            CLYKUR&apos;s application does not store full chat transcripts in
            its database; server logs store only message length and a hash in
            production. Prompts are sent transiently to Google Gemini API to
            generate replies.
          </li>
          <li>
            <strong className="text-foreground/[0.78]">
              Rate-limit keys &amp; Sentry diagnostics:
            </strong>{" "}
            rate-limit windows expire automatically (60 seconds to 24 hours).
            Sentry event retention follows your configured Sentry plan settings.
          </li>
          <li>
            <strong className="text-foreground/[0.78]">
              Consent preference:
            </strong>{" "}
            stored in your browser for up to 180 days or until you clear browser
            storage or change your choice.
          </li>
        </ul>
      </LegalSection>

      <hr className={legalDividerClass} />

      <LegalSection id="security" title="7. Security measures">
        <p className={legalPClass}>
          Technical and operational safeguards implemented in this codebase
          include HTTPS/HSTS headers,{" "}
          <code className="rounded bg-foreground/[0.05] px-1 py-0.5 font-mono text-[12px]">
            Content-Security-Policy-Report-Only
          </code>
          , strict server-only secret separation, Zod input validation, HTML
          escaping on outbound contact emails, rate limiting, conditional
          Turnstile bot protection, magic-byte file-upload checks, private
          resume storage, and Sentry event/breadcrumb scrubbing with Session
          Replay disabled and{" "}
          <code className="rounded bg-foreground/[0.05] px-1 py-0.5 font-mono text-[12px]">
            sendDefaultPii: false
          </code>
          .
        </p>
        <p className={legalPClass}>
          No internet system is completely immune to risk. Please report any
          suspected security issue to{" "}
          <a
            href={LEGAL_MAILTO.security}
            className="font-medium text-brand hover:underline"
          >
            info@clykur.com
          </a>
          . CLYKUR does not claim SOC 2, ISO 27001, or HIPAA certification.
        </p>
      </LegalSection>

      <hr className={legalDividerClass} />

      <LegalSection
        id="india-dpdp"
        title="8. India (DPDP Act, 2023, DPDP Rules, 2025 & IT Act / SPDI Rules)"
      >
        <p className={legalPClass}>
          India&apos;s Digital Personal Data Protection Rules, 2025 (notified on
          13 November 2025 under G.S.R. 846(E)) follow a phased commencement
          schedule: Phase 1 (definitions and establishment of the Data
          Protection Board of India) commenced on 13 November 2025; Phase 2
          (Rule 4, Consent Manager framework) commenced on 13 November 2026; and
          Phase 3 (Rules 3, 5 to 16, 22, and 23, covering core operational
          obligations including notice, consent, security safeguards, breach
          intimation, retention/erasure, children&apos;s data, Data Principal
          rights, and cross-border transfer rules) takes effect on{" "}
          <strong className="text-foreground/[0.78]">13 May 2027</strong>.
        </p>
        <p className={legalPClass}>
          <strong className="text-foreground/[0.78]">
            Transitional IT Act &amp; SPDI Rules, 2011:
          </strong>{" "}
          Until Section 44(2) of the DPDP Act commences on 13 May 2027, Section
          43A of the Information Technology Act, 2000 and the SPDI Rules, 2011
          remain legally active for sensitive personal data or information
          handled by covered bodies corporate in India. Covered incident
          reporting and log-retention duties under India&apos;s CERT-In
          Directions (28 April 2022) are summarised on our{" "}
          <Link href="/security" className="text-brand hover:underline">
            Security
          </Link>{" "}
          page.
        </p>
        <p className={legalPClass}>
          Under the DPDP framework, once applicable, Data Principals have rights
          including:
        </p>
        <ul className={legalUlClass}>
          <li>
            Obtaining a summary of personal data processed and identities of
            processors with whom it is shared.
          </li>
          <li>
            Correction, completion, updating, and erasure of personal data
            (subject to legal retention duties).
          </li>
          <li>
            Withdrawing consent as easily as it was given, including via our
            Privacy Preferences control for analytics.
          </li>
          <li>Grievance redressal and escalation to the Data Protection Board of India.</li>
          <li>
            Nominating another individual to exercise rights in the event of
            death or incapacity.
          </li>
        </ul>
      </LegalSection>

      <hr className={legalDividerClass} />

      <LegalSection
        id="international"
        title="9. International users (EEA, UK, US states & UAE)"
      >
        <ul className={legalUlClass}>
          <li>
            <strong className="text-foreground/[0.78]">
              EEA &amp; UK (GDPR, UK GDPR, DPA 2018, PECR &amp; DUAA 2025):
            </strong>{" "}
            Because CLYKUR welcomes international inquiries, non-essential
            analytics scripts are gated behind explicit opt-in consent before
            execution. In the UK, the Data (Use and Access) Act 2025 amended the
            UK GDPR, Data Protection Act 2018, and PECR (with major substantive
            provisions in force from 5 February 2026 and formal data-subject
            complaints-handling duties from 19 June 2026). Visitors in the EEA
            or UK may submit requests or privacy complaints via{" "}
            <a
              href="mailto:info@clykur.com?subject=Privacy%20request"
              className="font-medium text-brand hover:underline"
            >
              info@clykur.com
            </a>{" "}
            or contact their local supervisory authority (such as the UK ICO or
            relevant EU DPA).
          </li>
          <li>
            <strong className="text-foreground/[0.78]">
              US state privacy laws (e.g., CCPA/CPRA and similar statutes):
            </strong>{" "}
            CLYKUR does not sell personal information or share it for
            cross-context behavioural advertising. US visitors may submit
            access, correction, or deletion requests via{" "}
            <a
              href="mailto:info@clykur.com?subject=Privacy%20request"
              className="font-medium text-brand hover:underline"
            >
              info@clykur.com
            </a>
            . Whether specific statutory revenue or volume thresholds apply to
            CLYKUR requires periodic legal assessment as the business grows.
          </li>
          <li>
            <strong className="text-foreground/[0.78]">
              United Arab Emirates (PDPL):
            </strong>{" "}
            UAE Federal Decree-Law No. 45 of 2021 on the Protection of Personal
            Data entered into force on 2 January 2022, though its detailed
            Executive Regulations and administrative penalty schedules remain
            pending formal publication (and DIFC / ADGM free zones operate
            separate data protection regimes). UAE visitors may exercise
            access, correction, or deletion requests via{" "}
            <a
              href="mailto:info@clykur.com?subject=Privacy%20request"
              className="font-medium text-brand hover:underline"
            >
              info@clykur.com
            </a>
            .
          </li>
        </ul>
        <p className={legalPClass}>
          Publishing this Policy supports transparency and operational privacy
          controls, but does not itself constitute formal certification of
          compliance under any jurisdiction.
        </p>
      </LegalSection>

      <hr className={legalDividerClass} />

      <LegalSection id="children" title="10. Children and updates">
        <p className={legalPClass}>
          CLYKUR&apos;s B2B engineering services and website are not directed at
          children under 18. If we learn that a child&apos;s personal data has
          been submitted without lawful verifiable consent, we will delete it
          promptly.
        </p>
        <p className={legalPClass}>
          We may update this Policy as our tooling, environment configuration,
          or applicable law changes. The &quot;Last updated&quot; date at the
          top identifies the current version.
        </p>
      </LegalSection>
    </LegalPageShell>
  );
}
