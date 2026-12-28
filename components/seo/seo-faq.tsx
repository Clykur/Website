import { ChevronDown } from "lucide-react";
import { storySurfaceCardClass } from "@/components/layout/story-page-shell";
import type { SeoFaqItem } from "@/lib/seo/types";
import { cn } from "@/lib/utils";

type SeoFaqProps = {
  heading?: string;
  faqs: SeoFaqItem[];
};

export function SeoFaq({
  heading = "Frequently asked questions",
  faqs,
}: SeoFaqProps) {
  if (faqs.length === 0) return null;

  return (
    <section
      className="mt-12 scroll-mt-28 md:mt-14"
      aria-labelledby="seo-faq-heading"
    >
      <header className="mb-5">
        <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-foreground/[0.45]">
          FAQ
        </p>
        <h2
          id="seo-faq-heading"
          className="font-poppins text-[clamp(1.4rem,2.6vw,1.9rem)] font-medium tracking-[-0.025em] text-foreground"
        >
          {heading}
        </h2>
      </header>
      <div
        className={cn(
          storySurfaceCardClass,
          "divide-y divide-foreground/[0.08] overflow-hidden",
        )}
      >
        {faqs.map((faq, index) => (
          <details key={`${faq.question}-${index}`} className="group">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-secondary/50 marker:hidden [&::-webkit-details-marker]:hidden md:px-7">
              <span className="flex min-w-0 items-baseline gap-3">
                <span className="font-mono text-[11px] font-semibold tabular-nums text-brand">
                  {(index + 1).toString().padStart(2, "0")}
                </span>
                <span className="font-poppins text-[15px] font-medium leading-snug tracking-[-0.015em] text-foreground transition-colors group-hover:text-brand md:text-[15.5px]">
                  {faq.question}
                </span>
              </span>
              <ChevronDown
                className="mt-1 h-4 w-4 shrink-0 text-foreground/40 transition-transform duration-200 group-open:rotate-180 group-open:text-brand"
                aria-hidden
              />
            </summary>
            <p className="px-6 pb-5 pl-[3.25rem] text-[14.5px] leading-[1.72] text-foreground/[0.62] md:px-7 md:pl-[3.5rem]">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    </section>
  );
}
