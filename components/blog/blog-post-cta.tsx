import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { DiscoveryCta } from "@/components/marketing/discovery-cta";
import { storySurfaceCardClass } from "@/components/layout/story-page-shell";

type BlogPostCtaProps = {
  currentSlug?: string;
  relatedServiceHref?: string;
  relatedServiceLabel?: string;
};

export function BlogPostCta({
  currentSlug,
  relatedServiceHref = "/services",
  relatedServiceLabel = "All services",
}: BlogPostCtaProps) {
  const isMvpCostArticle = currentSlug === "mvp-development-cost-2026";
  const secondaryHref = isMvpCostArticle
    ? "/process"
    : "/services/product-engineering";
  const secondaryLabel = isMvpCostArticle
    ? "How CLYKUR works"
    : "Product engineering";

  return (
    <aside
      className={storySurfaceCardClass + " bg-secondary/60 p-6 md:p-9"}
      aria-labelledby="blog-post-cta-heading"
    >
      <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-foreground/[0.45]">
        Start a project
      </p>
      <h2
        id="blog-post-cta-heading"
        className="font-poppins text-xl font-medium tracking-[-0.025em] text-foreground md:text-2xl"
      >
        Need help turning this into a working build?
      </h2>
      <p className="mt-2.5 max-w-2xl text-[14.5px] leading-[1.68] text-foreground/[0.6]">
        Share your goal, links, or rough scope on the project brief form. The
        founder reviews every inquiry directly and replies with a clear next
        step.
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <DiscoveryCta fullWidthMobile={false} />
        <Link
          href="/contact#inquiry-form"
          className="inline-flex items-center gap-1 text-[13px] font-semibold text-foreground/75 transition-colors hover:text-brand"
        >
          Send a project brief
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
        </Link>
      </div>
      <p className="mt-6 border-t border-foreground/[0.08] pt-4 text-[13.5px] text-foreground/55">
        Related:{" "}
        <Link
          href={relatedServiceHref}
          className="font-semibold text-brand hover:underline"
        >
          {relatedServiceLabel}
        </Link>
        {" · "}
        <Link
          href={secondaryHref}
          className="font-semibold text-brand hover:underline"
        >
          {secondaryLabel}
        </Link>
      </p>
    </aside>
  );
}
