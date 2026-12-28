import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { primaryGradientCtaClassName } from "@/lib/cta-styles";
import { cn } from "@/lib/utils";

const GLOBAL_HIGHLIGHTS = [
  { label: "Coverage", value: "All countries outside India" },
  { label: "Collaboration", value: "Async-first · Direct with founder" },
  { label: "Enquiries", value: "USD bands · Written scope" },
] as const;

const COLLABORATION_PILLARS = [
  {
    title: "New SaaS & product engineering",
    body: "Move from written specification to launchable v1 using TypeScript, Next.js, React, Node.js/Python, and PostgreSQL/Supabase, built cleanly for future scale and team handover.",
  },
  {
    title: "Custom business software & portals",
    body: "Build client portals, partner tools, back-office dashboards, and workflow platforms tailored to your exact process when off-the-shelf tools hit their limits.",
  },
  {
    title: "Feature builds & web modernization",
    body: "Ship scoped product modules, modernize legacy web interfaces, establish UI/UX systems, or resolve performance bottlenecks without locking into long agency retainers.",
  },
  {
    title: "Applied AI & system integrations",
    body: "Integrate practical LLM workflows, knowledge search, third-party APIs, and internal automation with clear review gates, privacy boundaries, and maintainable code.",
  },
] as const;

const GLOBAL_WORKFLOW = [
  {
    title: "Written brief & alignment",
    body: "Send your spec, backlog, or idea with an optional USD qualification band. Milestones, technical approach, and acceptance criteria are confirmed in writing before work starts.",
  },
  {
    title: "Async milestone delivery",
    body: "Work progresses in focused increments with clean pull requests, written notes, and live staging links you can review on your schedule from any country outside India.",
  },
  {
    title: "Acceptance review & QA",
    body: "Each milestone is checked against the written scope across desktop and mobile devices, closing bugs and UX gaps before production rollout.",
  },
  {
    title: "Repository & IP handoff",
    body: "Code ownership transfers per the signed statement of work upon cleared payment, with clear setup documentation and optional ongoing engineering support.",
  },
] as const;

const GLOBAL_HANDLING_STANDARDS = [
  {
    title: "Built for every time zone outside India",
    body: "Async-first updates, clear technical documentation, and focused overlap calls when needed, supporting teams across North America, UK, Europe, Middle East, Australia, APAC, and beyond.",
  },
  {
    title: "Zero agency layers, honest capacity",
    body: "You work directly with the founder. As a one-person sole proprietorship, CLYKUR fits focused product builds, internal tools, rebuilds, and AI features rather than multi-squad staffing contracts.",
  },
  {
    title: "Privacy, NDA & clean repositories",
    body: "Mutual NDA available on request, strict secret separation, opt-in-only analytics, and readable codebases structured so internal engineers can extend them comfortably.",
  },
] as const;

const EXPLORE_LINKS = [
  {
    href: "/services",
    label: "Services",
    description:
      "Custom software, SaaS MVPs, web and mobile apps, UI/UX design, and practical AI integrations.",
  },
  {
    href: "/services/startup-mvp-development",
    label: "MVP Development",
    description:
      "Focused v1 scoping, full-stack build, staging demos, and maintainable repository handoff.",
  },
  {
    href: "/work",
    label: "Engineering Showcase",
    description:
      "Internal builds, prototypes, and architecture demonstrations built in-house by CLYKUR.",
  },
  {
    href: "/case-studies",
    label: "Technical Case Studies",
    description:
      "Architecture notes and engineering trade-offs from our internal product builds.",
  },
] as const;

export function GlobalMarketingPage() {
  return (
    <>
      {/* Global landmarks panoramic hero */}
      <section
        aria-labelledby="global-page-heading"
        className="relative flex min-h-[100svh] flex-col overflow-hidden border-b border-foreground/[0.07] bg-secondary pt-20 sm:min-h-0 md:pt-24"
      >
        <div className="market-hero-settle relative z-10 mx-auto my-auto max-w-4xl px-5 py-6 text-center sm:my-0 sm:px-6 sm:pb-0 sm:pt-6 md:pt-8 lg:px-8">
          <p className="mb-3 text-center font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-foreground/[0.52] sm:tracking-[0.24em]">
            International · Outside India · Remote
          </p>
          <h1
            id="global-page-heading"
            className="mx-auto text-balance font-poppins text-[clamp(1.75rem,7vw,3.35rem)] font-medium leading-[1.08] tracking-[-0.035em] text-foreground sm:leading-[1.06]"
          >
            Software engineering for
            <br className="hidden sm:block" />{" "}
            <span className="bg-gradient-to-br from-brand-soft via-brand to-brand-deep bg-clip-text font-semibold text-transparent">
              international businesses
            </span>
          </h1>
          <p className="mx-auto mt-3.5 max-w-xl text-center text-[14px] leading-[1.65] text-foreground/[0.6] sm:mt-4 sm:text-[15px] md:text-[16px]">
            Direct, async-first engineering for businesses, teams, and product
            owners in every country outside India. Turn specs into maintainable
            software with the founder from discovery to handover.
          </p>
          <div className="mx-auto mt-5 grid w-full max-w-sm grid-cols-2 gap-2.5 sm:flex sm:w-auto sm:max-w-none sm:flex-row sm:items-center sm:justify-center sm:gap-3">
            <Link
              href="/contact#inquiry-form"
              className={cn(
                primaryGradientCtaClassName,
                "w-full justify-center px-3 text-center text-[12px] leading-tight sm:w-auto sm:whitespace-nowrap sm:px-6 sm:text-[13px]",
              )}
            >
              Send a project brief
            </Link>
            <Link
              href="/process"
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl border border-foreground/[0.15] bg-surface-base px-3 text-center text-[12px] font-semibold leading-tight tracking-[-0.01em] text-foreground/80 transition-colors hover:border-brand/40 hover:text-brand sm:w-auto sm:whitespace-nowrap sm:px-6 sm:text-[13px]"
            >
              See delivery process
            </Link>
          </div>
        </div>

        {/* Mobile-only left-aligned key facts stacked cleanly above the bottom skyline */}
        <div
          aria-label="Global collaboration highlights"
          className="relative z-10 w-full px-5 pb-3 sm:hidden"
        >
          <div className="divide-y divide-foreground/[0.08] border-t border-foreground/[0.08]">
            {GLOBAL_HIGHLIGHTS.map((item) => (
              <div key={item.label} className="py-2.5 text-left">
                <p className="text-left font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground/[0.45]">
                  {item.label}
                </p>
                <p className="mt-0.5 text-left font-poppins text-[13.5px] font-medium tracking-[-0.015em] text-foreground">
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Panoramic 2.8:1 global waterfront skyline matching exact source ratio on all viewports */}
        <div
          className="relative aspect-[2.8/1] w-full max-h-[34rem] shrink-0 sm:mt-4"
          style={{
            maskImage:
              "linear-gradient(to bottom, transparent 0%, black 10%, black 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, black 10%, black 100%)",
          }}
        >
          <Image
            src="/images/regions/global-skyline-v2.webp"
            alt="Continuous sunrise waterfront skyline uniting New York One World Trade Center, London Palace of Westminster, Big Ben, and Tower Bridge, Paris Haussmann buildings and Eiffel Tower, and Dubai Burj Khalifa"
            fill
            priority
            fetchPriority="high"
            quality={90}
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      </section>

      {/* Desktop/tablet key facts strip */}
      <section
        aria-label="Global collaboration highlights"
        className="hidden border-b border-foreground/[0.06] bg-surface-base sm:block"
      >
        <div className="clykur-container grid grid-cols-1 divide-y divide-foreground/[0.06] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {GLOBAL_HIGHLIGHTS.map((item) => (
            <div
              key={item.label}
              className="py-3.5 text-center first:sm:pl-0 last:sm:pr-0 sm:px-6 sm:py-5 sm:text-left"
            >
              <p className="text-center font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground/[0.42] sm:text-left">
                {item.label}
              </p>
              <p className="mt-1 text-center font-poppins text-[14px] font-medium tracking-[-0.015em] text-foreground sm:text-left sm:text-[14.5px]">
                {item.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Pillars unified grid */}
      <section
        aria-labelledby="global-pillars-heading"
        className="bg-surface-base py-16 md:py-24"
      >
        <div className="clykur-container">
          <div className="mb-10 max-w-2xl">
            <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-foreground/[0.42]">
              How we collaborate
            </p>
            <h2
              id="global-pillars-heading"
              className="font-poppins text-[clamp(1.75rem,3.6vw,2.5rem)] font-medium leading-[1.08] tracking-[-0.03em] text-foreground"
            >
              Built for distributed product collaboration
            </h2>
          </div>

          <div className="overflow-hidden rounded-2xl border border-foreground/[0.08] bg-surface-base shadow-[0_1px_0_rgba(255,255,255,1)_inset,0_24px_56px_-36px_rgba(10,10,10,0.09)]">
            <div className="grid grid-cols-1 gap-px bg-foreground/[0.07] sm:grid-cols-2">
              {COLLABORATION_PILLARS.map((item, idx) => (
                <div
                  key={item.title}
                  className="flex flex-col bg-surface-base p-7 transition-colors duration-200 hover:bg-secondary/70 md:p-9"
                >
                  <div className="mb-4 flex items-center gap-2.5">
                    <span className="font-mono text-[11px] font-semibold tabular-nums text-brand">
                      {(idx + 1).toString().padStart(2, "0")}
                    </span>
                    <span
                      className="h-px flex-1 bg-foreground/[0.07]"
                      aria-hidden
                    />
                  </div>
                  <h3 className="font-poppins text-[17px] font-medium leading-snug tracking-[-0.02em] text-foreground md:text-[18px]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14px] leading-[1.7] text-foreground/[0.58]">
                    {item.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How CLYKUR runs remote international projects */}
      <section
        aria-labelledby="global-workflow-heading"
        className="border-y border-foreground/[0.06] bg-secondary py-16 md:py-24"
      >
        <div className="clykur-container">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-foreground/[0.45]">
                Remote workflow
              </p>
              <h2
                id="global-workflow-heading"
                className="font-poppins text-[clamp(1.75rem,3.6vw,2.5rem)] font-medium leading-[1.08] tracking-[-0.03em] text-foreground"
              >
                How remote projects run across time zones
              </h2>
            </div>
            <Link
              href="/process"
              className="inline-flex w-fit items-center gap-1 text-[13px] font-semibold text-brand hover:underline"
            >
              Read full process
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>

          <div className="overflow-hidden rounded-2xl border border-foreground/[0.08] bg-surface-base">
            <div className="grid grid-cols-1 gap-px bg-foreground/[0.07] sm:grid-cols-2 lg:grid-cols-4">
              {GLOBAL_WORKFLOW.map((step, idx) => (
                <div
                  key={step.title}
                  className="flex flex-col bg-surface-base p-6 md:p-7"
                >
                  <div className="mb-4 flex items-center gap-2.5">
                    <span className="font-mono text-[11px] font-semibold tabular-nums text-brand">
                      {(idx + 1).toString().padStart(2, "0")}
                    </span>
                    <span
                      className="h-px flex-1 bg-foreground/[0.07]"
                      aria-hidden
                    />
                  </div>
                  <h3 className="font-poppins text-[16px] font-medium leading-snug tracking-[-0.02em] text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-[1.68] text-foreground/[0.6]">
                    {step.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* How CLYKUR handles international collaboration standards */}
      <section
        aria-labelledby="global-handling-heading"
        className="bg-surface-base py-16 md:py-24"
      >
        <div className="clykur-container">
          <div className="mb-10 max-w-2xl">
            <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-foreground/[0.42]">
              Project handling
            </p>
            <h2
              id="global-handling-heading"
              className="font-poppins text-[clamp(1.75rem,3.6vw,2.5rem)] font-medium leading-[1.08] tracking-[-0.03em] text-foreground"
            >
              Clear async delivery, honest engineering scope
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-foreground/[0.08] bg-foreground/[0.07] md:grid-cols-3">
            {GLOBAL_HANDLING_STANDARDS.map((item) => (
              <div key={item.title} className="bg-surface-base p-7 md:p-8">
                <h3 className="font-poppins text-[16.5px] font-medium tracking-[-0.02em] text-foreground">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.7] text-foreground/[0.58]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>

          {/* Concise exploration links */}
          <div className="mt-14">
            <p className="mb-4 font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-foreground/[0.42]">
              Explore further
            </p>
            <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-foreground/[0.08] bg-foreground/[0.07] sm:grid-cols-2 lg:grid-cols-4">
              {EXPLORE_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group flex flex-col justify-between bg-surface-base p-6 transition-colors duration-200 hover:bg-secondary"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-poppins text-[15px] font-medium tracking-[-0.02em] text-foreground transition-colors group-hover:text-brand">
                        {item.label}
                      </h3>
                      <ArrowUpRight
                        className="h-4 w-4 shrink-0 text-foreground/40 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand"
                        aria-hidden
                      />
                    </div>
                    <p className="mt-2 text-[13px] leading-[1.65] text-foreground/[0.58]">
                      {item.description}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Focused project enquiry CTA */}
          <div className="mt-12 flex flex-col items-start justify-between gap-6 rounded-2xl border border-foreground/[0.08] bg-surface-muted/70 p-7 sm:flex-row sm:items-center md:p-9">
            <div className="max-w-xl">
              <h2 className="font-poppins text-lg font-medium tracking-[-0.025em] text-foreground md:text-xl">
                Ready to scope your next build?
              </h2>
              <p className="mt-1.5 text-[14px] leading-[1.65] text-foreground/[0.6]">
                Send your brief, target launch window, and an optional USD
                qualification band from any country outside India to discuss
                scope directly with the founder.
              </p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center">
              <Link
                href="/contact#inquiry-form"
                className={cn(
                  primaryGradientCtaClassName,
                  "w-full justify-center whitespace-nowrap sm:w-auto",
                )}
              >
                Send a project brief
              </Link>
              <Link
                href="/faq"
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl border border-foreground/[0.15] bg-surface-base px-5 text-[13px] font-semibold tracking-[-0.01em] text-foreground/80 transition-colors hover:border-brand/40 hover:text-brand sm:w-auto"
              >
                Read FAQ
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
