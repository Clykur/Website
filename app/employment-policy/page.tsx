import type { Metadata } from "next";
import { EmploymentPage } from "@/components/legal/EmploymentPage";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { SITE_NAME } from "@/lib/site-config";

export const metadata: Metadata = buildPageMetadata({
  title: "Working Standards & Employment Policy",
  description: `Current staffing status and baseline working standards, confidentiality, POSH Act, IP, and conduct expectations for ${SITE_NAME}.`,
  path: "/employment-policy",
});

export default function EmploymentPolicyRoute() {
  return <EmploymentPage />;
}
