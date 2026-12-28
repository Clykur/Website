import type { Metadata } from "next";
import { RefundPage } from "@/components/legal/RefundPage";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { SITE_NAME } from "@/lib/site-config";

export const metadata: Metadata = buildPageMetadata({
  title: "Refund & Cancellation Policy",
  description: `Milestone-based payments, refund eligibility, non-refundable fees, and cancellation terms for ${SITE_NAME} client engagements.`,
  path: "/refund-policy",
});

export default function RefundPolicyRoute() {
  return <RefundPage />;
}
