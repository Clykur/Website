import type { Metadata } from "next";
import Link from "next/link";
import { FoundingTeamSection } from "@/components/about/founding-team-section";
import {
  StoryPageBackdrop,
  StoryPageHero,
  StoryPageMain,
  storySurfaceCardClass,
} from "@/components/layout/story-page-shell";
import { SeoFaq } from "@/components/seo/seo-faq";
import { primaryGradientCtaClassName } from "@/lib/cta-styles";
import { LEGAL_ENTITY } from "@/lib/legal-entity";
import { MARKET_CONFIG } from "@/lib/market";
import { getServerMarket } from "@/lib/market-server";
import { ABOUT_HUB } from "@/lib/seo/hubs";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema, faqPageSchema } from "@/lib/seo/schemas";
import { cn } from "@/lib/utils";

const ABOUT_HIGHLIGHTS = [
  { label: "Structure", value: "One-person sole proprietorship" },
  { label: "Delivery", value: "Founder-led, in-house engineering" },
  {
    label: "Registration",
    value: `MSME ${LEGAL_ENTITY.udyamRegistrationNumber}`,
  },
] as const;

const PRINCIPLES = [
  {
    title: "What CLYKUR builds",
    body: "Custom software, web and mobile applications, internal business platforms, SaaS builds, UI/UX design, and practical AI integrations for businesses, teams, and product owners.",
  },
  {
    title: "How AI fits into engineering",
    body: "AI-assisted workflows speed up documentation, scaffolding, testing, and exploration. Architecture, code review, and every production release stay directly human-owned.",
  },
  {
    title: "Honest showcase classification",
    body: "Projects published in the Engineering Showcase are internal builds, prototypes, and reference architectures, never presented as paid client engagements or fabricated testimonials.",
  },
  {
    title: "Clean ownership & handover",
    body: "Every engagement runs on written scope, milestone checkpoints, readable TypeScript/Next.js code, and repository handover per the signed statement of work upon cleared payment.",
  },
] as const;

const ABOUT_FAQS = ABOUT_HUB.faqs ?? [];

export const metadata: Metadata = buildPageMetadata({
  title: ABOUT_HUB.title,
  description: ABOUT_HUB.description,
  path: ABOUT_HUB.path,
});

export default async function AboutPage() {
  const market = await getServerMarket();
  const marketConfig = MARKET_CONFIG[market];
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
  ];
  const schemas = [faqPageSchema(ABOUT_FAQS), breadcrumbSchema(breadcrumbs)];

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
          titleId="about-page-heading"
          title="About CLYKUR"
          eyebrow="About"
          contentWidth="wide"
          lede={marketConfig.aboutLocationNote}
          breadcrumbs={breadcrumbs}
          headerExtra={
            <div className="mt-8 grid grid-cols-1 divide-y divide-foreground/[0.08] border-y border-foreground/[0.08] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {ABOUT_HIGHLIGHTS.map((item) => (
                <div
                  key={item.label}
                  className="py-4 first:sm:pl-0 last:sm:pr-0 sm:px-6"
                >
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground/[0.45]">
                    {item.label}
                  </p>
                  <p className="mt-1 font-poppins text-[14.5px] font-medium tracking-[-0.015em] text-foreground">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          }
        />

        <StoryPageMain width="default">
          <div className="flex w-full min-w-0 flex-col gap-12 md:gap-14">
            <FoundingTeamSection />

            {/* Core engineering & transparency principles */}
            <section aria-labelledby="about-principles-heading">
              <div className="mb-8 max-w-2xl">
                <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-foreground/[0.42]">
                  Principles
                </p>
                <h2
                  id="about-principles-heading"
                  className="font-poppins text-[clamp(1.6rem,3.2vw,2.25rem)] font-medium leading-[1.08] tracking-[-0.03em] text-foreground"
                >
                  How CLYKUR approaches software delivery
                </h2>
              </div>

              <div className={cn(storySurfaceCardClass, "overflow-hidden")}>
                <div className="grid grid-cols-1 gap-px bg-foreground/[0.07] sm:grid-cols-2">
                  {PRINCIPLES.map((item, idx) => (
                    <div
                      key={item.title}
                      className="flex flex-col bg-surface-base p-6 transition-colors duration-200 hover:bg-secondary/70 md:p-8"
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
                      <h3 className="font-poppins text-[16.5px] font-medium tracking-[-0.02em] text-foreground">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 text-[14px] leading-[1.7] text-foreground/[0.58]">
                        {item.body}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Clean project CTA band */}
            <section
              aria-labelledby="about-cta-heading"
              className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-foreground/[0.08] bg-surface-muted/70 p-6 sm:flex-row sm:items-center md:p-9"
            >
              <div className="max-w-xl">
                <h2
                  id="about-cta-heading"
                  className="font-poppins text-lg font-medium tracking-[-0.025em] text-foreground md:text-xl"
                >
                  Have a project worth scoping?
                </h2>
                <p className="mt-1.5 text-[14px] leading-[1.65] text-foreground/[0.6]">
                  Work directly with the founder from initial scope through
                  delivery. Share your requirements to start the conversation.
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

            {ABOUT_FAQS.length > 0 ? (
              <SeoFaq heading="About FAQ" faqs={ABOUT_FAQS} />
            ) : null}
          </div>
        </StoryPageMain>
      </StoryPageBackdrop>
    </>
  );
}
