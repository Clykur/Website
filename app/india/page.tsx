import type { Metadata } from "next";
import { IndiaMarketingPage } from "@/components/marketing/india-marketing-page";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { SITE_URL } from "@/lib/site-config";
import { breadcrumbSchema, webPageSchemaFromPath } from "@/lib/seo/schemas";

const PATH = "/india";

export const metadata: Metadata = buildPageMetadata({
  title: "Custom Software Engineering for Businesses in India",
  description:
    "Direct, in-house custom software, web and mobile applications, internal platforms, and practical AI integrations for businesses and teams across India.",
  path: PATH,
  languages: {
    "en-IN": `${SITE_URL}/india`,
    en: `${SITE_URL}/global`,
    "x-default": `${SITE_URL}/`,
  },
});

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "India", href: PATH },
];

export default function IndiaPage() {
  const schemas = [
    webPageSchemaFromPath({
      title: "Custom Software Engineering for Businesses in India",
      description:
        "CLYKUR delivers founder-led custom software, web applications, internal platforms, and AI integrations for businesses and teams across India.",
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
      <IndiaMarketingPage />
    </>
  );
}
