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

const UPDATED = "29 December 2026";

export function EmploymentPage() {
  return (
    <LegalPageShell
      title="Working Standards & Employment Policy"
      introSummary="Current staffing disclosure and baseline standards that would apply if CLYKUR hires employees, interns, or independent contractors."
      intro={`${LEGAL_ENTITY.tradeName} (${LEGAL_ENTITY.legalName}) is currently a one-person, founder-led Indian sole proprietorship based in ${LEGAL_VENUE_CITY} with no salaried employees and no open roles. This page states our current working standards and the baseline expectations for any future employee, intern, or independent contractor engaged under a written agreement.`}
      lastUpdated={UPDATED}
    >
      <LegalSection id="current-status" title="1. Current staffing status">
        <div className={legalCalloutClass}>
          <p className={legalPClass}>
            <strong className="text-foreground/[0.84]">
              Current reality:
            </strong>{" "}
            CLYKUR currently operates solely through its proprietor (1 person),
            with <strong className="text-foreground/[0.8]">no employees</strong>
            , no HR department, no Internal Committee threshold triggered, and{" "}
            <strong className="text-foreground/[0.8]">
              no open job positions
            </strong>
            . Check{" "}
            <Link href="/careers" className="text-brand hover:underline">
              /careers
            </Link>{" "}
            for current status.
          </p>
        </div>
        <p className={legalPClass}>
          Employment-specific statutes referenced below apply only if and when
          CLYKUR hires staff or crosses the applicable statutory headcount
          threshold. Contractor relationships are governed by written
          consultancy agreements and do not automatically create employment
          status; true legal classification depends on actual working terms
          under Indian law.
        </p>
      </LegalSection>

      <hr className={legalDividerClass} />

      <LegalSection id="conduct" title="2. Conduct, ethics, and security">
        <p className={legalPClass}>
          Anyone engaged to perform work for or on behalf of CLYKUR is expected
          to follow these standards:
        </p>
        <ul className={legalUlClass}>
          <li>
            Treat clients, partners, vendors, and collaborators professionally
            and without discrimination or harassment across every channel.
          </li>
          <li>
            Disclose conflicts of interest in writing before accepting
            overlapping work involving CLYKUR clients or confidential material.
          </li>
          <li>
            Zero tolerance for bribery, fraud, theft, falsified records, or
            unauthorised access or data exfiltration.
          </li>
          <li>
            Enable multi-factor authentication on work accounts, use only
            approved repositories and tools, and report suspected security
            incidents immediately to{" "}
            <a
              href={LEGAL_MAILTO.security}
              className="font-medium text-brand hover:underline"
            >
              {LEGAL_ENTITY.email}
            </a>
            .
          </li>
        </ul>
      </LegalSection>

      <hr className={legalDividerClass} />

      <LegalSection id="posh" title="3. Workplace safety and POSH Act, 2013">
        <p className={legalPClass}>
          CLYKUR is committed to a safe, respectful, harassment-free working
          environment. Under the{" "}
          <strong className="text-foreground/[0.78]">
            Sexual Harassment of Women at Workplace (Prevention, Prohibition and
            Redressal) Act, 2013
          </strong>{" "}
          (POSH Act):
        </p>
        <ul className={legalUlClass}>
          <li>
            An <strong className="text-foreground/[0.78]">Internal Committee (IC)</strong>{" "}
            is legally required only for workplaces with{" "}
            <strong className="text-foreground/[0.78]">
              10 or more employees
            </strong>
            . Because CLYKUR currently has 1 person, no IC is constituted.
          </li>
          <li>
            Under <strong className="text-foreground/[0.78]">Section 6</strong>{" "}
            of the POSH Act, complaints from establishments with fewer than 10
            workers (or complaints involving the employer) fall under the
            jurisdiction of the district{" "}
            <strong className="text-foreground/[0.78]">
              Local Committee (LC)
            </strong>{" "}
            constituted by the District Officer (or submitted via the Government
            of India&apos;s SHe-Box portal).
          </li>
          <li>
            If CLYKUR reaches 10 or more employees, an Internal Committee and
            statutory annual disclosures will be established in line with the
            Act. Retaliation against any good-faith complainant or witness is
            strictly prohibited.
          </li>
        </ul>
      </LegalSection>

      <hr className={legalDividerClass} />

      <LegalSection id="confidentiality" title="4. Confidentiality and client data">
        <p className={legalPClass}>
          Contributors who handle client code, credentials, business plans, or
          personal data governed by the Digital Personal Data Protection Act,
          2023 (and, while in force until 13 May 2027, Section 43A / SPDI Rules,
          2011) must use that data solely for authorised project work, never
          paste confidential material into personal or unapproved AI tools, and
          return or securely delete all copies upon completion of the
          engagement.
        </p>
      </LegalSection>

      <hr className={legalDividerClass} />

      <LegalSection id="ip" title="5. Intellectual property and open source">
        <ul className={legalUlClass}>
          <li>
            <strong className="text-foreground/[0.78]">
              Employees (when hired):
            </strong>{" "}
            Under Section 17(c) of the Copyright Act, 1957, works created by a
            salaried employee in the course of employment belong to the employer
            unless agreed otherwise.
          </li>
          <li>
            <strong className="text-foreground/[0.78]">
              Independent contractors &amp; interns:
            </strong>{" "}
            Under Sections 17 and 19 of the Copyright Act, 1957, software code
            does not assign automatically on a contract for services. Any
            contractor or intern agreement must contain a signed written present
            assignment specifying the rights assigned, duration, and territory.
          </li>
          <li>
            <strong className="text-foreground/[0.78]">Open source:</strong>{" "}
            Third-party open-source packages or external code contributions
            require prior licence review to avoid copyleft or client-contract
            conflicts.
          </li>
        </ul>
      </LegalSection>

      <hr className={legalDividerClass} />

      <LegalSection
        id="indian-statutes"
        title="6. Exit, non-compete limits, and statutory thresholds"
      >
        <h3 className={legalH3Class}>
          Post-employment non-compete clauses (Indian Contract Act, 1872)
        </h3>
        <p className={legalPClass}>
          Under{" "}
          <strong className="text-foreground/[0.78]">Section 27</strong> of the
          Indian Contract Act, 1872, post-employment non-compete covenants that
          restrain a person from exercising a lawful profession, trade, or
          business after the contract ends are{" "}
          <strong className="text-foreground/[0.78]">void in India</strong>{" "}
          regardless of duration or geography. CLYKUR relies on lawful
          exclusivity during active engagements, enforceable confidentiality /
          NDA obligations, and IP assignment clauses rather than unenforceable
          post-employment non-competes.
        </p>
        <h3 className={legalH3Class}>
          Statutory thresholds (not currently triggered)
        </h3>
        <ul className={legalUlClass}>
          <li>
            <strong className="text-foreground/[0.78]">
              Karnataka Shops and Commercial Establishments Act, 1961:
            </strong>{" "}
            Applies to covered commercial establishments in Karnataka; registration
            status and exemptions for a one-person practice should be verified
            with local counsel / e-Karmika based on premises and staffing.
          </li>
          <li>
            <strong className="text-foreground/[0.78]">
              Payment of Gratuity Act, 1972 &amp; Industrial Employment
              (Standing Orders) Act, 1946:
            </strong>{" "}
            Apply only once statutory employee headcount thresholds are reached
            (10+ employees for Gratuity; 100+ employees centrally, or lower
            state thresholds where notified, for Standing Orders).
          </li>
          <li>
            <strong className="text-foreground/[0.78]">
              Tax forms (Form 16 / Form 16A):
            </strong>{" "}
            Form 16 applies strictly to salaried employees where TDS on salary
            is deducted; payments to independent contractors follow applicable
            TDS rules (e.g., Form 16A) where threshold conditions apply.
          </li>
        </ul>
      </LegalSection>

      <hr className={legalDividerClass} />

      <LegalSection id="updates" title="7. Updates and legal review">
        <p className={legalPClass}>
          This document will be expanded with formal onboarding, leave, payroll,
          and statutory compliance policies before CLYKUR hires its first
          salaried employee. For questions regarding collaborations or this
          page, email{" "}
          <a
            href={LEGAL_MAILTO.general}
            className="font-medium text-brand hover:underline"
          >
            {LEGAL_ENTITY.email}
          </a>
          .
        </p>
      </LegalSection>
    </LegalPageShell>
  );
}
