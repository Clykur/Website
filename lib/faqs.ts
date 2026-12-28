import { CONTACT_EMAIL, CONTACT_WHATSAPP_URL } from "@/lib/site-config";
import type { SeoFaqItem } from "@/lib/seo/types";

export type FaqCategory = "process" | "commercial" | "engineering";

export type CanonicalFaqItem = {
  id: string;
  category: FaqCategory;
  question: string;
  /** Plain-text answer used for JSON-LD structured data and llms.txt. */
  answerText: string;
  showOnHome: boolean;
};

/** Single canonical FAQ dataset shared by /faq, the homepage section, and schema markup. */
export const CLYKUR_FAQS: readonly CanonicalFaqItem[] = [
  {
    id: "who-works-on-project",
    category: "process",
    question: "Who actually works on my project?",
    answerText:
      "You work directly with the founder throughout discovery, engineering and delivery. CLYKUR is a one-person, founder-led Indian sole proprietorship, so there are no account-manager layers or silent junior handoffs.",
    showOnHome: true,
  },
  {
    id: "project-timeline",
    category: "process",
    question: "How long does a typical project take?",
    answerText:
      "It depends on the scope, integrations, and review cadence. Once requirements are clear in writing, you receive a phased milestone schedule before development begins.",
    showOnHome: true,
  },
  {
    id: "quote-mvp",
    category: "process",
    question: "How do you scope and quote a custom software or SaaS project?",
    answerText:
      "Discovery starts with your workflow goals, optional links or specs, and an optional INR or USD enquiry qualification band on /contact. From there, CLYKUR proposes written milestones and deliverables. Qualification bands are not published prices or binding quotes.",
    showOnHome: true,
  },
  {
    id: "international-remote",
    category: "process",
    question: "Do you work with businesses outside India?",
    answerText:
      "Yes. CLYKUR collaborates remotely with businesses, teams, and product owners in all countries outside India using async written updates, pull requests, staging preview links, and scheduled overlap calls when useful.",
    showOnHome: false,
  },
  {
    id: "book-a-call",
    category: "process",
    question: "How do I start a conversation or request a call?",
    answerText: `Submit the project brief form at /contact#inquiry-form with your goals and optional timeline or budget band, message on WhatsApp (${CONTACT_WHATSAPP_URL}), or email ${CONTACT_EMAIL}. The founder reviews every inquiry directly and replies with next steps.`,
    showOnHome: true,
  },
  {
    id: "code-and-ip",
    category: "commercial",
    question: "Who owns the code and intellectual property?",
    answerText:
      "Clients own engagement deliverables per the signed statement of work and engagement terms upon cleared payment. CLYKUR retains pre-existing tools and general engineering know-how only. See /engagement-terms for details.",
    showOnHome: true,
  },
  {
    id: "registration-udyam-gst",
    category: "commercial",
    question: "What is CLYKUR's business structure and registration status?",
    answerText:
      "CLYKUR operates as a Bengaluru-based Indian sole proprietorship registered as a Micro enterprise under MSME Udyam (UDYAM-KR-03-0640844). GST registration is separate from Udyam; current GST portal status must be verified prior to invoicing, and no GSTIN is published on this site.",
    showOnHome: false,
  },
  {
    id: "portfolio-classification",
    category: "commercial",
    question: "Are projects in the Engineering Showcase paid client case studies?",
    answerText:
      "No. Projects shown on /work and /case-studies are internal builds, prototypes, and reference architectures built in-house to demonstrate engineering approach. CLYKUR never labels internal projects as paid client engagements.",
    showOnHome: false,
  },
  {
    id: "nda-privacy",
    category: "commercial",
    question: "Can we sign an NDA, and how is website data handled?",
    answerText:
      "Yes, mutual NDAs are available on request before sharing sensitive product specs. On the website, non-essential analytics are opt-in only and can be managed from Privacy Preferences in the footer.",
    showOnHome: false,
  },
  {
    id: "revisions-and-tech",
    category: "engineering",
    question: "What technologies do you build with, and do you include revisions?",
    answerText:
      "Core engineering uses TypeScript, Next.js, React, Tailwind CSS, Node.js, Python, PostgreSQL, and Supabase, plus React Native UI or responsive PWA flows where appropriate. Projects include structured review passes and 2 rounds of revisions against agreed scope.",
    showOnHome: false,
  },
  {
    id: "design-formats",
    category: "engineering",
    question: "What design formats do you accept?",
    answerText:
      "Figma is preferred for clean handoff, and CLYKUR can also review Sketch, Adobe XD, PDFs, or rough wireframes when scoping a new interface.",
    showOnHome: false,
  },
  {
    id: "ai-approach",
    category: "engineering",
    question: "How does CLYKUR build AI features and use AI tools?",
    answerText:
      "CLYKUR builds practical, bounded AI integrations such as RAG knowledge assistants, prompt/workflow reviews, and API automation using OpenAI, Anthropic (Claude), or Google Gemini with rate limiting and privacy boundaries. AI tools also assist scaffolding and docs, while architecture, review, and releases stay directly human-owned.",
    showOnHome: false,
  },
];

export function getCanonicalFaqSchemaItems(): SeoFaqItem[] {
  return CLYKUR_FAQS.map((item) => ({
    question: item.question,
    answer: item.answerText,
  }));
}
