import Link from "next/link";
import { LEGAL_ENTITY, LEGAL_MAILTO } from "@/lib/legal-entity";
import { SITE_URL } from "@/lib/site-config";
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

const UPDATED = "29 December 2026";

export function TermsPage() {
  return (
    <LegalPageShell
      title="Terms & Conditions"
      introSummary="These Terms govern website use, acceptable conduct, AI assistant disclaimers, intellectual property, and the baseline legal framework for engagements with CLYKUR."
      intro={`These Terms & Conditions (“Terms”) govern access to ${SITE_URL}, pre-contractual enquiries, use of our website assistant, and the default legal terms for software engineering Services provided by ${LEGAL_ENTITY.legalName}. They are written for an India-based sole proprietorship serving clients in India and internationally, and should be read together with our Privacy Policy, Engagement Terms, and Refund Policy.`}
      lastUpdated={UPDATED}
    >
      <LegalSection id="about" title="1. Contracting entity and contract hierarchy">
        <p className={legalPClass}>
          <strong className="text-foreground/[0.82]">
            {LEGAL_ENTITY.tradeName}
          </strong>{" "}
          (“CLYKUR”, “we”, “us”, “our”) is the trade name of{" "}
          <strong className="text-foreground/[0.82]">
            {LEGAL_ENTITY.legalName}
          </strong>
          , a one-person, founder-led{" "}
          <strong className="text-foreground/[0.78]">
            {LEGAL_ENTITY.businessStructure.toLowerCase()}
          </strong>{" "}
          based in{" "}
          <strong className="text-foreground/[0.78]">{LEGAL_VENUE_CITY}</strong>.
          CLYKUR is not an incorporated private limited company or LLP.
        </p>
        <p className={legalPClass}>
          CLYKUR holds Udyam MSME registration{" "}
          <a
            href={LEGAL_ENTITY.udyamVerificationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium tabular-nums text-brand underline-offset-2 hover:underline"
          >
            {LEGAL_ENTITY.udyamRegistrationNumber}
          </a>{" "}
          (Micro enterprise, Services). Udyam MSME registration is legally
          separate from GST registration; current GST status and applicable tax
          invoicing particulars are confirmed prior to each paid engagement.
        </p>
        <p className={legalPClass}>
          In these Terms,{" "}
          <strong className="text-foreground/[0.78]">SOW</strong> means a
          written statement of work, order form, or engagement letter signed or
          expressly accepted in writing by both parties, together with any
          written change orders.
        </p>
        <p className={legalPClass}>
          If a fully executed master services agreement or SOW conflicts with
          these Terms, that signed document controls solely for that engagement.
          These Terms continue to govern website access, pre-contractual
          communications, and any subject not covered by the SOW.
        </p>
        <p className={legalPClass}>
          By accessing{" "}
          <a
            href={SITE_URL}
            className="font-medium text-brand underline-offset-2 hover:underline"
          >
            {SITE_URL.replace(/^https?:\/\//, "")}
          </a>
          , submitting a project brief, or signing an SOW, you confirm that you
          have authority to bind yourself or your organisation and agree to
          these Terms.
        </p>
      </LegalSection>

      <hr className={legalDividerClass} />

      <LegalSection id="scope" title="2. Services, showcase, and acceptable use">
        <h3 className={legalH3Class}>Scope of Services</h3>
        <p className={legalPClass}>
          Services may include custom software development, web and mobile
          application engineering, SaaS and MVP builds, UI/UX design, practical
          AI integrations and automation, cloud deployment, maintenance, and
          technical consulting. Specific deliverables, acceptance criteria,
          timelines, and support obligations exist only when recorded in a
          written SOW.
        </p>
        <h3 className={legalH3Class}>Portfolio and internal builds</h3>
        <p className={legalPClass}>
          Projects presented in our Engineering Showcase and Case Studies are
          internal builds, prototypes, and reference architectures unless
          expressly labelled otherwise with client authorisation. They are
          published to demonstrate technical approach and architecture, not as
          guarantees of commercial outcomes.
        </p>
        <h3 className={legalH3Class}>Acceptable Use Policy</h3>
        <p className={legalPClass}>
          When using our website, website assistant, or deliverables supplied
          under an engagement, you must not:
        </p>
        <ul className={legalUlClass}>
          <li>
            Break applicable law, including the Information Technology Act,
            2000, export controls, sanctions, or data protection statutes.
          </li>
          <li>
            Submit unlawful, defamatory, infringing, obscene, or deceptive
            content, or upload malware or harmful code.
          </li>
          <li>
            Probe, scan, overload, scrape in a way that degrades service,
            bypass rate limits or bot verification, or attempt unauthorised
            access to CLYKUR systems or data.
          </li>
          <li>
            Input passwords, payment card data, government IDs, health records,
            or confidential trade secrets into the public website chat widget.
          </li>
          <li>
            Copy, republish, or commercially redistribute website copy,
            graphics, or proprietary materials without written permission,
            except where a licence (such as an open-source licence on specific
            code) or mandatory law allows.
          </li>
        </ul>
      </LegalSection>

      <hr className={legalDividerClass} />

      <LegalSection
        id="ai-disclaimer"
        title="3. AI assistant, content, and professional-advice disclaimer"
      >
        <div className={legalCalloutClass}>
          <p className={legalPClass}>
            <strong className="text-foreground/[0.84]">
              General information only:
            </strong>{" "}
            Website pages, blog articles, FAQs, budget qualification bands, and
            replies from the automated CLYKUR Assistant are provided for general
            informational purposes. They do{" "}
            <strong className="text-foreground/[0.8]">not</strong> constitute
            legal, tax, accounting, security certification, regulatory, or
            binding commercial advice.
          </p>
        </div>
        <ul className={legalUlClass}>
          <li>
            <strong className="text-foreground/[0.78]">
              Automated chat outputs:
            </strong>{" "}
            The website assistant uses a third-party large language model
            (Google Gemini API) grounded in public site content. AI-generated
            responses may be incomplete or inaccurate and cannot bind CLYKUR to
            any price, deadline, scope, or legal commitment.
          </li>
          <li>
            <strong className="text-foreground/[0.78]">
              AI-assisted engineering:
            </strong>{" "}
            CLYKUR may use AI-assisted developer tooling to accelerate
            scaffolding, documentation, or testing. Architecture decisions,
            security boundaries, code review, and production release approval
            remain human-reviewed. Any third-party AI APIs integrated into a
            client&apos;s software are governed by that provider&apos;s terms
            and client approval.
          </li>
          <li>
            <strong className="text-foreground/[0.78]">
              No regulatory certification:
            </strong>{" "}
            CLYKUR does not issue legal sign-off, SOC 2, ISO 27001, HIPAA, GDPR,
            or DPDP compliance certificates. Clients remain responsible for
            sector-specific legal review and regulatory filings in the markets
            where they operate.
          </li>
        </ul>
      </LegalSection>

      <hr className={legalDividerClass} />

      <LegalSection id="payments" title="4. Fees, taxes, invoicing, and payment">
        <p className={legalPClass}>
          Fees, currency (INR or USD, as agreed), milestones, expenses, and due
          dates are defined solely in the SOW or invoice. Budget bands on{" "}
          <Link href="/contact" className="text-brand hover:underline">
            /contact
          </Link>{" "}
          are enquiry qualification ranges only, not published prices or offers.
        </p>
        <ul className={legalUlClass}>
          <li>
            <strong className="text-foreground/[0.78]">
              Taxes and GST distinction:
            </strong>{" "}
            Indian GST is charged only if and when CLYKUR holds active GST
            registration and the supply is taxable under Indian GST law. Export
            of services may qualify as zero-rated under Section 16 of the IGST
            Act, 2017 subject to registration, Letter of Undertaking (LUT), and
            statutory export conditions. You are responsible for applicable bank
            charges, wire fees, and foreign taxes, and any statutory withholding
            tax certificates (TDS) must be issued promptly.
          </li>
          <li>
            <strong className="text-foreground/[0.78]">
              Payment timelines (MSMED Act, 2006):
            </strong>{" "}
            Where CLYKUR supplies eligible services as a registered Micro
            Enterprise under the Micro, Small and Medium Enterprises Development
            Act, 2006, Section 15 sets a statutory maximum payment period of 45
            days from acceptance or deemed acceptance under a written agreement
            (or 15 days without one). Delayed payments beyond the statutory
            appointed day may attract compound interest with monthly rests at
            three times the bank rate notified by the Reserve Bank of India
            under Section 16, where applicable under Indian law.
          </li>
          <li>
            <strong className="text-foreground/[0.78]">Suspension:</strong>{" "}
            Following written notice, CLYKUR may pause ongoing Services or defer
            final production handover for materially overdue undisputed
            invoices, subject to applicable law.
          </li>
        </ul>
      </LegalSection>

      <hr className={legalDividerClass} />

      <LegalSection
        id="ip"
        title="5. Intellectual property, copyright, and open source"
      >
        <p className={legalPClass}>
          Copyright in software and creative works in India is governed by the{" "}
          <strong className="text-foreground/[0.78]">
            Copyright Act, 1957
          </strong>
          , and brand identifiers by applicable law including the{" "}
          <strong className="text-foreground/[0.78]">
            Trade Marks Act, 1999
          </strong>{" "}
          (where registered or protected under common law).
        </p>
        <ul className={legalUlClass}>
          <li>
            <strong className="text-foreground/[0.78]">
              CLYKUR Background IP:
            </strong>{" "}
            CLYKUR retains ownership of pre-existing tools, reusable libraries,
            templates, boilerplate, and general engineering know-how created
            before or independently of an engagement. Where embedded in client
            deliverables, the SOW grants a defined licence to use them as part
            of the deliverable.
          </li>
          <li>
            <strong className="text-foreground/[0.78]">
              Client-owned Foreground IP (Section 19 assignment):
            </strong>{" "}
            Under Sections 17 and 19 of the Copyright Act, 1957, copyright in
            custom software written under a contract for services does not
            transfer automatically by payment alone. Assignment of custom
            foreground deliverables to the client takes effect{" "}
            <strong className="text-foreground/[0.78]">
              only upon full cleared payment of the applicable fees and via a
              signed written assignment clause
            </strong>{" "}
            in the SOW specifying the rights, duration, and territory assigned.
          </li>
          <li>
            <strong className="text-foreground/[0.78]">
              Client materials &amp; third-party software:
            </strong>{" "}
            You retain ownership of content, trademarks, datasets, and
            credentials you supply, and grant CLYKUR a limited licence to use
            them solely to perform the SOW. Third-party APIs, fonts, cloud
            platforms, and open-source packages remain governed by their
            respective licences.
          </li>
          <li>
            <strong className="text-foreground/[0.78]">
              Website source &amp; repository licence:
            </strong>{" "}
            Any public code repository made available separately is governed by
            the licence file attached to that repository; website brand assets,
            written articles, and trademarks remain protected and are not
            licensed for deceptive or competing commercial use.
          </li>
          <li>
            <strong className="text-foreground/[0.78]">
              Copyright or infringement notice:
            </strong>{" "}
            If you believe content hosted on this website infringes your
            intellectual property rights, email{" "}
            <a
              href={LEGAL_MAILTO.general}
              className="font-medium text-brand hover:underline"
            >
              {LEGAL_ENTITY.email}
            </a>{" "}
            with identifying URLs and proof of ownership for prompt review.
          </li>
        </ul>
      </LegalSection>

      <hr className={legalDividerClass} />

      <LegalSection id="confidential" title="6. Confidentiality">
        <p className={legalPClass}>
          Each party must protect the other&apos;s non-public business,
          technical, and financial information with at least reasonable care and
          use it solely to evaluate or perform the engagement.
        </p>
        <p className={legalPClass}>
          Confidentiality obligations survive termination for the period stated
          in the SOW or NDA (or three to five years if not specified, subject to
          written agreement). Trade secrets remain protected for as long as they
          remain non-public without breach. Mandatory disclosures required by
          law or court order are permitted with prompt notice where lawful.
        </p>
      </LegalSection>

      <hr className={legalDividerClass} />

      <LegalSection id="warranties" title="7. Warranties and disclaimers">
        <p className={legalPClass}>
          Except as expressly written in a signed SOW, this website and its
          content are provided{" "}
          <strong className="text-foreground/[0.78]">“as is”</strong> and{" "}
          <strong className="text-foreground/[0.78]">“as available”</strong>.
        </p>
        <p className={legalPClass}>
          To the extent permitted under applicable law (including the Indian
          Contract Act, 1872 and the Information Technology Act, 2000), CLYKUR
          disclaims implied warranties of merchantability, fitness for a
          particular purpose, uninterrupted availability, and non-infringement,
          without limiting any non-waivable statutory rights.
        </p>
      </LegalSection>

      <hr className={legalDividerClass} />

      <LegalSection id="liability" title="8. Limitation of liability">
        <p className={legalPClass}>
          Nothing in these Terms limits liability for fraud, wilful misconduct,
          death or personal injury caused by negligence, or any liability that
          cannot be excluded or capped under mandatory law.
        </p>
        <p className={legalPClass}>
          Subject to the above and unless a signed SOW states otherwise:
        </p>
        <ul className={legalUlClass}>
          <li>
            CLYKUR&apos;s aggregate liability arising out of or connected to a
            paid engagement is limited to the fees actually paid by the client
            for the specific milestone or twelve-month period giving rise to the
            claim (or INR 10,000 / USD 120 equivalent for free website browsing
            claims where permitted by law, subject to legal review).
          </li>
          <li>
            Neither party is liable for indirect, consequential, incidental,
            special, or punitive damages, or for lost profits, revenue, data, or
            goodwill, except where non-waivable law forbids that exclusion.
          </li>
        </ul>
      </LegalSection>

      <hr className={legalDividerClass} />

      <LegalSection id="indemnity" title="9. Client indemnity">
        <p className={legalPClass}>
          In commercial engagements, the client agrees to indemnify and hold
          harmless {LEGAL_ENTITY.legalName} against third-party claims, damages, and reasonable legal costs
          arising directly from: (a) client-supplied content, datasets,
          credentials, or instructions that infringe third-party rights or break
          the law; (b) unlawful use or deployment of deliverables by the client;
          or (c) client breach of the SOW or these Terms, except to the extent
          caused by CLYKUR&apos;s negligence, breach, or wilful misconduct.
        </p>
      </LegalSection>

      <hr className={legalDividerClass} />

      <LegalSection id="termination" title="10. Termination, force majeure, and survival">
        <p className={legalPClass}>
          We may restrict website access if you violate the Acceptable Use rules
          or attempt to abuse site infrastructure. Commercial engagements end in
          accordance with the SOW and{" "}
          <Link href="/refund-policy" className="text-brand hover:underline">
            Refund Policy
          </Link>
          .
        </p>
        <p className={legalPClass}>
          Neither party is liable for delays caused by force majeure events
          beyond reasonable control (such as natural disasters, utility or
          internet outages, war, or government orders), provided prompt notice is
          given. Payment obligations for work already completed are not excused.
        </p>
        <p className={legalPClass}>
          Clauses covering payment, IP ownership, confidentiality, disclaimers,
          liability limits, indemnity, governing law, and dispute resolution
          survive termination where relevant.
        </p>
      </LegalSection>

      <hr className={legalDividerClass} />

      <LegalSection
        id="law"
        title="11. Governing law, consumer rights, and dispute resolution"
      >
        <p className={legalPClass}>
          These Terms are governed by the laws of{" "}
          <strong className="text-foreground/[0.78]">India</strong>.
        </p>
        <p className={legalPClass}>
          Subject to mandatory statutory forums (including consumer commissions
          where a transaction qualifies under the Consumer Protection Act, 2019,
          or non-waivable foreign consumer law), the courts at{" "}
          <strong className="text-foreground/[0.78]">{LEGAL_VENUE_CITY}</strong>{" "}
          have exclusive jurisdiction over disputes arising from this website or
          these Terms.
        </p>
        <p className={legalPClass}>
          Before formal proceedings, both parties agree to attempt good-faith
          negotiation for thirty (30) days (except where urgent injunctive
          relief is necessary). For cross-border engagements, a signed SOW may
          elect arbitration seated in {LEGAL_VENUE_CITY} under the Arbitration
          and Conciliation Act, 1996, in English.
        </p>
      </LegalSection>

      <hr className={legalDividerClass} />

      <LegalSection id="misc" title="12. Notices, electronic records, and updates">
        <ul className={legalUlClass}>
          <li>
            <strong className="text-foreground/[0.78]">
              Electronic contracting:
            </strong>{" "}
            Electronic communications, emails, and digital acceptance form valid
            electronic records under the Information Technology Act, 2000 and
            the Indian Contract Act, 1872, subject to statutory execution
            formalities for specific instruments (such as signed copyright
            assignments under Section 19 of the Copyright Act, 1957).
          </li>
          <li>
            <strong className="text-foreground/[0.78]">Assignment:</strong>{" "}
            Neither party may assign an active SOW without prior written consent
            of the other, except in connection with a documented business
            reorganisation or succession where permitted by law.
          </li>
          <li>
            <strong className="text-foreground/[0.78]">Formal notices:</strong>{" "}
            Send notices to{" "}
            <a
              href={LEGAL_MAILTO.general}
              className="font-medium text-brand hover:underline"
            >
              {LEGAL_ENTITY.email}
            </a>{" "}
            or to the notice address stated on your signed SOW or invoice.
          </li>
          <li>
            <strong className="text-foreground/[0.78]">
              Severability &amp; updates:
            </strong>{" "}
            If any clause is unenforceable, the remaining clauses continue in
            effect. Updated Terms carry a revised &quot;Last updated&quot; date
            and do not retroactively alter signed SOWs without written mutual
            agreement.
          </li>
        </ul>
      </LegalSection>
    </LegalPageShell>
  );
}
