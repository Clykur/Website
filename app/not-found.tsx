import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, Mail } from "lucide-react";
import {
  StoryPageBackdrop,
  storyHeroTopPaddingClass,
} from "@/components/layout/story-page-shell";
import { primaryGradientCtaClassName } from "@/lib/cta-styles";
import { LEGAL_ENTITY, LEGAL_MAILTO } from "@/lib/legal-entity";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata: Metadata = buildPageMetadata({
  title: "Page not found",
  description:
    "The page you requested does not exist on CLYKUR. Return to the homepage or explore our services, work, and guides.",
  path: "/404",
  noIndex: true,
});

const QUICK_DESTINATIONS = [
  {
    href: "/services",
    label: "Services",
    description:
      "Custom software, web and mobile apps, SaaS builds, and practical AI integrations.",
  },
  {
    href: "/work",
    label: "Engineering Showcase",
    description:
      "Internal builds, prototypes, and reference architectures designed by CLYKUR.",
  },
  {
    href: "/process",
    label: "Process",
    description:
      "How scoped discovery, written milestones, testing, and handover run.",
  },
  {
    href: "/case-studies",
    label: "Case Studies",
    description:
      "Detailed technical walkthroughs and engineering breakdowns.",
  },
  {
    href: "/blog",
    label: "Blog & Guides",
    description:
      "Practical articles on architecture, MVPs, security, and software delivery.",
  },
  {
    href: "/contact",
    label: "Contact",
    description:
      "Send a project brief directly to the founder with INR or USD scope bands.",
  },
] as const;

export default function NotFound() {
  return (
    <StoryPageBackdrop>
      <section
        className={`relative w-full pb-20 sm:pb-24 md:pb-28 ${storyHeroTopPaddingClass}`}
        aria-labelledby="not-found-heading"
      >
        <div className="clykur-container">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-7">
              <div className="mb-5 flex items-center gap-4">
                <span
                  className="h-px w-12 shrink-0 bg-gradient-to-r from-brand to-transparent"
                  aria-hidden
                />
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.28em] text-brand">
                  Error 404
                </p>
              </div>

              <h1
                id="not-found-heading"
                className="font-poppins text-[clamp(2.35rem,5.4vw,4rem)] font-medium leading-[1.04] tracking-[-0.035em] text-foreground"
              >
                This page isn&apos;t on the{" "}
                <span className="text-brand">map</span>.
              </h1>

              <p className="mt-5 max-w-xl text-left text-[15px] leading-[1.75] text-foreground/[0.58] md:text-[17px]">
                The link may have moved, been retired, or contain a typo. Head
                back to the homepage or jump directly to one of the main
                sections below.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
                <Link
                  href="/"
                  className={`${primaryGradientCtaClassName} gap-2`}
                >
                  <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden />
                  Back to home
                </Link>
                <Link
                  href="/contact#inquiry-form"
                  className="inline-flex min-h-[42px] items-center justify-center rounded-xl border border-foreground/[0.14] bg-surface-base px-6 py-2.5 text-[13px] font-semibold tracking-[-0.01em] text-foreground transition-colors hover:border-brand/40 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35 focus-visible:ring-offset-2"
                >
                  Start a project
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5" aria-hidden>
              <div className="relative overflow-hidden rounded-2xl border border-foreground/[0.08] bg-secondary/80 p-8 sm:p-10">
                <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(10,10,10,0.035)_1px,transparent_1px),linear-gradient(to_bottom,rgba(10,10,10,0.035)_1px,transparent_1px)] bg-[size:28px_28px]" />
                <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(var(--brand-rgb),0.14),transparent_70%)]" />

                <div className="relative flex items-center justify-between border-b border-foreground/[0.08] pb-4 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-foreground/[0.45]">
                  <span>Status · HTTP 404</span>
                  <span className="inline-flex items-center gap-1.5 text-brand">
                    <span className="h-1.5 w-1.5 rounded-full bg-brand" />
                    Unresolved
                  </span>
                </div>

                <div className="relative flex select-none items-center justify-center py-10 sm:py-12">
                  <p className="font-poppins text-[clamp(5rem,14vw,8.75rem)] font-medium leading-none tracking-[-0.06em] text-foreground">
                    4<span className="text-brand">0</span>4
                  </p>
                </div>

                <div className="relative flex items-center justify-between border-t border-foreground/[0.08] pt-4 font-mono text-[10px] uppercase tracking-[0.18em] text-foreground/[0.42]">
                  <span>CLYKUR · Route check</span>
                  <span>No match found</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 border-t border-foreground/[0.08] pt-12 md:mt-20 md:pt-14">
            <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-foreground/[0.45]">
                  Quick destinations
                </p>
                <h2 className="mt-2 font-poppins text-[clamp(1.25rem,2.4vw,1.65rem)] font-medium tracking-[-0.02em] text-foreground">
                  Where to go next
                </h2>
              </div>
              <Link
                href="/faq"
                className="text-[13px] font-medium text-foreground/[0.62] underline-offset-4 transition-colors hover:text-brand hover:underline"
              >
                Browse FAQs
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-foreground/[0.08] bg-foreground/[0.07] sm:grid-cols-2 lg:grid-cols-3">
              {QUICK_DESTINATIONS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex flex-col justify-between bg-surface-base p-6 transition-colors hover:bg-secondary/60 focus-visible:relative focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand/35 sm:p-7"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-poppins text-[16px] font-medium tracking-[-0.015em] text-foreground transition-colors group-hover:text-brand">
                        {item.label}
                      </h3>
                      <ArrowUpRight
                        className="mt-0.5 h-4 w-4 shrink-0 text-foreground/[0.32] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brand"
                        aria-hidden
                      />
                    </div>
                    <p className="mt-2 text-left text-[13.5px] leading-[1.65] text-foreground/[0.58]">
                      {item.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>

            <div className="mt-8 flex flex-col gap-2 text-[13px] text-foreground/[0.52] sm:flex-row sm:items-center sm:justify-between">
              <p>
                Followed a link from an email or external site that looks
                broken? Let us know and we will fix it.
              </p>
              <a
                href={LEGAL_MAILTO.general}
                className="inline-flex items-center gap-1.5 font-medium text-foreground/[0.78] transition-colors hover:text-brand"
              >
                <Mail className="h-3.5 w-3.5 shrink-0" aria-hidden />
                {LEGAL_ENTITY.email}
              </a>
            </div>
          </div>
        </div>
      </section>
    </StoryPageBackdrop>
  );
}
