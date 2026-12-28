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

type TrustPageViewProps = {
  title: string;
  introSummary: string;
  intro?: string;
  lastUpdated?: string;
  children: ReactNode;
  showEntityTop?: boolean;
};

export function TrustPageView({
  title,
  introSummary,
  intro,
  lastUpdated,
  children,
  showEntityTop = true,
}: TrustPageViewProps) {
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
                Trust &amp; compliance
              </p>
            </div>
            <h1 className={storyHeroH1Class}>{title}</h1>
            <p className="mt-4 w-full text-[15px] font-medium leading-relaxed text-foreground/[0.64] md:text-[16px]">
              {introSummary}
            </p>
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
                  {lastUpdated ? "Last updated" : "Registration"}
                </p>
                <p className="mt-1 font-poppins text-[14px] font-medium tabular-nums tracking-[-0.015em] text-foreground">
                  {lastUpdated ?? LEGAL_ENTITY.udyamRegistrationNumber}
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
          {showEntityTop ? <LegalEntity variant="full" /> : null}
          <div className="space-y-6">{children}</div>
          <LegalTrustBanner />
          <LegalEntity variant="compact" />
        </div>
      </div>
    </StoryPageBackdrop>
  );
}
