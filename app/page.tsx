import type { Metadata } from "next";
import { GlobalMarketingPage } from "@/components/marketing/global-marketing-page";
import { IndiaMarketingPage } from "@/components/marketing/india-marketing-page";
import { getServerMarket } from "@/lib/market-server";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { webPageSchemaFromPath } from "@/lib/seo/schemas";
import { DEFAULT_META } from "@/lib/site-config";

export async function generateMetadata(): Promise<Metadata> {
  const market = await getServerMarket();

  if (market === "global") {
    return buildPageMetadata({
      title: "CLYKUR - Remote Software Engineering for International Businesses",
      description:
        "Direct, async-first custom software, SaaS builds, web applications, and practical AI integrations for businesses and product owners in all countries outside India.",
      path: "/",
      keywords: DEFAULT_META.keywords.split(", "),
      absoluteTitle: true,
    });
  }

  return buildPageMetadata({
    title: DEFAULT_META.title,
    description: DEFAULT_META.description,
    path: "/",
    keywords: DEFAULT_META.keywords.split(", "),
    absoluteTitle: true,
  });
}

export default async function Home() {
  const market = await getServerMarket();

  const schema =
    market === "global"
      ? webPageSchemaFromPath({
          title: "Remote Software Engineering for International Businesses",
          description:
            "CLYKUR collaborates remotely with businesses, teams, and product owners across all countries outside India.",
          path: "/",
        })
      : webPageSchemaFromPath({
          title: DEFAULT_META.title,
          description:
            "CLYKUR delivers founder-led custom software, web applications, internal platforms, and AI integrations for businesses and teams across India.",
          path: "/",
        });

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />
      {market === "global" ? <GlobalMarketingPage /> : <IndiaMarketingPage />}
    </>
  );
}
