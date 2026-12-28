import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import {
  StoryPageBackdrop,
  StoryPageHero,
  StoryPageMain,
  storySurfaceCardClass,
} from "@/components/layout/story-page-shell";
import { SeoCta } from "@/components/seo/seo-cta";
import { CaseStudyStructuredData } from "@/components/case-studies/case-study-structured-data";
import {
  getRelatedCaseStudies,
  getServiceHref,
  type CaseStudy,
} from "@/lib/case-studies";
import { primaryGradientCtaClassName } from "@/lib/cta-styles";
import { cn } from "@/lib/utils";

type CaseStudyDetailViewProps = {
  study: CaseStudy;
};

const OUTLINE_ITEMS = [
  { id: "cs-challenge", label: "Challenge" },
  { id: "cs-solution", label: "Solution" },
  { id: "cs-implementation", label: "Implementation" },
  { id: "cs-results", label: "Outcome & details" },
] as const;

export function CaseStudyDetailView({ study }: CaseStudyDetailViewProps) {
  const related = getRelatedCaseStudies(study.slug, 3);
  const path = `/case-studies/${study.slug}`;

  return (
    <>
      <CaseStudyStructuredData study={study} />
      <StoryPageBackdrop>
        <StoryPageHero
          titleId="case-study-heading"
          title={study.title}
          lede={study.seoDescription}
          eyebrow={`${study.industry} · ${study.client}`}
          contentWidth="wide"
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Case studies", href: "/case-studies" },
            { label: study.title, href: path },
          ]}
          headerExtra={
            <div className="mt-8 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <Link
                  href="/case-studies"
                  className="inline-flex w-fit items-center gap-1.5 text-[13px] font-semibold text-foreground/65 transition-colors hover:text-brand"
                >
                  <ArrowLeft className="h-3.5 w-3.5" aria-hidden />
                  All case studies
                </Link>

                {study.projectUrl ? (
                  <a
                    href={study.projectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[13px] font-semibold text-brand hover:underline"
                  >
                    View live project
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </a>
                ) : null}
              </div>

              <div className="grid grid-cols-1 divide-y divide-foreground/[0.08] border-y border-foreground/[0.08] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                <div className="py-4 sm:pr-6">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground/[0.45]">
                    Industry
                  </p>
                  <p className="mt-1 font-poppins text-[14.5px] font-medium tracking-[-0.015em] text-foreground">
                    {study.industry}
                  </p>
                </div>
                <div className="py-4 sm:px-6">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground/[0.45]">
                    Classification
                  </p>
                  <p className="mt-1 font-poppins text-[14.5px] font-medium tracking-[-0.015em] text-foreground">
                    {study.client}
                  </p>
                </div>
                <div className="py-4 sm:pl-6">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground/[0.45]">
                    Published
                  </p>
                  <p className="mt-1 font-poppins text-[14.5px] font-medium tracking-[-0.015em] text-foreground">
                    {study.datePublished}
                  </p>
                </div>
              </div>
            </div>
          }
        />

        <StoryPageMain
          as="article"
          width="default"
          className="overflow-x-hidden"
        >
          <div className="flex w-full min-w-0 flex-col gap-12 md:gap-14">
            {study.featuredImage ? (
              <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-foreground/[0.08] bg-secondary">
                <Image
                  src={study.featuredImage}
                  alt={study.featuredImageAlt ?? study.title}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1280px) 100vw, 1216px"
                  priority
                />
              </div>
            ) : null}

            {/* Unified editorial sheet with sticky outline & metadata sidebar */}
            <div className={cn(storySurfaceCardClass, "overflow-hidden")}>
              <div className="grid grid-cols-1 gap-px bg-foreground/[0.07] lg:grid-cols-12">
                <aside className="bg-secondary/60 p-6 md:p-8 lg:col-span-4">
                  <div className="space-y-8 lg:sticky lg:top-28">
                    <nav aria-label="On this page">
                      <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-foreground/[0.45]">
                        On this page
                      </p>
                      <ol className="space-y-2.5 text-[13.5px]">
                        {OUTLINE_ITEMS.map((item, idx) => (
                          <li key={item.id}>
                            <a
                              href={`#${item.id}`}
                              className="flex items-baseline gap-2.5 leading-snug text-foreground/[0.68] transition-colors hover:text-brand"
                            >
                              <span className="font-mono text-[10.5px] font-semibold tabular-nums text-brand">
                                {(idx + 1).toString().padStart(2, "0")}
                              </span>
                              <span>{item.label}</span>
                            </a>
                          </li>
                        ))}
                      </ol>
                    </nav>

                    <div className="border-t border-foreground/[0.08] pt-6">
                      <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-foreground/[0.45]">
                        Technology stack
                      </p>
                      <ul className="flex flex-wrap gap-1.5">
                        {study.technologies.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-md border border-foreground/[0.09] bg-surface-base px-2.5 py-1 font-mono text-[11px] text-foreground/70"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <nav
                      aria-label="Related services"
                      className="border-t border-foreground/[0.08] pt-6"
                    >
                      <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-foreground/[0.45]">
                        Related services
                      </p>
                      <ul className="space-y-2 text-[13px] font-medium">
                        {study.serviceSlugs.map((slug, index) => (
                          <li key={slug}>
                            <Link
                              href={getServiceHref(slug)}
                              className="inline-flex items-center gap-1 text-foreground/[0.72] transition-colors hover:text-brand"
                            >
                              {study.services[index] ?? slug}
                              <ArrowUpRight
                                className="h-3.5 w-3.5"
                                aria-hidden
                              />
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </nav>

                    <div className="border-t border-foreground/[0.08] pt-6">
                      <p className="font-poppins text-[14.5px] font-medium tracking-[-0.015em] text-foreground">
                        Need something similar built?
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
                  </div>
                </aside>

                <div className="divide-y divide-foreground/[0.08] bg-surface-base p-6 md:p-9 lg:col-span-8 lg:p-11">
                  <section id="cs-challenge" className="scroll-mt-28 pb-8">
                    <div className="mb-4 flex items-center gap-2.5">
                      <span className="font-mono text-[11px] font-semibold tabular-nums text-brand">
                        01
                      </span>
                      <span
                        className="h-px flex-1 bg-foreground/[0.07]"
                        aria-hidden
                      />
                    </div>
                    <h2 className="mb-4 font-poppins text-[clamp(1.35rem,2.4vw,1.75rem)] font-medium tracking-[-0.025em] text-foreground">
                      Challenge
                    </h2>
                    <p className="text-[15.5px] leading-[1.82] text-foreground/[0.7] md:text-[16px]">
                      {study.challenge}
                    </p>
                  </section>

                  <section id="cs-solution" className="scroll-mt-28 py-8">
                    <div className="mb-4 flex items-center gap-2.5">
                      <span className="font-mono text-[11px] font-semibold tabular-nums text-brand">
                        02
                      </span>
                      <span
                        className="h-px flex-1 bg-foreground/[0.07]"
                        aria-hidden
                      />
                    </div>
                    <h2 className="mb-4 font-poppins text-[clamp(1.35rem,2.4vw,1.75rem)] font-medium tracking-[-0.025em] text-foreground">
                      Solution
                    </h2>
                    <p className="text-[15.5px] leading-[1.82] text-foreground/[0.7] md:text-[16px]">
                      {study.solution}
                    </p>
                  </section>

                  <section
                    id="cs-implementation"
                    className="scroll-mt-28 py-8"
                  >
                    <div className="mb-4 flex items-center gap-2.5">
                      <span className="font-mono text-[11px] font-semibold tabular-nums text-brand">
                        03
                      </span>
                      <span
                        className="h-px flex-1 bg-foreground/[0.07]"
                        aria-hidden
                      />
                    </div>
                    <h2 className="mb-5 font-poppins text-[clamp(1.35rem,2.4vw,1.75rem)] font-medium tracking-[-0.025em] text-foreground">
                      Implementation steps
                    </h2>
                    <ol className="divide-y divide-foreground/[0.07] border-y border-foreground/[0.07]">
                      {study.implementation.map((step, idx) => (
                        <li
                          key={step}
                          className="flex items-start gap-3.5 py-4 text-[15px] leading-[1.7] text-foreground/[0.68]"
                        >
                          <span className="mt-1 font-mono text-[11px] font-semibold tabular-nums text-brand">
                            {(idx + 1).toString().padStart(2, "0")}
                          </span>
                          <span>{step}</span>
                        </li>
                      ))}
                    </ol>
                  </section>

                  <section id="cs-results" className="scroll-mt-28 pt-8">
                    <div className="mb-4 flex items-center gap-2.5">
                      <span className="font-mono text-[11px] font-semibold tabular-nums text-brand">
                        04
                      </span>
                      <span
                        className="h-px flex-1 bg-foreground/[0.07]"
                        aria-hidden
                      />
                    </div>
                    <h2 className="mb-4 font-poppins text-[clamp(1.35rem,2.4vw,1.75rem)] font-medium tracking-[-0.025em] text-foreground">
                      Outcome &amp; architectural notes
                    </h2>
                    <p className="text-[15.5px] leading-[1.82] text-foreground/[0.7] md:text-[16px]">
                      {study.results}
                    </p>

                    <dl className="mt-7 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-foreground/[0.08] bg-foreground/[0.07] sm:grid-cols-3">
                      {study.metrics.map((m) => (
                        <div key={m.label} className="bg-secondary/60 p-4">
                          <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-foreground/[0.45]">
                            {m.label}
                          </dt>
                          <dd className="mt-1.5 font-poppins text-[14.5px] font-medium tracking-[-0.015em] text-foreground">
                            {m.value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    {study.testimonial ? (
                      <blockquote className="mt-8 border-l-2 border-brand/40 pl-5">
                        <p className="text-[15.5px] leading-relaxed text-foreground/72">
                          &ldquo;{study.testimonial.quote}&rdquo;
                        </p>
                        <footer className="mt-2 text-[13px] font-medium text-foreground/50">
                          {study.testimonial.attribution}
                        </footer>
                      </blockquote>
                    ) : null}
                  </section>
                </div>
              </div>
            </div>

            {/* More case studies */}
            {related.length > 0 ? (
              <section aria-labelledby="cs-related-studies">
                <div className="mb-6 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
                  <div>
                    <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-foreground/[0.45]">
                      Continue reading
                    </p>
                    <h2
                      id="cs-related-studies"
                      className="font-poppins text-xl font-medium tracking-[-0.025em] text-foreground md:text-2xl"
                    >
                      More case studies
                    </h2>
                  </div>
                  <Link
                    href="/case-studies"
                    className="inline-flex w-fit items-center gap-1 text-[13px] font-semibold text-brand hover:underline"
                  >
                    View all studies
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </Link>
                </div>

                <div className={cn(storySurfaceCardClass, "overflow-hidden")}>
                  <ul className="grid grid-cols-1 gap-px bg-foreground/[0.07] md:grid-cols-3">
                    {related.map((r) => (
                      <li key={r.slug} className="bg-surface-base">
                        <Link
                          href={`/case-studies/${r.slug}`}
                          className="group flex h-full flex-col justify-between p-6 transition-colors duration-200 hover:bg-secondary/60"
                        >
                          <div>
                            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-brand">
                              {r.industry}
                            </p>
                            <h3 className="mt-2 font-poppins text-[15.5px] font-medium leading-snug tracking-[-0.02em] text-foreground transition-colors group-hover:text-brand">
                              {r.title}
                            </h3>
                            <p className="mt-2 line-clamp-2 text-[13.5px] leading-[1.6] text-foreground/[0.58]">
                              {r.challenge}
                            </p>
                          </div>
                          <span className="mt-4 inline-flex items-center gap-1 text-[12.5px] font-semibold text-foreground/70 transition-colors group-hover:text-brand">
                            Read study
                            <ArrowUpRight
                              className="h-3.5 w-3.5"
                              aria-hidden
                            />
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>
            ) : null}

            <SeoCta className="!mt-0" />
          </div>
        </StoryPageMain>
      </StoryPageBackdrop>
    </>
  );
}
