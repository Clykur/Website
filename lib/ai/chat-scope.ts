/** Clykur-only scope: block clearly off-site topics before the LLM runs. */

const CLYKUR_SCOPE =
  /\b(clykur|your (company|team|studio|service|services|website|site|business)|this (site|website|page))\b/i;

/** Relevant engineering/service queries mentioning AI vendors or models should be answered. */
const AI_MODEL_TOKENS =
  /\b(chatgpt|openai|anthropic|gemini|claude|gpt-?\d|llama|copilot|bard|deepseek|large language model|llms?|rag)\b/i;

const AI_SERVICE_INTENT =
  /\b(build|building|integrat|develop|development|implement|use|using|work with|support|custom|chatbot|agent|automation|api|app|apps|product|software|solution|solutions|feature|features|workflow|workflows|assistant|can you|do you|offer)\b/i;

const OFF_TOPIC_PATTERNS: RegExp[] = [
  /\b(chief minister|\bcm\b of|prime minister|\bmp\b of|president of|election|politics|political party)\b/i,
  /\b(andhra|telangana|modi|trump|biden)\b/i,
  /\b(weather|forecast|temperature today)\b/i,
  /\b(recipe|cook|ingredients for)\b/i,
  /\b(stock price|crypto|bitcoin|ethereum)\b/i,
  /\b(homework|solve this math|equation)\b/i,
];

const GENERIC_WHO_WHAT =
  /^(who is|what is|what are|tell me about|explain|define|how does|why does)\b/i;

export function isOffTopicForClykur(message: string): boolean {
  const q = message.trim();
  if (!q) return false;
  if (CLYKUR_SCOPE.test(q)) return false;

  // Allow questions about OpenAI, Claude, Gemini, ChatGPT, or LLMs when tied to building/services.
  if (AI_MODEL_TOKENS.test(q)) {
    if (AI_SERVICE_INTENT.test(q)) return false;
    return true;
  }

  if (OFF_TOPIC_PATTERNS.some((re) => re.test(q))) return true;

  if (GENERIC_WHO_WHAT.test(q) && !CLYKUR_SCOPE.test(q)) {
    if (
      /\b(cm|minister|ceo of (?!clykur)|president|actor|cricketer|footballer)\b/i.test(
        q,
      )
    ) {
      return true;
    }
    if (/\b(google|microsoft|apple|amazon|meta|facebook|netflix)\b/i.test(q)) {
      return true;
    }
  }

  if (/^who is the cm\b/i.test(q)) return true;

  return false;
}

export function shouldRefuseOutsideClykur(message: string): boolean {
  return isOffTopicForClykur(message);
}

export const OFF_TOPIC_REPLY = `Sorry, I can only help with Clykur.

**Explore CLYKUR**
• [Services](/services)
• [Case studies](/case-studies)
• [Process](/process)
• [Start a project](/contact)`;

export const CHAT_OPENING_WELCOME = `Hey! I am the Clykur Assistant.

Ask me anything about our **services**, **case studies**, **process**, or how to **start a project**.`;

/** Normalize assistant copy: no em dashes, tighter spacing for UI. */
export function sanitizeAssistantCopy(text: string): string {
  return text
    .replace(/\u2014/g, ". ")
    .replace(/\u2013/g, "-")
    .replace(/\s+\./g, ".")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

export function getOffTopicExtras() {
  return {
    actions: [
      {
        label: "View Services",
        href: "/services",
        variant: "primary" as const,
      },
      { label: "Contact", href: "/contact", variant: "secondary" as const },
    ],
    followUps: [
      "What services do you offer?",
      "Show case studies",
      "Book a discovery call",
    ],
    relatedPages: [
      { label: "Services", href: "/services" },
      { label: "Case studies", href: "/case-studies" },
      { label: "Contact", href: "/contact" },
    ],
  };
}
