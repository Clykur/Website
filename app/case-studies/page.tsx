import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CaseStudiesHub } from "@/components/case-studies/case-studies-hub";
import {
  StoryPageBackdrop,
  StoryPageHero,
  StoryPageMain,
} from "@/components/layout/story-page-shell";
import { getAllCaseStudies } from "@/lib/case-studies";
import { primaryGradientCtaClassName } from "@/lib/cta-styles";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema } from "@/lib/seo/schemas";
import { cn } from "@/lib/utils";

const DESCRIPTION =
  "CLYKUR technical case studies, internal builds, and reference architectures across SaaS, web platforms, AI search, operations, healthcare, retail, and hospitality.";

export const metadata: Metadata = buildPageMetadata({
  title: "Case Studies",
  description: DESCRIPTION,
  path: "/case-studies",
});

export default function CaseStudiesPage() {
  const studies = getAllCaseStudies();
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Case Studies", href: "/case-studies" },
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
          titleId="case-studies-page-heading"
          title="Case studies & architecture notes"
          eyebrow="Technical write-ups"
          contentWidth="wide"
          lede="Filter by industry or service, or search by technology. Each entry documents an internal build or reference architecture with clear engineering trade-offs, never labeled as paid client work."
          breadcrumbs={breadcrumbs}
          headerExtra={
            <div className="mt-8 grid grid-cols-1 divide-y divide-foreground/[0.08] border-y border-foreground/[0.08] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <div className="py-4 sm:pr-6">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground/[0.45]">
                  Published studies
                </p>
                <p className="mt-1 font-poppins text-[14.5px] font-medium tracking-[-0.015em] text-foreground">
                  {String(studies.length).padStart(2, "0")} unique entries
                </p>
              </div>
              <div className="py-4 sm:px-6">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground/[0.45]">
                  Classification
                </p>
                <p className="mt-1 font-poppins text-[14.5px] font-medium tracking-[-0.015em] text-foreground">
                  Internal builds &amp; architectures
                </p>
              </div>
              <div className="py-4 sm:pl-6">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground/[0.45]">
                  Live demos
                </p>
                <Link
                  href="/work"
                  className="mt-1 inline-flex items-center gap-1 font-poppins text-[14.5px] font-medium tracking-[-0.015em] text-brand hover:underline"
                >
                  View portfolio
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </div>
            </div>
          }
        />

        <StoryPageMain width="default">
          <div className="flex w-full min-w-0 flex-col gap-12 md:gap-14">
            <CaseStudiesHub studies={studies} />

            {/* Bottom conversion band */}
            <section
              aria-labelledby="case-studies-cta-heading"
              className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-foreground/[0.08] bg-surface-muted/70 p-6 sm:flex-row sm:items-center md:p-9"
            >
              <div className="max-w-xl">
                <h2
                  id="case-studies-cta-heading"
                  className="font-poppins text-lg font-medium tracking-[-0.025em] text-foreground md:text-xl"
                >
                  Need a similar architecture built for your business?
                </h2>
                <p className="mt-1.5 text-[14px] leading-[1.65] text-foreground/[0.6]">
                  Work directly with the founder from technical scoping through
                  clean handover.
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
