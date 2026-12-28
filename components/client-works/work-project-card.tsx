import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import type { ClientWork } from "@/lib/client-works";
import { cn } from "@/lib/utils";

function hostnameFromHref(href: string): string {
  try {
    return new URL(href).hostname.replace(/^www\./, "");
  } catch {
    return href;
  }
}

type WorkProjectCardProps = {
  work: ClientWork;
  sizes: string;
  priority?: boolean;
};

export function WorkProjectCard({
  work,
  sizes,
  priority,
}: WorkProjectCardProps) {
  const host = hostnameFromHref(work.href);

  return (
    <a
      href={work.href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${work.name}: ${work.tagline}. Open live site`}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-2xl border border-foreground/[0.08] bg-surface-base",
        "transition-[border-color,box-shadow,transform] duration-200 ease-out",
        "hover:-translate-y-0.5 hover:border-brand/30 hover:shadow-[0_20px_48px_-30px_rgba(10,10,10,0.14)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/35 focus-visible:ring-offset-2",
      )}
    >
      <div className="flex items-center gap-3 border-b border-foreground/[0.07] bg-secondary/75 px-4 py-2.5">
        <span className="flex shrink-0 gap-1.5" aria-hidden>
          <span className="h-2 w-2 rounded-full bg-foreground/[0.1]" />
          <span className="h-2 w-2 rounded-full bg-foreground/[0.1]" />
          <span className="h-2 w-2 rounded-full bg-foreground/[0.1]" />
        </span>
        <span className="min-w-0 flex-1 truncate rounded-md border border-foreground/[0.06] bg-surface-base px-2.5 py-0.5 font-mono text-[10px] text-foreground/45">
          {host}
        </span>
      </div>

      <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-secondary">
        <Image
          src={work.image}
          alt={`${work.name}: ${work.category} (${work.projectType.toLowerCase()})`}
          fill
          sizes={sizes}
          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.025] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          loading={priority ? "eager" : "lazy"}
          priority={priority}
          quality={90}
        />
        <div
          className={cn(
            "pointer-events-none absolute inset-0 flex items-end justify-end bg-gradient-to-t from-black/35 via-transparent to-transparent p-3.5 opacity-0 transition-opacity duration-200",
            "group-hover:opacity-100 group-focus-visible:opacity-100 max-sm:opacity-0",
          )}
          aria-hidden
        >
          <span className="inline-flex items-center gap-1.5 rounded-lg bg-surface-base px-3 py-1.5 text-[12px] font-semibold text-foreground shadow-sm">
            Live site
            <ArrowUpRight className="h-3.5 w-3.5 text-brand" strokeWidth={2} aria-hidden />
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col border-t border-foreground/[0.07] p-5">
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-brand">
          {work.category}{" "}
          <span className="text-foreground/40">· {work.projectType}</span>
        </p>
        <h3 className="mt-2 font-poppins text-[17px] font-medium leading-snug tracking-[-0.02em] text-foreground transition-colors group-hover:text-brand">
          {work.name}
        </h3>
        <p className="mt-2 line-clamp-2 flex-1 text-[13.5px] leading-[1.6] text-foreground/[0.58]">
          {work.tagline}
        </p>
        <span className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-foreground/70 transition-colors group-hover:text-brand">
          Visit site
          <ArrowUpRight
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={1.85}
            aria-hidden
          />
        </span>
      </div>
    </a>
  );
}
