import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import {
  StoryPageBackdrop,
  StoryPageHero,
  StoryPageMain,
  storySurfaceCardClass,
} from "@/components/layout/story-page-shell";
import { BlogPostCta } from "@/components/blog/blog-post-cta";
import { primaryGradientCtaClassName } from "@/lib/cta-styles";
import { BLOG_POSTS, getBlogPost, getBlogSlugs } from "@/lib/blog/posts";
import { articleSchema, breadcrumbSchema } from "@/lib/seo/schemas";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { cn } from "@/lib/utils";

const RELATED_SERVICE_BY_SLUG: Record<
  string,
  { href: string; label: string }
> = {
  "custom-software-development-cost-scoping-india": {
    href: "/india",
    label: "Custom software in India",
  },
  "replacing-spreadsheets-with-internal-web-app": {
    href: "/services/web-development",
    label: "Web application development",
  },
  "rag-chatbot-business-website-guide": {
    href: "/services",
    label: "AI-powered solutions",
  },
  "solo-engineer-vs-agency-for-software-build": {
    href: "/about",
    label: "About CLYKUR",
  },
  "client-portal-development-guide": {
    href: "/services/product-engineering",
    label: "Custom software & portals",
  },
  "async-remote-software-development-outside-india": {
    href: "/global",
    label: "International engineering",
  },
  "mvp-development-cost-2026": {
    href: "/services/startup-mvp-development",
    label: "MVP development",
  },
  "nextjs-vs-react-for-saas": {
    href: "/hire-nextjs-developers",
    label: "Next.js development",
  },
  "design-systems-small-teams": {
    href: "/services/ui-ux-design",
    label: "UI/UX design",
  },
  "api-design-web-mobile": {
    href: "/services/mobile-app-development",
    label: "Web & mobile development",
  },
};

function toSectionId(heading: string, index: number): string {
  const slugified = heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return slugified || `section-${index + 1}`;
}

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getBlogSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) return {};
  return buildPageMetadata({
    title: post.title,
    description: post.description,
    path: `/blog/${slug}`,
  });
}

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;
  const post = getBlogPost(slug);
  if (!post) notFound();

  const path = `/blog/${slug}`;
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Blog", href: "/blog" },
    { label: post.title, href: path },
  ];

  const relatedService = RELATED_SERVICE_BY_SLUG[slug] ?? {
    href: "/services",
    label: "Explore services",
  };

  const relatedLinks = post.relatedLinks ?? [
    { label: "All services", href: "/services" },
    { label: "Delivery process", href: "/process" },
    { label: "Engineering Showcase", href: "/work" },
    { label: "Start a project", href: "/contact#inquiry-form" },
  ];

  const moreGuides = BLOG_POSTS.filter((p) => p.slug !== slug).slice(0, 3);

  const schemas = [
    articleSchema({
      title: post.title,
      description: post.description,
      path,
      datePublished: post.datePublished,
    }),
    breadcrumbSchema(breadcrumbs),
  ];

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <StoryPageBackdrop>
        <StoryPageHero
          titleId="blog-post-heading"
          title={post.title}
          lede={post.description}
          eyebrow="Blog"
          contentWidth="wide"
          breadcrumbs={breadcrumbs}
          headerExtra={
            <div className="mt-8 space-y-5">
              <Link
                href="/blog"
                className="inline-flex w-fit items-center gap-1.5 text-[13px] font-semibold text-foreground/65 transition-colors hover:text-brand"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
                All guides
              </Link>

              <div className="grid grid-cols-1 divide-y divide-foreground/[0.08] border-y border-foreground/[0.08] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                <div className="py-4 sm:pr-6">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground/[0.45]">
                    Published
                  </p>
                  <p className="mt-1 font-poppins text-[14.5px] font-medium tracking-[-0.015em] text-foreground">
                    {post.datePublished}
                  </p>
                </div>
                <div className="py-4 sm:px-6">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground/[0.45]">
                    Reading time
                  </p>
                  <p className="mt-1 font-poppins text-[14.5px] font-medium tracking-[-0.015em] text-foreground">
                    {post.readingMinutes} min read
                  </p>
                </div>
                <div className="py-4 sm:pl-6">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground/[0.45]">
                    Related service
                  </p>
                  <Link
                    href={relatedService.href}
                    className="mt-1 inline-flex items-center gap-1 font-poppins text-[14.5px] font-medium tracking-[-0.015em] text-brand hover:underline"
                  >
                    {relatedService.label}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </Link>
                </div>
              </div>
            </div>
          }
        />

        <StoryPageMain as="article" width="default">
          <div className="flex w-full min-w-0 flex-col gap-12 md:gap-14">
            {/* Unified editorial reading sheet with sticky outline sidebar */}
            <div className={cn(storySurfaceCardClass, "overflow-hidden")}>
              <div className="grid grid-cols-1 gap-px bg-foreground/[0.07] lg:grid-cols-12">
                <aside className="bg-secondary/60 p-6 md:p-8 lg:col-span-4">
                  <div className="space-y-8 lg:sticky lg:top-28">
                    <nav aria-label="On this page">
                      <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-foreground/[0.45]">
                        On this page
                      </p>
                      <ol className="space-y-2.5 text-[13.5px]">
                        {post.sections.map((section, idx) => (
                          <li key={section.heading}>
                            <a
                              href={`#${toSectionId(section.heading, idx)}`}
                              className="group flex items-baseline gap-2.5 leading-snug text-foreground/[0.68] transition-colors hover:text-brand"
                            >
                              <span className="font-mono text-[10.5px] font-semibold tabular-nums text-brand">
                                {(idx + 1).toString().padStart(2, "0")}
                              </span>
                              <span>{section.heading}</span>
                            </a>
                          </li>
                        ))}
                      </ol>
                    </nav>

                    <div className="border-t border-foreground/[0.08] pt-6">
                      <p className="font-poppins text-[14.5px] font-medium tracking-[-0.015em] text-foreground">
                        Need this built for your business?
                      </p>
                      <p className="mt-1.5 text-[13px] leading-[1.6] text-foreground/[0.58]">
                        Work directly with the founder from scoping to delivery.
                      </p>
                      <Link
                        href="/contact#inquiry-form"
                        className={cn(
                          primaryGradientCtaClassName,
                          "mt-4 w-full justify-center whitespace-nowrap text-[12.5px]",
                        )}
                      >
                        Start a project
                      </Link>
                    </div>

                    <nav
                      aria-label="Related pages"
                      className="border-t border-foreground/[0.08] pt-6"
                    >
                      <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-foreground/[0.45]">
                        Related pages
                      </p>
                      <ul className="space-y-2 text-[13px] font-medium">
                        {relatedLinks.map((item) => (
                          <li key={item.href}>
                            <Link
                              href={item.href}
                              className="inline-flex items-center gap-1 text-foreground/[0.72] transition-colors hover:text-brand"
                            >
                              {item.label}
                              <ArrowUpRight
                                className="h-3.5 w-3.5"
                                aria-hidden
                              />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </nav>
                  </div>
                </aside>

                <div className="divide-y divide-foreground/[0.08] bg-surface-base p-6 md:p-9 lg:col-span-8 lg:p-11">
                  {post.sections.map((section, idx) => (
                    <section
                      key={section.heading}
                      id={toSectionId(section.heading, idx)}
                      className="scroll-mt-28 py-8 first:pt-0 last:pb-0"
                    >
                      <div className="mb-4 flex items-center gap-2.5">
                        <span className="font-mono text-[11px] font-semibold tabular-nums text-brand">
                          {(idx + 1).toString().padStart(2, "0")}
                        </span>
                        <span
                          className="h-px flex-1 bg-foreground/[0.07]"
                          aria-hidden
                        />
                      </div>
                      <h2 className="mb-4 font-poppins text-[clamp(1.35rem,2.4vw,1.75rem)] font-medium leading-snug tracking-[-0.025em] text-foreground">
                        {section.heading}
                      </h2>
                      <div className="space-y-4">
                        {section.paragraphs.map((p, i) => (
                          <p
                            key={i}
                            className="text-[15.5px] leading-[1.82] text-foreground/[0.7] md:text-[16px]"
                          >
                            {p}
                          </p>
                        ))}
                      </div>
                    </section>
                  ))}
                </div>
              </div>
            </div>

            <BlogPostCta
              currentSlug={slug}
              relatedServiceHref={relatedService.href}
              relatedServiceLabel={relatedService.label}
            />

            {/* Keep readers exploring */}
            {moreGuides.length > 0 ? (
              <section aria-labelledby="more-guides-heading">
                <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                  <div>
                    <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-foreground/[0.45]">
                      Continue reading
                    </p>
                    <h2
                      id="more-guides-heading"
                      className="font-poppins text-xl font-medium tracking-[-0.025em] text-foreground md:text-2xl"
                    >
                      More engineering guides
                    </h2>
                  </div>
                  <Link
                    href="/blog"
                    className="inline-flex w-fit items-center gap-1 text-[13px] font-semibold text-brand hover:underline"
                  >
                    View all guides
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </Link>
                </div>

                <div className={cn(storySurfaceCardClass, "overflow-hidden")}>
                  <ul className="grid grid-cols-1 gap-px bg-foreground/[0.07] md:grid-cols-3">
                    {moreGuides.map((guide) => (
                      <li key={guide.slug} className="bg-surface-base">
                        <Link
                          href={`/blog/${guide.slug}`}
                          className="group flex h-full flex-col justify-between p-6 transition-colors duration-200 hover:bg-secondary/60"
                        >
                          <div>
                            <h3 className="font-poppins text-[15.5px] font-medium leading-snug tracking-[-0.02em] text-foreground transition-colors group-hover:text-brand">
                              {guide.title}
                            </h3>
                            <p className="mt-2 text-[13.5px] leading-[1.65] text-foreground/[0.58]">
                              {guide.description}
                            </p>
                          </div>
                          <p className="mt-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-foreground/[0.42]">
                            {guide.datePublished} · {guide.readingMinutes} min
                            read
                          </p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            ) : null}
          </div>
        </StoryPageMain>
      </StoryPageBackdrop>
    </>
  );
}
