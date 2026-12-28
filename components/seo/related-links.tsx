import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { storySurfaceCardClass } from "@/components/layout/story-page-shell";
import type { SeoRelatedLink } from "@/lib/seo/types";
import { cn } from "@/lib/utils";

type RelatedLinksProps = {
  links: SeoRelatedLink[];
};

export function RelatedLinks({ links }: RelatedLinksProps) {
  if (links.length === 0) return null;

  return (
    <aside
      className="scroll-mt-28"
      aria-labelledby="related-links-heading"
    >
      <p
        id="related-links-heading"
        className="mb-4 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-foreground/[0.45]"
      >
        Related pages
      </p>
      <div className={cn(storySurfaceCardClass, "overflow-hidden")}>
        <ul className="grid grid-cols-1 gap-px bg-foreground/[0.07] sm:grid-cols-2">
          {links.map((link) => (
            <li key={link.href} className="bg-surface-base">
              <Link
                href={link.href}
                className="group flex h-full flex-col justify-between p-5 transition-colors duration-200 hover:bg-secondary/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand/30 md:p-6"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="font-poppins text-[15px] font-medium tracking-[-0.015em] text-foreground transition-colors group-hover:text-brand">
                    {link.label}
                  </span>
                  <ArrowUpRight
                    className="mt-0.5 h-4 w-4 shrink-0 text-foreground/35 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand"
                    aria-hidden
                  />
                </div>
                {link.description ? (
                  <p className="mt-1.5 text-[13.5px] leading-[1.6] text-foreground/[0.58]">
                    {link.description}
                  </p>
                ) : null}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
