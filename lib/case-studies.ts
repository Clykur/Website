export type CaseStudyMetric = {
  label: string;
  value: string;
};

export type CaseStudy = {
  title: string;
  slug: string;
  client: string;
  industry: string;
  services: string[];
  serviceSlugs: string[];
  technologies: string[];
  challenge: string;
  solution: string;
  implementation: string[];
  results: string;
  metrics: CaseStudyMetric[];
  testimonial?: {
    quote: string;
    attribution: string;
  };
  projectUrl?: string;
  featuredImage?: string;
  featuredImageAlt?: string;
  featured?: boolean;
  seoTitle: string;
  seoDescription: string;
  datePublished: string;
};

const SERVICE_PATH: Record<string, string> = {
  "web-development": "/services/web-development",
  "product-engineering": "/services/product-engineering",
  "ui-ux-design": "/services/ui-ux-design",
  "mvp-development": "/services/startup-mvp-development",
  "mobile-app-development": "/services/mobile-app-development",
};

export function getServiceHref(slug: string): string {
  return SERVICE_PATH[slug] ?? "/services";
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    title: "Enterprise SaaS design system architecture",
    slug: "enterprise-saas-design-system",
    client: "Internal reference architecture",
    industry: "SaaS",
    services: ["Web development", "Product engineering", "UI/UX design"],
    serviceSlugs: ["web-development", "product-engineering", "ui-ux-design"],
    technologies: [
      "React",
      "TypeScript",
      "Storybook",
      "Tailwind CSS",
      "Next.js",
    ],
    challenge:
      "Multi-surface web products often struggle to turn a growing design system into a scalable React application without blocking feature work or introducing visual drift.",
    solution:
      "A token-backed component library approach, phased migration behind feature flags, and visual regression checks on critical flows.",
    implementation: [
      "Audit Figma libraries and map components to a prioritized build order.",
      "Ship foundational primitives and layout shells with documented usage.",
      "Migrate high-traffic surfaces incrementally with QA sign-off per release.",
      "Establish Storybook and acceptance criteria tied to accessibility-oriented patterns.",
    ],
    results:
      "Demonstrates a maintainable component-library structure designed to keep web surfaces consistent and easier to extend.",
    metrics: [
      { label: "Type", value: "Reference architecture" },
      { label: "Surfaces covered", value: "Product + marketing" },
      { label: "Structure", value: "Token-backed system" },
    ],
    featured: true,
    seoTitle: "SaaS Design System Architecture Case Study",
    seoDescription:
      "How CLYKUR approaches scalable React design system architecture for multi-surface SaaS products.",
    datePublished: "2025-11-01",
  },
  {
    title: "E-commerce marketplace frontend architecture",
    slug: "ecommerce-marketplace-frontend",
    client: "Internal reference architecture",
    industry: "Retail",
    services: ["Web development", "UI/UX design"],
    serviceSlugs: ["web-development", "ui-ux-design"],
    technologies: [
      "Next.js",
      "React",
      "Image optimization",
      "Accessibility testing",
    ],
    challenge:
      "Catalogs, filters, and checkout flows require responsive layout fidelity, fast image delivery, and keyboard-accessible patterns across devices.",
    solution:
      "Responsive component architecture, optimized AVIF/WebP media pipelines, and checkout flows structured around accessibility checkpoints.",
    implementation: [
      "Build listing, filter, and PDP components aligned to an approved design system.",
      "Tune image delivery and lazy loading for catalog performance.",
      "Run keyboard and screen-reader checks on checkout before release.",
      "Profile critical paths ahead of launch windows.",
    ],
    results:
      "Outlines a clean storefront architecture focused on responsive UX, accessible checkout, and media optimization.",
    metrics: [
      { label: "Type", value: "Reference architecture" },
      { label: "Checkout", value: "Accessibility-oriented" },
      { label: "Media", value: "AVIF/WebP delivery" },
    ],
    featured: true,
    seoTitle: "E-commerce Marketplace Frontend Case Study",
    seoDescription:
      "How CLYKUR structures responsive marketplace frontends with accessible checkout and optimized media delivery.",
    datePublished: "2025-10-15",
  },
  {
    title: "Yogisthaan Cafe digital experience",
    slug: "yogisthaan-cafe-website",
    client: "Internal build",
    industry: "Hospitality",
    services: ["Web development", "UI/UX design"],
    serviceSlugs: ["web-development", "ui-ux-design"],
    technologies: ["Next.js", "React", "Tailwind CSS"],
    challenge:
      "Designing a calm, editorial cafe web experience that communicates sanctuary and wellness while staying fast on mobile.",
    solution:
      "An in-house narrative-led site with strong typography, photography hierarchy, and responsive delivery.",
    implementation: [
      "Translated brand mood into layout, spacing, and motion restraint.",
      "Built responsive pages for menu, story, and visit information.",
      "Structured metadata and performance-friendly image handling.",
      "Deployed on an edge-friendly hosting stack.",
    ],
    results:
      "A live internal build demonstrating hospitality branding, mobile-first layout, and editorial typography.",
    metrics: [
      { label: "Type", value: "Internal build" },
      { label: "Focus", value: "Mobile-first UX" },
      { label: "Domain", value: "Hospitality & wellness" },
    ],
    projectUrl: "https://yogisthaancafe.clykur.com",
    featuredImage: "/client-works/yogisthaan-cafe.webp",
    featuredImageAlt: "Yogisthaan Cafe internal build website preview",
    featured: true,
    seoTitle: "Yogisthaan Cafe Digital Experience Build",
    seoDescription:
      "An internal Next.js build by CLYKUR exploring hospitality and wellness web design.",
    datePublished: "2025-07-12",
  },
  {
    title: "Live collaboration workspace architecture",
    slug: "live-collaboration-workspace",
    client: "Internal reference architecture",
    industry: "SaaS",
    services: ["Web development", "Product engineering"],
    serviceSlugs: ["web-development", "product-engineering"],
    technologies: ["React", "WebSockets", "CRDT", "TypeScript"],
    challenge:
      "Real-time presence, cursors, and document updates need clear sync and conflict states when network connections fluctuate.",
    solution:
      "CRDT-backed synchronization patterns, payload batching, and explicit UI feedback for sync and reconnection states.",
    implementation: [
      "Define sync strategy and state boundaries cleanly with backend services.",
      "Build presence indicators and optimistic UI with safe rollback paths.",
      "Test concurrent editor behavior in staging environments.",
      "Document operational limits and monitoring hooks.",
    ],
    results:
      "Details a resilient real-time frontend architecture designed for predictable state handling during network drops.",
    metrics: [
      { label: "Type", value: "Reference architecture" },
      { label: "State model", value: "Optimistic + rollback" },
      { label: "Architecture", value: "CRDT + WebSockets" },
    ],
    featured: false,
    seoTitle: "Live Collaboration Workspace Architecture Study",
    seoDescription:
      "How CLYKUR approaches real-time collaboration interfaces with CRDT sync and explicit state feedback.",
    datePublished: "2025-05-10",
  },
  {
    title: "Market-aware Next.js platform & switching architecture",
    slug: "market-aware-nextjs-platform",
    client: "Internal build",
    industry: "Web Platform",
    services: ["Web development", "Product engineering", "UI/UX design"],
    serviceSlugs: ["web-development", "product-engineering", "ui-ux-design"],
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Canvas API"],
    challenge:
      "Serving India and international visitors from one codebase requires consistent server-rendered market context, matching INR/USD enquiry qualification, and smooth switching without duplicating routes.",
    solution:
      "Edge proxy header and cookie resolution for SSR parity, centralized market configuration, fail-closed opt-in analytics consent, and a Retina-scaled canvas transition between markets.",
    implementation: [
      "Centralized market config for India (INR) and Global (USD outside India) without duplicated route trees.",
      "Forwarded market context through Next.js 16 proxy headers so SSR HTML and client UI never mismatch.",
      "Configured high-resolution AVIF/WebP image breakpoints and exact aspect-ratio hero banners.",
      "Implemented fail-closed analytics gating and privacy-scrubbed error reporting.",
    ],
    results:
      "Powers CLYKUR's live India-first and international market experience from a single maintainable repository.",
    metrics: [
      { label: "Type", value: "Internal build" },
      { label: "Markets", value: "India + outside India" },
      { label: "Privacy", value: "Opt-in analytics only" },
    ],
    projectUrl: "https://www.clykur.com",
    featured: true,
    seoTitle: "Market-Aware Next.js Platform Architecture",
    seoDescription:
      "How CLYKUR engineered one India-first and international Next.js platform with SSR market context and opt-in privacy.",
    datePublished: "2026-12-28",
  },
  {
    title: "Grounded RAG knowledge assistant architecture",
    slug: "grounded-rag-knowledge-assistant",
    client: "Internal reference architecture",
    industry: "AI & Search",
    services: ["Product engineering", "Web development"],
    serviceSlugs: ["product-engineering", "web-development"],
    technologies: ["Next.js", "TypeScript", "Gemini API", "Supabase pgvector", "Upstash Redis"],
    challenge:
      "Public website assistants often hallucinate unsupported policies, invent pricing, or expose endpoints to abuse and oversized requests when left unguarded.",
    solution:
      "Retrieval-augmented generation anchored to verified site sources, strict scope checks, server-side origin validation, chunked body-size caps, and Upstash rate limiting with safe fallbacks.",
    implementation: [
      "Indexed approved canonical documents into vector embeddings with strict source separation.",
      "Added pre-LLM scope guards and explicit human escalation links for out-of-scope or missing facts.",
      "Hardened API routes with production origin validation, Turnstile verification hooks, and stream byte limits.",
      "Designed clear fallback responses when upstream model quotas or credentials are unavailable.",
    ],
    results:
      "Demonstrates a bounded, safety-minded assistant architecture that stays grounded in verified business facts.",
    metrics: [
      { label: "Type", value: "Reference architecture" },
      { label: "Grounding", value: "Verified docs only" },
      { label: "Protection", value: "Rate limit + origin checks" },
    ],
    featured: false,
    seoTitle: "Grounded RAG Knowledge Assistant Architecture",
    seoDescription:
      "Architecture notes for building bounded, rate-limited RAG assistants grounded in verified business content.",
    datePublished: "2026-12-10",
  },
  {
    title: "B2B client & approval portal architecture",
    slug: "b2b-client-approval-portal",
    client: "Internal reference architecture",
    industry: "Operations",
    services: ["Product engineering", "Web development", "UI/UX design"],
    serviceSlugs: ["product-engineering", "web-development", "ui-ux-design"],
    technologies: ["Next.js", "PostgreSQL", "Supabase", "TypeScript", "Zod"],
    challenge:
      "Replacing email threads and spreadsheets for approvals and file handoffs requires strict role boundaries, safe private uploads, and clear auditability across internal and external users.",
    solution:
      "Server-enforced role-based access control, magic-byte file signature checks, private storage buckets with short-lived signed download URLs, and structured status histories.",
    implementation: [
      "Modeled tenant, role, request, approval event, and attachment entities in PostgreSQL.",
      "Validated uploads by actual file signature rather than trusting client-supplied MIME types.",
      "Added orphan storage cleanup when downstream database or notification steps fail.",
      "Escaped all user-submitted content before rendering HTML email notifications.",
    ],
    results:
      "Provides a secure blueprint for operational client, vendor, and internal approval portals.",
    metrics: [
      { label: "Type", value: "Reference architecture" },
      { label: "Uploads", value: "Private + signed URLs" },
      { label: "Access", value: "Server-side RBAC" },
    ],
    featured: false,
    seoTitle: "B2B Client & Approval Portal Architecture",
    seoDescription:
      "How to architect secure B2B client portals with RBAC, validated private uploads, and clean audit trails.",
    datePublished: "2026-11-18",
  },
  {
    title: "Timezone-safe appointment booking workflow",
    slug: "appointment-booking-platform-architecture",
    client: "Internal reference architecture",
    industry: "Healthcare",
    services: ["Web development", "Product engineering", "Mobile app development"],
    serviceSlugs: ["web-development", "product-engineering", "mobile-app-development"],
    technologies: ["Next.js", "PostgreSQL", "TypeScript", "Tailwind CSS"],
    challenge:
      "Service and clinic booking flows break when double-bookings race under concurrent traffic, slots ignore user time zones, or mobile rescheduling feels clunky.",
    solution:
      "Database-enforced slot uniqueness with transactional reservations, UTC storage rendered cleanly in local time zones (including IST), and a compact mobile-first booking flow.",
    implementation: [
      "Stored all timestamps in UTC with explicit provider schedule timezone rules.",
      "Enforced constraint-level conflict prevention inside database transactions rather than UI-only locks.",
      "Designed accessible, touch-friendly slot picking and reschedule links for mobile browsers.",
      "Separated notification dispatch cleanly so email or WhatsApp reminders stay decoupled.",
    ],
    results:
      "Outlines a reliable booking foundation suited for clinics, consultancies, and service businesses.",
    metrics: [
      { label: "Type", value: "Reference architecture" },
      { label: "Consistency", value: "Transactional locking" },
      { label: "Mobile UX", value: "Touch-first scheduling" },
    ],
    featured: false,
    seoTitle: "Timezone-Safe Appointment Booking Architecture",
    seoDescription:
      "Engineering blueprint for conflict-free appointment booking with UTC storage, transactional locking, and mobile UX.",
    datePublished: "2026-10-02",
  },
];

export function getAllCaseStudies(): CaseStudy[] {
  return CASE_STUDIES;
}

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((s) => s.slug === slug);
}

export function getCaseStudySlugs(): string[] {
  return CASE_STUDIES.map((s) => s.slug);
}

export function getFeaturedCaseStudies(): CaseStudy[] {
  return CASE_STUDIES.filter((s) => s.featured).slice(0, 2);
}

export function getRelatedCaseStudies(slug: string, limit = 3): CaseStudy[] {
  const current = getCaseStudyBySlug(slug);
  if (!current) return CASE_STUDIES.slice(0, limit);
  const scored = CASE_STUDIES.filter((s) => s.slug !== slug).map((s) => {
    let score = 0;
    if (s.industry === current.industry) score += 2;
    const sharedServices = s.serviceSlugs.filter((id) =>
      current.serviceSlugs.includes(id),
    ).length;
    score += sharedServices;
    return { study: s, score };
  });
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((x) => x.study);
}

export function getCaseStudyIndustries(): string[] {
  return [...new Set(CASE_STUDIES.map((s) => s.industry))].sort();
}

export function getCaseStudyServiceFilters(): {
  slug: string;
  label: string;
}[] {
  const slugs = new Set<string>();
  for (const study of CASE_STUDIES) {
    for (const slug of study.serviceSlugs) slugs.add(slug);
  }
  const labels: Record<string, string> = {
    "web-development": "Web development",
    "product-engineering": "Product engineering",
    "ui-ux-design": "UI/UX design",
    "mvp-development": "MVP development",
    "mobile-app-development": "Mobile app development",
  };
  return [...slugs].map((slug) => ({
    slug,
    label: labels[slug] ?? slug,
  }));
}

export function getCaseStudySitemapPaths(): string[] {
  return getCaseStudySlugs().map((slug) => `/case-studies/${slug}`);
}
