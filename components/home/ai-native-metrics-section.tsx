import { ScrollReveal } from "@/components/landing/scroll-reveal";
import { HomeSectionHeader } from "@/components/home/home-section-header";
import { AI_NATIVE_METRICS } from "@/lib/home-ai-native-content";

export function AiNativeMetricsSection() {
  return (
    <section
      className="clykur-story-section relative overflow-hidden border-t border-foreground/[0.05]"
      aria-labelledby="ai-metrics-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[#f9f9f8]"
        aria-hidden
      />

      <ScrollReveal className="clykur-story-shell relative z-10">
        <HomeSectionHeader
          eyebrow="Standards"
          title="Engineering standards we hold"
          titleId="ai-metrics-heading"
          descriptionAlign="left"
          description="Clear principles across custom software, web and mobile apps, SaaS platforms, and AI-assisted delivery."
        />

        <div
          data-reveal-item
          className="overflow-hidden rounded-2xl border border-foreground/[0.08] bg-white shadow-[0_1px_0_rgba(255,255,255,1)_inset,0_24px_56px_-36px_rgba(10,10,10,0.09)]"
        >
          <div className="flex items-center justify-between gap-4 border-b border-foreground/[0.07] bg-[#fafaf9] px-6 py-3.5 md:px-8">
            <div className="flex items-center gap-3">
              <span
                className="h-[2px] w-10 rounded-full bg-gradient-to-r from-brand to-brand/25"
                aria-hidden
              />
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-foreground/[0.45]">
                Core commitments
              </p>
            </div>
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-foreground/[0.35]">
              {AI_NATIVE_METRICS.length.toString().padStart(2, "0")} standards
            </p>
          </div>

          <ul className="grid grid-cols-1 gap-px bg-foreground/[0.07] sm:grid-cols-2 lg:grid-cols-3">
            {AI_NATIVE_METRICS.map((label, index) => (
              <li
                key={label}
                className="flex min-h-[5.5rem] items-center gap-4 bg-white px-6 py-7 transition-colors duration-200 hover:bg-[#fafaf9]/80 md:px-8 md:py-8"
              >
                <span className="shrink-0 font-mono text-[11px] font-semibold tabular-nums text-brand">
                  {(index + 1).toString().padStart(2, "0")}
                </span>
                <p className="font-poppins text-[15px] font-medium leading-snug tracking-[-0.02em] text-foreground md:text-[15.5px]">
                  {label}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </ScrollReveal>
    </section>
  );
}
