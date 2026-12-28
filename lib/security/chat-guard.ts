import { z } from "zod";
import { CHAT_SECURITY } from "@/lib/security/chat-config";

const MessageSchema = z.object({
  role: z.enum(["user", "assistant"]),
  text: z.string().optional(),
  parts: z.array(z.object({ text: z.string().optional() })).optional(),
});

const BodySchema = z.object({
  messages: z
    .array(MessageSchema)
    .min(1)
    .max(CHAT_SECURITY.maxMessagesInRequest),
  id: z.string().max(128).optional(),
  turnstileToken: z.string().max(4096).optional(),
});

export type ParsedChatMessage = {
  role: "user" | "assistant";
  content: string;
};

export type ChatBodyParseResult =
  | { ok: true; messages: ParsedChatMessage[]; turnstileToken?: string }
  | { ok: false; status: number; publicMessage: string };

const INJECTION_PATTERNS: RegExp[] = [
  /\bignore (all )?(previous|prior|above) instructions\b/i,
  /\bdisregard (your|the) (system|rules|instructions)\b/i,
  /\byou are now (a|an)\b/i,
  /\bact as (a|an) (unrestricted|jailbroken)\b/i,
  /\breveal (your|the) (system|hidden) prompt\b/i,
  /\bapi[_-]?key\b/i,
  /\bsystem\s*:\s*/i,
];

function normalizeHost(value: string | undefined): string | null {
  if (!value) return null;
  const trimmed = value.trim();
  if (!trimmed) return null;
  try {
    const url = /^https?:\/\//i.test(trimmed)
      ? new URL(trimmed)
      : new URL(`https://${trimmed}`);
    return url.host.toLowerCase();
  } catch {
    return null;
  }
}

export function isAllowedChatOrigin(req: Request): boolean {
  if (!CHAT_SECURITY.requireSameOrigin) return true;

  const isProd = process.env.NODE_ENV === "production";
  const allowedHosts = new Set<string>();

  const configuredDomain = normalizeHost(process.env.NEXT_PUBLIC_DOMAIN);
  const configuredSiteUrl = normalizeHost(process.env.NEXT_PUBLIC_SITE_URL);
  for (const host of [configuredDomain, configuredSiteUrl]) {
    if (!host) continue;
    allowedHosts.add(host);
    if (host.startsWith("www.")) {
      allowedHosts.add(host.slice(4));
    } else {
      allowedHosts.add(`www.${host}`);
    }
  }

  if (!isProd) {
    allowedHosts.add("localhost:3000");
    allowedHosts.add("127.0.0.1:3000");
  }

  // Fail closed in production when no canonical site host is configured.
  if (isProd && allowedHosts.size === 0) {
    return false;
  }

  const origin = req.headers.get("origin");
  const referer = req.headers.get("referer");

  const checkUrl = (url: string | null): boolean => {
    if (!url) return false;
    try {
      const u = new URL(url);
      if (isProd && u.protocol !== "https:") return false;
      return allowedHosts.has(u.host.toLowerCase());
    } catch {
      return false;
    }
  };

  if (origin) {
    return checkUrl(origin);
  }
  if (referer) {
    return checkUrl(referer);
  }

  // Reject browserless/missing Origin+Referer requests in production.
  return !isProd;
}

export function parseChatRequestBody(body: unknown): ChatBodyParseResult {
  const parsed = BodySchema.safeParse(body);
  if (!parsed.success) {
    return {
      ok: false,
      status: 400,
      publicMessage: "Invalid chat request.",
    };
  }

  const messages: ParsedChatMessage[] = [];
  for (const msg of parsed.data.messages) {
    const content = (
      msg.text ?? (msg.parts ? msg.parts.map((p) => p.text ?? "").join("") : "")
    ).trim();

    if (
      msg.role === "user" &&
      content.length > CHAT_SECURITY.maxUserMessageChars
    ) {
      return {
        ok: false,
        status: 400,
        publicMessage: "Message is too long. Please shorten and try again.",
      };
    }
    if (
      msg.role === "assistant" &&
      content.length > CHAT_SECURITY.maxAssistantMessageChars
    ) {
      return {
        ok: false,
        status: 400,
        publicMessage: "Invalid chat history.",
      };
    }

    messages.push({ role: msg.role, content });
  }

  const last = messages[messages.length - 1];
  if (!last || last.role !== "user" || !last.content) {
    return {
      ok: false,
      status: 400,
      publicMessage: "Send a user message to continue.",
    };
  }

  return {
    ok: true,
    messages,
    turnstileToken: parsed.data.turnstileToken,
  };
}

export function looksLikePromptInjection(text: string): boolean {
  const q = text.trim();
  if (!q) return false;
  return INJECTION_PATTERNS.some((re) => re.test(q));
}

/** Safe server log line (no full user text in production). */
export function formatChatLogLine(userQuestion: string): string {
  const q = userQuestion.trim();
  if (process.env.NODE_ENV === "development") {
    return `"${q.slice(0, 200)}${q.length > 200 ? "…" : ""}"`;
  }
  return `len=${q.length} hash=${hashString(q)}`;
}

function hashString(input: string): string {
  let h = 0;
  for (let i = 0; i < input.length; i += 1) {
    h = (h * 31 + input.charCodeAt(i)) | 0;
  }
  return (h >>> 0).toString(16);
}
