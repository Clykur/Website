import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_WHATSAPP_URL,
} from "@/lib/site-config";
import { LEGAL_ENTITY } from "@/lib/legal-entity";
import {
  CLYKUR_SOCIAL_LINKS,
  formatSocialLinksMarkdown,
} from "@/lib/social-links";
import type { ChatMessageExtras } from "@/lib/ai/chat-types";
import { CLYKUR_FOUNDING_TEAM } from "@/lib/site-founding-team";
import { BLOG_POSTS } from "@/lib/blog/posts";

/** Compact block injected into every chat system prompt (verified facts only). */
export function getChatCanonicalFactsBlock(): string {
  const socialLines = CLYKUR_SOCIAL_LINKS.map(
    (s) => `- ${s.label}: ${s.href}`,
  ).join("\n");
  const founders = CLYKUR_FOUNDING_TEAM.map(
    (m) => `${m.name} (${m.role})`,
  ).join(", ");
  return `CANONICAL FACTS (always true; never invent GSTIN, certifications, client names, revenue, or team counts):
- Trade name: ${LEGAL_ENTITY.tradeName}
- Legal identity: ${LEGAL_ENTITY.legalName} (${LEGAL_ENTITY.businessStructure}, one-person, founder-led)
- Proprietor and founder: ${founders}
- Delivery model: ${LEGAL_ENTITY.deliveryModel} engineering (you work directly with the founder throughout discovery, engineering and delivery)
- Markets: ${LEGAL_ENTITY.markets}
- Public location: ${LEGAL_ENTITY.publicLocation} (do not publish or invent a street address; formal notice address is confirmed in written engagement documents via /compliance or ${CONTACT_EMAIL})
- Udyam MSME: ${LEGAL_ENTITY.udyamRegistrationNumber} (${LEGAL_ENTITY.enterpriseType} enterprise, ${LEGAL_ENTITY.majorActivity}; verify at ${LEGAL_ENTITY.udyamVerificationUrl})
- GST status: ${LEGAL_ENTITY.gstStatus} Never invent a GSTIN, never imply GST is approved, and never conflate Udyam with GST.
- Core capabilities: Software product engineering, custom software development, web and mobile applications, SaaS/MVP development, UI/UX design, and practical AI solutions/automation (including OpenAI, Anthropic/Claude, and Gemini integrations).
- Portfolio (/work): 10 internal builds and web demonstrations built in-house, NOT paid client engagements. Case studies are internal reference architectures, prototypes, or internal builds.
- Careers (/careers): Currently no open positions (one-person sole proprietorship; no confirmed hiring).
- Email: ${CONTACT_EMAIL}
- Phone / WhatsApp: ${CONTACT_PHONE_DISPLAY} (${CONTACT_WHATSAPP_URL})
- About: /about
- Blog: ${BLOG_POSTS.length} articles at /blog (list titles with links when users ask what blogs you have)
${socialLines}
Never claim SOC 2, ISO 27001, HIPAA, or other unverified certifications. Never imply CLYKUR is an incorporated company, has multiple directors, a co-founder, a large engineering team, paid client case studies, or live commercial SaaS products. Never say you lack access to these links or that you cannot list blog posts.`;
}

const SOCIAL_QUESTION =
  /\b(linkedin|instagram|twitter|x\.com|\bx\b|clutch|product hunt|producthunt|dev\.?to|hashnode|social media|socials?|follow (us|clykur)|on social|profiles?)\b/i;

export function isClykurSocialQuestion(message: string): boolean {
  const q = message.trim();
  if (!q) return false;
  if (!SOCIAL_QUESTION.test(q)) return false;
  if (/\b(clykur|your company|you guys|your team)\b/i.test(q)) return true;
  if (/^(do you|does clykur|have you|is there)/i.test(q)) return true;
  return SOCIAL_QUESTION.test(q) && q.length < 120;
}

export function getSocialCanonicalChatResponse(): {
  text: string;
  extras: ChatMessageExtras;
} {
  return {
    text: `Here are CLYKUR's official profiles:

${formatSocialLinksMarkdown()}

Email us at [${CONTACT_EMAIL}](mailto:${CONTACT_EMAIL}) or [start a project](/contact).`,
    extras: {
      actions: [
        {
          label: "LinkedIn",
          href: CLYKUR_SOCIAL_LINKS.find((s) => s.id === "linkedin")!.href,
          variant: "primary",
        },
        {
          label: "Clutch",
          href: CLYKUR_SOCIAL_LINKS.find((s) => s.id === "clutch")!.href,
          variant: "secondary",
        },
        { label: "Contact", href: "/contact", variant: "secondary" },
      ],
      followUps: ["What services do you offer?", "How do I start a project?"],
      relatedPages: [
        { label: "Contact", href: "/contact" },
        { label: "About", href: "/about" },
      ],
    },
  };
}
