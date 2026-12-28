import type {
  SeoContentSection,
  SeoFaqItem,
  SeoLandingPage,
  SeoRelatedLink,
} from "@/lib/seo/types";

type BuildLandingInput = {
  kind: SeoLandingPage["kind"];
  slug: string;
  path: string;
  title: string;
  description: string;
  h1: string;
  eyebrow: string;
  lede: string;
  keywords: string[];
  serviceName?: string;
  breadcrumbs: SeoLandingPage["breadcrumbs"];
  topic: string;
  audience: string;
  /** Optional page-specific narrative sections; replaces generic boilerplate. */
  overview?: string[];
  problem?: string[];
  technicalFocus?: string[];
  processNotes?: string[];
  whyFit?: string[];
  deliverables: string[];
  outcomes: string[];
  relatedLinks: SeoRelatedLink[];
  faqs: SeoFaqItem[];
  caseStudy?: SeoLandingPage["caseStudy"];
  technologies?: string[];
};

function section(
  id: string,
  title: string,
  paragraphs: string[],
): SeoContentSection {
  return { id, title, paragraphs };
}

const DEFAULT_TECHNOLOGIES = [
  "React",
  "Next.js",
  "TypeScript",
  "Tailwind CSS",
  "Node.js",
  "PostgreSQL",
];

/** Builds a landing page using page-specific sections and minimal shared layout structure. */
export function buildLandingPage(input: BuildLandingInput): SeoLandingPage {
  const {
    topic,
    audience,
    overview,
    problem,
    technicalFocus,
    processNotes,
    whyFit,
    deliverables,
    outcomes,
    technologies,
    ...rest
  } = input;

  const techList = (technologies ?? DEFAULT_TECHNOLOGIES).join(", ");
  const deliverableList = deliverables
    .map((d) => d.trim())
    .filter(Boolean)
    .join(", ");

  const sections: SeoContentSection[] = [
    section(
      "overview",
      `Scope of ${topic}`,
      overview && overview.length > 0
        ? overview
        : [
            `CLYKUR delivers ${topic.toLowerCase()} in-house from Bengaluru for businesses across India and international markets.`,
            `We focus on clear written scope, maintainable codebases, and predictable handoff rather than open-ended billing.`,
          ],
    ),
    section("who-for", `Who this fits`, [
      audience,
      ...(problem && problem.length > 0 ? problem : []),
    ]),
    section("deliverables", "Deliverables", [
      `Typical deliverables include: ${deliverableList}.`,
      "Each deliverable is scoped against written acceptance criteria so you know what is included before implementation starts.",
    ]),
    section("technologies", "Technical approach", [
      ...(technicalFocus && technicalFocus.length > 0
        ? technicalFocus
        : [
            `Relevant stack options include ${techList}. We adapt to existing repositories, APIs, and design systems where appropriate.`,
          ]),
      "Semantic HTML, keyboard usability, focus states, and responsive breakpoints are built into components during implementation.",
    ]),
    section("process", "How work runs", [
      ...(processNotes && processNotes.length > 0
        ? processNotes
        : [
            "Every project follows our five-stage pipeline: consultation, design review, development, quality assurance, and delivery.",
          ]),
      "Each stage closes with an explicit checkpoint before the next stage begins. See /process for full checkpoint details.",
    ]),
    section("outcomes", "What to expect", [
      ...outcomes,
      ...(whyFit && whyFit.length > 0 ? whyFit : []),
    ]),
  ];

  return {
    ...rest,
    sections,
    faqs: input.faqs,
    relatedLinks: input.relatedLinks,
    caseStudy: input.caseStudy,
  };
}

export const PROCUREMENT_FAQ: SeoFaqItem[] = [
  {
    question: "Who owns the code and IP?",
    answer:
      "By default, clients own engagement deliverables as stated in the agreement and statement of work. CLYKUR retains rights only to pre-existing tools and general know-how.",
  },
  {
    question: "How does CLYKUR quote projects?",
    answer:
      "We quote after discovery using phased milestones tied to agreed deliverables. Share your timeline and requirements on the contact form to start.",
  },
  {
    question: "Do you work with international clients?",
    answer:
      "Yes. Based in Bengaluru, India, we collaborate with businesses in India, the USA, UK, Europe, and the UAE in English with agreed overlap hours.",
  },
  {
    question: "How are MVP budgets scoped?",
    answer:
      "Budgets are scoped after discovery based on workflows, platforms (web vs mobile), integrations, and design readiness. We propose phased milestones rather than fixed guesswork.",
  },
];

export const SHARED_SERVICE_FAQ: SeoFaqItem[] = [
  {
    question: "How long does a typical engagement take?",
    answer:
      "Timelines depend on scope. After discovery we provide a written plan with milestones so delivery stays predictable.",
  },
  {
    question: "Which design formats do you accept?",
    answer:
      "We work from Figma, Sketch, Adobe XD, or PDF. Figma is preferred for handoff, and we adapt to your existing format.",
  },
  {
    question: "Do you sign NDAs and work with existing codebases?",
    answer:
      "Yes. Mutual NDAs are available on request, and we can work inside your existing repository conventions and review process.",
  },
  ...PROCUREMENT_FAQ,
];

export const CORE_INTERNAL_LINKS: SeoRelatedLink[] = [
  {
    href: "/services/web-development",
    label: "Web development",
    description: "Custom web applications and sites.",
  },
  {
    href: "/services/product-engineering",
    label: "Product engineering",
    description: "End-to-end software delivery.",
  },
  {
    href: "/services/startup-mvp-development",
    label: "MVP development",
    description: "Focused first releases for validation.",
  },
  {
    href: "/contact#inquiry-form",
    label: "Start a project",
    description: "Send a short project brief.",
  },
];
