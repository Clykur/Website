import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, ChevronDown, Mail } from "lucide-react";
import {
  StoryPageBackdrop,
  StoryPageHero,
  StoryPageMain,
  storySurfaceCardClass,
} from "@/components/layout/story-page-shell";
import { primaryGradientCtaClassName } from "@/lib/cta-styles";
import {
  CLYKUR_FAQS,
  getCanonicalFaqSchemaItems,
  type FaqCategory,
} from "@/lib/faqs";
import { FAQ_HUB } from "@/lib/seo/hubs";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema, faqPageSchema } from "@/lib/seo/schemas";
import { CONTACT_EMAIL } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const CATEGORIES: Array<{ id: FaqCategory; label: string; summary: string }> = [
  {
    id: "process",
    label: "Process & working together",
    summary: "Scoping, timelines, remote collaboration, and how to start.",
  },
  {
    id: "commercial",
    label: "Commercial & transparency",
    summary: "IP ownership, sole proprietorship, Udyam/GST, showcase, and NDAs.",
  },
  {
    id: "engineering",
    label: "Engineering & AI",
    summary: "Tech stack, revisions, design handoff, and practical AI builds.",
  },
];

export const metadata: Metadata = buildPageMetadata({
  title: FAQ_HUB.title,
  description: FAQ_HUB.description,
  path: FAQ_HUB.path,
});

export default function FaqHubPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "FAQ", href: "/faq" },
  ];
  const schemas = [
    faqPageSchema(getCanonicalFaqSchemaItems()),
    breadcrumbSchema(breadcrumbs),
  ];

  const faqNumberById = new Map<string, string>(
    CLYKUR_FAQS.map((faq, idx) => [faq.id, (idx + 1).toString().padStart(2, "0")]),
  );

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
          titleId="faq-page-heading"
          title="Frequently asked questions"
          eyebrow="FAQ"
          contentWidth="wide"
          lede="Clear answers on working directly with the founder, timelines, INR and USD enquiries, code ownership, registration, and engineering stack."
          breadcrumbs={breadcrumbs}
          headerExtra={
            <div className="mt-8 grid grid-cols-1 divide-y divide-foreground/[0.08] border-y border-foreground/[0.08] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <div className="py-4 sm:pr-6">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground/[0.45]">
                  Questions
                </p>
                <p className="mt-1 font-poppins text-[14.5px] font-medium tracking-[-0.015em] text-foreground">
                  {CLYKUR_FAQS.length} clear answers
                </p>
              </div>
              <div className="py-4 sm:px-6">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground/[0.45]">
                  Coverage
                </p>
                <p className="mt-1 font-poppins text-[14.5px] font-medium tracking-[-0.015em] text-foreground">
                  India &amp; all countries outside India
                </p>
              </div>
              <div className="py-4 sm:pl-6">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground/[0.45]">
                  Still unsure?
                </p>
                <Link
                  href="/contact#inquiry-form"
                  className="mt-1 inline-flex items-center gap-1 font-poppins text-[14.5px] font-medium tracking-[-0.015em] text-brand hover:underline"
                >
                  Ask directly on /contact
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </div>
            </div>
          }
        />

        <StoryPageMain width="default">
          <div className="flex w-full min-w-0 flex-col gap-12 md:gap-14">
            {/* Unified hairline card matching Contact, Careers, About & Blog */}
            <section
              aria-label="FAQ topics and answers"
              className={cn(storySurfaceCardClass, "overflow-hidden")}
            >
              <div className="grid grid-cols-1 gap-px bg-foreground/[0.07] lg:grid-cols-12">
                <aside className="bg-secondary/70 p-6 md:p-9 lg:col-span-4">
                  <div className="space-y-8 lg:sticky lg:top-28">
                    <nav aria-label="FAQ categories">
                      <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-foreground/[0.45]">
                        Jump to topic
                      </p>
                      <ul className="space-y-3">
                        {CATEGORIES.map((cat, idx) => (
                          <li key={cat.id}>
                            <a
                              href={`#faq-${cat.id}`}
                              className="group block rounded-xl border border-transparent p-2.5 -mx-2.5 transition-colors hover:border-foreground/[0.08] hover:bg-surface-base"
                            >
                              <div className="flex items-center gap-2">
                                <span className="font-mono text-[10.5px] font-semibold tabular-nums text-brand">
                                  {(idx + 1).toString().padStart(2, "0")}
                                </span>
                                <span className="font-poppins text-[14px] font-medium tracking-[-0.015em] text-foreground transition-colors group-hover:text-brand">
                                  {cat.label}
                                </span>
                              </div>
                              <p className="mt-1 pl-6 text-[12.5px] leading-relaxed text-foreground/[0.56]">
                                {cat.summary}
                              </p>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </nav>

                    <div className="border-t border-foreground/[0.08] pt-6">
                      <p className="font-poppins text-[14.5px] font-medium tracking-[-0.015em] text-foreground">
                        Need an answer tailored to your scope?
                      </p>
                      <p className="mt-1.5 text-[13px] leading-[1.6] text-foreground/[0.58]">
                        Send a short note and get a direct reply from the
                        founder.
                      </p>
                      <a
                        href={`mailto:${CONTACT_EMAIL}`}
                        className="mt-3 inline-flex items-center gap-1.5 text-[13px] font-medium text-brand hover:underline"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden />
                        {CONTACT_EMAIL}
                      </a>
                    </div>
                  </div>
                </aside>

                <div className="divide-y divide-foreground/[0.08] bg-surface-base lg:col-span-8">
                  {CATEGORIES.map((cat) => {
                    const items = CLYKUR_FAQS.filter(
                      (faq) => faq.category === cat.id,
                    );
                    return (
                      <section
                        key={cat.id}
                        id={`faq-${cat.id}`}
                        aria-labelledby={`faq-${cat.id}-heading`}
                        className="scroll-mt-28 p-6 md:p-9"
                      >
                        <h2
                          id={`faq-${cat.id}-heading`}
                          className="mb-5 font-poppins text-lg font-medium tracking-[-0.02em] text-foreground md:text-xl"
                        >
                          {cat.label}
                        </h2>
                        <div className="divide-y divide-foreground/[0.08] border-y border-foreground/[0.08]">
                          {items.map((faq) => {
                            const num = faqNumberById.get(faq.id) ?? "01";
                            return (
                              <details
                                key={faq.id}
                                className="group"
                              >
                                <summary className="flex cursor-pointer list-none items-start justify-between gap-4 py-5 text-left marker:hidden [&::-webkit-details-marker]:hidden">
                                  <span className="flex min-w-0 items-baseline gap-3">
                                    <span className="font-mono text-[11px] font-semibold tabular-nums text-brand">
                                      {num}
                                    </span>
                                    <span className="font-poppins text-[15.5px] font-medium leading-snug tracking-[-0.015em] text-foreground transition-colors group-hover:text-brand md:text-[16px]">
                                      {faq.question}
                                    </span>
                                  </span>
                                  <ChevronDown
                                    className="mt-1 h-4 w-4 shrink-0 text-foreground/45 transition-transform duration-200 group-open:rotate-180 group-open:text-brand"
                                    aria-hidden
                                  />
                                </summary>
                                <p className="pb-5 pl-7 text-[14.5px] leading-[1.75] text-foreground/[0.64]">
                                  {faq.answerText}
                                </p>
                              </details>
                            );
                          })}
                        </div>
                      </section>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Bottom CTA band */}
            <section
              aria-labelledby="faq-cta-heading"
              className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-foreground/[0.08] bg-surface-muted/70 p-6 sm:flex-row sm:items-center md:p-9"
            >
              <div className="max-w-xl">
                <h2
                  id="faq-cta-heading"
                  className="font-poppins text-lg font-medium tracking-[-0.025em] text-foreground md:text-xl"
                >
                  Ready to scope your project?
                </h2>
                <p className="mt-1.5 text-[14px] leading-[1.65] text-foreground/[0.6]">
                  Share what you are building and optional timeline or budget
                  band to start a direct conversation with the founder.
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
