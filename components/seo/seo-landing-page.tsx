import {
  StoryPageBackdrop,
  StoryPageHero,
  StoryPageMain,
  storySurfaceCardClass,
} from "@/components/layout/story-page-shell";
import { LandingHeroCta } from "@/components/seo/landing-hero-cta";
import {
  OnThisPageNavDesktop,
  OnThisPageNavMobile,
} from "@/components/seo/on-this-page-nav";
import { RelatedLinks } from "@/components/seo/related-links";
import { SeoCta } from "@/components/seo/seo-cta";
import { SeoFaq } from "@/components/seo/seo-faq";
import { StructuredData } from "@/components/seo/structured-data";
import { mergePageFaqs } from "@/lib/seo/merge-page-faqs";
import {
  getOnPageNavItems,
  getOrderedSections,
} from "@/lib/seo/section-display-order";
import { mergeRelatedLinks } from "@/lib/seo/internal-links";
import type { SeoLandingPage, SeoContentSection } from "@/lib/seo/types";
import { cn } from "@/lib/utils";

type SeoLandingPageViewProps = {
  page: SeoLandingPage;
};

function ContentSection({
  section,
  index,
}: {
  section: SeoContentSection;
  index: number;
}) {
  return (
    <section
      aria-labelledby={`section-${section.id}`}
      className="scroll-mt-28 py-8 first:pt-0 last:pb-0 md:py-10"
    >
      <div className="mb-4 flex items-center gap-2.5">
        <span className="font-mono text-[11px] font-semibold tabular-nums text-brand">
          {(index + 1).toString().padStart(2, "0")}
        </span>
        <span className="h-px flex-1 bg-foreground/[0.07]" aria-hidden />
      </div>
      <h2
        id={`section-${section.id}`}
        className="mb-4 font-poppins text-[clamp(1.35rem,2.5vw,1.75rem)] font-medium leading-snug tracking-[-0.025em] text-foreground"
      >
        {section.title}
      </h2>
      <div className="space-y-4">
        {section.paragraphs.map((paragraph, pIdx) => (
          <p
            key={pIdx}
            className="text-[15px] leading-[1.8] text-foreground/[0.66] md:text-[15.5px]"
          >
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
}

export function SeoLandingPageView({ page }: SeoLandingPageViewProps) {
  const relatedLinks = mergeRelatedLinks(page);
  const faqs = mergePageFaqs(page);
  const navItems = getOnPageNavItems(page).filter(
    (item) => item.id !== "related-links-heading" || relatedLinks.length > 0,
  );
  const { primary, tertiary } = getOrderedSections(page);
  const allSections = [...primary, ...tertiary];
  const pageWithMergedFaqs = { ...page, faqs };

  return (
    <>
      <StructuredData page={pageWithMergedFaqs} />
      <StoryPageBackdrop>
        <StoryPageHero
          titleId="seo-landing-heading"
          title={page.h1}
          lede={page.lede}
          eyebrow={page.eyebrow}
          breadcrumbs={page.breadcrumbs}
          actions={<LandingHeroCta />}
        />
        <StoryPageMain
          as="article"
          className="seo-landing-page overflow-x-hidden"
        >
          <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_220px] lg:items-stretch lg:gap-12 xl:gap-14">
            <div className="min-w-0 overflow-x-hidden">
              <OnThisPageNavMobile items={navItems} />

              {/* Unified hairline editorial reading sheet (exact same section flow) */}
              <div
                className={cn(
                  storySurfaceCardClass,
                  "prose-clykur divide-y divide-foreground/[0.08] p-6 md:p-9 lg:p-11",
                )}
              >
                {allSections.map((section, idx) => (
                  <ContentSection
                    key={section.id}
                    section={section}
                    index={idx}
                  />
                ))}
              </div>

              {page.caseStudy ? (
                <section
                  className={cn(
                    storySurfaceCardClass,
                    "mt-12 scroll-mt-28 overflow-hidden md:mt-14",
                  )}
                  aria-labelledby="case-study-heading"
                >
                  <div className="border-b border-foreground/[0.08] bg-secondary/70 px-6 py-5 md:px-9 md:py-6">
                    <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-brand">
                      Reference architecture
                    </p>
                    <h2
                      id="case-study-heading"
                      className="font-poppins text-[clamp(1.3rem,2.4vw,1.7rem)] font-medium tracking-[-0.025em] text-foreground"
                    >
                      {page.caseStudy.title}
                    </h2>
                  </div>

                  <dl className="grid grid-cols-1 gap-px bg-foreground/[0.07] sm:grid-cols-3">
                    <div className="bg-surface-base p-6 md:p-7">
                      <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground/[0.45]">
                        Challenge
                      </dt>
                      <dd className="mt-2.5 text-[14px] leading-[1.7] text-foreground/[0.64]">
                        {page.caseStudy.challenge}
                      </dd>
                    </div>
                    <div className="bg-surface-base p-6 md:p-7">
                      <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground/[0.45]">
                        Approach
                      </dt>
                      <dd className="mt-2.5 text-[14px] leading-[1.7] text-foreground/[0.64]">
                        {page.caseStudy.approach}
                      </dd>
                    </div>
                    <div className="bg-surface-base p-6 md:p-7">
                      <dt className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground/[0.45]">
                        Outcome
                      </dt>
                      <dd className="mt-2.5 text-[14px] leading-[1.7] text-foreground/[0.64]">
                        {page.caseStudy.result}
                      </dd>
                    </div>
                  </dl>

                  {page.caseStudy.metric ? (
                    <div className="border-t border-foreground/[0.08] bg-secondary/40 px-6 py-4 md:px-9">
                      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-brand">
                        Highlight
                      </p>
                      <p className="mt-1 text-[14.5px] font-medium leading-relaxed text-foreground">
                        {page.caseStudy.metric}
                      </p>
                    </div>
                  ) : null}
                </section>
              ) : null}

              <div className="mt-12 md:mt-14">
                <RelatedLinks links={relatedLinks} />
              </div>

              <SeoFaq faqs={faqs} />
              <SeoCta />
            </div>

            <aside className="relative hidden min-h-full w-[220px] shrink-0 self-stretch lg:block">
              <OnThisPageNavDesktop items={navItems} />
            </aside>
          </div>
        </StoryPageMain>
      </StoryPageBackdrop>
    </>
  );
}
