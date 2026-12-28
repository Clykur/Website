import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { HubPageView } from "@/components/seo/hub-page";
import {
  storySectionH2Class,
  storySurfaceCardClass,
} from "@/components/layout/story-page-shell";
import { SERVICES_HUB } from "@/lib/seo/hubs";
import { cn } from "@/lib/utils";
import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: SERVICES_HUB.title,
  description:
    "Explore CLYKUR services: custom software, web apps, mobile UI, AI solutions, SaaS/MVP development, UI/UX design, and software maintenance & integrations.",
  path: SERVICES_HUB.path,
});

const SERVICE_CATALOG = [
  {
    id: "custom-software",
    title: "Custom Software Development",
    href: "/services/product-engineering",
    deliverables:
      "Requirements breakdown, database schema, validated APIs, role-based web workflows, and repository documentation.",
    process:
      "Discovery and written scope, architecture review, iterative builds, QA checks, and documented handoff.",
    technologies: "TypeScript, Next.js, Node.js, Python, PostgreSQL, Supabase",
    idealFor:
      "SMEs replacing spreadsheets or rigid SaaS tools, and founders building domain-specific operational software.",
  },
  {
    id: "web-applications",
    title: "Web Application Development",
    href: "/services/web-development",
    deliverables:
      "Responsive App Router web apps, marketing sites, admin dashboards, SEO metadata, and accessible forms.",
    process:
      "Wireframe/design alignment, component implementation, Core Web Vitals checks, cross-device QA, and launch.",
    technologies: "Next.js, React, TypeScript, Tailwind CSS, Vercel",
    idealFor:
      "Businesses upgrading slow or dated websites, and product founders shipping customer-facing web portals.",
  },
  {
    id: "mobile-applications",
    title: "Mobile Application Development",
    href: "/services/mobile-app-development",
    deliverables:
      "Cross-platform mobile UI screens (where React Native fits) or responsive mobile-first web/PWA interfaces integrated with existing REST/JSON APIs.",
    process:
      "Platform-fit check during discovery (cross-platform UI vs. PWA), screen flows, API integration, and device testing.",
    technologies: "React Native (UI & cross-platform flows), Responsive Web / PWA, TypeScript",
    idealFor:
      "Teams needing practical mobile interfaces connected to an existing backend without claiming native iOS/Android store teams.",
  },
  {
    id: "ai-solutions",
    title: "AI-Powered Solutions",
    href: "/contact#inquiry-form",
    deliverables:
      "RAG knowledge assistants, structured prompt pipelines, internal AI utilities, and API-backed workflow automation with input guards and fallback handling.",
    process:
      "Use-case scoping, data-boundary and privacy review, evaluation on sample prompts, rate limiting, and deployment.",
    technologies: "OpenAI, Anthropic (Claude), Google Gemini API, Supabase pgvector, Vercel AI SDK",
    idealFor:
      "Founders and operators looking for practical, bounded AI features rather than speculative hype.",
  },
  {
    id: "saas-mvp",
    title: "SaaS & MVP Development",
    href: "/services/startup-mvp-development",
    deliverables:
      "Focused v1 scope, authentication, multi-screen core workflows, email notifications, deployment setup, and clean handoff notes.",
    process:
      "Scope prioritization to essentials, weekly build demos, staging verification, and launch checklist review.",
    technologies: "Next.js, React, PostgreSQL, Supabase, Resend, Cloudflare Turnstile",
    idealFor:
      "Early-stage founders validating a product idea and SaaS operators testing a new module before hiring internally.",
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design",
    href: "/services/ui-ux-design",
    deliverables:
      "User journeys, wireframes, responsive Figma screens, component states (loading/empty/error), and lean token-based design systems.",
    process:
      "Workflow mapping, low-fidelity wireframes, interactive polish, accessibility review, and developer-ready specs.",
    technologies: "Figma, Tailwind CSS tokens, accessible HTML/ARIA patterns",
    idealFor:
      "Founders turning rough ideas into structured flows, and teams cleaning up inconsistent UI before engineering.",
  },
  {
    id: "maintenance-integrations",
    title: "Software Maintenance & Integrations",
    href: "/contact#inquiry-form",
    deliverables:
      "Third-party API and webhook integrations, payment/email/CRM connectors, bug fixes, dependency hygiene, and technical SEO or performance cleanup.",
    process:
      "Repository audit, prioritized issue list, scoped PR delivery, verification in staging, and concise change notes.",
    technologies: "REST APIs, Webhooks, Resend, Upstash Redis, Sentry, Next.js / React",
    idealFor:
      "Existing web products that need dependable incremental fixes, security hygiene, or reliable third-party wiring.",
  },
] as const;

export default function ServicesHubPage() {
  return (
    <HubPageView page={SERVICES_HUB}>
      <section aria-labelledby="services-catalog-heading" className="mb-10">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="services-catalog-heading"
              className={cn(storySectionH2Class, "text-xl md:text-2xl")}
            >
              Service categories
            </h2>
            <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-foreground/55">
              You work directly with the founder throughout discovery,
              engineering and delivery. Every scope is agreed in writing before
              build starts.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 text-[13px] font-semibold">
            <Link href="/india" className="text-brand hover:underline">
              For India businesses
            </Link>
            <span className="text-foreground/25" aria-hidden>
              ·
            </span>
            <Link href="/global" className="text-brand hover:underline">
              For Global teams
            </Link>
          </div>
        </div>

        <ul className="grid gap-5 md:grid-cols-2">
          {SERVICE_CATALOG.map((service, index) => (
            <li
              key={service.id}
              id={service.id}
              className={cn(
                storySurfaceCardClass,
                "flex scroll-mt-28 flex-col p-6 md:p-7",
                index === SERVICE_CATALOG.length - 1 && "md:col-span-2",
              )}
            >
              <span className="font-mono text-[10px] font-semibold tabular-nums text-brand/85">
                {(index + 1).toString().padStart(2, "0")}
              </span>
              <h3 className="mt-2 font-poppins text-lg font-semibold tracking-[-0.02em] text-foreground">
                {service.title}
              </h3>

              <dl className="mt-4 space-y-2.5 text-[13.5px] leading-relaxed text-foreground/[0.66]">
                <div>
                  <dt className="inline font-semibold text-foreground/[0.84]">
                    Deliverables:{" "}
                  </dt>
                  <dd className="inline">{service.deliverables}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-foreground/[0.84]">
                    Process:{" "}
                  </dt>
                  <dd className="inline">{service.process}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-foreground/[0.84]">
                    Technologies:{" "}
                  </dt>
                  <dd className="inline">{service.technologies}</dd>
                </div>
                <div>
                  <dt className="inline font-semibold text-foreground/[0.84]">
                    Suitable for:{" "}
                  </dt>
                  <dd className="inline">{service.idealFor}</dd>
                </div>
              </dl>

              <div className="mt-5 pt-2">
                <Link
                  href={service.href}
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand hover:underline"
                >
                  {service.href.startsWith("/contact")
                    ? "Discuss this service"
                    : "View service page"}
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </HubPageView>
  );
}
