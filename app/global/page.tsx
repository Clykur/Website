import type { Metadata } from "next";
import { GlobalMarketingPage } from "@/components/marketing/global-marketing-page";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { SITE_URL } from "@/lib/site-config";
import { breadcrumbSchema, webPageSchemaFromPath } from "@/lib/seo/schemas";

const PATH = "/global";

export const metadata: Metadata = buildPageMetadata({
  title: "Remote Software Engineering for International Businesses",
  description:
    "Direct, async-first custom software, SaaS builds, web applications, and practical AI integrations for businesses and product owners in all countries outside India.",
  path: PATH,
  languages: {
    "en-IN": `${SITE_URL}/india`,
    en: `${SITE_URL}/global`,
    "x-default": `${SITE_URL}/`,
  },
});

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Global", href: PATH },
];

export default function GlobalPage() {
  const schemas = [
    webPageSchemaFromPath({
      title: "Remote Software Engineering for International Businesses",
      description:
        "CLYKUR collaborates remotely with businesses, teams, and product owners across all countries outside India.",
      path: PATH,
    }),
    breadcrumbSchema(breadcrumbs),
  ];

  return (
    <>
      {schemas.map((schema, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <GlobalMarketingPage />
    </>
  );
}
