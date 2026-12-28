import Link from "next/link";
import { LEGAL_ENTITY, LEGAL_MAILTO } from "@/lib/legal-entity";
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
import { cn } from "@/lib/utils";

const UPDATED = "29 December 2026";

const legalOlClass = cn(
  legalUlClass,
  "list-decimal space-y-2.5 marker:font-medium marker:text-foreground/45",
);

export function EngagementPage() {
  return (
    <LegalPageShell
      title="Engagement Terms"
      introSummary="How founder-led engagements with CLYKUR are scoped, delivered, accepted, assigned, and governed together with your statement of work."
      intro={`These Engagement Terms apply to custom software engineering, web and mobile development, SaaS/MVP, UI/UX, and AI integration services performed by ${LEGAL_ENTITY.legalName}, based in ${LEGAL_VENUE_CITY}. Read them together with your statement of work (“SOW”), our Terms & Conditions, and our Refund Policy.`}
      lastUpdated={UPDATED}
    >
      <LegalSection id="order" title="1. Order of precedence">
        <p className={legalPClass}>
          If documents conflict on a specific point, the following order
          controls unless the parties expressly agree otherwise in writing:
        </p>
        <ol className={legalOlClass}>
          <li>Fully executed master services agreement (if any).</li>
          <li>Signed SOW, order form, or accepted change request.</li>
          <li>These Engagement Terms.</li>
          <li>
            Our general{" "}
            <Link
              href="/terms-and-conditions"
              className="text-brand hover:underline"
            >
              Terms &amp; Conditions
            </Link>{" "}
            for topics not covered above.
          </li>
        </ol>
      </LegalSection>

      <hr className={legalDividerClass} />

      <LegalSection id="scope" title="2. Scope definition and change control">
        <p className={legalPClass}>
          Engineering starts only after the SOW records the agreed scope in
          writing, covering:
        </p>
        <ul className={legalUlClass}>
          <li>Business objectives and in-scope / out-of-scope boundaries.</li>
          <li>Deliverable descriptions and target environments.</li>
          <li>Technical assumptions and third-party dependencies.</li>
          <li>Milestone acceptance criteria and review windows.</li>
          <li>Communication cadence and payment schedule.</li>
        </ul>
        <p className={legalPClass}>
          Discovery calls and exploratory messages are preliminary until
          confirmed in a written SOW or approved email change request. Material
          additions, new integrations, or changed targets require a written
          change request documenting schedule and fee impact before work begins.
        </p>
        <div className={legalCalloutClass}>
          <p className={cn(legalPClass, "mt-0")}>
            Clear written scope and change control protect both parties on
            fixed-fee and milestone work by keeping expectations, timelines, and
            costs transparent.
          </p>
        </div>
      </LegalSection>

      <hr className={legalDividerClass} />

      <LegalSection
        id="milestones"
        title="3. Milestones, dependencies, and acceptance"
      >
        <p className={legalPClass}>
          Projects are typically structured in phases (for example discovery,
          architecture, build, testing, and handover). Each milestone lists
          deliverables, required client inputs (assets, API keys, approvals, or
          domain/cloud access), review periods, and invoicing triggers.
        </p>
        <h3 className={legalH3Class}>Client-side delays</h3>
        <p className={legalPClass}>
          If required inputs, access, or feedback are delayed, milestone dates
          shift accordingly and are not a breach by CLYKUR. Extended pauses
          beyond the period stated in the SOW may require rescheduling or a
          written restart fee.
        </p>
        <h3 className={legalH3Class}>Review and deemed acceptance</h3>
        <p className={legalPClass}>
          Where an SOW specifies a written review window, please submit either
          approval or a consolidated list of reproducible defects against the
          agreed criteria. If neither is received after the review window and a
          written reminder, the milestone may be treated as accepted as set out
          in the SOW (without affecting mandatory consumer rights where
          applicable).
        </p>
      </LegalSection>

      <hr className={legalDividerClass} />

      <LegalSection id="communication" title="4. Founder-led delivery and governance">
        <p className={legalPClass}>
          CLYKUR is a one-person, founder-led sole proprietorship. You work
          directly with{" "}
          <strong className="text-foreground/[0.78]">the founder</strong>{" "}
          throughout discovery, architecture, engineering, and handover, with no
          account-manager handoffs.
        </p>
        <ul className={legalUlClass}>
          <li>
            One primary decision-maker on the client side for approvals and
            priorities.
          </li>
          <li>
            Written milestone notes and decisions logged in the agreed shared
            channel (email, issue tracker, or repository).
          </li>
          <li>
            Working hours anchored to India Standard Time (IST), with scheduled
            async or live overlap agreed in the SOW for international clients.
          </li>
          <li>
            Post-launch maintenance, SLAs, uptime targets, or on-call support
            apply only if expressly included in a separate support SOW.
          </li>
        </ul>
      </LegalSection>

      <hr className={legalDividerClass} />

      <LegalSection id="client" title="5. Client responsibilities">
        <ul className={legalUlClass}>
          <li>
            Provide accurate requirements, timely feedback, and lawful access to
            repositories, cloud accounts, and third-party APIs needed for the
            SOW.
          </li>
          <li>
            Hold valid rights and licences for all content, trademarks, fonts,
            datasets, and third-party materials supplied to CLYKUR.
          </li>
          <li>
            Ensure your product&apos;s end-user privacy notices, terms, tax
            settings, and sector-specific compliance meet the laws of every
            market where you launch.
          </li>
          <li>
            Maintain production backups, monitoring, credentials rotation, and
            cloud billing ownership unless the SOW expressly assigns those
            operations to CLYKUR.
          </li>
        </ul>
      </LegalSection>

      <hr className={legalDividerClass} />

      <LegalSection id="delivery" title="6. Handover, warranty, and AI tooling">
        <p className={legalPClass}>
          Deliverables are provided in the format specified in the SOW (such as
          Git repository handover, build artefacts, deployment configuration, or
          technical documentation). Any post-delivery defect-fix warranty applies
          only for the period stated in the SOW and covers reproducible defects
          against agreed specifications in supported environments.
        </p>
        <p className={legalPClass}>
          A defect warranty does not cover modifications made by the client or
          third parties after handover, unsupported browsers/devices, or outages
          and breaking changes in third-party APIs or hosting providers.
        </p>
        <h3 className={legalH3Class}>AI-assisted development and data boundaries</h3>
        <p className={legalPClass}>
          CLYKUR may use AI coding assistants to speed up scaffolding, testing,
          and documentation, while reviewing all code and architecture before
          delivery. Confidential client source code, credentials, and personal
          data are not placed into public model-training tiers or unapproved
          personal tools. Any third-party AI APIs built into your product (such
          as LLM or embedding services) operate under your own provider account
          and API terms unless agreed otherwise.
        </p>
      </LegalSection>

      <hr className={legalDividerClass} />

      <LegalSection id="outcomes" title="7. No guarantee of business outcomes">
        <p className={legalPClass}>
          CLYKUR provides software engineering execution, design, and technical
          guidance. We do <strong className="text-foreground/[0.78]">not</strong>{" "}
          guarantee revenue, user growth, fundraising results, search engine
          rankings, app-store approval, third-party API uptime, or regulatory
          approval unless a specific measurable obligation is expressly signed
          in an SOW.
        </p>
      </LegalSection>

      <hr className={legalDividerClass} />

      <LegalSection
        id="subcontractors"
        title="8. Subcontractors and personnel"
      >
        <p className={legalPClass}>
          Work is delivered directly by the founder in-house. If specialist
          subcontractors are ever proposed for a specific component (for example
          external security testing or niche media production), CLYKUR will
          disclose that in writing and obtain prior client approval, binding any
          subcontractor to equivalent confidentiality and IP assignment terms
          while remaining responsible for the contracted deliverable.
        </p>
        <p className={legalPClass}>
          Non-solicitation clauses apply only if additional named personnel or
          subcontractors are mutually engaged on a project under an SOW.
        </p>
      </LegalSection>

      <hr className={legalDividerClass} />

      <LegalSection
        id="ip"
        title="9. Confidentiality, copyright assignment, and references"
      >
        <p className={legalPClass}>
          Both parties protect confidential information shared during discovery
          and delivery. Mutual NDAs are available on request via{" "}
          <a
            href={LEGAL_MAILTO.nda}
            className="font-medium text-brand hover:underline"
          >
            {LEGAL_ENTITY.email}
          </a>
          .
        </p>
        <p className={legalPClass}>
          Because software copyright under Sections 17 and 19 of the Indian{" "}
          <strong className="text-foreground/[0.78]">
            Copyright Act, 1957
          </strong>{" "}
          does not assign automatically on a contract for services, custom
          foreground code assignment takes effect only via a signed written
          assignment clause in the SOW upon full cleared payment, clearly
          specifying assigned rights, perpetual duration (if agreed), and
          worldwide or agreed territory. Pre-existing background IP and
          open-source packages remain governed by their respective terms.
        </p>
        <p className={legalPClass}>
          CLYKUR will never publish a client&apos;s name, logo, project details,
          or testimonial as a client case study without prior written client
          authorisation.
        </p>
      </LegalSection>

      <hr className={legalDividerClass} />

      <LegalSection id="law" title="10. Payment timelines, governing law, and disputes">
        <p className={legalPClass}>
          Where applicable to eligible Micro Enterprise supplies under the
          MSMED Act, 2006 (Sections 15 and 16), agreed written credit periods
          cannot exceed 45 days from acceptance or deemed acceptance.
        </p>
        <p className={legalPClass}>
          These Engagement Terms are governed by the laws of India, with
          exclusive jurisdiction in the courts at{" "}
          <strong className="text-foreground/[0.78]">{LEGAL_VENUE_CITY}</strong>{" "}
          unless the signed SOW elects arbitration seated in {LEGAL_VENUE_CITY}{" "}
          under the Arbitration and Conciliation Act, 1996 (recommended for
          cross-border contracts). Both sides will attempt good-faith
          negotiation for thirty (30) days before initiating formal dispute
          proceedings, except for urgent injunctive relief.
        </p>
      </LegalSection>
    </LegalPageShell>
  );
}
