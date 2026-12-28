import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";
import { getEmailDomain, sendEmail } from "@/lib/email/resend";
import { CONTACT_EMAIL } from "@/lib/site-config";
import { checkRateLimit } from "@/lib/security/rate-limit";
import {
  PayloadTooLargeError,
  isOversizedApiBody,
  readJsonWithLimit,
} from "@/lib/security/api-request-limits";
import { verifyTurnstileToken } from "@/lib/security/turnstile";
import {
  type BudgetCurrency,
  formatBudgetSummary,
  isValidBudgetBandForCurrency,
} from "@/lib/contact/budget-bands";

export const maxDuration = 25;
export const runtime = "nodejs";

const ContactSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Please enter your name (at least 2 characters).")
      .max(120, "Name must be 120 characters or fewer."),
    email: z
      .string()
      .trim()
      .email("Please enter a valid email address.")
      .max(200, "Email must be 200 characters or fewer."),
    company: z
      .string()
      .trim()
      .max(200, "Company name must be 200 characters or fewer.")
      .optional(),
    timeline: z.string().trim().max(120).optional(),
    budget_currency: z.enum(["INR", "USD"]).optional(),
    budget_band: z.string().trim().max(120).optional(),
    message: z
      .string()
      .trim()
      .min(20, "Please share at least 20 characters about your project.")
      .max(5000, "Project details must be 5,000 characters or fewer."),
    site_url_reference: z.string().max(500).optional(),
    turnstileToken: z.string().max(4096).optional(),
  })
  .superRefine((data, ctx) => {
    if (data.budget_band && data.budget_band.length > 0) {
      if (!data.budget_currency) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["budget_currency"],
          message: "Please select a currency (INR or USD) for your budget band.",
        });
      } else if (
        !isValidBudgetBandForCurrency(data.budget_currency, data.budget_band)
      ) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ["budget_band"],
          message:
            "Selected budget band does not match the selected currency.",
        });
      }
    }
  });

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0]?.trim() ?? "unknown";
  return req.headers.get("x-real-ip") ?? "unknown";
}

function isAllowedOrigin(req: NextRequest): boolean {
  const origin = req.headers.get("origin");
  const referer = req.headers.get("referer");
  const emailDomain = getEmailDomain();
  const host = req.headers.get("host");
  const allowedHosts = new Set<string>();

  if (host) allowedHosts.add(host.toLowerCase());
  if (emailDomain) {
    allowedHosts.add(emailDomain.toLowerCase());
    allowedHosts.add(`www.${emailDomain.toLowerCase()}`);
  }
  if (process.env.NODE_ENV !== "production") {
    allowedHosts.add("localhost:3000");
    allowedHosts.add("127.0.0.1:3000");
  }

  const checkUrl = (value: string): boolean => {
    try {
      const parsed = new URL(value);
      if (
        process.env.NODE_ENV === "production" &&
        parsed.protocol !== "https:"
      ) {
        return false;
      }
      return allowedHosts.has(parsed.host.toLowerCase());
    } catch {
      return false;
    }
  };

  if (origin) return checkUrl(origin);
  if (referer) return checkUrl(referer);
  return process.env.NODE_ENV !== "production";
}

export async function POST(req: NextRequest) {
  try {
    if (isOversizedApiBody(req)) {
      return NextResponse.json(
        { message: "Payload too large" },
        { status: 413 },
      );
    }

    if (process.env.NODE_ENV === "production" && !isAllowedOrigin(req)) {
      return NextResponse.json(
        { message: "Forbidden origin." },
        { status: 403 },
      );
    }

    const ip = getClientIp(req);
    const rate = await checkRateLimit(`contact:${ip}`);
    if (!rate.success) {
      return NextResponse.json(
        { message: "Too many requests. Please try again later." },
        { status: 429 },
      );
    }

    let body: unknown;
    try {
      body = await readJsonWithLimit(req);
    } catch (err) {
      if (err instanceof PayloadTooLargeError) {
        return NextResponse.json(
          { message: "Payload too large" },
          { status: 413 },
        );
      }
      return NextResponse.json(
        { message: "Invalid JSON payload." },
        { status: 400 },
      );
    }
    const parsed = ContactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          message: "Please review the highlighted fields and try again.",
          errors: parsed.error.issues.map((issue) => ({
            field: issue.path[0] ? String(issue.path[0]) : undefined,
            message: issue.message,
          })),
        },
        { status: 400 },
      );
    }

    const {
      name,
      email,
      company,
      timeline,
      budget_currency,
      budget_band,
      message,
      site_url_reference,
      turnstileToken,
    } = parsed.data;

    // Honeypot: silently accept bot submissions without sending mail.
    if (site_url_reference && site_url_reference.length > 0) {
      return NextResponse.json({
        message: "Thank you, we will get back to you soon.",
      });
    }

    // Verify Turnstile when configured on the server.
    if (process.env.TURNSTILE_SECRET_KEY) {
      if (!turnstileToken) {
        return NextResponse.json(
          { message: "Please complete the verification check and try again." },
          { status: 400 },
        );
      }
      const verified = await verifyTurnstileToken(turnstileToken);
      if (!verified) {
        return NextResponse.json(
          {
            message:
              "Verification check failed. Please refresh the page and try again.",
          },
          { status: 403 },
        );
      }
    }

    if (!process.env.RESEND_API_KEY || !getEmailDomain()) {
      return NextResponse.json(
        {
          message:
            "Email service is not configured. Please use WhatsApp or email directly.",
        },
        { status: 503 },
      );
    }

    const budgetCurrency = budget_currency as BudgetCurrency | undefined;
    const budgetSummary = formatBudgetSummary(budgetCurrency, budget_band);

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeCompany = company ? escapeHtml(company) : "";
    const safeTimeline = timeline ? escapeHtml(timeline) : "";
    const safeBudgetCurrency = budgetCurrency ? escapeHtml(budgetCurrency) : "";
    const safeBudgetSummary = budgetSummary ? escapeHtml(budgetSummary) : "";
    const safeMessageHtml = escapeHtml(message).replace(/\r?\n/g, "<br/>");

    const subject = `CLYKUR project inquiry from ${name.replace(/[\r\n]+/g, " ")}`;
    const html = `
      <p><strong>Name:</strong> ${safeName}</p>
      <p><strong>Email:</strong> ${safeEmail}</p>
      ${safeCompany ? `<p><strong>Company:</strong> ${safeCompany}</p>` : ""}
      ${safeTimeline ? `<p><strong>Timeline:</strong> ${safeTimeline}</p>` : ""}
      ${safeBudgetSummary ? `<p><strong>Qualification budget band (${safeBudgetCurrency}):</strong> ${safeBudgetSummary}</p>` : ""}
      <p><strong>Message:</strong></p>
      <p>${safeMessageHtml}</p>
    `;
    const text = `Name: ${name}\nEmail: ${email}\n${company ? `Company: ${company}\n` : ""}${timeline ? `Timeline: ${timeline}\n` : ""}${budgetSummary ? `Qualification budget band: ${budgetSummary}\n` : ""}\n${message}`;

    await sendEmail({
      to: CONTACT_EMAIL,
      subject,
      html,
      text,
      fromName: "CLYKUR",
      replyTo: email,
    });

    return NextResponse.json({
      message: "Thank you, your project brief has been received.",
      submitted: {
        currency: budgetCurrency ?? null,
        budgetBand: budget_band || null,
        timeline: timeline || null,
      },
    });
  } catch (error) {
    console.error("POST /api/contact error:", error);
    return NextResponse.json(
      { message: "Internal Server Error" },
      { status: 500 },
    );
  }
}
