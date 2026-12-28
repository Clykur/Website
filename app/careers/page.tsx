import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { CopyEmailButton } from "@/components/contact/copy-email-button";
import {
  StoryPageBackdrop,
  StoryPageHero,
  StoryPageMain,
  storySurfaceCardClass,
} from "@/components/layout/story-page-shell";
import { primaryGradientCtaClassName } from "@/lib/cta-styles";
import { LEGAL_ENTITY } from "@/lib/legal-entity";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema } from "@/lib/seo/schemas";
import { CONTACT_EMAIL } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const CAREERS_HIGHLIGHTS = [
  { label: "Hiring status", value: "No open positions" },
  { label: "Structure", value: "One-person sole proprietorship" },
  { label: "Base", value: "Bengaluru, Karnataka, India" },
] as const;

const COLLABORATION_NOTES = [
  {
    title: "Currently founder-led only",
    body: "Every project today is scoped, engineered, and delivered directly by the founder without employees or outsourced agency teams.",
  },
  {
    title: "Roles listed only when real",
    body: "CLYKUR does not keep evergreen or speculative job listings open. When hiring begins, real roles with defined scope will appear directly on this page.",
  },
  {
    title: "Short introductions welcome",
    body: "If you are an independent engineer or designer who would like to stay on the radar for future openings or project collaboration, send a brief note and portfolio link.",
  },
] as const;

const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("General introduction - CLYKUR")}`;

export const metadata: Metadata = buildPageMetadata({
  title: "Careers",
  description:
    "Careers at CLYKUR. CLYKUR currently operates as a one-person, founder-led sole proprietorship in Bengaluru with no open positions at this time.",
  path: "/careers",
});

export default function CareersPage() {
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Careers", href: "/careers" },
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
          titleId="careers-page-heading"
          title="No open positions right now"
          eyebrow="Careers"
          contentWidth="wide"
          lede="CLYKUR currently operates as a one-person, founder-led sole proprietorship in Bengaluru. There are no active job openings at this time."
          breadcrumbs={breadcrumbs}
          headerExtra={
            <div className="mt-8 grid grid-cols-1 divide-y divide-foreground/[0.08] border-y border-foreground/[0.08] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              {CAREERS_HIGHLIGHTS.map((item) => (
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
            {/* Unified hairline grid matching Contact & marketing pages */}
            <section
              aria-labelledby="careers-status-heading"
              className={cn(storySurfaceCardClass, "overflow-hidden")}
            >
              <div className="grid grid-cols-1 gap-px bg-foreground/[0.07] lg:grid-cols-12">
                <div className="flex flex-col justify-between gap-6 bg-secondary/70 p-6 md:p-9 lg:col-span-5">
                  <div>
                    <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-foreground/[0.45]">
                      How CLYKUR operates
                    </p>
                    <h2
                      id="careers-status-heading"
                      className="font-poppins text-xl font-medium tracking-[-0.025em] text-foreground md:text-2xl"
                    >
                      Small, direct, and transparent
                    </h2>
                    <p className="mt-3 text-[14px] leading-[1.7] text-foreground/[0.62]">
                      CLYKUR is a founder-led Indian sole proprietorship
                      registered as a Micro enterprise under MSME Udyam (
                      {LEGAL_ENTITY.udyamRegistrationNumber}). Work focuses on
                      custom software, web and mobile applications, SaaS builds,
                      UI/UX design, and practical AI integrations.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-foreground/[0.08] pt-5 text-[13px] font-semibold">
                    <Link
                      href="/about"
                      className="inline-flex items-center gap-1 text-brand hover:underline"
                    >
                      About the founder
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                    </Link>
                    <Link
                      href="/work"
                      className="inline-flex items-center gap-1 text-foreground/70 hover:text-brand hover:underline"
                    >
                      Engineering Showcase
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                    </Link>
                  </div>
                </div>

                <div className="bg-surface-base p-6 md:p-9 lg:col-span-7">
                  <ol className="divide-y divide-foreground/[0.08]">
                    {COLLABORATION_NOTES.map((item, idx) => (
                      <li
                        key={item.title}
                        className="py-5 first:pt-0 last:pb-0"
                      >
                        <div className="mb-2 flex items-center gap-2.5">
                          <span className="font-mono text-[11px] font-semibold tabular-nums text-brand">
                            {(idx + 1).toString().padStart(2, "0")}
                          </span>
                          <span
                            className="h-px flex-1 bg-foreground/[0.07]"
                            aria-hidden
                          />
                        </div>
                        <h3 className="font-poppins text-[15.5px] font-medium tracking-[-0.02em] text-foreground">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-[14px] leading-[1.68] text-foreground/[0.6]">
                          {item.body}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </section>

            {/* Clean general introduction row */}
            <section
              aria-labelledby="careers-intro-heading"
              className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-foreground/[0.08] bg-surface-muted/70 p-6 sm:flex-row sm:items-center md:p-9"
            >
              <div className="max-w-xl">
                <h2
                  id="careers-intro-heading"
                  className="font-poppins text-lg font-medium tracking-[-0.025em] text-foreground md:text-xl"
                >
                  Want to stay on the radar?
                </h2>
                <p className="mt-1.5 text-[14px] leading-[1.65] text-foreground/[0.6]">
                  Send a short note with your links or optional resume for
                  future reference. Writing directly does not guarantee an
                  opening or interview.
                </p>
                <div className="mt-3 flex flex-wrap items-center gap-2.5">
                  <a
                    href={mailtoHref}
                    className="inline-flex items-center gap-2 text-[13.5px] font-medium text-foreground transition-colors hover:text-brand"
                  >
                    <Mail className="h-4 w-4 text-brand" aria-hidden />
                    {CONTACT_EMAIL}
                  </a>
                  <CopyEmailButton email={CONTACT_EMAIL} />
                </div>
              </div>

              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
                <a
                  href={mailtoHref}
                  className={cn(
                    primaryGradientCtaClassName,
                    "w-full justify-center whitespace-nowrap sm:w-auto",
                  )}
                >
                  Send an introduction
                </a>
                <Link
                  href="/contact"
                  className="inline-flex min-h-[44px] w-full items-center justify-center whitespace-nowrap rounded-xl border border-foreground/[0.15] bg-surface-base px-5 text-[13px] font-semibold tracking-[-0.01em] text-foreground/80 transition-colors hover:border-brand/40 hover:text-brand sm:w-auto"
                >
                  Have a project?
                </Link>
              </div>
            </section>
          </div>
        </StoryPageMain>
      </StoryPageBackdrop>
    </>
  );
}
