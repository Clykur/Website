import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_E164,
} from "@/lib/site-config";

/**
 * Verified public business identity for CLYKUR (Indian sole proprietorship).
 * Provisional public location omits the BHIVE virtual-office street address
 * until the owner confirms permitted public and legal-use suitability.
 * GSTIN must NOT be invented or implied as approved until portal-verified.
 */
export const LEGAL_ENTITY = {
  tradeName: "CLYKUR",
  proprietorName: "Chandu Kalluru",
  legalName: "Chandu Kalluru, Proprietor of CLYKUR",
  publicLocationLines: ["Bengaluru, Karnataka, India"],
  publicLocation: "Bengaluru, Karnataka, India",
  businessStructure: "Sole proprietorship",
  deliveryModel: "In-house",
  markets: "India and international",
  gstin: null as string | null,
  gstStatus:
    "GST registration is separate from Udyam MSME registration. Current GST portal status must be verified prior to invoicing; no GSTIN is published on this website.",
  udyamRegistrationNumber: "UDYAM-KR-03-0640844",
  udyamVerificationUrl:
    "https://udyamregistration.gov.in/verifyudyambarcode.aspx?verifyudrn=cXBF0XeDBvCFZgbrC1WRSpCzCIRijDesXxYCgheNPLs=",
  enterpriseType: "Micro",
  majorActivity: "Services",
  jurisdiction: "Bengaluru, Karnataka, India",
  governingLawCountry: "India",
  email: CONTACT_EMAIL,
  phoneDisplay: CONTACT_PHONE_DISPLAY,
  phoneTel: CONTACT_PHONE_E164,
} as const;

export const LEGAL_MAILTO = {
  general: `mailto:${CONTACT_EMAIL}`,
  dpa: `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("DPA request")}`,
  compliance: `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Compliance inquiry")}`,
  security: `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Security inquiry")}`,
  vendor: `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Vendor onboarding documents")}`,
  nda: `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("NDA request")}`,
  msa: `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Service agreement / MSA")}`,
  gstInfo: `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("GST information request")}`,
} as const;
