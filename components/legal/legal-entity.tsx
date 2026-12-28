import Link from "next/link";
import { LEGAL_ENTITY, LEGAL_MAILTO } from "@/lib/legal-entity";
import { cn } from "@/lib/utils";

type LegalEntityProps = {
  variant?: "full" | "compact";
  className?: string;
};

function DetailItem({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-w-0 bg-surface-base p-4 md:p-5">
      <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-foreground/[0.45]">
        {label}
      </p>
      <div className="mt-1.5 text-[13.5px] leading-relaxed text-foreground/[0.74]">
        {children}
      </div>
    </div>
  );
}

export function LegalEntity({ variant = "full", className }: LegalEntityProps) {
  if (variant === "compact") {
    return (
      <footer
        className={cn(
          "not-prose border-t border-foreground/[0.07] pt-6 text-[13px] leading-relaxed text-foreground/[0.54]",
          className,
        )}
        aria-label="Business identity and registration summary"
      >
        <p>
          <span className="font-semibold text-foreground/[0.8]">
            {LEGAL_ENTITY.legalName}
          </span>
          <span className="text-foreground/[0.3]" aria-hidden>
            {" "}
            ·{" "}
          </span>
          <a
            href={LEGAL_ENTITY.udyamVerificationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="tabular-nums text-foreground/[0.66] underline-offset-2 hover:text-brand hover:underline"
          >
            {LEGAL_ENTITY.udyamRegistrationNumber}
          </a>
          <span className="text-foreground/[0.3]" aria-hidden>
            {" "}
            ·{" "}
          </span>
          <span>{LEGAL_ENTITY.publicLocation}</span>
        </p>
        <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1">
          <a
            href={LEGAL_MAILTO.general}
            className="font-medium text-brand underline-offset-2 hover:underline"
          >
            {LEGAL_ENTITY.email}
          </a>
          <span className="text-foreground/[0.25]" aria-hidden>
            ·
          </span>
          <a
            href={`tel:${LEGAL_ENTITY.phoneTel}`}
            className="text-foreground/[0.62] underline-offset-2 hover:text-foreground hover:underline"
          >
            {LEGAL_ENTITY.phoneDisplay}
          </a>
          <span className="hidden text-foreground/[0.25] sm:inline" aria-hidden>
            ·
          </span>
          <Link
            href="/compliance"
            className="basis-full font-medium text-foreground/[0.66] underline-offset-2 hover:text-brand hover:underline sm:basis-auto"
          >
            Full company &amp; compliance details
          </Link>
        </p>
      </footer>
    );
  }

  return (
    <aside
      className={cn(
        "not-prose overflow-hidden rounded-2xl border border-foreground/[0.08] bg-surface-base",
        className,
      )}
      aria-labelledby="legal-entity-heading"
    >
      <div className="border-b border-foreground/[0.08] bg-secondary/70 p-5 md:p-6">
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-brand">
          Business identity
        </p>
        <h2
          id="legal-entity-heading"
          className="mt-1.5 font-poppins text-lg font-medium tracking-[-0.02em] text-foreground md:text-xl"
        >
          {LEGAL_ENTITY.tradeName}
        </h2>
        <p className="mt-1 text-[13.5px] text-foreground/[0.64]">
          {LEGAL_ENTITY.legalName} · {LEGAL_ENTITY.businessStructure}
        </p>
        <p className="mt-0.5 text-[12.5px] text-foreground/[0.5]">
          {LEGAL_ENTITY.enterpriseType} enterprise · {LEGAL_ENTITY.majorActivity}{" "}
          · {LEGAL_ENTITY.deliveryModel} delivery
        </p>
      </div>

      <div className="grid grid-cols-1 gap-px bg-foreground/[0.07] sm:grid-cols-2">
        <DetailItem label="Location (provisional public)">
          <span>{LEGAL_ENTITY.publicLocation}</span>
          <span className="mt-1 block text-[12px] text-foreground/[0.48]">
            Formal notice address provided on written engagement documents.
          </span>
        </DetailItem>

        <DetailItem label="Udyam (MSME), separate from GST">
          <a
            href={LEGAL_ENTITY.udyamVerificationUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium tabular-nums text-brand underline-offset-2 hover:underline"
          >
            {LEGAL_ENTITY.udyamRegistrationNumber}
          </a>
          <span className="mt-1 block text-[12px] text-foreground/[0.48]">
            Verify on official udyamregistration.gov.in portal
          </span>
        </DetailItem>

        <DetailItem label="Jurisdiction">
          {LEGAL_ENTITY.jurisdiction}
        </DetailItem>

        <DetailItem label="Contact">
          <a
            href={LEGAL_MAILTO.general}
            className="block font-medium text-brand underline-offset-2 hover:underline"
          >
            {LEGAL_ENTITY.email}
          </a>
          <a
            href={`tel:${LEGAL_ENTITY.phoneTel}`}
            className="mt-0.5 block text-foreground/[0.64] underline-offset-2 hover:text-foreground hover:underline"
          >
            {LEGAL_ENTITY.phoneDisplay}
          </a>
        </DetailItem>
      </div>

      <div className="border-t border-foreground/[0.08] bg-secondary/40 px-5 py-3.5 text-[12.5px] leading-relaxed text-foreground/[0.55] md:px-6">
        {LEGAL_ENTITY.gstin ? (
          <>
            GSTIN:{" "}
            <span className="font-medium tabular-nums text-foreground/75">
              {LEGAL_ENTITY.gstin}
            </span>
          </>
        ) : (
          <>
            {LEGAL_ENTITY.gstStatus} For invoicing and tax documentation on your
            engagement,{" "}
            <a
              href={LEGAL_MAILTO.gstInfo}
              className="font-medium text-brand hover:underline"
            >
              contact us
            </a>
            .
          </>
        )}
      </div>
    </aside>
  );
}
