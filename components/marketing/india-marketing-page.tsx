import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { primaryGradientCtaClassName } from "@/lib/cta-styles";
import { LEGAL_ENTITY } from "@/lib/legal-entity";
import { CONTACT_WHATSAPP_URL } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const INDIA_HIGHLIGHTS = [
  { label: "Base", value: "Bengaluru, Karnataka" },
  { label: "Working Hours", value: "IST · Direct WhatsApp & Email" },
  {
    label: "Registration",
    value: `MSME ${LEGAL_ENTITY.udyamRegistrationNumber}`,
  },
] as const;

const FOCUS_AREAS = [
  {
    title: "Operations & internal platforms",
    body: "Replace scattered spreadsheets, email chains, and WhatsApp follow-ups with structured portals, approval flows, inventory or order views, and role-based dashboards built around how your business actually operates.",
  },
  {
    title: "Customer web & mobile applications",
    body: "Launch booking portals, customer dashboards, service platforms, and responsive web applications engineered to stay fast on everyday mobile connections across India.",
  },
  {
    title: "New software products & SaaS builds",
    body: "Take an idea or internal requirement from written specification to a launch-ready v1 using clean TypeScript, Next.js, and PostgreSQL so future hires can extend it easily.",
  },
  {
    title: "Practical AI & workflow integrations",
    body: "Bridge WhatsApp links, CRMs, email, webhooks, and third-party APIs, or introduce bounded chatbots and document Q&A that cut repetitive manual tasks without unnecessary complexity.",
  },
] as const;

const INDIA_WORKFLOW = [
  {
    title: "Brief & written scope",
    body: "Start with an email, WhatsApp message, or short IST call. You receive a clear written scope covering features, milestones, and deliverables before any build begins.",
  },
  {
    title: "Focused in-house builds",
    body: "Code is written in-house in Bengaluru in milestone increments. Working preview links and plain-language updates from the founder keep decisions quick.",
  },
  {
    title: "Staging review & QA",
    body: "Every milestone is tested across desktop and mobile screens on staging, verifying real user flows, validation, and edge cases before release.",
  },
  {
    title: "Launch & full handover",
    body: "Deployment configuration, environment documentation, and repository handover follow cleared payment per the signed statement of work, with optional maintenance support.",
  },
] as const;

const INDIA_HANDLING_STANDARDS = [
  {
    title: "Work straight with the engineer",
    body: "One direct contact in IST across email, WhatsApp, and calls. No account managers, no sales-to-delivery handoff gaps, and faster technical answers.",
  },
  {
    title: "Clear commercial boundaries",
    body: "Written scope before work starts, optional INR enquiry qualification bands on /contact (not published prices), and milestone-based sign-off.",
  },
  {
    title: "Transparent & ready to hand over",
    body: "Udyam-registered sole proprietorship in Bengaluru. Repositories, documentation, and architecture stay clean so your own team can take over whenever ready.",
  },
] as const;

const EXPLORE_LINKS = [
  {
    href: "/services",
    label: "Services",
    description:
      "Custom software, web and mobile apps, SaaS MVPs, UI/UX design, and practical AI integrations.",
  },
  {
    href: "/work",
    label: "Engineering Showcase",
    description:
      "Internal builds, prototypes, and architecture demonstrations built in-house by CLYKUR.",
  },
  {
    href: "/process",
    label: "Delivery Process",
    description:
      "How discovery, written milestones, code reviews, staging demos, and handoff work.",
  },
  {
    href: "/faq",
    label: "FAQ",
    description:
      "Direct answers on sole-proprietorship capacity, INR/USD enquiries, IP handoff, and timelines.",
  },
] as const;

export function IndiaMarketingPage() {
  return (
    <>
      {/* Multi-city Indian monuments panoramic hero */}
      <section
        aria-labelledby="india-page-heading"
        className="relative flex min-h-[100svh] flex-col overflow-hidden border-b border-foreground/[0.07] bg-secondary pt-20 sm:min-h-0 md:pt-24"
      >
        <div className="market-hero-settle relative z-10 mx-auto my-auto max-w-4xl px-5 py-6 text-center sm:my-0 sm:px-6 sm:pb-0 sm:pt-6 md:pt-8 lg:px-8">
          <p className="mb-3 text-center font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-foreground/[0.52] sm:tracking-[0.24em]">
            India · IST · Direct engineering
          </p>
          <h1
            id="india-page-heading"
            className="mx-auto text-balance font-poppins text-[clamp(1.75rem,7vw,3.35rem)] font-medium leading-[1.08] tracking-[-0.035em] text-foreground sm:leading-[1.06]"
          >
            Custom software built for
            <br className="hidden sm:block" />{" "}
            <span className="bg-gradient-to-br from-brand-soft via-brand to-brand-deep bg-clip-text font-semibold text-transparent">
              Indian businesses &amp; teams
            </span>
          </h1>
          <p className="mx-auto mt-3.5 max-w-xl text-center text-[14px] leading-[1.65] text-foreground/[0.6] sm:mt-4 sm:text-[15px] md:text-[16px]">
            Replace manual workflows, ship customer portals, or build new
            software products without agency layers. You work directly with
            the founder throughout discovery, engineering and delivery.
          </p>
          <div className="mx-auto mt-5 grid w-full max-w-sm grid-cols-2 gap-2.5 sm:flex sm:w-auto sm:max-w-none sm:flex-row sm:items-center sm:justify-center sm:gap-3">
            <Link
              href="/contact#inquiry-form"
              className={cn(
                primaryGradientCtaClassName,
                "w-full justify-center px-3 text-center text-[12px] leading-tight sm:w-auto sm:whitespace-nowrap sm:px-6 sm:text-[13px]",
              )}
            >
              Start a project
            </Link>
            <Link
              href="/services"
              className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl border border-foreground/[0.15] bg-surface-base px-3 text-center text-[12px] font-semibold leading-tight tracking-[-0.01em] text-foreground/80 transition-colors hover:border-brand/40 hover:text-brand sm:w-auto sm:whitespace-nowrap sm:px-6 sm:text-[13px]"
            >
              Explore services
            </Link>
          </div>
        </div>

        {/* Mobile-only left-aligned key facts stacked cleanly above the bottom skyline */}
        <div
          aria-label="India practice highlights"
          className="relative z-10 w-full px-5 pb-3 sm:hidden"
        >
          <div className="divide-y divide-foreground/[0.08] border-t border-foreground/[0.08]">
            {INDIA_HIGHLIGHTS.map((item) => (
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

        {/* Panoramic 2.8:1 Indian waterfront skyline matching exact source ratio on all viewports */}
        <div
          className="relative aspect-[2.8/1] w-full max-h-[34rem] shrink-0 sm:mt-4"
          style={{
            maskImage:
              "linear-gradient(to bottom, transparent 0%, black 18%, black 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, transparent 0%, black 18%, black 100%)",
          }}
        >
          <Image
            src="/images/regions/india-skyline-v2.webp"
            alt="Continuous sunrise waterfront skyline across India featuring Mumbai Bandra-Worli Sea Link and Gateway of India, Bengaluru glass towers and Vidhana Soudha, Hyderabad Charminar, Jaipur Hawa Mahal, New Delhi India Gate, and Agra Taj Mahal"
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
        aria-label="India practice highlights"
        className="hidden border-b border-foreground/[0.06] bg-surface-base sm:block"
      >
        <div className="clykur-container grid grid-cols-1 divide-y divide-foreground/[0.06] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {INDIA_HIGHLIGHTS.map((item) => (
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

      {/* Focus areas unified grid */}
      <section
        aria-labelledby="india-focus-heading"
        className="bg-surface-base py-16 md:py-24"
      >
        <div className="clykur-container">
          <div className="mb-10 max-w-2xl">
            <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-foreground/[0.42]">
              Capabilities
            </p>
            <h2
              id="india-focus-heading"
              className="font-poppins text-[clamp(1.75rem,3.6vw,2.5rem)] font-medium leading-[1.08] tracking-[-0.03em] text-foreground"
            >
              Where CLYKUR helps Indian businesses
            </h2>
          </div>

          <div className="overflow-hidden rounded-2xl border border-foreground/[0.08] bg-surface-base shadow-[0_1px_0_rgba(255,255,255,1)_inset,0_24px_56px_-36px_rgba(10,10,10,0.09)]">
            <div className="grid grid-cols-1 gap-px bg-foreground/[0.07] sm:grid-cols-2">
              {FOCUS_AREAS.map((item, idx) => (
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

      {/* How CLYKUR follows and delivers Indian projects */}
      <section
        aria-labelledby="india-workflow-heading"
        className="border-y border-foreground/[0.06] bg-secondary py-16 md:py-24"
      >
        <div className="clykur-container">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-foreground/[0.45]">
                Delivery workflow
              </p>
              <h2
                id="india-workflow-heading"
                className="font-poppins text-[clamp(1.75rem,3.6vw,2.5rem)] font-medium leading-[1.08] tracking-[-0.03em] text-foreground"
              >
                How projects move from brief to launch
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
              {INDIA_WORKFLOW.map((step, idx) => (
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

      {/* How CLYKUR handles local delivery standards */}
      <section
        aria-labelledby="india-handling-heading"
        className="bg-surface-base py-16 md:py-24"
      >
        <div className="clykur-container">
          <div className="mb-10 max-w-2xl">
            <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.24em] text-foreground/[0.42]">
              Project handling
            </p>
            <h2
              id="india-handling-heading"
              className="font-poppins text-[clamp(1.75rem,3.6vw,2.5rem)] font-medium leading-[1.08] tracking-[-0.03em] text-foreground"
            >
              Built for clear communication and ownership
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-foreground/[0.08] bg-foreground/[0.07] md:grid-cols-3">
            {INDIA_HANDLING_STANDARDS.map((item) => (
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
                Have a workflow to automate or a product to ship?
              </h2>
              <p className="mt-1.5 text-[14px] leading-[1.65] text-foreground/[0.6]">
                Share what you need built, your target timeline, and an optional
                INR qualification band to start a direct scoped conversation
                with the founder.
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
                Start a project
              </Link>
              <a
                href={CONTACT_WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl border border-foreground/[0.15] bg-surface-base px-5 text-[13px] font-semibold tracking-[-0.01em] text-foreground/80 transition-colors hover:border-brand/40 hover:text-brand sm:w-auto"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
