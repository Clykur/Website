import type { Metadata } from "next";
import { TermsPage } from "@/components/legal/TermsPage";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { SITE_NAME } from "@/lib/site-config";

export const metadata: Metadata = buildPageMetadata({
  title: "Terms & Conditions",
  description: `Read the terms governing use of ${SITE_NAME}'s website and services: scope, payments, liability, and governing law (India).`,
  path: "/terms-and-conditions",
});

export default function TermsAndConditionsRoute() {
  return <TermsPage />;
}
