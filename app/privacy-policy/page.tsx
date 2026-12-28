import type { Metadata } from "next";
import { PrivacyPage } from "@/components/legal/PrivacyPage";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { SITE_NAME } from "@/lib/site-config";

export const metadata: Metadata = buildPageMetadata({
  title: "Privacy Policy",
  description: `How ${SITE_NAME} collects, uses, and protects personal data: cookies, third parties, security, and your rights (India & international).`,
  path: "/privacy-policy",
});

export default function PrivacyPolicyRoute() {
  return <PrivacyPage />;
}
