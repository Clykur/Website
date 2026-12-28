import { DEFAULT_MARKET, MARKET_CONFIG, type Market } from "@/lib/market";

/** Server-rendered H1 for homepage SEO and accessibility (included in initial HTML). */
export function HeroHeading({ market = DEFAULT_MARKET }: { market?: Market }) {
  const marketConfig = MARKET_CONFIG[market];

  return (
    <div className="min-w-0 max-w-[min(100%,35rem)]">
      <p className="mb-5 sm:mb-6">
        <span className="inline-flex items-center rounded-lg border border-foreground/[0.09] bg-white/85 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.2em] text-foreground/55 shadow-[0_1px_0_rgba(255,255,255,1)_inset,0_8px_20px_-12px_rgba(10,10,10,0.12)]">
          {marketConfig.heroBadge}
        </span>
      </p>
      <h1 id="hero-heading" className="font-poppins text-foreground">
        <span className="block text-balance text-[clamp(1.9375rem,5.5vw+0.5rem,3.35rem)] font-medium leading-[1.04] tracking-[-0.042em] sm:leading-[1.06] sm:tracking-[-0.04em]">
          We engineer ideas into{" "}
          <span className="bg-gradient-to-br from-brand-soft via-brand to-brand-deep bg-clip-text font-semibold text-transparent">
            digital products.
          </span>
        </span>
        <span
          className="mt-5 block h-px max-w-[3.5rem] bg-gradient-to-r from-brand/80 via-brand/25 to-transparent sm:mt-6"
          aria-hidden
        />
        <span className="mt-5 block text-balance text-[clamp(1.0625rem,2.5vw+0.4rem,1.35rem)] font-normal leading-[1.38] tracking-[-0.025em] text-foreground/[0.6] sm:mt-6">
          {marketConfig.heroSummary}
        </span>
      </h1>
    </div>
  );
}
