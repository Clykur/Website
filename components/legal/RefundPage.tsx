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

export function RefundPage() {
  return (
    <LegalPageShell
      title="Refund & Cancellation Policy"
      introSummary="How CLYKUR handles milestone payments, deposits, cancellations, chargebacks, and billing reviews for Indian and international clients."
      intro={`This Refund & Cancellation Policy governs payments made to ${LEGAL_ENTITY.legalName} (Indian sole proprietorship), for custom software engineering and consulting services. Engagements are milestone-based or time-and-materials under a written statement of work (SOW). If your signed SOW states stricter or more favourable refund terms, that SOW controls.`}
      lastUpdated={UPDATED}
    >
      <LegalSection id="nature" title="1. Nature of professional engineering fees">
        <p className={legalPClass}>
          Custom software engineering and consulting are bespoke intangible
          services where value is delivered through time, architecture, code,
          and documentation rather than physical goods. Fairness comes from
          written milestones, objective acceptance criteria, and change control.
        </p>
        <p className={legalPClass}>
          Invoices fall due on the dates or events recorded in the SOW. Unless
          the SOW expressly makes public launch a payment condition, milestone
          payment depends on meeting the written deliverable criteria rather
          than whether the client has deployed the work publicly.
        </p>
      </LegalSection>

      <hr className={legalDividerClass} />

      <LegalSection id="milestone" title="2. Milestones, deposits, taxes, and bank fees">
        <ul className={legalUlClass}>
          <li>
            <strong className="text-foreground/[0.78]">
              Milestone payments:
            </strong>{" "}
            Invoiced upon agreed milestone acceptance (or deemed acceptance as
            defined in the signed SOW and{" "}
            <Link
              href="/engagement-terms"
              className="text-brand hover:underline"
            >
              Engagement Terms
            </Link>
            ).
          </li>
          <li>
            <strong className="text-foreground/[0.78]">
              Deposits &amp; booking retainers:
            </strong>{" "}
            Reserve founder engineering capacity or fund initial discovery.
            Amounts already applied to completed work or approved third-party
            expenses are non-refundable. Any unused balance is refunded or
            credited as agreed in the SOW.
          </li>
          <li>
            <strong className="text-foreground/[0.78]">
              GST &amp; cross-border charges:
            </strong>{" "}
            Indian GST is charged only if and when CLYKUR holds active GST
            registration and the supply is taxable. Eligible exports of services
            may be zero-rated under Section 16 of the IGST Act, 2017 subject to
            statutory conditions. International wire fees, FX conversion
            spreads, and intermediary bank charges are borne by the payer unless
            agreed otherwise in writing.
          </li>
        </ul>
      </LegalSection>

      <hr className={legalDividerClass} />

      <LegalSection
        id="eligibility"
        title="3. When refunds or credits apply"
      >
        <p className={legalPClass}>
          A refund or credit may be granted in the following situations:
        </p>
        <ul className={legalUlClass}>
          <li>
            <strong className="text-foreground/[0.78]">
              Material non-performance:
            </strong>{" "}
            CLYKUR materially fails to deliver a prepaid milestone through no
            fault or delay of the client, and cannot cure the shortfall within a
            written remedy window.
          </li>
          <li>
            <strong className="text-foreground/[0.78]">
              Duplicate or erroneous payments:
            </strong>{" "}
            Verified duplicate charges or overpayments are refunded or credited
            promptly after bank reconciliation.
          </li>
          <li>
            <strong className="text-foreground/[0.78]">
              CLYKUR-initiated cancellation:
            </strong>{" "}
            If CLYKUR cancels an engagement for reasons other than client
            breach, any prepaid balance for undelivered work is refunded or
            credited (net of verified, authorised non-recoverable third-party
            pass-through costs).
          </li>
          <li>
            <strong className="text-foreground/[0.78]">
              Mandatory statutory rights:
            </strong>{" "}
            Nothing in this Policy limits non-waivable remedies under the
            Consumer Protection Act, 2019 or applicable foreign consumer law
            where a transaction legally qualifies as a consumer transaction.
          </li>
        </ul>
      </LegalSection>

      <hr className={legalDividerClass} />

      <LegalSection id="nonrefund" title="4. Non-refundable scenarios">
        <p className={legalPClass}>
          Payments are generally non-refundable for:
        </p>
        <ul className={legalUlClass}>
          <li>
            Completed milestones accepted in writing, deemed accepted under the
            SOW, or put into production use without timely written objection.
          </li>
          <li>
            Time-and-materials hours actually worked and documented under the
            SOW.
          </li>
          <li>
            Authorised third-party pass-through costs (cloud hosting, domains,
            paid APIs, fonts, or software licences) once purchased or consumed.
          </li>
          <li>
            Client change of mind, internal reprioritisation, or prolonged
            inactivity after engineering work has commenced (fees for effort
            completed remain payable).
          </li>
        </ul>
      </LegalSection>

      <hr className={legalDividerClass} />

      <LegalSection
        id="cancellation"
        title="5. Cancellation and termination"
      >
        <h3 className={legalH3Class}>Client termination for convenience</h3>
        <p className={legalPClass}>
          Either party may terminate an engagement on the written notice stated
          in the SOW. On client termination for convenience, the client pays for
          work completed through the termination date, any pro-rated in-progress
          milestone work documented in the SOW, and authorised non-cancellable
          third-party costs.
        </p>
        <h3 className={legalH3Class}>Termination for material breach</h3>
        <p className={legalPClass}>
          On termination for uncured material breach (such as non-payment or
          persistent refusal to supply essential inputs), undisputed amounts due
          remain payable. CLYKUR may pause active access or defer unassigned
          deliverables following written notice as permitted by contract and
          law.
        </p>
      </LegalSection>

      <hr className={legalDividerClass} />

      <LegalSection id="chargeback" title="6. Payment disputes and chargebacks">
        <p className={legalPClass}>
          Please contact{" "}
          <a
            href={LEGAL_MAILTO.general}
            className="font-medium text-brand hover:underline"
          >
            {LEGAL_ENTITY.email}
          </a>{" "}
          before filing a bank reversal or card chargeback so billing errors can
          be resolved quickly. Where a chargeback is filed on an undisputed,
          contractually due invoice without prior notice, CLYKUR reserves the
          right to pause ongoing work and pursue lawful recovery of the overdue
          amount.
        </p>
      </LegalSection>

      <hr className={legalDividerClass} />

      <LegalSection id="process" title="7. How to request a billing review">
        <p className={legalPClass}>
          Email{" "}
          <a
            href={`mailto:${LEGAL_ENTITY.email}?subject=${encodeURIComponent("Refund or billing review")}`}
            className="font-medium text-brand hover:underline"
          >
            {LEGAL_ENTITY.email}
          </a>{" "}
          with your invoice number, SOW reference, a concise factual summary,
          and supporting correspondence.
        </p>
        <div className={legalCalloutClass}>
          <ul className={cn(legalUlClass, "mb-0 space-y-2.5")}>
            <li>
              <strong className="text-foreground/[0.78]">
                Target acknowledgement:
              </strong>{" "}
              within five (5) Indian business days of receipt.
            </li>
            <li>
              <strong className="text-foreground/[0.78]">
                Target review completion:
              </strong>{" "}
              within twenty (20) Indian business days (longer only if complex
              third-party or bank records are required, in which case we will
              notify you). Approved refunds are initiated back to the original
              payment method; bank settlement times vary.
            </li>
          </ul>
        </div>
        <p className={legalPClass}>
          Note: CLYKUR provides bespoke B2B software services rather than an
          inventory or marketplace e-commerce platform under the Consumer
          Protection (E-Commerce) Rules, 2020; any statutory consumer rights
          that apply to a particular transaction remain unaffected.
        </p>
      </LegalSection>

      <hr className={legalDividerClass} />

      <LegalSection id="law" title="8. Governing law">
        <p className={legalPClass}>
          This Policy is governed by the laws of India. Subject to mandatory
          consumer forums or arbitration agreed in a signed SOW, courts at{" "}
          <strong className="text-foreground/[0.78]">{LEGAL_VENUE_CITY}</strong>{" "}
          have exclusive jurisdiction over billing disputes.
        </p>
      </LegalSection>
    </LegalPageShell>
  );
}
