import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LEGAL_MAILTO } from "@/lib/legal-entity";
import { cn } from "@/lib/utils";

const trustLinks = [
  { label: "NDA", href: LEGAL_MAILTO.nda },
  { label: "DPA", href: LEGAL_MAILTO.dpa },
  { label: "Service Agreement", href: LEGAL_MAILTO.msa },
  { label: "GST Information", href: LEGAL_MAILTO.gstInfo },
  { label: "Vendor Onboarding Documents", href: LEGAL_MAILTO.vendor },
] as const;

export function LegalTrustBanner({ className }: { className?: string }) {
  return (
    <section
      className={cn(
        "rounded-2xl border border-foreground/[0.08] bg-surface-muted/70 p-6 md:p-7",
        className,
      )}
      aria-labelledby="legal-trust-banner-heading"
    >
      <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-foreground/[0.45]">
        Procurement
      </p>
      <h2
        id="legal-trust-banner-heading"
        className="font-poppins text-base font-medium tracking-[-0.02em] text-foreground md:text-lg"
      >
        Questions about compliance?
      </h2>
      <p className="mt-1.5 text-[13.5px] leading-relaxed text-foreground/[0.6]">
        Request documents directly for procurement, security review, or vendor
        onboarding:
      </p>
      <ul className="mt-4 flex flex-wrap gap-2">
        {trustLinks.map((item) => (
          <li key={item.label}>
            <a
              href={item.href}
              className="inline-flex min-h-[38px] items-center gap-1 rounded-lg border border-foreground/[0.11] bg-surface-base px-3 text-[12.5px] font-medium text-foreground/80 transition-colors hover:border-brand/40 hover:text-brand"
            >
              {item.label}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </a>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-[12.5px] text-foreground/[0.52]">
        Or visit our{" "}
        <Link
          href="/compliance"
          className="font-medium text-brand hover:underline"
        >
          Compliance
        </Link>{" "}
        and{" "}
        <Link
          href="/security"
          className="font-medium text-brand hover:underline"
        >
          Security
        </Link>{" "}
        pages for an overview.
      </p>
    </section>
  );
}
