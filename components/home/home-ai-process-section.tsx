import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ScrollReveal } from "@/components/landing/scroll-reveal";
import { HomeSectionHeader } from "@/components/home/home-section-header";
import { PROCESS_STEPS } from "@/lib/process";

export function HomeAiProcessSection() {
  return (
    <section
      id="how-we-build"
      className="clykur-story-section relative overflow-hidden border-t border-foreground/[0.05]"
      aria-labelledby="home-ai-process-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-white"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgba(var(--brand-rgb),0.05),transparent_55%)]"
        aria-hidden
      />

      <ScrollReveal className="clykur-story-shell relative z-10">
        <HomeSectionHeader
          eyebrow="Process"
          title="How we build"
          titleId="home-ai-process-heading"
          descriptionAlign="left"
          description="One five-stage pipeline across custom software, web and mobile apps, SaaS builds, and internal projects, with explicit checkpoints before each stage advances."
        />

        <div
          data-reveal-item
          className="overflow-hidden rounded-2xl border border-foreground/[0.09] bg-white shadow-[0_1px_0_rgba(255,255,255,1)_inset,0_24px_48px_-32px_rgba(10,10,10,0.08)]"
        >
          <div className="flex flex-col gap-1 border-b border-foreground/[0.08] bg-[#fafaf9] px-5 py-4 md:flex-row md:items-center md:justify-between md:px-8">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-foreground/50">
              Delivery pipeline
            </p>
            <p className="font-mono text-[10px] tabular-nums text-foreground/[0.38]">
              01 → 05 · sequential gates
            </p>
          </div>
          <div
            className="h-[3px] w-full bg-gradient-to-r from-brand/85 via-brand/35 to-foreground/[0.12]"
            aria-hidden
          />
          <ol className="relative grid grid-cols-1 divide-y divide-foreground/[0.08] md:grid-cols-5 md:divide-x md:divide-y-0">
            {PROCESS_STEPS.map((item, index) => (
              <li
                key={item.step}
                className="relative flex flex-col bg-white px-5 py-7 text-left [hyphens:manual] md:min-h-[11rem] md:px-4 md:py-8 lg:px-5"
              >
                {index < PROCESS_STEPS.length - 1 ? (
                  <span
                    className="pointer-events-none absolute right-0 top-1/2 hidden h-px w-full max-w-[50%] -translate-y-1/2 bg-gradient-to-r from-brand/25 to-transparent md:block"
                    aria-hidden
                  />
                ) : null}
                <span className="mb-4 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded border border-brand/40 bg-brand/[0.06] font-mono text-[11px] font-semibold tabular-nums text-brand">
                  {item.step}
                </span>
                <h3 className="font-poppins text-[15px] font-medium leading-snug tracking-[-0.02em] text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[13px] leading-relaxed text-foreground/[0.52]">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </div>

        <div data-reveal-item className="mt-8 flex justify-center">
          <Link
            href="/process"
            className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-foreground/50 transition-colors hover:text-brand"
          >
            View checkpoints &amp; deliverables
            <ArrowUpRight className="h-4 w-4" strokeWidth={1.85} aria-hidden />
          </Link>
        </div>
      </ScrollReveal>
    </section>
  );
}
