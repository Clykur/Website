import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ScrollReveal } from "@/components/landing/scroll-reveal";
import { AI_CAPABILITIES } from "@/lib/home-ai-native-content";

const CAPABILITY_COLUMNS = [
  {
    title: "Build & Ship",
    subtitle: "User-facing features and internal apps",
    items: AI_CAPABILITIES.slice(0, 4),
  },
  {
    title: "Engineering Workflow",
    subtitle: "Accelerating everyday build and QA work",
    items: AI_CAPABILITIES.slice(4, 8),
  },
  {
    title: "Search & Review",
    subtitle: "Structured scope, retrieval and guardrails",
    items: AI_CAPABILITIES.slice(8, 12),
  },
] as const;

export function AiCapabilitiesSection() {
  return (
    <section
      id="ai-capabilities"
      className="clykur-story-section relative overflow-hidden border-t border-foreground/[0.06] bg-[#fafaf9]"
      aria-labelledby="ai-capabilities-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_75%_50%_at_50%_0%,rgba(var(--brand-rgb),0.04),transparent_60%)]"
        aria-hidden
      />

      <ScrollReveal className="clykur-story-shell relative z-10">
        {/* Split editorial header */}
        <header
          data-reveal-item
          className="mb-12 flex flex-col gap-6 lg:mb-14 lg:flex-row lg:items-end lg:justify-between lg:gap-12"
        >
          <div className="max-w-xl">
            <div className="mb-4 flex items-center gap-4">
              <span
                className="h-px w-12 shrink-0 bg-gradient-to-r from-brand to-transparent"
                aria-hidden
              />
              <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-foreground/[0.42]">
                AI solutions
              </p>
            </div>
            <h2
              id="ai-capabilities-heading"
              className="font-poppins text-[clamp(2rem,4.5vw,3.25rem)] font-medium leading-[1.06] tracking-[-0.03em] text-foreground"
            >
              Practical AI capabilities
            </h2>
          </div>

          <p className="max-w-md text-left text-[15px] leading-[1.7] text-foreground/[0.56] lg:pb-1">
            Alongside custom software, web, mobile, and SaaS engineering, CLYKUR
            builds practical AI features, chatbots, internal tools, and workflow
            automations with direct founder-led engineering review.
          </p>
        </header>

        {/* Three balanced editorial columns — no icons, no numbering */}
        <div
          data-reveal-item
          className="grid grid-cols-1 gap-5 md:grid-cols-3 lg:gap-6"
        >
          {CAPABILITY_COLUMNS.map((column) => (
            <div
              key={column.title}
              className="flex flex-col rounded-2xl border border-foreground/[0.08] bg-white p-7 shadow-[0_1px_0_rgba(255,255,255,1)_inset,0_18px_40px_-28px_rgba(10,10,10,0.08)] md:p-8"
            >
              <div className="pb-5">
                <span
                  className="block h-[2px] w-7 rounded-full bg-brand"
                  aria-hidden
                />
                <h3 className="mt-4 font-poppins text-[17px] font-semibold tracking-[-0.02em] text-foreground">
                  {column.title}
                </h3>
                <p className="mt-1 text-[13px] leading-relaxed text-foreground/[0.48]">
                  {column.subtitle}
                </p>
              </div>

              <ul className="flex flex-1 flex-col divide-y divide-foreground/[0.07] border-t border-foreground/[0.07]">
                {column.items.map(({ title }) => (
                  <li
                    key={title}
                    className="py-4 text-[14.5px] font-medium leading-snug tracking-[-0.015em] text-foreground/[0.84] transition-colors duration-200 hover:text-brand"
                  >
                    {title}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Quiet conversion anchor */}
        <div
          data-reveal-item
          className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-foreground/[0.07] pt-6 sm:flex-row sm:items-center"
        >
          <p className="text-[13.5px] text-foreground/[0.54]">
            Scoped to your actual workflow, data boundaries, and APIs.
          </p>
          <Link
            href="/contact#inquiry-form"
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30"
          >
            Discuss an AI feature
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
          </Link>
        </div>
      </ScrollReveal>
    </section>
  );
}
