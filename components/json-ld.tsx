import {
  organizationSchema,
  ORGANIZATION_ID,
  WEBSITE_ID,
} from "@/lib/seo/schemas";
import { SITE_URL, SITE_NAME } from "@/lib/site-config";

const websiteSchema = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  name: SITE_NAME,
  url: SITE_URL,
  description:
    "CLYKUR is a founder-led software product engineering sole proprietorship delivering custom software, web and mobile applications, SaaS builds, UI/UX design, and practical AI integrations.",
  publisher: { "@id": ORGANIZATION_ID },
  inLanguage: "en",
};

export function JsonLd() {
  const { "@context": _unusedContext, ...org } = organizationSchema();
  void _unusedContext;

  const graph = {
    "@context": "https://schema.org",
    "@graph": [org, websiteSchema],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(graph),
      }}
    />
  );
}
