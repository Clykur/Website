import { DiscoveryCta } from "@/components/marketing/discovery-cta";
import { cn } from "@/lib/utils";

type SeoCtaProps = {
  className?: string;
  /** Unique id when multiple CTAs exist on one page (e.g. mid-page vs footer). */
  headingId?: string;
};

export function SeoCta({
  className,
  headingId = "seo-cta-heading",
}: SeoCtaProps) {
  return (
    <section
      className={cn(
        "mt-12 scroll-mt-28 rounded-2xl border border-foreground/[0.08] bg-surface-muted/70 p-6 md:mt-14 md:p-9",
        className,
      )}
      aria-labelledby={headingId}
    >
      <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-foreground/[0.45]">
        Next step
      </p>
      <h2
        id={headingId}
        className="mb-2.5 font-poppins text-[clamp(1.3rem,2.6vw,1.8rem)] font-medium tracking-[-0.025em] text-foreground"
      >
        Ready to scope your project?
      </h2>
      <p className="mb-6 max-w-2xl text-[14.5px] leading-[1.68] text-foreground/[0.6]">
        Share your requirements, timeline, and optional INR or USD budget band
        on the project brief form. The founder reviews every brief directly.
      </p>
      <DiscoveryCta
        fullWidthMobile={false}
        secondaryHref="/services"
        secondaryLabel="View all services"
      />
    </section>
  );
}
