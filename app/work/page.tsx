import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { WorkPortfolioGrid } from "@/components/client-works/work-portfolio-grid";
import {
  StoryPageBackdrop,
  StoryPageHero,
  StoryPageMain,
  storySurfaceCardClass,
} from "@/components/layout/story-page-shell";
import { CLIENT_WORKS } from "@/lib/client-works";
import { primaryGradientCtaClassName } from "@/lib/cta-styles";
import { SITE_NAME } from "@/lib/site-config";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema } from "@/lib/seo/schemas";
import { cn } from "@/lib/utils";

export const metadata = buildPageMetadata({
  title: "Portfolio & Internal Builds",
  description: `Internal builds, prototypes, and web experiences built in-house by ${SITE_NAME}.`,
  path: "/work",
});

export default function WorkIndexPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Portfolio", href: "/work" },
  ];

  const categories = [
    {
      label: "Engineering Showcase",
      count: `${CLIENT_WORKS.length} live builds`,
      note: "Published below. Internal web and UI demonstrations built in-house.",
      href: "#showcase-grid",
    },
    {
      label: "Internal Products",
      count: "0 published",
      note: "Commercial software products will appear here only when launched.",
      href: null,
    },
    {
      label: "Prototypes",
      count: "See case studies",
      note: "Architectural references and design notes are documented on /case-studies.",
      href: "/case-studies",
    },
    {
      label: "Actual Client Projects",
      count: "0 published",
      note: "Listed only when paid work exists and publication is authorized.",
      href: null,
    },
  ] as const;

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
          titleId="work-page-heading"
          title="Portfolio & Engineering Showcase"
          eyebrow="Transparent classification"
          contentWidth="wide"
          lede="CLYKUR separates internal products, engineering demonstrations, prototypes, and authorized client work. Every project listed below is currently an in-house Engineering Showcase build, not a paid client engagement."
          breadcrumbs={breadcrumbs}
          headerExtra={
            <div className="mt-8 grid grid-cols-1 divide-y divide-foreground/[0.08] border-y border-foreground/[0.08] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <div className="py-4 sm:pr-6">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground/[0.45]">
                  Live showcase
                </p>
                <p className="mt-1 font-poppins text-[14.5px] font-medium tracking-[-0.015em] text-foreground">
                  {String(CLIENT_WORKS.length).padStart(2, "0")} internal builds
                </p>
              </div>
              <div className="py-4 sm:px-6">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground/[0.45]">
                  Classification
                </p>
                <p className="mt-1 font-poppins text-[14.5px] font-medium tracking-[-0.015em] text-foreground">
                  In-house demos (not paid clients)
                </p>
              </div>
              <div className="py-4 sm:pl-6">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground/[0.45]">
                  Deep dives
                </p>
                <Link
                  href="/case-studies"
                  className="mt-1 inline-flex items-center gap-1 font-poppins text-[14.5px] font-medium tracking-[-0.015em] text-brand hover:underline"
                >
                  View case studies
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </div>
            </div>
          }
        />

        <StoryPageMain width="default">
          <div className="flex w-full min-w-0 flex-col gap-12 md:gap-14">
            {/* Unified hairline 4-category classification bar */}
            <section aria-label="Portfolio categories">
              <p className="mb-4 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-foreground/[0.45]">
                Portfolio categories
              </p>
              <div className={cn(storySurfaceCardClass, "overflow-hidden")}>
                <div className="grid grid-cols-1 gap-px bg-foreground/[0.07] sm:grid-cols-2 lg:grid-cols-4">
                  {categories.map((item, idx) => (
                    <div
                      key={item.label}
                      className="flex flex-col justify-between bg-surface-base p-5 md:p-6"
                    >
                      <div>
                        <div className="mb-3 flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-semibold tabular-nums text-brand">
                            {(idx + 1).toString().padStart(2, "0")}
                          </span>
                          <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-foreground/[0.45]">
                            {item.count}
                          </span>
                        </div>
                        <h2 className="font-poppins text-[15.5px] font-medium tracking-[-0.015em] text-foreground">
                          {item.label}
                        </h2>
                        <p className="mt-1.5 text-[13px] leading-[1.6] text-foreground/[0.58]">
                          {item.note}
                        </p>
                      </div>
                      {item.href ? (
                        <Link
                          href={item.href}
                          className="mt-4 inline-flex w-fit items-center gap-1 text-[12.5px] font-semibold text-brand hover:underline"
                        >
                          Explore
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                        </Link>
                      ) : null}
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Engineering Showcase grid */}
            <section
              id="showcase-grid"
              className="scroll-mt-28"
              aria-labelledby="showcase-heading"
            >
              <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-foreground/[0.45]">
                    Live demonstrations
                  </p>
                  <h2
                    id="showcase-heading"
                    className="font-poppins text-[clamp(1.5rem,3vw,2.1rem)] font-medium tracking-[-0.03em] text-foreground"
                  >
                    Engineering Showcase
                  </h2>
                  <p className="mt-1.5 max-w-xl text-[14.5px] leading-relaxed text-foreground/[0.58]">
                    In-house builds published as live web demonstrations across
                    different industries and visual styles.
                  </p>
                </div>
                <p className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.18em] text-foreground/[0.45]">
                  {String(CLIENT_WORKS.length).padStart(2, "0")} internal builds
                </p>
              </div>

              <WorkPortfolioGrid works={CLIENT_WORKS} />
            </section>

            {/* Bottom conversion band */}
            <section
              aria-labelledby="work-cta-heading"
              className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-foreground/[0.08] bg-surface-muted/70 p-6 sm:flex-row sm:items-center md:p-9"
            >
              <div className="max-w-xl">
                <h2
                  id="work-cta-heading"
                  className="font-poppins text-lg font-medium tracking-[-0.025em] text-foreground md:text-xl"
                >
                  Need a site or software product built cleanly?
                </h2>
                <p className="mt-1.5 text-[14px] leading-[1.65] text-foreground/[0.6]">
                  You work directly with the founder throughout discovery,
                  engineering and delivery. Share your brief to start scoping.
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
