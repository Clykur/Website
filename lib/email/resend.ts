import { Resend } from "resend";
import { EmailPayload } from "@/lib/types/email";

let resendClient: Resend | null = null;

function getResendClient(): Resend {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    throw new Error("RESEND_API_KEY is not set.");
  }
  if (!resendClient) {
    resendClient = new Resend(apiKey);
  }
  return resendClient;
}

function normalizeDomain(value: string | undefined): string {
  if (!value) return "";
  return value
    .trim()
    .replace(/^https?:\/\//i, "")
    .replace(/\/.*$/, "")
    .replace(/:\d+$/, "");
}

export function getEmailDomain(): string {
  return (
    normalizeDomain(process.env.DOMAIN) ||
    normalizeDomain(process.env.NEXT_PUBLIC_DOMAIN)
  );
}

function sanitizeHeaderValue(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim();
}

export const sendEmail = async (payload: EmailPayload) => {
  const domain = getEmailDomain();
  if (!domain) {
    throw new Error(
      "Email domain environment variable (DOMAIN or NEXT_PUBLIC_DOMAIN) is not set.",
    );
  }

  const { to, subject, html, text, fromName, replyTo } = payload;
  const senderLabel = sanitizeHeaderValue(fromName ?? "CLYKUR");
  const safeSubject = sanitizeHeaderValue(subject);

  try {
    const { data, error } = await getResendClient().emails.send({
      from: `${senderLabel} <noreply@${domain}>`,
      to,
      subject: safeSubject,
      html,
      text,
      ...(replyTo ? { replyTo } : {}),
    });

    if (error) {
      throw error;
    }

    return data;
  } catch (error) {
    console.error("Error sending email:", error);
    throw new Error("Failed to send email.");
  }
};
