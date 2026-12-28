import type { Metadata } from "next";
import { EngagementPage } from "@/components/legal/EngagementPage";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { SITE_NAME } from "@/lib/site-config";

export const metadata: Metadata = buildPageMetadata({
  title: "Engagement Terms",
  description: `Milestones, communication, client responsibilities, and delivery expectations for ${SITE_NAME} engineering engagements.`,
  path: "/engagement-terms",
});

export default function EngagementTermsRoute() {
  return <EngagementPage />;
}
