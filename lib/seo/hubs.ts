import { getCanonicalFaqSchemaItems } from "@/lib/faqs";
import type { SeoFaqItem } from "@/lib/seo/types";

export type HubPageContent = {
  path: string;
  title: string;
  description: string;
  h1: string;
  lede: string;
  sections: { title: string; paragraphs: string[] }[];
  faqs?: SeoFaqItem[];
};

export const ABOUT_HUB: HubPageContent = {
  path: "/about",
  title: "About",
  description:
    "Learn about CLYKUR, a one-person, founder-led software product engineering sole proprietorship in Bengaluru serving India and international markets.",
  h1: "About CLYKUR",
  lede: "You work directly with the founder throughout discovery, engineering and delivery.",
  sections: [
    {
      title: "What CLYKUR does",
      paragraphs: [
        "CLYKUR is a one-person, founder-led software product engineering business operated as an Indian sole proprietorship. Core work covers custom software development, web and mobile applications, SaaS and MVP builds, UI/UX design, and practical AI integrations.",
        "AI-assisted workflows are used to speed up scaffolding, documentation, and exploration, while architecture, code review, and every release are handled directly in-house. Projects shown on this site are internal builds, prototypes, and reference architectures rather than paid client engagements.",
      ],
    },
    {
      title: "How CLYKUR works & registration",
      paragraphs: [
        "Every project follows clear scope, written milestones, and clean code you can own after handoff. CLYKUR is based in Bengaluru, Karnataka, India and works remotely with businesses in India and international markets.",
        "CLYKUR is registered as an MSME Micro enterprise under Udyam (UDYAM-KR-03-0640844). GST registration is separate from Udyam; current GST portal status must be verified prior to invoicing, and no GSTIN is published on this site.",
      ],
    },
  ],
  faqs: [
    {
      question: "What services does CLYKUR provide?",
      answer:
        "CLYKUR provides custom software development, web and mobile app development, UI/UX design, SaaS and startup MVP development, product engineering, and practical AI integrations.",
    },
  ],
};

export const SERVICES_HUB: HubPageContent = {
  path: "/services",
  title: "Services",
  description:
    "Explore CLYKUR services: web development, mobile apps, UI/UX design, product engineering, and startup MVP development.",
  h1: "Engineering services",
  lede: "Production-grade software partnerships with clear scope, steady delivery, and outcomes you can plan around.",
  sections: [
    {
      title: "What services does CLYKUR provide?",
      paragraphs: [
        "CLYKUR provides web development, mobile app development, UI/UX design, product engineering, and startup MVP development. Each service page describes deliverables, process, FAQs, and case study highlights.",
        "Use the links below to explore a specific offering or contact us for a tailored proposal.",
      ],
    },
  ],
};

export const PROCESS_HUB: HubPageContent = {
  path: "/process",
  title: "Our Process",
  description:
    "CLYKUR's five-stage delivery process: consultation, design review, development, QA, and delivery, with explicit checkpoints.",
  h1: "How we work",
  lede: "One pipeline, five stages, same order on every engagement so you always know what happens next.",
  sections: [
    {
      title: "Delivery pipeline",
      paragraphs: [
        "1. Consultation: scope, timeline, and success criteria agreed in writing. 2. Design review: feasibility, responsiveness, and edge cases validated. 3. Development: accessible, performant implementation. 4. Quality assurance: cross-device verification. 5. Delivery: documentation and path for phase two.",
        "Each stage closes with an explicit checkpoint before the next begins.",
      ],
    },
  ],
};

export const FAQ_HUB: HubPageContent = {
  path: "/faq",
  title: "FAQ",
  description:
    "Frequently asked questions about CLYKUR services, process, and engagements.",
  h1: "Frequently asked questions",
  lede: "Direct answers about CLYKUR services and how we partner with teams.",
  sections: [],
  faqs: getCanonicalFaqSchemaItems(),
};

export const SERVICE_INDEX_LINKS = [
  { href: "/services/web-development", label: "Web development" },
  { href: "/services/mobile-app-development", label: "Mobile app development" },
  { href: "/services/ui-ux-design", label: "UI/UX design" },
  { href: "/services/product-engineering", label: "Product engineering" },
  {
    href: "/services/startup-mvp-development",
    label: "Startup MVP development",
  },
] as const;
