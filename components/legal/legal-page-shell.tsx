import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { ReactNode } from "react";
import {
  StoryPageBackdrop,
  storyHeroH1Class,
  storyHeroTopPaddingClass,
  storySurfaceCardClass,
} from "@/components/layout/story-page-shell";
import { LegalEntity } from "@/components/legal/legal-entity";
import { LegalTrustBanner } from "@/components/legal/legal-trust-banner";
import { LEGAL_ENTITY } from "@/lib/legal-entity";
import { cn } from "@/lib/utils";

/** Registered office / contractual venue for disputes under Indian law (website & general terms). */
export const LEGAL_VENUE_CITY = "Bengaluru, Karnataka, India";

const linkClass =
  "font-medium text-brand underline-offset-[3px] transition-colors hover:underline";

export const legalSectionClass = "space-y-4 md:space-y-5";

export const legalSectionSurfaceClass =
  "scroll-mt-28 rounded-2xl border border-foreground/[0.08] bg-surface-base p-6 md:p-8";

export const legalH2Class =
  "text-left font-poppins text-[1.125rem] font-medium leading-snug tracking-[-0.02em] text-foreground md:text-[1.25rem]";

export const legalH3Class =
  "mt-6 text-left font-poppins text-[14.5px] font-medium leading-snug tracking-[-0.015em] text-foreground/90 md:text-[15.5px]";

export const legalPClass =
  "break-words text-left text-[14.5px] leading-[1.82] text-foreground/[0.66] md:text-[15px] md:leading-[1.86]";

export const legalUlClass =
  "list-disc space-y-2.5 pl-5 text-left text-[14.5px] leading-[1.8] text-foreground/[0.66] marker:text-brand/60 md:text-[15px]";

export const legalDividerClass =
  "my-7 w-full max-w-full border-0 border-t border-foreground/[0.08] md:my-9";

/** Highlight / note block inside a legal section. */
export const legalCalloutClass =
  "rounded-xl border border-foreground/[0.08] border-l-[3px] border-l-brand/55 bg-secondary/70 px-5 py-4 md:px-6 md:py-5";

type LegalPageShellProps = {
  title: string;
  /** One short line below the title (scan-friendly summary). */
  introSummary?: string;
  intro?: string;
  lastUpdated: string;
  children: ReactNode;
};

export function LegalPageShell({
  title,
  introSummary,
  intro,
  lastUpdated,
  children,
}: LegalPageShellProps) {
  return (
    <StoryPageBackdrop className="legal-prose-page min-w-0 overflow-x-clip font-poppins">
      <section
        className={cn(
          "border-b border-foreground/[0.06] pb-10 md:pb-12",
          storyHeroTopPaddingClass,
        )}
      >
        <div className="clykur-container">
          <Link
            href="/"
            className="-ml-1 inline-flex min-h-[36px] items-center gap-1.5 rounded-md px-1 text-[13px] font-semibold text-foreground/60 transition-colors hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/25"
          >
            <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.85} aria-hidden />
            Back to home
          </Link>

          <header className="mt-6 md:mt-8">
            <div className="mb-4 flex items-center gap-4">
              <span
                className="h-px w-12 shrink-0 bg-gradient-to-r from-brand to-transparent"
                aria-hidden
              />
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-foreground/45">
                Legal
              </p>
            </div>
            <h1 className={storyHeroH1Class}>{title}</h1>
            {introSummary ? (
              <p className="mt-4 w-full text-[15px] font-medium leading-relaxed text-foreground/[0.64] md:text-[16px]">
                {introSummary}
              </p>
            ) : null}
            {intro ? (
              <p className="mt-3 w-full text-[14.5px] leading-[1.78] text-foreground/[0.56] md:text-[15px]">
                {intro}
              </p>
            ) : null}

            <div className="mt-8 grid grid-cols-1 divide-y divide-foreground/[0.08] border-y border-foreground/[0.08] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <div className="py-4 sm:pr-6">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground/[0.45]">
                  Entity
                </p>
                <p className="mt-1 font-poppins text-[14px] font-medium tracking-[-0.015em] text-foreground">
                  {LEGAL_ENTITY.businessStructure} ({LEGAL_ENTITY.tradeName})
                </p>
              </div>
              <div className="py-4 sm:px-6">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground/[0.45]">
                  Last updated
                </p>
                <p className="mt-1 font-poppins text-[14px] font-medium tabular-nums tracking-[-0.015em] text-foreground">
                  {lastUpdated}
                </p>
              </div>
              <div className="py-4 sm:pl-6">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground/[0.45]">
                  Location
                </p>
                <p className="mt-1 font-poppins text-[14px] font-medium tracking-[-0.015em] text-foreground">
                  {LEGAL_ENTITY.publicLocation}
                </p>
              </div>
            </div>
          </header>
        </div>
      </section>

      <div className="clykur-container py-10 pb-20 md:py-14 md:pb-24">
        <div
          className={cn(
            storySurfaceCardClass,
            "min-w-0 space-y-6 p-5 sm:p-7 md:p-9 lg:p-11",
          )}
        >
          <LegalEntity variant="full" />
          <div className="space-y-6">{children}</div>
          <LegalTrustBanner />
          <LegalEntity variant="compact" />
          <p className="border-t border-foreground/[0.07] pt-6 text-[13px] leading-[1.75] text-foreground/[0.5]">
            Questions about these documents? Write to us at{" "}
            <a href={`mailto:${LEGAL_ENTITY.email}`} className={linkClass}>
              {LEGAL_ENTITY.email}
            </a>
            . We will respond within a reasonable time, subject to legal or
            technical complexity.
          </p>
        </div>
      </div>
    </StoryPageBackdrop>
  );
}

export function LegalSection({
  id,
  title,
  children,
  className,
}: {
  id?: string;
  title: string;
  children: ReactNode;
  className?: string;
}) {
  const headingId = id ? `${id}-heading` : undefined;
  return (
    <section
      id={id}
      className={cn(legalSectionSurfaceClass, legalSectionClass, className)}
      aria-labelledby={headingId}
    >
      <h2 id={headingId} className={legalH2Class}>
        {title}
      </h2>
      {children}
    </section>
  );
}
