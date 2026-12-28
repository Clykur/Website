import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  StoryPageBackdrop,
  StoryPageHero,
  StoryPageMain,
  storySurfaceCardClass,
} from "@/components/layout/story-page-shell";
import { primaryGradientCtaClassName } from "@/lib/cta-styles";
import {
  PROCESS_AI_ANSWERS,
  PROCESS_PRINCIPLES,
  PROCESS_STEPS,
} from "@/lib/process";
import { PROCESS_HUB } from "@/lib/seo/hubs";
import { breadcrumbSchema, webPageSchema } from "@/lib/seo/schemas";
import { cn } from "@/lib/utils";

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Process", href: "/process" },
];

export function ProcessPageView() {
  const schemas = [
    webPageSchema({
      kind: "hub",
      slug: "process",
      path: PROCESS_HUB.path,
      title: PROCESS_HUB.title,
      description: PROCESS_HUB.description,
      h1: PROCESS_HUB.h1,
      eyebrow: "Delivery",
      lede: PROCESS_HUB.lede,
      keywords: [],
      breadcrumbs,
      sections: [],
      faqs: PROCESS_HUB.faqs ?? [],
      relatedLinks: [],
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
          titleId="process-page-heading"
          title="How CLYKUR delivers projects"
          eyebrow="Process"
          contentWidth="wide"
          lede="One predictable five-stage pipeline from written brief to clean handover. You work directly with the founder throughout discovery, engineering and delivery."
          breadcrumbs={breadcrumbs}
          headerExtra={
            <div className="mt-8 grid grid-cols-1 divide-y divide-foreground/[0.08] border-y border-foreground/[0.08] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <div className="py-4 sm:pr-6">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground/[0.45]">
                  Pipeline
                </p>
                <p className="mt-1 font-poppins text-[14.5px] font-medium tracking-[-0.015em] text-foreground">
                  5 sequential stages
                </p>
              </div>
              <div className="py-4 sm:px-6">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground/[0.45]">
                  Model
                </p>
                <p className="mt-1 font-poppins text-[14.5px] font-medium tracking-[-0.015em] text-foreground">
                  Direct with the founder
                </p>
              </div>
              <div className="py-4 sm:pl-6">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground/[0.45]">
                  Coverage
                </p>
                <p className="mt-1 font-poppins text-[14.5px] font-medium tracking-[-0.015em] text-foreground">
                  India &amp; all countries outside India
                </p>
              </div>
            </div>
          }
        />

        <StoryPageMain width="default">
          <div className="flex w-full min-w-0 flex-col gap-12 md:gap-14">
            {/* At-a-glance 5-stage jump strip */}
            <section aria-labelledby="pipeline-overview-heading">
              <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                <div>
                  <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-foreground/[0.45]">
                    At a glance
                  </p>
                  <h2
                    id="pipeline-overview-heading"
                    className="font-poppins text-[clamp(1.5rem,3vw,2.1rem)] font-medium tracking-[-0.03em] text-foreground"
                  >
                    Five sequential checkpoints
                  </h2>
                </div>
                <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-foreground/[0.45]">
                  01 → 05 · signed off in order
                </p>
              </div>

              <div className={cn(storySurfaceCardClass, "overflow-hidden")}>
                <ol
                  className="grid grid-cols-1 gap-px bg-foreground/[0.07] sm:grid-cols-2 lg:grid-cols-5"
                  aria-label="Process stages overview"
                >
                  {PROCESS_STEPS.map((item) => (
                    <li key={item.step} className="bg-surface-base">
                      <a
                        href={`#stage-${item.step}`}
                        className="group flex h-full flex-col justify-between p-5 transition-colors duration-200 hover:bg-secondary/70 md:p-6"
                      >
                        <div>
                          <div className="mb-3 flex items-center gap-2.5">
                            <span className="font-mono text-[11px] font-semibold tabular-nums text-brand">
                              {item.step}
                            </span>
                            <span
                              className="h-px flex-1 bg-foreground/[0.07]"
                              aria-hidden
                            />
                          </div>
                          <p className="font-poppins text-[15px] font-medium tracking-[-0.015em] text-foreground transition-colors group-hover:text-brand">
                            {item.title}
                          </p>
                        </div>
                        <p className="mt-2.5 text-[12.5px] leading-relaxed text-foreground/[0.56]">
                          {item.checkpoint}
                        </p>
                      </a>
                    </li>
                  ))}
                </ol>
              </div>
            </section>

            {/* Detailed stage-by-stage breakdown */}
            <section aria-labelledby="pipeline-details-heading">
              <div className="mb-6 max-w-2xl">
                <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-foreground/[0.45]">
                  Stage breakdown
                </p>
                <h2
                  id="pipeline-details-heading"
                  className="font-poppins text-[clamp(1.5rem,3vw,2.1rem)] font-medium tracking-[-0.03em] text-foreground"
                >
                  What happens at each stage
                </h2>
              </div>

              <div className={cn(storySurfaceCardClass, "overflow-hidden")}>
                <div className="divide-y divide-foreground/[0.08]">
                  {PROCESS_STEPS.map((item) => (
                    <div
                      key={item.step}
                      id={`stage-${item.step}`}
                      className="grid scroll-mt-28 grid-cols-1 gap-6 p-6 md:p-9 lg:grid-cols-12 lg:gap-10"
                    >
                      <div className="lg:col-span-5">
                        <div className="mb-3 flex items-center gap-2.5">
                          <span className="font-mono text-[11px] font-semibold tabular-nums text-brand">
                            Stage {item.step}
                          </span>
                          <span
                            className="h-px flex-1 bg-foreground/[0.07]"
                            aria-hidden
                          />
                        </div>
                        <h3 className="font-poppins text-xl font-medium tracking-[-0.02em] text-foreground">
                          {item.title}
                        </h3>
                        <p className="mt-2.5 text-[14.5px] leading-[1.7] text-foreground/[0.62]">
                          {item.description}
                        </p>
                      </div>

                      <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
                        <div className="rounded-xl border border-foreground/[0.08] bg-secondary/60 p-4 md:p-5">
                          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground/[0.45]">
                            Exit checkpoint
                          </p>
                          <p className="mt-2 text-[13.5px] leading-[1.65] text-foreground/[0.72]">
                            {item.checkpoint}
                          </p>
                        </div>

                        <div>
                          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground/[0.45]">
                            Typical deliverables
                          </p>
                          <ul className="mt-2.5 space-y-2 text-[13.5px] leading-[1.6] text-foreground/[0.66]">
                            {item.deliverables.map((d) => (
                              <li key={d} className="flex items-start gap-2">
                                <span
                                  className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand/70"
                                  aria-hidden
                                />
                                <span>{d}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Core principles */}
            <section aria-labelledby="principles-heading">
              <div className="mb-6 max-w-2xl">
                <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-foreground/[0.45]">
                  Working rules
                </p>
                <h2
                  id="principles-heading"
                  className="font-poppins text-[clamp(1.5rem,3vw,2.1rem)] font-medium tracking-[-0.03em] text-foreground"
                >
                  Three constants on every build
                </h2>
              </div>

              <div className={cn(storySurfaceCardClass, "overflow-hidden")}>
                <div className="grid grid-cols-1 gap-px bg-foreground/[0.07] md:grid-cols-3">
                  {PROCESS_PRINCIPLES.map((p, idx) => (
                    <div key={p.title} className="bg-surface-base p-6 md:p-8">
                      <div className="mb-4 flex items-center gap-2.5">
                        <span className="font-mono text-[11px] font-semibold tabular-nums text-brand">
                          {(idx + 1).toString().padStart(2, "0")}
                        </span>
                        <span
                          className="h-px flex-1 bg-foreground/[0.07]"
                          aria-hidden
                        />
                      </div>
                      <h3 className="font-poppins text-[16.5px] font-medium tracking-[-0.02em] text-foreground">
                        {p.title}
                      </h3>
                      <p className="mt-2 text-[14px] leading-[1.7] text-foreground/[0.58]">
                        {p.body}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* India vs International delivery note */}
            <section aria-labelledby="process-regional-heading">
              <div className="mb-6 max-w-2xl">
                <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-foreground/[0.45]">
                  Collaboration by region
                </p>
                <h2
                  id="process-regional-heading"
                  className="font-poppins text-[clamp(1.5rem,3vw,2.1rem)] font-medium tracking-[-0.03em] text-foreground"
                >
                  Adapted for India and international time zones
                </h2>
              </div>

              <div className={cn(storySurfaceCardClass, "overflow-hidden")}>
                <div className="grid grid-cols-1 gap-px bg-foreground/[0.07] md:grid-cols-2">
                  <div className="flex flex-col justify-between gap-5 bg-surface-base p-6 md:p-8">
                    <div>
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-brand">
                        India
                      </p>
                      <h3 className="mt-2 font-poppins text-lg font-medium tracking-[-0.02em] text-foreground">
                        IST communication &amp; INR qualification
                      </h3>
                      <p className="mt-2 text-[14px] leading-[1.7] text-foreground/[0.6]">
                        Direct email, WhatsApp, and scheduled calls during IST
                        working hours with optional INR enquiry qualification
                        bands and Udyam-registered sole-proprietorship clarity.
                      </p>
                    </div>
                    <Link
                      href="/india"
                      className="inline-flex w-fit items-center gap-1 text-[13px] font-semibold text-brand hover:underline"
                    >
                      Explore India page
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                    </Link>
                  </div>

                  <div className="flex flex-col justify-between gap-5 bg-secondary/50 p-6 md:p-8">
                    <div>
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-brand">
                        Global · Outside India
                      </p>
                      <h3 className="mt-2 font-poppins text-lg font-medium tracking-[-0.02em] text-foreground">
                        Async-first delivery &amp; USD qualification
                      </h3>
                      <p className="mt-2 text-[14px] leading-[1.7] text-foreground/[0.6]">
                        Written specs, pull requests, staging links, and focused
                        overlap calls across all countries outside India, with
                        optional USD qualification bands and SOW-governed IP
                        handoff.
                      </p>
                    </div>
                    <Link
                      href="/global"
                      className="inline-flex w-fit items-center gap-1 text-[13px] font-semibold text-brand hover:underline"
                    >
                      Explore Global page
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                    </Link>
                  </div>
                </div>
              </div>
            </section>

            {/* Quick summary answers */}
            <section aria-labelledby="process-summary-heading">
              <h2
                id="process-summary-heading"
                className="mb-5 font-poppins text-lg font-medium tracking-[-0.02em] text-foreground"
              >
                Quick answers
              </h2>
              <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-foreground/[0.08] bg-foreground/[0.07] md:grid-cols-3">
                {PROCESS_AI_ANSWERS.map((item) => (
                  <div key={item.term} className="bg-surface-base p-6">
                    <p className="font-poppins text-[15px] font-medium tracking-[-0.015em] text-foreground">
                      {item.term}
                    </p>
                    <p className="mt-2 text-[13.5px] leading-[1.68] text-foreground/[0.58]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Bottom CTA band */}
            <section
              aria-labelledby="process-cta-heading"
              className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-foreground/[0.08] bg-surface-muted/70 p-6 sm:flex-row sm:items-center md:p-9"
            >
              <div className="max-w-xl">
                <h2
                  id="process-cta-heading"
                  className="font-poppins text-lg font-medium tracking-[-0.025em] text-foreground md:text-xl"
                >
                  Ready for stage 01?
                </h2>
                <p className="mt-1.5 text-[14px] leading-[1.65] text-foreground/[0.6]">
                  Send your brief to start a written consultation directly with
                  the founder.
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
                  href="/faq"
                  className="inline-flex min-h-[44px] w-full items-center justify-center whitespace-nowrap rounded-xl border border-foreground/[0.15] bg-surface-base px-5 text-[13px] font-semibold tracking-[-0.01em] text-foreground/80 transition-colors hover:border-brand/40 hover:text-brand sm:w-auto"
                >
                  Read FAQ
                </Link>
              </div>
            </section>
          </div>
        </StoryPageMain>
      </StoryPageBackdrop>
    </>
  );
}
