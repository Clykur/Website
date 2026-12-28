import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  StoryPageBackdrop,
  StoryPageHero,
  StoryPageMain,
  storySurfaceCardClass,
} from "@/components/layout/story-page-shell";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema, webPageSchemaFromPath } from "@/lib/seo/schemas";
import { cn } from "@/lib/utils";

const PATH = "/industries";

export const metadata: Metadata = buildPageMetadata({
  title: "Industries",
  description:
    "Explore how CLYKUR applies custom software, web apps, SaaS/MVP development, and UI/UX design across SaaS, startups, healthcare, education, and fintech workflows.",
  path: PATH,
});

const breadcrumbs = [
  { label: "Home", href: "/" },
  { label: "Industries", href: PATH },
];

const INDUSTRY_LINKS = [
  {
    href: "/industries/saas",
    title: "SaaS",
    summary:
      "Multi-screen dashboards, onboarding flows, settings UI, and maintainable Next.js/PostgreSQL foundations.",
  },
  {
    href: "/industries/startups",
    title: "Startups",
    summary:
      "Scoped MVP builds, clickable prototypes, and clean TypeScript handoff designed for early validation.",
  },
  {
    href: "/industries/healthcare",
    title: "Healthcare",
    summary:
      "Patient- and clinic-facing web interfaces engineered carefully around forms, accessibility, and privacy boundaries (not HIPAA certification).",
  },
  {
    href: "/industries/education",
    title: "Education",
    summary:
      "Course portals, enrollment workflows, and readable learner interfaces tuned for mobile and bandwidth constraints.",
  },
  {
    href: "/industries/fintech",
    title: "FinTech",
    summary:
      "Clear financial UI, validation-first forms, and structured dashboards integrated with your existing regulated APIs.",
  },
] as const;

export default function IndustriesHubPage() {
  const schemas = [
    webPageSchemaFromPath({
      title: "Industries",
      description:
        "Industry workflows supported by CLYKUR software product engineering.",
      path: PATH,
    }),
    breadcrumbSchema(breadcrumbs),
  ];

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
      <StoryPageBackdrop>
        <StoryPageHero
          titleId="industries-hub-heading"
          eyebrow="Industries"
          title="Software workflows across core sectors"
          lede="Each page outlines typical problems, UI patterns, and scoping considerations for that domain. CLYKUR is a founder-led engineering practice and does not claim regulated industry certifications."
          breadcrumbs={breadcrumbs}
        />
        <StoryPageMain width="default" className="!pt-0">
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {INDUSTRY_LINKS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={cn(
                    storySurfaceCardClass,
                    "group flex h-full flex-col justify-between p-6 transition-colors hover:border-brand/30",
                  )}
                >
                  <div>
                    <h2 className="font-poppins text-lg font-semibold tracking-[-0.02em] text-foreground group-hover:text-brand">
                      {item.title}
                    </h2>
                    <p className="mt-2.5 text-[14px] leading-relaxed text-foreground/[0.62]">
                      {item.summary}
                    </p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1 text-[13px] font-semibold text-brand">
                    Explore {item.title}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </StoryPageMain>
      </StoryPageBackdrop>
    </>
  );
}
