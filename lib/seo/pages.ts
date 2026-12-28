import {
  buildLandingPage,
  CORE_INTERNAL_LINKS,
  PROCUREMENT_FAQ,
  SHARED_SERVICE_FAQ,
} from "@/lib/seo/content-builder";
import { getBlogSlugs } from "@/lib/blog/posts";
import { getRolePaths } from "@/lib/careers-roles";
import { getCaseStudySitemapPaths } from "@/lib/case-studies";
import type { SeoLandingPage } from "@/lib/seo/types";

const servicePages: SeoLandingPage[] = [
  buildLandingPage({
    kind: "service",
    slug: "web-development",
    path: "/services/web-development",
    title: "Web Development Services",
    description:
      "Custom web development from CLYKUR using React, Next.js, and TypeScript for marketing sites, web apps, and maintainable UI systems.",
    h1: "Web development that ships maintainable interfaces",
    eyebrow: "Services",
    lede: "Fast, accessible web applications and marketing sites built in-house with React, Next.js, TypeScript, and clear component architecture.",
    keywords: [
      "web development company",
      "react development services",
      "next.js development",
    ],
    serviceName: "Web Development",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services" },
      { label: "Web development", href: "/services/web-development" },
    ],
    topic: "web development",
    overview: [
      "CLYKUR builds custom web applications, customer portals, and marketing websites designed for clarity, responsive layout fidelity, and maintainable code ownership.",
      "Every web build covers semantic HTML, clean routing, metadata, and structured error/loading states so your site works reliably across mobile and desktop browsers.",
    ],
    audience:
      "Businesses, founders, and product teams replacing outdated websites, launching web-based tools, or turning approved designs into production frontend code.",
    problem: [
      "Slow pages, inconsistent layouts across screen sizes, fragile CSS, and hard-to-edit templates increase maintenance cost with every update.",
    ],
    deliverables: [
      "Responsive React / Next.js pages",
      "Design-to-code implementation from Figma",
      "Reusable UI component library",
      "Metadata, sitemap, and Open Graph setup",
      "Accessibility-oriented keyboard and contrast checks",
    ],
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL"],
    technicalFocus: [
      "We choose static generation (SSG), server rendering (SSR), or client interactivity per route rather than treating every screen as a heavy SPA.",
      "Images, fonts, and bundles are tuned to reduce unnecessary client-side JavaScript while preserving visual polish.",
    ],
    outcomes: [
      "A clean, documented web repository your business can deploy, extend, and maintain without vendor lock-in.",
    ],
    relatedLinks: [
      ...CORE_INTERNAL_LINKS.filter((l) => l.href !== "/services/web-development"),
      {
        href: "/services/ui-ux-design",
        label: "UI/UX design",
        description: "Flows and design systems before build.",
      },
      {
        href: "/blog/nextjs-vs-react-for-saas",
        label: "Next.js vs React for SaaS",
        description: "Choosing the right web architecture.",
      },
    ],
    faqs: [
      {
        question: "Can you build from our existing Figma files?",
        answer:
          "Yes. We review your Figma components, spacing rules, and edge states during design review before coding so visual fidelity stays consistent.",
      },
      {
        question: "Will the website be mobile-responsive and search-friendly?",
        answer:
          "Yes. Every web build includes responsive breakpoints, semantic headings, canonical URLs, sitemap integration, and Open Graph metadata.",
      },
      ...PROCUREMENT_FAQ,
    ],
    caseStudy: {
      title: "SaaS design system architecture",
      challenge:
        "Multi-surface web products need a scalable React architecture to avoid visual drift across product and marketing pages.",
      approach:
        "Token-backed primitives, phased rollout, and documented component usage.",
      result:
        "Reference architecture focused on design consistency and maintainable code structure.",
    },
  }),
  buildLandingPage({
    kind: "service",
    slug: "mobile-app-development",
    path: "/services/mobile-app-development",
    title: "Mobile App Development Services",
    description:
      "Mobile application UI and cross-platform interface development from CLYKUR with responsive layouts and consistent design patterns.",
    h1: "Mobile app development focused on usable interfaces",
    eyebrow: "Services",
    lede: "Polished phone and tablet product experiences engineered with consistent component patterns, clear navigation, and smooth touch interactions.",
    keywords: [
      "mobile app development",
      "mobile UI engineering",
      "cross-platform mobile interface",
    ],
    serviceName: "Mobile App Development",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services" },
      {
        label: "Mobile app development",
        href: "/services/mobile-app-development",
      },
    ],
    topic: "mobile app development",
    overview: [
      "We help businesses turn mobile product requirements and mockups into responsive, touch-friendly interfaces built for real-world network conditions and varied screen sizes.",
      "Depending on scope, we build cross-platform mobile interfaces or mobile-first web/PWA shells aligned with your existing backend APIs.",
    ],
    audience:
      "Businesses and founders launching customer-facing mobile experiences, field tools, or companion apps alongside a web platform.",
    problem: [
      "Cramped forms, inconsistent navigation stacks, poor loading/offline feedback, and broken tablet layouts quickly frustrate mobile users.",
    ],
    deliverables: [
      "Screen implementation from Figma or wireframes",
      "Navigation flows, tabs, and gesture patterns",
      "Responsive phone and tablet layouts",
      "API integration states (loading, empty, retry, error)",
      "Documentation and handoff notes",
    ],
    technologies: ["React", "React Native (UI)", "TypeScript", "REST APIs", "Web/PWA shells"],
    technicalFocus: [
      "Mobile screens are built around thumb reach, safe-area insets, keyboard avoidance, and clear error recovery when connections drop.",
      "We structure API integration helpers cleanly so web and mobile clients share predictable data contracts.",
    ],
    outcomes: [
      "Consistent mobile interfaces designed for clarity on everyday devices and straightforward future updates.",
    ],
    relatedLinks: [
      ...CORE_INTERNAL_LINKS,
      {
        href: "/blog/api-design-web-mobile",
        label: "API design for web and mobile",
        description: "Keeping clients in sync cleanly.",
      },
    ],
    faqs: [
      {
        question: "Do you build native apps or cross-platform?",
        answer:
          "We focus on cross-platform UI patterns (such as React Native UI) and mobile-first web/PWA experiences. We confirm the best fit during discovery before committing to a build path.",
      },
      {
        question: "Can you integrate with our existing backend API?",
        answer:
          "Yes. We work directly against your REST or JSON APIs, including auth tokens, pagination, and offline/error states.",
      },
      ...PROCUREMENT_FAQ,
    ],
  }),
  buildLandingPage({
    kind: "service",
    slug: "ui-ux-design",
    path: "/services/ui-ux-design",
    title: "UI/UX Design Services",
    description:
      "UI/UX design services from CLYKUR: user flows, wireframes, Figma interfaces, and practical design systems built for clean engineering handoff.",
    h1: "UI/UX design that engineers can implement cleanly",
    eyebrow: "Services",
    lede: "Clear user journeys, structured Figma systems, and realistic interaction specs so development stays predictable from wireframe to launch.",
    keywords: [
      "ui ux design agency",
      "product design services",
      "design systems",
    ],
    serviceName: "UI/UX Design",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services" },
      { label: "UI/UX design", href: "/services/ui-ux-design" },
    ],
    topic: "UI/UX design",
    overview: [
      "Good product design removes guesswork during engineering. We design user flows, wireframes, high-fidelity screens, and reusable Figma tokens with real implementation constraints in mind.",
      "Every key screen accounts for empty states, validation errors, mobile breakpoints, and interactive focus behavior rather than only ideal desktop mockups.",
    ],
    audience:
      "Founders turning rough ideas into clickable flows, and product teams tightening inconsistent interfaces before scaling development.",
    problem: [
      "Pretty mockups without component tokens, mobile views, or edge states slow down engineering and create inconsistent UI across pages.",
    ],
    deliverables: [
      "User journeys and low-fidelity wireframes",
      "High-fidelity responsive screens in Figma",
      "Color, typography, and spacing tokens",
      "Interactive prototype for stakeholder review",
      "Engineering handoff notes and state definitions",
    ],
    technologies: ["Figma", "Design tokens", "Component specs", "WCAG-oriented contrast & focus"],
    technicalFocus: [
      "We organize Figma libraries to mirror how code components compose, cutting translation errors during build.",
      "Contrast ratios, visible focus states, and touch-target sizes are reviewed during design rather than patched post-launch.",
    ],
    outcomes: [
      "Clear, developer-ready designs that minimize ambiguity and back-and-forth during implementation.",
    ],
    relatedLinks: [
      ...CORE_INTERNAL_LINKS,
      {
        href: "/blog/design-systems-small-teams",
        label: "Design systems for small teams",
        description: "Keeping UI lean without heavy overhead.",
      },
      {
        href: "/blog/web-accessibility-early-stage",
        label: "Accessibility for early-stage products",
        description: "Practical UX wins built in early.",
      },
    ],
    faqs: [
      {
        question: "Can CLYKUR handle both UI/UX design and engineering?",
        answer:
          "Yes. We can run design through full implementation in one continuous workflow or hand off Figma specs to your internal developers.",
      },
      {
        question: "How many revision rounds are included?",
        answer:
          "By default we include 2 structured revision rounds per milestone so feedback stays organized and timelines stay realistic.",
      },
      ...PROCUREMENT_FAQ,
    ],
  }),
  buildLandingPage({
    kind: "service",
    slug: "product-engineering",
    path: "/services/product-engineering",
    title: "Product Engineering Services",
    description:
      "Custom software and product engineering services from CLYKUR: architecture, feature delivery, API integrations, and maintainable handoff.",
    h1: "Product engineering built for long-term ownership",
    eyebrow: "Services",
    lede: "Full-lifecycle engineering from scoping and architecture through feature delivery, testing, and documentation for web, SaaS, and custom software.",
    keywords: [
      "product engineering company",
      "custom software development",
      "software product development partner",
    ],
    serviceName: "Product Engineering",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services" },
      { label: "Product engineering", href: "/services/product-engineering" },
    ],
    topic: "product engineering",
    overview: [
      "CLYKUR builds custom software products end to end: data modeling, APIs, frontend interfaces, AI workflow integrations where genuinely useful, and deployment documentation.",
      "AI-assisted tooling helps speed up boilerplate, testing, and documentation, while architecture decisions, security checks, and code review remain human-owned.",
    ],
    audience:
      "Business owners and product leaders needing dependable custom software or ongoing feature engineering without piecing together disconnected contractors.",
    problem: [
      "Fragmented codebases, undocumented integrations, and ticket-only execution make software harder to change every quarter.",
    ],
    deliverables: [
      "Written technical plan and milestone breakdown",
      "Frontend and backend feature implementation",
      "API, auth, and third-party service integrations",
      "AI feature or automation integration where scoped",
      "Environment setup docs and handover walkthrough",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Node.js", "Python", "PostgreSQL", "Supabase", "OpenAI / Anthropic / Gemini APIs"],
    technicalFocus: [
      "We favor straightforward, maintainable architectures (modular monoliths, typed APIs, relational databases) over unnecessary microservices on day one.",
      "Every milestone ships with clear repository structure, input validation, and environment separation.",
    ],
    outcomes: [
      "Maintainable custom software aligned to real operational workflows and documented clearly for ongoing ownership.",
    ],
    relatedLinks: [
      ...CORE_INTERNAL_LINKS,
      {
        href: "/blog/build-vs-buy-software",
        label: "Build vs buy software",
        description: "When custom software earns its cost.",
      },
      {
        href: "/blog/postgres-vs-baas-saas",
        label: "PostgreSQL vs managed BaaS",
        description: "Choosing the right data layer.",
      },
    ],
    faqs: [
      {
        question: "How is product engineering different from ticket-based outsourcing?",
        answer:
          "We document assumptions, edge cases, and trade-offs up front, own agreed milestones end to end, and deliver clean code with handover documentation.",
      },
      {
        question: "Can you integrate practical AI features into custom software?",
        answer:
          "Yes, when AI genuinely solves a workflow problem (such as document Q&A, chatbots grounded in your data, or internal automation) with guardrails and human review.",
      },
      ...PROCUREMENT_FAQ,
    ],
  }),
  buildLandingPage({
    kind: "service",
    slug: "startup-mvp-development",
    path: "/services/startup-mvp-development",
    title: "MVP & Startup Software Development",
    description:
      "MVP development services from CLYKUR: validate product ideas quickly with focused scope, maintainable code, clear milestones, and a launch-ready foundation.",
    h1: "MVP development built to validate and ship",
    eyebrow: "Services",
    lede: "Ship a focused minimum viable product around your riskiest assumptions first, with clear scope, maintainable code, and an iteration roadmap after launch.",
    keywords: [
      "mvp development services",
      "startup mvp development",
      "minimum viable product development",
    ],
    serviceName: "MVP Development",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Services", href: "/services" },
      {
        label: "MVP development",
        href: "/services/startup-mvp-development",
      },
    ],
    topic: "MVP development",
    overview: [
      "A strong MVP tests one core value proposition cleanly instead of cramming an entire roadmap into version one. We help you scope, design, build, and launch a focused first release.",
      "Everything is built on standard, well-supported frameworks so your product can evolve smoothly after user feedback without an immediate rewrite.",
    ],
    audience:
      "Founders and product leaders building a first release for pilots, early users, or validation without overbuilding.",
    problem: [
      "Unfocused scope drains budget on secondary settings and polish while delaying the moment real users try the core workflow.",
    ],
    deliverables: [
      "Discovery and MVP scope definition",
      "Core user flows implemented end to end",
      "Authentication and essential admin controls",
      "Deployment setup and launch checklist",
      "Post-launch iteration roadmap",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Supabase"],
    technicalFocus: [
      "We prioritize one complete vertical slice first (login, primary user action, saved data, and feedback) before secondary surfaces.",
      "Non-differentiating infrastructure (auth, email delivery, payments) uses established providers rather than custom rebuilds.",
    ],
    outcomes: [
      "A working, maintainable first release focused on real user validation and transparent next steps.",
    ],
    relatedLinks: [
      ...CORE_INTERNAL_LINKS,
      {
        href: "/startup-mvp-development-company",
        label: "MVP partner evaluation guide",
        description: "How to choose and scope with a partner.",
      },
      {
        href: "/blog/mvp-development-cost-2026",
        label: "MVP cost guide",
        description: "What drives MVP scope and budget.",
      },
      {
        href: "/blog/product-discovery-before-code",
        label: "Product discovery before code",
        description: "Avoiding the wrong first build.",
      },
    ],
    faqs: [
      {
        question: "How much does MVP development cost?",
        answer:
          "Cost depends on surfaces (web vs mobile), integrations, design readiness, and timeline. After a short discovery call we provide a written proposal with phased milestones so you can plan budget clearly.",
      },
      {
        question: "Do we keep full control of the source code and hosting?",
        answer:
          "Yes. Code ownership follows the statement of work, and we document environment variables and deployment steps so you own your stack.",
      },
      ...PROCUREMENT_FAQ,
    ],
  }),
];

const industryPages: SeoLandingPage[] = [
  buildLandingPage({
    kind: "industry",
    slug: "education",
    path: "/industries/education",
    title: "Software Development for Education",
    description:
      "Custom software and web interfaces for education platforms, training portals, and institutions built with clarity and accessibility.",
    h1: "Software for education platforms and institutions",
    eyebrow: "Industries",
    lede: "Readable learner dashboards, structured enrollment flows, and responsive portals designed for students, instructors, and administrators.",
    keywords: ["education software development", "edtech frontend development"],
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Industries", href: "/industries" },
      { label: "Education", href: "/industries/education" },
    ],
    topic: "education software",
    overview: [
      "Education software has to serve learners across devices and varying bandwidth conditions while staying simple for non-technical administrators to manage.",
      "We build course portals, enrollment flows, resource libraries, and content dashboards focused on clear typography, fast page loads, and keyboard accessibility.",
    ],
    audience:
      "EdTech startups, training providers, coaching businesses, and educational institutions modernizing web portals and learning tools.",
    problem: [
      "Cluttered LMS interfaces, confusing multi-step admissions forms, and slow mobile pages cause drop-offs during peak registration periods.",
    ],
    deliverables: [
      "Learner and instructor dashboards",
      "Admissions and enrollment workflows",
      "Content and resource library UI",
      "Responsive mobile-friendly layouts",
      "Keyboard and screen-reader-oriented form patterns",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL"],
    technicalFocus: [
      "Content-heavy pages use static generation or server rendering for quick loading on lower-bandwidth mobile connections.",
      "Forms include clear inline validation, progress feedback, and readable contrast across devices.",
    ],
    outcomes: [
      "Clearer learning and enrollment journeys with maintainable code that adapts as courses and cohorts grow.",
    ],
    relatedLinks: CORE_INTERNAL_LINKS,
    faqs: SHARED_SERVICE_FAQ,
  }),
  buildLandingPage({
    kind: "industry",
    slug: "healthcare",
    path: "/industries/healthcare",
    title: "Healthcare Software Development",
    description:
      "Healthcare interface and web application engineering from CLYKUR focused on calm UX, readable forms, and accessibility-oriented patterns.",
    h1: "Healthcare software with clear, accessible UX",
    eyebrow: "Industries",
    lede: "Patient and clinic-facing web experiences engineered for clarity, careful form validation, and integration with your compliance requirements.",
    keywords: ["healthcare software development", "patient portal UI"],
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Industries", href: "/industries" },
      { label: "Healthcare", href: "/industries/healthcare" },
    ],
    topic: "healthcare software",
    overview: [
      "Digital health tools must communicate information calmly and accurately, minimizing confusion for patients and clinic staff working on mobile or desktop.",
      "Note: we do not provide regulatory legal certification (such as HIPAA compliance sign-off); we implement frontend and application controls aligned with your compliance advisor's requirements.",
    ],
    audience:
      "Clinics, wellness brands, and digital health startups building patient portals, scheduling flows, or internal intake tools.",
    problem: [
      "Dense forms, ambiguous error messages, and tiny touch targets create friction when users need reliable access to care information.",
    ],
    deliverables: [
      "Patient-facing web and portal interfaces",
      "Appointment intake and multi-step forms",
      "Clear validation and error-recovery states",
      "Accessible contrast and readable typography",
      "Integration hooks for your existing APIs",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "REST APIs"],
    technicalFocus: [
      "We avoid unnecessary client-side storage of sensitive form data and validate inputs on both client and server boundaries.",
      "Typography, spacing, and focus order prioritize readability for diverse age groups and assistive technologies.",
    ],
    outcomes: [
      "Calm, structured healthcare interfaces designed to reduce user confusion and work cleanly with your backend systems.",
    ],
    relatedLinks: [
      ...CORE_INTERNAL_LINKS,
      {
        href: "/security",
        label: "Security overview",
        description: "How CLYKUR approaches data protection.",
      },
    ],
    faqs: SHARED_SERVICE_FAQ,
  }),
  buildLandingPage({
    kind: "industry",
    slug: "saas",
    path: "/industries/saas",
    title: "SaaS Product Development",
    description:
      "Custom SaaS application engineering from CLYKUR: dashboards, onboarding flows, design systems, and maintainable React/Next.js architecture.",
    h1: "SaaS product development for growing businesses",
    eyebrow: "Industries",
    lede: "Structured dashboards, onboarding, settings, and design systems built for maintainability as your software product evolves.",
    keywords: ["saas development company", "b2b saas engineering"],
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Industries", href: "/industries" },
      { label: "SaaS", href: "/industries/saas" },
    ],
    topic: "SaaS product development",
    overview: [
      "B2B SaaS products balance two very different surfaces: fast public acquisition pages (homepage, pricing, docs, blog) and data-dense authenticated workspaces.",
      "We engineer both with shared design tokens, clear API boundaries, and predictable state management.",
    ],
    audience:
      "SaaS founders and product managers building new B2B platforms or modernizing dashboards, onboarding, and billing surfaces.",
    problem: [
      "One-off dashboard components, tangled client state, and poor separation between marketing and app code slow down every release.",
    ],
    deliverables: [
      "Public marketing and pricing pages",
      "Authenticated dashboards and tables",
      "User onboarding and empty-state flows",
      "Account, team, and settings interfaces",
      "Shared component library and documentation",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Supabase"],
    technicalFocus: [
      "We separate public SSR/SSG routes from interactive client workspace shells to keep initial page loads lean.",
      "Reusable table, filter, form, and modal patterns reduce UI bugs and keep visual consistency across product modules.",
    ],
    outcomes: [
      "A cohesive SaaS codebase structured for readable PRs, steady iteration, and clear handoff.",
    ],
    relatedLinks: [
      ...CORE_INTERNAL_LINKS,
      {
        href: "/blog/nextjs-vs-react-for-saas",
        label: "Next.js vs React for SaaS",
        description: "Architectural trade-offs explained.",
      },
      {
        href: "/blog/saas-pricing-pages-that-convert",
        label: "SaaS pricing pages",
        description: "Designing clear plan comparisons.",
      },
    ],
    faqs: SHARED_SERVICE_FAQ,
  }),
  buildLandingPage({
    kind: "industry",
    slug: "fintech",
    path: "/industries/fintech",
    title: "FinTech Software Development",
    description:
      "FinTech web interfaces and dashboards from CLYKUR focused on clear validation states, readable reporting UI, and careful client-side data handling.",
    h1: "FinTech software with clear, security-minded UX",
    eyebrow: "Industries",
    lede: "Multi-step financial workflows, reporting dashboards, and transparent status feedback engineered with careful input validation.",
    keywords: ["fintech software development", "fintech ui engineering"],
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Industries", href: "/industries" },
      { label: "FinTech", href: "/industries/fintech" },
    ],
    topic: "FinTech software interfaces",
    overview: [
      "Financial workflows demand unambiguous confirmation steps, readable figures (tabular numerals), and clear feedback when transactions succeed, fail, or remain pending.",
      "Note: CLYKUR provides software engineering and UI implementation; formal regulatory, PCI-DSS, or banking compliance audits are handled by your designated auditors.",
    ],
    audience:
      "FinTech startups and financial service businesses building dashboards, onboarding flows, or internal operations tools.",
    problem: [
      "Unclear multi-step forms, ambiguous payment states, and inconsistent numeric formatting erode user trust in financial software.",
    ],
    deliverables: [
      "Multi-step onboarding and form flows",
      "Reporting and account dashboards",
      "Explicit pending, error, and confirmation UI",
      "Server-validated form handling",
      "Design system alignment and documentation",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Zod validation"],
    technicalFocus: [
      "We use tabular numerals for monetary figures, strict schema validation on client and server, and avoid exposing sensitive values in URLs or logs.",
      "State transitions are modeled explicitly so duplicate submissions and unclear failure states are prevented.",
    ],
    outcomes: [
      "Structured, transparent financial interfaces built with careful validation and maintainable TypeScript code.",
    ],
    relatedLinks: [
      ...CORE_INTERNAL_LINKS,
      {
        href: "/security",
        label: "Security overview",
        description: "Baseline security practices at CLYKUR.",
      },
      {
        href: "/blog/security-checklist-mvp-launch",
        label: "Security checklist for MVPs",
        description: "Practical pre-launch checks.",
      },
    ],
    faqs: SHARED_SERVICE_FAQ,
  }),
  buildLandingPage({
    kind: "industry",
    slug: "startups",
    path: "/industries/startups",
    title: "Software Development for Startups",
    description:
      "Ongoing engineering and product execution for early-stage startups: post-MVP iteration, dashboards, landing pages, and technical cleanup.",
    h1: "Software engineering for early-stage startups",
    eyebrow: "Industries",
    lede: "From post-MVP iteration and customer-facing websites to feature delivery and codebase cleanup: practical engineering built for speed and clarity.",
    keywords: ["startup software development", "startup product engineering"],
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Industries", href: "/industries" },
      { label: "Startups", href: "/industries/startups" },
    ],
    topic: "startup software development",
    overview: [
      "Early-stage startups often outgrow a quick prototype before they are ready to hire a large internal engineering team.",
      "Distinct from a first-release MVP build, this engagement supports ongoing iteration: new user workflows, performance fixes, landing pages, and turning fragile code into maintainable architecture.",
    ],
    audience:
      "Early-stage founders who already have an initial idea or prototype and need reliable ongoing engineering across web, product UI, and AI integrations.",
    problem: [
      "Technical debt, broken mobile flows, and ad-hoc freelancers slow momentum right when early user feedback demands fast iteration.",
    ],
    deliverables: [
      "Iterative feature delivery in short milestones",
      "Technical cleanup and refactoring",
      "Marketing site and conversion-path updates",
      "Bug fixes and cross-browser QA",
      "Documentation for future internal hires",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Node.js", "Python", "PostgreSQL"],
    technicalFocus: [
      "We keep tooling lightweight (simple CI checks, clear PRs, straightforward hosting) so founders aren't burdened by premature DevOps complexity.",
      "When you hire internally, clean documentation and standard conventions make onboarding straightforward.",
    ],
    outcomes: [
      "Steady shipping rhythm, cleaner code, and transparent handoff whenever your internal team expands.",
    ],
    relatedLinks: [
      {
        href: "/services/startup-mvp-development",
        label: "MVP development",
        description: "Building a focused first release.",
      },
      {
        href: "/blog/choosing-tech-stack-startup-2026",
        label: "Choosing a startup tech stack",
        description: "Avoiding over-engineering early.",
      },
      { href: "/contact#inquiry-form", label: "Start a project", description: "Share your roadmap." },
    ],
    faqs: SHARED_SERVICE_FAQ,
  }),
];

const programmaticPages: SeoLandingPage[] = [
  buildLandingPage({
    kind: "programmatic",
    slug: "hire-nextjs-developers",
    path: "/hire-nextjs-developers",
    title: "Hire Next.js Developers",
    description:
      "Work with CLYKUR on Next.js App Router projects, SSR/SSG architecture, technical SEO, performance tuning, and ongoing feature delivery.",
    h1: "Hire Next.js developers for App Router and production UI",
    eyebrow: "Technologies",
    lede: "Next.js App Router development, SSR/SSG rendering strategy, design system alignment, and clean Server/Client component boundaries.",
    keywords: ["hire nextjs developers", "next.js development company"],
    serviceName: "Next.js Development",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Hire Next.js developers", href: "/hire-nextjs-developers" },
    ],
    topic: "Next.js development",
    overview: [
      "Whether launching a new Next.js application or extending an existing repository, CLYKUR works directly with App Router, TypeScript, Tailwind CSS, and modern API integrations.",
      "We combine greenfield build work with codebase augmentation: shipping feature slices, tightening hydration boundaries, and fixing metadata or caching bugs.",
    ],
    audience:
      "Founders, CTOs, and engineering managers with an active Next.js roadmap who want dependable implementation and clear documentation.",
    problem: [
      "Misplaced 'use client' boundaries, stale cache bugs, duplicated metadata, and bloated bundles degrade both speed and SEO on Next.js apps.",
    ],
    deliverables: [
      "Feature slices delivered via clean pull requests",
      "App Router, SSR/SSG, and RSC boundary cleanup",
      "Canonical metadata, sitemap, and Open Graph setup",
      "Design system alignment and responsive QA",
      "Knowledge transfer and repository documentation",
    ],
    technologies: ["Next.js (App Router)", "React", "TypeScript", "Tailwind CSS", "Vercel", "PostgreSQL"],
    technicalFocus: [
      "Keep public marketing and content routes server-rendered/static for fast initial HTML and reliable indexing.",
      "Profile bundles and image delivery while separating server-only secrets cleanly from client components.",
    ],
    outcomes: [
      "Predictable Next.js codebases with fewer hydration regressions, clean metadata, and maintainable component boundaries.",
    ],
    relatedLinks: [
      {
        href: "/hire-react-developers",
        label: "Hire React developers",
        description: "React UI and component work.",
      },
      {
        href: "/blog/scaling-nextjs-lessons",
        label: "Scaling Next.js applications",
        description: "Caching, bundles, and observability.",
      },
      {
        href: "/services/web-development",
        label: "Web development",
        description: "Broader web offering.",
      },
    ],
    faqs: [
      {
        question: "Can we engage CLYKUR on an existing Next.js codebase?",
        answer:
          "Yes. We review your repository conventions, build config, and deployment pipeline first so new work matches your existing standards.",
      },
      {
        question: "Do you work with both App Router and older Pages Router code?",
        answer:
          "We primarily build on App Router and can help maintain or gradually migrate Pages Router routes when needed.",
      },
      ...PROCUREMENT_FAQ,
    ],
  }),
  buildLandingPage({
    kind: "programmatic",
    slug: "hire-react-developers",
    path: "/hire-react-developers",
    title: "Hire React Developers",
    description:
      "React UI and component-library engineering from CLYKUR: TypeScript, accessible interfaces, clean state management, and responsive layouts.",
    h1: "Hire React developers for maintainable UI",
    eyebrow: "Technologies",
    lede: "Component architecture, TypeScript safety, clean state boundaries, and responsive implementation matching your design system.",
    keywords: ["hire react developers", "react development services"],
    serviceName: "React Development",
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "Hire React developers", href: "/hire-react-developers" },
    ],
    topic: "React development",
    overview: [
      "CLYKUR builds reusable React interfaces, dashboards, interactive forms, and component libraries using TypeScript and clean separation between UI and data logic.",
    ],
    audience:
      "Product teams with existing APIs or Figma designs who need dependable React implementation without sacrificing long-term readability.",
    problem: [
      "Deeply nested props, redundant effects, and inconsistent styling turn small UI changes into fragile debugging sessions.",
    ],
    deliverables: [
      "Typed React components and hooks",
      "Dashboard and interactive workflow UI",
      "Form validation and error-state handling",
      "Design-token and Tailwind CSS integration",
      "Documentation for reusable patterns",
    ],
    technologies: ["React", "TypeScript", "Tailwind CSS", "Zod", "REST APIs"],
    technicalFocus: [
      "We keep components small and composable, avoid unnecessary effect chains, and use strict TypeScript types across API boundaries.",
    ],
    outcomes: [
      "Readable React codebases that lower the effort required to add screens or adjust layouts later.",
    ],
    relatedLinks: [
      {
        href: "/hire-nextjs-developers",
        label: "Hire Next.js developers",
        description: "Full-stack SSR/SSG Next.js work.",
      },
      ...CORE_INTERNAL_LINKS,
    ],
    faqs: SHARED_SERVICE_FAQ,
  }),
  buildLandingPage({
    kind: "programmatic",
    slug: "hire-fullstack-developers",
    path: "/hire-fullstack-developers",
    title: "Hire Full-Stack Developers",
    description:
      "Full-stack web and API engineering from CLYKUR covering frontend UI, Node.js/Python backends, databases, auth, and deployment.",
    h1: "Hire full-stack developers for end-to-end features",
    eyebrow: "Technologies",
    lede: "Ship complete vertical slices across frontend interfaces, backend APIs, relational databases, and third-party integrations.",
    keywords: ["hire fullstack developers", "full stack development services"],
    serviceName: "Full-Stack Development",
    breadcrumbs: [
      { label: "Home", href: "/" },
      {
        label: "Hire full-stack developers",
        href: "/hire-fullstack-developers",
      },
    ],
    topic: "full-stack development",
    overview: [
      "When a small business or startup needs a feature built from database schema to user interface, full-stack ownership removes handoff gaps between frontend and backend.",
    ],
    audience:
      "Businesses and startups needing end-to-end feature delivery across web UI, server endpoints, database modeling, and external integrations.",
    problem: [
      "Splitting small features across disconnected frontend and backend vendors creates miscommunication around data contracts, auth, and error handling.",
    ],
    deliverables: [
      "Database schema and migrations",
      "Validated API routes and business logic",
      "Responsive UI connected to live data",
      "Auth, email, and webhook integrations",
      "Deployment and environment documentation",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Node.js", "Python", "PostgreSQL", "Supabase"],
    technicalFocus: [
      "All untrusted inputs are validated server-side, secrets remain strictly server-only, and API errors return clean structured messages.",
    ],
    outcomes: [
      "Cohesive end-to-end features delivered cleanly with fewer integration mismatches.",
    ],
    relatedLinks: [
      ...CORE_INTERNAL_LINKS,
      {
        href: "/blog/postgres-vs-baas-saas",
        label: "PostgreSQL vs managed BaaS",
        description: "Data-layer trade-offs.",
      },
    ],
    faqs: SHARED_SERVICE_FAQ,
  }),
  buildLandingPage({
    kind: "programmatic",
    slug: "startup-mvp-development-company",
    path: "/startup-mvp-development-company",
    title: "Evaluating an MVP Development Partner",
    description:
      "How founders evaluate an MVP development partner (scope control, IP ownership, code handoff, and phased milestones) with CLYKUR.",
    h1: "Choosing an MVP development partner",
    eyebrow: "Guide",
    lede: "What to look for before signing an MVP build agreement: written scope, milestone acceptance, source-code ownership, and realistic timelines.",
    keywords: ["startup mvp development company", "choosing mvp partner"],
    breadcrumbs: [
      { label: "Home", href: "/" },
      {
        label: "MVP development partner",
        href: "/startup-mvp-development-company",
      },
    ],
    topic: "evaluating an MVP development partner",
    overview: [
      "This page focuses on the vendor-selection side of building an MVP: how CLYKUR structures scope, contracts, ownership, and communication so founders can compare options honestly.",
      "For specific MVP service deliverables and technical build steps, see our MVP Development service page.",
    ],
    audience:
      "Founders comparing software engineering partners for a first release and checking contracts, transparency, and handoff terms.",
    problem: [
      "Vague fixed-price quotes, unclear IP clauses, and zero checkpoint visibility turn early product budgets into expensive misunderstandings.",
    ],
    deliverables: [
      "Discovery workshop before quoting",
      "Written statement of work and milestones",
      "Explicit IP ownership and NDA availability",
      "Staging previews and acceptance checkpoints",
      "Clean repository handoff",
    ],
    technologies: ["Next.js", "React", "TypeScript", "PostgreSQL", "Supabase"],
    technicalFocus: [
      "We document technical assumptions in plain language alongside scope so non-technical founders can make informed trade-offs.",
    ],
    outcomes: [
      "Transparent expectations around scope, ownership, timelines, and post-launch maintenance before writing code.",
    ],
    relatedLinks: [
      {
        href: "/services/startup-mvp-development",
        label: "MVP development service",
        description: "Full scope and deliverables.",
      },
      {
        href: "/blog/writing-technical-brief",
        label: "How to write a technical brief",
        description: "Get clearer, more accurate quotes.",
      },
      {
        href: "/engagement-terms",
        label: "Engagement terms",
        description: "How milestones and IP work.",
      },
    ],
    faqs: PROCUREMENT_FAQ,
  }),
  buildLandingPage({
    kind: "programmatic",
    slug: "product-development-company-india",
    path: "/product-development-company-india",
    title: "Product Development Company in India",
    description:
      "CLYKUR is a Bengaluru-based, Udyam-registered MSME sole proprietorship providing custom software and product engineering for India and international markets.",
    h1: "Product development from India, built for global collaboration",
    eyebrow: "Company",
    lede: "In-house software product engineering based in Bengaluru, India, with transparent business verification, written contracts, and clear English communication.",
    keywords: ["product development company india", "software company india"],
    breadcrumbs: [
      { label: "Home", href: "/" },
      {
        label: "Product development India",
        href: "/product-development-company-india",
      },
    ],
    topic: "product development from India",
    overview: [
      "CLYKUR operates as an Udyam-registered MSME sole proprietorship based in Bengaluru, India, working with businesses in India, the USA, UK, Europe, and the UAE.",
      "Our published compliance, security, and legal policies give international and domestic buyers clear visibility into how we contract, communicate, and handle deliverables.",
    ],
    audience:
      "International businesses seeking a transparent, direct engineering partner in India, as well as Indian startups building products for global users.",
    problem: [
      "Opaque agency layers, shifting contacts, and unclear business registration make evaluating offshore engineering partners difficult.",
    ],
    deliverables: [
      "Direct communication and written specs",
      "Udyam MSME verification details",
      "Clear milestone-based contracting",
      "Overlap hours agreed for reviews",
      "Clean repository ownership and handoff",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Node.js", "Python", "PostgreSQL"],
    technicalFocus: [
      "We keep communication written and asynchronous by default, backed by scheduled review calls during overlap windows with your time zone.",
    ],
    outcomes: [
      "Direct accountability, transparent registration, and straightforward collaboration across India and international time zones.",
    ],
    relatedLinks: [
      {
        href: "/software-development-company-bangalore",
        label: "Software development Bengaluru",
        description: "Local Bengaluru base, global delivery.",
      },
      {
        href: "/compliance",
        label: "Compliance & Udyam details",
        description: "Business registration and policies.",
      },
      {
        href: "/blog/msme-software-partners-india",
        label: "Working with MSME software partners",
        description: "Practical evaluation guide.",
      },
    ],
    faqs: PROCUREMENT_FAQ,
  }),
  buildLandingPage({
    kind: "programmatic",
    slug: "software-development-company-bangalore",
    path: "/software-development-company-bangalore",
    title: "Software Development Company in Bengaluru",
    description:
      "CLYKUR is a Bengaluru-based software product engineering business offering custom software, web and mobile apps, SaaS, and practical AI solutions.",
    h1: "Software development company in Bengaluru",
    eyebrow: "Location",
    lede: "Based in Bengaluru, Karnataka, delivering custom software, web and mobile applications, SaaS platforms, and practical AI solutions in-house for India and international markets.",
    keywords: [
      "software development company bengaluru",
      "software development company bangalore",
      "custom software bengaluru",
    ],
    breadcrumbs: [
      { label: "Home", href: "/" },
      {
        label: "Software development Bengaluru",
        href: "/software-development-company-bangalore",
      },
    ],
    topic: "software development in Bengaluru",
    overview: [
      "CLYKUR is headquartered in Bengaluru, Karnataka, operating as a sole proprietorship with an in-house engineering focus.",
      "We work directly with Indian businesses and international clients across the USA, UK, Europe, and the UAE, combining custom software engineering with clear documentation and milestone-based delivery.",
    ],
    audience:
      "Bengaluru and India-based business owners seeking custom software or web/mobile development, and international companies collaborating with a Bengaluru engineering partner.",
    problem: [
      "Many local vendors disappear after delivery or lock clients into unmaintainable codebases without proper documentation.",
    ],
    deliverables: [
      "Custom software and web applications",
      "Mobile app UI and cross-platform interfaces",
      "SaaS MVPs and product engineering",
      "Practical AI workflow integrations",
      "Udyam-verified business documentation",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Node.js", "Python", "PostgreSQL", "Supabase"],
    technicalFocus: [
      "Projects are built on widely adopted, well-documented technologies so your business stays free to expand its own engineering capacity anytime.",
    ],
    outcomes: [
      "Direct communication with a Bengaluru-based partner focused on maintainable software and transparent delivery terms.",
    ],
    relatedLinks: [
      ...CORE_INTERNAL_LINKS,
      {
        href: "/compliance",
        label: "Compliance & Udyam",
        description: "Entity and registration details.",
      },
    ],
    faqs: SHARED_SERVICE_FAQ,
  }),
  buildLandingPage({
    kind: "programmatic",
    slug: "mvp-for-us-saas-founders",
    path: "/mvp-for-us-saas-founders",
    title: "MVP Development for US SaaS Founders",
    description:
      "CLYKUR helps US SaaS founders scope and ship focused MVPs with Next.js, clear milestones, and overlap hours for US time zones.",
    h1: "MVP development for US SaaS founders",
    eyebrow: "International",
    lede: "In-house product engineering from Bengaluru with agreed overlap hours for US time zones, phased delivery, and transparent milestone scoping.",
    keywords: [
      "mvp development us startup",
      "saas mvp development",
      "nextjs mvp engineering",
    ],
    breadcrumbs: [
      { label: "Home", href: "/" },
      { label: "MVP for US SaaS founders", href: "/mvp-for-us-saas-founders" },
    ],
    topic: "US SaaS MVP delivery",
    overview: [
      "Working across India and US time zones succeeds when expectations, specs, and demos stay written and predictable. We structure sprints around async updates plus scheduled overlap calls for key decisions.",
      "Scope, pricing, and timelines are quoted cleanly after discovery based on your actual MVP workflows rather than generic packages.",
    ],
    audience:
      "Pre-seed and seed SaaS founders in the United States building a focused first release for design partners, pilots, or early customers.",
    problem: [
      "Timezone mismatches, vague handoffs, and inflated scope can stall early momentum for distributed product builds.",
    ],
    deliverables: [
      "Discovery workshop and written scope",
      "Phased MVP milestone plan",
      "Core SaaS workflow, auth, and basic admin UI",
      "Analytics hooks and launch checklist",
      "Full repository and deployment documentation",
    ],
    technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "PostgreSQL", "Supabase"],
    technicalFocus: [
      "We keep communication documented in shared docs/issues so US morning reviews start with clear progress and reviewable staging links.",
    ],
    outcomes: [
      "A working SaaS foundation backed by clean code, written documentation, and full ownership.",
    ],
    relatedLinks: [
      {
        href: "/services/startup-mvp-development",
        label: "MVP development service",
        description: "Full scope and deliverables.",
      },
      {
        href: "/blog/mvp-development-cost-2026",
        label: "MVP cost guide",
        description: "What drives budget.",
      },
      {
        href: "/blog/remote-first-engineering-clykur",
        label: "Async collaboration habits",
        description: "Working across time zones cleanly.",
      },
    ],
    faqs: PROCUREMENT_FAQ,
  }),
  buildLandingPage({
    kind: "programmatic",
    slug: "appointment-booking-software-development",
    path: "/appointment-booking-software-development",
    title: "Appointment Booking Software Development",
    description:
      "Custom appointment and scheduling software development for service businesses and platforms needing availability logic, reminders, and admin views.",
    h1: "Appointment booking software development",
    eyebrow: "Custom Software",
    lede: "Custom scheduling workflows built around your services, staff availability, time zones, notifications, and operator tools.",
    keywords: [
      "appointment booking software development",
      "custom scheduling software",
      "booking platform development",
    ],
    breadcrumbs: [
      { label: "Home", href: "/" },
      {
        label: "Booking software development",
        href: "/appointment-booking-software-development",
      },
    ],
    topic: "custom scheduling and booking software",
    overview: [
      "Off-the-shelf schedulers work well for simple solo calendars, but service businesses with multi-staff rules, buffers, custom approval steps, or internal dashboards often need custom scheduling software.",
      "CLYKUR designs and builds custom booking workflows as part of our custom software development practice, fitted to your exact operating rules.",
    ],
    audience:
      "Clinics, salons, training providers, consultants, and SaaS teams outgrowing spreadsheets or rigid third-party booking widgets.",
    problem: [
      "Double bookings, timezone bugs, manual WhatsApp confirmations, and missing cancellation rules consume staff time every day.",
    ],
    deliverables: [
      "Staff, service, and availability data model",
      "Customer booking and rescheduling flows",
      "Notification and reminder integrations",
      "Admin calendar and operator dashboard",
      "Timezone-safe database and validation logic",
    ],
    technologies: ["Next.js", "React", "TypeScript", "PostgreSQL", "Email / Calendar APIs"],
    technicalFocus: [
      "All availability checks and slot locks are enforced server-side with database constraints to prevent race-condition double bookings.",
      "Timestamps are stored consistently in UTC and rendered cleanly in the customer's and operator's local time zone.",
    ],
    outcomes: [
      "Predictable custom scheduling software tailored to your workflow instead of bending operations around a generic plugin.",
    ],
    relatedLinks: [
      {
        href: "/services/product-engineering",
        label: "Product engineering",
        description: "End-to-end custom software delivery.",
      },
      {
        href: "/blog/build-vs-buy-software",
        label: "Build vs buy software",
        description: "When custom booking makes sense.",
      },
      {
        href: "/contact#inquiry-form",
        label: "Start a project",
        description: "Discuss your scheduling workflow.",
      },
    ],
    faqs: SHARED_SERVICE_FAQ,
  }),
];

export const ALL_LANDING_PAGES: SeoLandingPage[] = [
  ...servicePages,
  ...industryPages,
  ...programmaticPages,
];

export const PROGRAMMATIC_SLUGS = programmaticPages.map((p) => p.slug);

export function getLandingPageByPath(path: string): SeoLandingPage | undefined {
  return ALL_LANDING_PAGES.find((p) => p.path === path);
}

export function getServicePage(slug: string) {
  return servicePages.find((p) => p.slug === slug);
}

export function getIndustryPage(slug: string) {
  return industryPages.find((p) => p.slug === slug);
}

export function getProgrammaticPage(slug: string) {
  return programmaticPages.find((p) => p.slug === slug);
}

export const SERVICE_SLUGS = servicePages.map((p) => p.slug);
export const INDUSTRY_SLUGS = industryPages.map((p) => p.slug);

/** Every indexable URL: marketing hubs, policy pages, and all child routes. */
export function getAllSitemapPaths(): string[] {
  const hubPaths = [
    "/",
    "/about",
    "/services",
    "/industries",
    "/process",
    "/faq",
    "/contact",
    "/careers",
    "/work",
    "/case-studies",
    "/blog",
    "/india",
    "/global",
    "/terms-and-conditions",
    "/privacy-policy",
    "/engagement-terms",
    "/refund-policy",
    "/employment-policy",
    "/compliance",
    "/security",
  ];

  const childPaths = [
    ...SERVICE_SLUGS.map((slug) => `/services/${slug}`),
    ...INDUSTRY_SLUGS.map((slug) => `/industries/${slug}`),
    ...PROGRAMMATIC_SLUGS.map((slug) => `/${slug}`),
    ...getBlogSlugs().map((slug) => `/blog/${slug}`),
    ...getCaseStudySitemapPaths(),
    ...getRolePaths().map((slug) => `/careers/${slug}`),
  ];

  const registryPaths = ALL_LANDING_PAGES.map((p) => p.path);

  return [...new Set([...hubPaths, ...childPaths, ...registryPaths])].sort(
    (a, b) => a.localeCompare(b),
  );
}
