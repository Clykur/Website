"use client";

import type { MouseEvent } from "react";
import { useMarket } from "@/components/market/market-provider";
import type { Market } from "@/lib/market";
import { captureTransitionOrigin } from "@/lib/market-transition";
import { cn } from "@/lib/utils";

type MarketSelectorProps = {
  variant?: "navbar" | "mobile" | "footer";
  className?: string;
  onSelect?: (market: Market) => void;
};

const OPTIONS: { id: Market; label: string; ariaLabel: string }[] = [
  { id: "india", label: "India", ariaLabel: "Switch to India market (INR)" },
  {
    id: "global",
    label: "Global",
    ariaLabel: "Switch to Global market (USD)",
  },
];

export function MarketSelector({
  variant = "navbar",
  className,
  onSelect,
}: MarketSelectorProps) {
  const { market, isSwitching, setMarket } = useMarket();
  const activeIndex = market === "global" ? 1 : 0;

  const handleSelect = (
    next: Market,
    event: MouseEvent<HTMLButtonElement>,
  ) => {
    if (isSwitching) return;
    // Capture origin synchronously from the actual clicked button before any drawer closes.
    const origin = captureTransitionOrigin(event.currentTarget);
    setMarket(next, origin, onSelect ? () => onSelect(next) : undefined);
  };

  if (variant === "mobile") {
    return (
      <div
        role="group"
        aria-label="Select market"
        aria-busy={isSwitching}
        className={cn(
          "relative grid w-full grid-cols-2 rounded-xl border border-foreground/[0.09] bg-surface-muted p-1",
          className,
        )}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-1 left-1 top-1 w-[calc(50%-0.25rem)] rounded-lg bg-surface-base shadow-[0_1px_3px_rgba(10,10,10,0.08)] ring-1 ring-foreground/[0.06] motion-safe:transition-transform motion-safe:duration-200 motion-safe:[transition-timing-function:cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `translateX(${activeIndex * 100}%)` }}
        />
        {OPTIONS.map((opt) => {
          const active = market === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              aria-pressed={active}
              aria-disabled={isSwitching || undefined}
              aria-label={opt.ariaLabel}
              onClick={(e) => handleSelect(opt.id, e)}
              className={cn(
                "relative z-10 flex min-h-[40px] items-center justify-center rounded-lg px-3 text-[13px] font-semibold tracking-[-0.01em] motion-safe:transition-colors motion-safe:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                active
                  ? "text-foreground"
                  : "text-foreground/[0.56] hover:text-brand",
                isSwitching && "cursor-wait opacity-80",
              )}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    );
  }

  if (variant === "footer") {
    return (
      <div
        role="group"
        aria-label="Select market"
        aria-busy={isSwitching}
        className={cn(
          "relative inline-grid grid-cols-2 items-center rounded-lg border border-foreground/[0.1] bg-surface-base/80 p-0.5",
          className,
        )}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0.5 left-0.5 top-0.5 w-[calc(50%-0.125rem)] rounded-md bg-foreground motion-safe:transition-transform motion-safe:duration-200 motion-safe:[transition-timing-function:cubic-bezier(0.22,1,0.36,1)]"
          style={{ transform: `translateX(${activeIndex * 100}%)` }}
        />
        {OPTIONS.map((opt) => {
          const active = market === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              aria-pressed={active}
              aria-disabled={isSwitching || undefined}
              aria-label={opt.ariaLabel}
              onClick={(e) => handleSelect(opt.id, e)}
              className={cn(
                "relative z-10 inline-flex min-h-[30px] items-center justify-center rounded-md px-2.5 text-[11.5px] font-semibold tracking-[-0.01em] motion-safe:transition-colors motion-safe:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
                active
                  ? "text-white"
                  : "text-foreground/[0.58] hover:text-brand",
                isSwitching && "cursor-wait opacity-80",
              )}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    );
  }

  return (
    <div
      role="group"
      aria-label="Select market"
      aria-busy={isSwitching}
      className={cn(
        "relative inline-grid shrink-0 grid-cols-2 items-center rounded-xl border border-foreground/[0.1] bg-surface-muted p-0.5",
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0.5 left-0.5 top-0.5 w-[calc(50%-0.125rem)] rounded-[10px] bg-surface-base shadow-[0_1px_2px_rgba(10,10,10,0.08)] ring-1 ring-foreground/[0.06] motion-safe:transition-transform motion-safe:duration-200 motion-safe:[transition-timing-function:cubic-bezier(0.22,1,0.36,1)]"
        style={{ transform: `translateX(${activeIndex * 100}%)` }}
      />
      {OPTIONS.map((opt) => {
        const active = market === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            aria-pressed={active}
            aria-disabled={isSwitching || undefined}
            aria-label={opt.ariaLabel}
            onClick={(e) => handleSelect(opt.id, e)}
            className={cn(
              "relative z-10 inline-flex min-h-[32px] items-center justify-center rounded-[10px] px-2.5 text-[11.5px] font-semibold tracking-[-0.01em] motion-safe:transition-colors motion-safe:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35",
              active
                ? "text-foreground"
                : "text-foreground/[0.54] hover:text-brand",
              isSwitching && "cursor-wait opacity-80",
            )}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
