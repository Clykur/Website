import { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-config";
import { getAllSitemapPaths } from "@/lib/seo/pages";
import { BLOG_POSTS } from "@/lib/blog/posts";
import { CASE_STUDIES } from "@/lib/case-studies";

/** Only emit lastModified when an actual content date exists in the codebase. */
const UPDATED_CONTENT_DATES: Record<string, string> = {
  "/": "2026-12-28",
  "/about": "2026-12-28",
  "/blog": "2026-12-28",
  "/careers": "2026-12-28",
  "/compliance": "2026-12-29",
  "/security": "2026-12-29",
  "/privacy-policy": "2026-12-29",
  "/terms-and-conditions": "2026-12-29",
  "/refund-policy": "2026-12-29",
  "/engagement-terms": "2026-12-29",
  "/employment-policy": "2026-12-29",
  "/services": "2026-12-28",
  "/work": "2026-12-28",
  "/contact": "2026-12-28",
  "/india": "2026-12-28",
  "/global": "2026-12-28",
  "/industries": "2026-12-28",
  "/blog/how-clykur-runs-client-projects": "2026-12-28",
  "/blog/remote-first-engineering-clykur": "2026-12-28",
  "/blog/design-systems-small-teams": "2026-12-28",
  "/blog/postgres-vs-baas-saas": "2026-12-28",
  "/blog/api-design-web-mobile": "2026-12-28",
  "/blog/build-vs-buy-software": "2026-12-28",
  "/blog/web-accessibility-early-stage": "2026-12-28",
  "/blog/product-discovery-before-code": "2026-12-28",
  "/blog/in-house-vs-outsourcing-engineering": "2026-12-28",
  "/blog/saas-pricing-pages-that-convert": "2026-12-28",
  "/blog/choosing-tech-stack-startup-2026": "2026-12-28",
};

function getLastModifiedMap(): Map<string, string> {
  const map = new Map<string, string>();
  for (const post of BLOG_POSTS) {
    map.set(`/blog/${post.slug}`, post.datePublished);
  }
  for (const study of CASE_STUDIES) {
    map.set(`/case-studies/${study.slug}`, study.datePublished);
  }
  for (const [route, updated] of Object.entries(UPDATED_CONTENT_DATES)) {
    map.set(route, updated);
  }
  return map;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = SITE_URL;
  const paths = getAllSitemapPaths();
  const lastModifiedByPath = getLastModifiedMap();

  return paths.map((path) => {
    const lastModified = lastModifiedByPath.get(path);
    return {
      url: path === "/" ? baseUrl : `${baseUrl}${path}`,
      ...(lastModified ? { lastModified } : {}),
      changeFrequency:
        path === "/"
          ? ("weekly" as const)
          : path.startsWith("/services") || path.startsWith("/blog")
            ? ("weekly" as const)
            : path.startsWith("/careers/")
              ? ("weekly" as const)
              : ("monthly" as const),
      priority:
        path === "/"
          ? 1
          : path === "/contact" || path.startsWith("/services/")
            ? 0.9
            : path === "/work" || path === "/blog"
              ? 0.85
              : path.startsWith("/hire-") || path.includes("company")
                ? 0.85
                : path.startsWith("/careers/")
                  ? 0.75
                  : 0.8,
    };
  });
}
