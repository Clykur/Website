import {
  LegalSection,
  legalDividerClass,
  legalPClass,
  legalUlClass,
} from "@/components/legal/legal-page-shell";
import { TrustPageView } from "@/components/legal/trust-page-view";
import { LEGAL_ENTITY, LEGAL_MAILTO } from "@/lib/legal-entity";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  breadcrumbSchema,
  webPageSchemaFromPath,
} from "@/lib/seo/schemas";

const PATH = "/security";
const UPDATED = "29 December 2026";

export const metadata = buildPageMetadata({
  title: "Security",
  description:
    "CLYKUR security overview: practical engineering controls, access hygiene, encryption, website safeguards, incident reporting, and CERT-In awareness.",
  path: PATH,
});

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Security", href: PATH },
];

export default function SecurityPage() {
  const schemas = [
    webPageSchemaFromPath({
      title: "Security",
      description:
        "How CLYKUR approaches application security and client data protection.",
      path: PATH,
    }),
    breadcrumbSchema(breadcrumbs),
  ];

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <TrustPageView
        title="Security"
        introSummary="Practical security controls across our website, delivery workflows, and client repositories, without inflated certification claims."
        intro="This page summarises CLYKUR's real operational security practices. No online system is immune to risk; specific security requirements for a client product should be agreed in writing in the statement of work, DPA, or security appendix."
        lastUpdated={UPDATED}
        showEntityTop
      >
        <LegalSection id="overview" title="Security overview">
          <p className={legalPClass}>
            CLYKUR is a one-person, founder-led engineering practice. All work
            is handled directly in-house using least-privilege access, TLS in
            transit, human code review, and risk-proportionate safeguards.
            CLYKUR does not hold or claim SOC 2, ISO 27001, PCI-DSS, or HIPAA
            certification.
          </p>
        </LegalSection>

        <hr className={legalDividerClass} />

        <LegalSection id="website-controls" title="Website technical controls">
          <ul className={legalUlClass}>
            <li>
              HTTPS enforcement with HSTS, X-Frame-Options, X-Content-Type-Options,
              Referrer-Policy, Permissions-Policy, and{" "}
              <code className="rounded bg-foreground/[0.05] px-1 py-0.5 font-mono text-[12px]">
                Content-Security-Policy-Report-Only
              </code>{" "}
              response headers.
            </li>
            <li>
              Strict separation of server-only secrets from client bundles, Zod
              request validation, HTML escaping on outbound emails, rate
              limiting, and conditional Cloudflare Turnstile verification.
            </li>
            <li>
              File uploads validated by extension, magic-byte signature, and 5
              MB size cap, stored in a private Supabase bucket (never public).
            </li>
            <li>
              Privacy-first error monitoring (Sentry with{" "}
              <code className="rounded bg-foreground/[0.05] px-1 py-0.5 font-mono text-[12px]">
                sendDefaultPii: false
              </code>
              , Session Replay disabled, 10% tracing cap, and event/breadcrumb
              scrubbing) plus fail-closed opt-in analytics consent.
            </li>
          </ul>
        </LegalSection>

        <hr className={legalDividerClass} />

        <LegalSection id="access" title="Access controls and AI tooling boundaries">
          <p className={legalPClass}>
            Access to client repositories and cloud environments is requested
            with least privilege using individual accounts and MFA where
            supported, and revoked once an engagement closes. Shared passwords
            are avoided. Confidential client source code, secrets, and personal
            data are not entered into public model-training tiers or unapproved
            personal AI tools.
          </p>
        </LegalSection>

        <hr className={legalDividerClass} />

        <LegalSection id="encryption" title="Encryption and backups">
          <p className={legalPClass}>
            Data in transit uses TLS/HTTPS on this website and standard cloud
            platforms. Encryption at rest, database backup schedules, tested
            restores, and disaster recovery for client production systems remain
            the responsibility of the cloud configuration owned by the client
            unless assigned to CLYKUR in a signed SOW.
          </p>
        </LegalSection>

        <hr className={legalDividerClass} />

        <LegalSection id="incident" title="Incident response and CERT-In awareness">
          <p className={legalPClass}>
            If CLYKUR becomes aware of a suspected security incident affecting
            its systems or client data it handles, we investigate promptly,
            contain the issue, and notify affected parties without undue delay
            in line with contractual terms and applicable law.
          </p>
          <p className={legalPClass}>
            Under India&apos;s{" "}
            <strong className="text-foreground/[0.78]">
              CERT-In Directions dated 28 April 2022
            </strong>{" "}
            (issued under Section 70B(6) of the IT Act, 2000), covered service
            providers, body corporates, and intermediaries have statutory
            obligations regarding reportable cyber incidents (6-hour reporting
            window), clock synchronization (NIC/NPL NTP), and rolling 180-day
            ICT log retention within India. Note: cloud hosting and log regions
            (such as Vercel, Supabase, Resend, and Sentry) should be verified
            against applicable CERT-In and client residency requirements before
            processing regulated workloads.
          </p>
        </LegalSection>

        <hr className={legalDividerClass} />

        <LegalSection id="vulnerability" title="Responsible vulnerability disclosure">
          <p className={legalPClass}>
            If you discover a security vulnerability on a CLYKUR property, email{" "}
            <a
              href={LEGAL_MAILTO.security}
              className="font-medium text-brand hover:underline"
            >
              {LEGAL_ENTITY.email}
            </a>{" "}
            with subject &quot;Security inquiry&quot; and reproduction steps.
            Please do not access data that is not yours, degrade availability,
            or break applicable law while testing. Allow reasonable time to
            investigate and remediate before public disclosure.
          </p>
        </LegalSection>
      </TrustPageView>
    </>
  );
}
