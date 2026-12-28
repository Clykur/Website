import { ScrollReveal } from "@/components/landing/scroll-reveal";
import { HomeSectionHeader } from "@/components/home/home-section-header";
import { WHY_AI_NATIVE_CARDS } from "@/lib/home-ai-native-content";

export function WhyAiNativeSection() {
  return (
    <section
      id="why-ai-native"
      className="clykur-story-section relative overflow-hidden border-t border-foreground/[0.05]"
      aria-labelledby="why-ai-native-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-white"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_90%_55%_at_50%_-15%,rgba(var(--brand-rgb),0.045),transparent_58%)]"
        aria-hidden
      />

      <ScrollReveal className="clykur-story-shell relative z-10">
        <HomeSectionHeader
          eyebrow="Engineering advantage"
          title="How AI-Assisted Delivery Helps"
          titleId="why-ai-native-heading"
          descriptionAlign="left"
          description="AI is an engineering tool, not the whole identity of CLYKUR. AI-assisted workflows speed up documentation, scaffolding, testing, and exploration, while the founder owns architecture, code review, and every release directly."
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
                Workflow stages
              </p>
            </div>
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-foreground/[0.35]">
              {WHY_AI_NATIVE_CARDS.length.toString().padStart(2, "0")} steps
            </p>
          </div>

          <div className="grid grid-cols-1 gap-px bg-foreground/[0.07] sm:grid-cols-2 lg:grid-cols-3">
            {WHY_AI_NATIVE_CARDS.map((card, index) => (
              <div
                key={card.title}
                className="flex h-full flex-col bg-white p-6 transition-colors duration-200 hover:bg-[#fafaf9]/80 md:p-8"
              >
                <div className="mb-4 flex items-center gap-2.5">
                  <span className="font-mono text-[11px] font-semibold tabular-nums text-brand">
                    {(index + 1).toString().padStart(2, "0")}
                  </span>
                  <span
                    className="h-px flex-1 bg-foreground/[0.07]"
                    aria-hidden
                  />
                </div>
                <h3 className="font-poppins text-[16px] font-medium leading-snug tracking-[-0.02em] text-foreground md:text-[17px]">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-left text-[13.5px] leading-[1.68] text-foreground/[0.56] md:text-[14px]">
                  {card.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
