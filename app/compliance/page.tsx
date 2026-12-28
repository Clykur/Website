import Link from "next/link";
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

const PATH = "/compliance";
const UPDATED = "29 December 2026";

export const metadata = buildPageMetadata({
  title: "Compliance",
  description:
    "CLYKUR compliance overview: sole-proprietorship identity, Udyam MSME registration, GST distinction, data protection, contracting, and international client practices.",
  path: PATH,
});

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Compliance", href: PATH },
];

export default function CompliancePage() {
  const schemas = [
    webPageSchemaFromPath({
      title: "Compliance",
      description:
        "CLYKUR compliance, regulatory, and procurement information for clients in India and internationally.",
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
        title="Compliance"
        introSummary="Transparent business identity, registrations, data-protection posture, and contracting standards for procurement and legal review."
        intro="This page summarises how CLYKUR identifies its sole proprietorship, distinguishes Udyam MSME registration from GST registration, approaches Indian and international data-protection laws, and contracts with clients. It supplements our Terms & Conditions, Privacy Policy, and Engagement Terms."
        lastUpdated={UPDATED}
        showEntityTop
      >
        <LegalSection id="company" title="Business identity">
          <p className={legalPClass}>
            <strong className="text-foreground/[0.78]">
              {LEGAL_ENTITY.tradeName}
            </strong>{" "}
            is a trade name operated as a one-person, founder-led Indian sole
            proprietorship by{" "}
            <strong className="text-foreground/[0.78]">
              {LEGAL_ENTITY.legalName}
            </strong>
            . It is classified as a{" "}
            {LEGAL_ENTITY.enterpriseType.toLowerCase()} enterprise under
            India&apos;s Udyam MSME framework, with major activity in{" "}
            {LEGAL_ENTITY.majorActivity.toLowerCase()}. Public location:{" "}
            {LEGAL_ENTITY.publicLocation}.
          </p>
          <p className={legalPClass}>
            CLYKUR is not an incorporated private limited company or LLP, and
            maintains no foreign subsidiaries or offices outside India. Full
            contracting and notice particulars are confirmed in writing prior to
            each engagement.
          </p>
        </LegalSection>

        <hr className={legalDividerClass} />

        <LegalSection id="regulatory" title="Regulatory framework and scope">
          <p className={legalPClass}>
            CLYKUR operates under applicable Indian commercial, tax, contract,
            intellectual-property, and information-technology laws (including
            the Indian Contract Act, 1872, Copyright Act, 1957, Information
            Technology Act, 2000, and MSMED Act, 2006 where applicable).
          </p>
          <p className={legalPClass}>
            Applicability of state-level registrations such as the Karnataka
            Shops and Commercial Establishments Act, 1961 (e-Karmika) depends on
            premises, staffing, and current business operations and is verified
            with professional advisers. CLYKUR does not hold or claim SOC 2, ISO
            27001, HIPAA, or GDPR certification, and does not provide legal,
            tax, or regulatory sign-off for client products.
          </p>
        </LegalSection>

        <hr className={legalDividerClass} />

        <LegalSection id="gst" title="GST registration (separate from Udyam)">
          <p className={legalPClass}>
            {LEGAL_ENTITY.gstin
              ? `GSTIN: ${LEGAL_ENTITY.gstin}.`
              : `${LEGAL_ENTITY.gstStatus} Contact us before engaging for the tax documentation that applies to your transaction.`}
          </p>
          <p className={legalPClass}>
            Under Indian GST law (CGST/IGST Acts, 2017 and Notification No.
            10/2017-Integrated Tax), Karnataka service suppliers generally have
            an aggregate PAN-based turnover threshold of ₹20 lakh for mandatory
            registration. Voluntary registration is required if exporting
            services under a Letter of Undertaking (LUT, FORM GST RFD-11) as a
            zero-rated supply under Section 16 of the IGST Act. Confirm current
            GST status before issuing or requesting tax invoices.
          </p>
        </LegalSection>

        <hr className={legalDividerClass} />

        <LegalSection id="udyam" title="MSME / Udyam registration">
          <p className={legalPClass}>
            Udyam registration number:{" "}
            <strong className="text-foreground/[0.78]">
              {LEGAL_ENTITY.udyamRegistrationNumber}
            </strong>{" "}
            ({LEGAL_ENTITY.enterpriseType} enterprise,{" "}
            {LEGAL_ENTITY.majorActivity}). Verify directly on the official
            Government of India portal:{" "}
            <a
              href={LEGAL_ENTITY.udyamVerificationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-brand underline underline-offset-2 hover:opacity-85"
            >
              udyamregistration.gov.in
            </a>
            .
          </p>
          <p className={legalPClass}>
            For eligible Indian B2B contracts with registered Micro Enterprises,
            Sections 15 and 16 of the MSMED Act, 2006 set a maximum 45-day
            written payment cycle (15 days without a written agreement) and
            statutory compound interest on delayed payments.
          </p>
        </LegalSection>

        <hr className={legalDividerClass} />

        <LegalSection id="data" title="Data protection and cybersecurity">
          <p className={legalPClass}>
            Our{" "}
            <Link
              href="/privacy-policy"
              className="font-medium text-brand hover:underline"
            >
              Privacy Policy
            </Link>{" "}
            documents actual website data flows, processors, opt-in cookie
            consent, India&apos;s DPDP Act, 2023 / DPDP Rules, 2025 phased
            commencement timeline (Phase 3 effective 13 May 2027), transitional
            SPDI Rules, 2011 / Section 43A IT Act status, and relevant
            international frameworks (EEA GDPR, UK GDPR / Data (Use and Access)
            Act 2025, US state privacy laws, and UAE PDPL status).
          </p>
          <p className={legalPClass}>
            <strong className="text-foreground/[0.78]">
              Data Processing Agreement (DPA):
            </strong>{" "}
            available on request for clients requiring processor terms or
            cross-border safeguards. Email{" "}
            <a
              href={LEGAL_MAILTO.dpa}
              className="font-medium text-brand hover:underline"
            >
              {LEGAL_ENTITY.email}
            </a>{" "}
            with subject &quot;DPA request&quot;.
          </p>
          <p className={legalPClass}>
            See{" "}
            <Link
              href="/security"
              className="font-medium text-brand hover:underline"
            >
              Security
            </Link>{" "}
            for operational controls and CERT-In Directions (28 April 2022)
            awareness notes.
          </p>
        </LegalSection>

        <hr className={legalDividerClass} />

        <LegalSection id="confidentiality" title="Confidentiality and NDAs">
          <p className={legalPClass}>
            Non-public information shared during discovery and delivery is
            handled solely by the founder under contractual confidentiality
            duties. Mutual NDAs are available on request:{" "}
            <a
              href={LEGAL_MAILTO.nda}
              className="font-medium text-brand hover:underline"
            >
              request an NDA
            </a>
            .
          </p>
        </LegalSection>

        <hr className={legalDividerClass} />

        <LegalSection id="contracting" title="Contracting process">
          <ul className={legalUlClass}>
            <li>Written discovery scope, assumptions, and deliverables.</li>
            <li>
              Signed statement of work (including explicit Copyright Act, 1957
              Section 19 assignment language for custom code upon cleared
              payment).
            </li>
            <li>Optional master services agreement for ongoing programmes.</li>
            <li>Milestone acceptance, written change control, and handover.</li>
          </ul>
          <p className={legalPClass}>
            Request a sample service agreement or vendor pack:{" "}
            <a
              href={LEGAL_MAILTO.vendor}
              className="font-medium text-brand hover:underline"
            >
              {LEGAL_ENTITY.email}
            </a>
            .
          </p>
        </LegalSection>

        <hr className={legalDividerClass} />

        <LegalSection id="international" title="International clients">
          <p className={legalPClass}>
            CLYKUR serves clients outside India remotely from Bengaluru under
            written SOWs. Governing law is typically India with exclusive court
            jurisdiction in {LEGAL_ENTITY.jurisdiction}, unless the signed SOW
            elects arbitration seated in {LEGAL_ENTITY.jurisdiction} under the
            Arbitration and Conciliation Act, 1996. Clients remain responsible
            for local consumer, tax, privacy, and sector compliance in their own
            jurisdictions.
          </p>
        </LegalSection>
      </TrustPageView>
    </>
  );
}
