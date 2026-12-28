import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  StoryPageBackdrop,
  StoryPageHero,
  StoryPageMain,
  storySurfaceCardClass,
} from "@/components/layout/story-page-shell";
import { primaryGradientCtaClassName } from "@/lib/cta-styles";
import { BLOG_POSTS } from "@/lib/blog/posts";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema } from "@/lib/seo/schemas";
import { cn } from "@/lib/utils";

export const metadata: Metadata = buildPageMetadata({
  title: "Blog",
  description:
    "Practical guides on custom software development, internal web apps, SaaS engineering, AI chatbots, scoping, and remote product delivery for India and international businesses.",
  path: "/blog",
});

export default function BlogIndexPage() {
  const [featured, ...rest] = BLOG_POSTS;
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Blog", href: "/blog" },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema(breadcrumbs)),
        }}
      />

      <StoryPageBackdrop>
        <StoryPageHero
          titleId="blog-page-heading"
          title="Engineering guides & insights"
          eyebrow="Blog"
          contentWidth="wide"
          lede="Practical notes on custom software, internal platforms, web and mobile apps, SaaS architecture, and bounded AI features to help you scope and build with confidence."
          breadcrumbs={breadcrumbs}
          headerExtra={
            <div className="mt-8 grid grid-cols-1 divide-y divide-foreground/[0.08] border-y border-foreground/[0.08] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <div className="py-4 sm:pr-6">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground/[0.45]">
                  Published guides
                </p>
                <p className="mt-1 font-poppins text-[14.5px] font-medium tracking-[-0.015em] text-foreground">
                  {BLOG_POSTS.length} practical articles
                </p>
              </div>
              <div className="py-4 sm:px-6">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground/[0.45]">
                  Topics
                </p>
                <p className="mt-1 font-poppins text-[14.5px] font-medium tracking-[-0.015em] text-foreground">
                  Custom software · SaaS · AI · Web
                </p>
              </div>
              <div className="py-4 sm:pl-6">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground/[0.45]">
                  Next step
                </p>
                <Link
                  href="/contact#inquiry-form"
                  className="mt-1 inline-flex items-center gap-1 font-poppins text-[14.5px] font-medium tracking-[-0.015em] text-brand hover:underline"
                >
                  Turn a guide into a scoped project
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </div>
            </div>
          }
        />

        <StoryPageMain width="default">
          <div className="flex w-full min-w-0 flex-col gap-12 md:gap-14">
            {/* Featured latest guide */}
            {featured ? (
              <article
                className={cn(storySurfaceCardClass, "overflow-hidden")}
              >
                <Link
                  href={`/blog/${featured.slug}`}
                  className="group grid grid-cols-1 gap-px bg-foreground/[0.07] lg:grid-cols-12"
                >
                  <div className="flex flex-col justify-between gap-4 bg-secondary/70 p-6 md:p-9 lg:col-span-4">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-brand">
                      Latest guide
                    </p>
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-foreground/45">
                        {featured.datePublished} · {featured.readingMinutes} min
                        read
                      </p>
                      <span className="mt-3 inline-flex items-center gap-1 text-[13px] font-semibold text-foreground transition-colors group-hover:text-brand">
                        Read article
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden
                        />
                      </span>
                    </div>
                  </div>

                  <div className="bg-surface-base p-6 transition-colors duration-200 group-hover:bg-secondary/35 md:p-9 lg:col-span-8">
                    <h2 className="font-poppins text-xl font-medium leading-snug tracking-[-0.025em] text-foreground transition-colors group-hover:text-brand md:text-2xl">
                      {featured.title}
                    </h2>
                    <p className="mt-3 max-w-2xl text-[15px] leading-[1.7] text-foreground/[0.6]">
                      {featured.description}
                    </p>
                  </div>
                </Link>
              </article>
            ) : null}

            {/* All remaining guides in unified hairline grid */}
            <section aria-labelledby="blog-all-guides-heading">
              <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-foreground/[0.45]">
                    Archive
                  </p>
                  <h2
                    id="blog-all-guides-heading"
                    className="font-poppins text-[clamp(1.5rem,3vw,2.1rem)] font-medium tracking-[-0.03em] text-foreground"
                  >
                    All engineering guides
                  </h2>
                </div>
                <Link
                  href="/services"
                  className="inline-flex w-fit items-center gap-1 text-[13px] font-semibold text-brand hover:underline"
                >
                  Browse services
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </div>

              <div className={cn(storySurfaceCardClass, "overflow-hidden")}>
                <ul className="grid grid-cols-1 gap-px bg-foreground/[0.07] md:grid-cols-2">
                  {rest.map((post) => (
                    <li key={post.slug} className="bg-surface-base">
                      <Link
                        href={`/blog/${post.slug}`}
                        className="group flex h-full flex-col justify-between p-6 transition-colors duration-200 hover:bg-secondary/60 md:p-8"
                      >
                        <div>
                          <div className="flex items-start justify-between gap-4">
                            <h3 className="font-poppins text-[17px] font-medium leading-snug tracking-[-0.02em] text-foreground transition-colors group-hover:text-brand md:text-[18px]">
                              {post.title}
                            </h3>
                            <ArrowUpRight
                              className="mt-1 h-4 w-4 shrink-0 text-foreground/35 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand"
                              aria-hidden
                            />
                          </div>
                          <p className="mt-2.5 text-[14px] leading-[1.68] text-foreground/[0.58]">
                            {post.description}
                          </p>
                        </div>
                        <p className="mt-5 font-mono text-[10.5px] uppercase tracking-[0.14em] text-foreground/[0.42]">
                          {post.datePublished} · {post.readingMinutes} min read
                        </p>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Bottom conversion band */}
            <section
              aria-labelledby="blog-cta-heading"
              className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-foreground/[0.08] bg-surface-muted/70 p-6 sm:flex-row sm:items-center md:p-9"
            >
              <div className="max-w-xl">
                <h2
                  id="blog-cta-heading"
                  className="font-poppins text-lg font-medium tracking-[-0.025em] text-foreground md:text-xl"
                >
                  Reading about a problem you need built?
                </h2>
                <p className="mt-1.5 text-[14px] leading-[1.65] text-foreground/[0.6]">
                  Turn these guides into a concrete plan. Share your brief and
                  work directly with the founder from scoping to delivery.
                </p>
              </div>
              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
                <Link
                  href="/contact#inquiry-form"
                  className={cn(
                    primaryGradientCtaClassName,
                    "w-full justify-center whitespace-nowrap sm:w-auto",
                  )}
                >
                  Start a project
                </Link>
                <Link
                  href="/services"
                  className="inline-flex min-h-[44px] w-full items-center justify-center whitespace-nowrap rounded-xl border border-foreground/[0.15] bg-surface-base px-5 text-[13px] font-semibold tracking-[-0.01em] text-foreground/80 transition-colors hover:border-brand/40 hover:text-brand sm:w-auto"
                >
                  Explore services
                </Link>
              </div>
            </section>
          </div>
        </StoryPageMain>
      </StoryPageBackdrop>
    </>
  );
}
