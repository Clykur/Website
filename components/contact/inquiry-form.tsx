"use client";

import { useState } from "react";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { Turnstile } from "@marsidev/react-turnstile";
import {
  BUDGET_BANDS_BY_CURRENCY,
  type BudgetCurrency,
} from "@/lib/contact/budget-bands";
import {
  contactFieldClass,
  contactLabelClass,
  contactTextareaClass,
} from "@/lib/contact-form-styles";
import { primaryGradientCtaClassName } from "@/lib/cta-styles";
import { cn } from "@/lib/utils";

const MESSAGE_MIN_LENGTH = 20;
const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

const TIMELINE_OPTIONS = [
  { value: "ASAP (4-8 weeks)", label: "ASAP (4-8 wks)" },
  { value: "1-3 months", label: "1-3 months" },
  { value: "3-6 months", label: "3-6 months" },
  { value: "Exploring / not sure", label: "Exploring" },
] as const;

type ApiValidationError = {
  field?: string;
  message?: string;
};

type ContactApiResponse = {
  message?: string;
  errors?: ApiValidationError[];
  submitted?: {
    currency: BudgetCurrency | null;
    budgetBand: string | null;
    timeline: string | null;
  };
};

type InquiryFormProps = {
  className?: string;
  defaultCurrency?: BudgetCurrency;
};

export function InquiryForm({
  className,
  defaultCurrency = "INR",
}: InquiryFormProps) {
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [errorMessage, setErrorMessage] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [messageValue, setMessageValue] = useState("");
  const [timeline, setTimeline] = useState("");
  const [currency, setCurrency] = useState<BudgetCurrency>(defaultCurrency);
  const [prevDefaultCurrency, setPrevDefaultCurrency] =
    useState<BudgetCurrency>(defaultCurrency);
  const [budgetBand, setBudgetBand] = useState("");
  const [confirmation, setConfirmation] = useState<
    ContactApiResponse["submitted"] | null
  >(null);
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileKey, setTurnstileKey] = useState(0);

  // Follow market selector switches cleanly unless the visitor already picked a band.
  if (prevDefaultCurrency !== defaultCurrency) {
    setPrevDefaultCurrency(defaultCurrency);
    if (!budgetBand) {
      setCurrency(defaultCurrency);
    }
  }

  const trimmedMessageLength = messageValue.trim().length;
  const remainingChars = Math.max(0, MESSAGE_MIN_LENGTH - trimmedMessageLength);
  const budgetOptions = BUDGET_BANDS_BY_CURRENCY[currency];

  function handleCurrencyChange(nextCurrency: BudgetCurrency) {
    if (nextCurrency === currency) return;
    setCurrency(nextCurrency);
    setBudgetBand("");
    setFieldErrors((prev) => {
      const next = { ...prev };
      delete next.budget_currency;
      delete next.budget_band;
      return next;
    });
  }

  function handleResetToForm() {
    setStatus("idle");
    setConfirmation(null);
    setErrorMessage("");
    setFieldErrors({});
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("loading");
    setErrorMessage("");
    setFieldErrors({});
    setConfirmation(null);

    const form = event.currentTarget;
    const rawData = Object.fromEntries(new FormData(form).entries());
    const payload = {
      ...rawData,
      timeline,
      budget_currency: currency,
      budget_band: budgetBand,
      ...(turnstileToken ? { turnstileToken } : {}),
    };

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const json = (await res.json()) as ContactApiResponse;
      if (!res.ok) {
        const nextFieldErrors: Record<string, string> = {};
        if (Array.isArray(json.errors)) {
          for (const err of json.errors) {
            if (err.field && err.message && !nextFieldErrors[err.field]) {
              nextFieldErrors[err.field] = err.message;
            }
          }
        }
        setFieldErrors(nextFieldErrors);

        const firstDetail = json.errors?.find((e) => e.message)?.message;
        const message =
          firstDetail && !Object.keys(nextFieldErrors).length
            ? firstDetail
            : (json.message ?? "Failed to send message. Please try again.");
        throw new Error(message);
      }

      setStatus("success");
      setConfirmation(
        json.submitted ?? {
          currency,
          budgetBand: budgetBand || null,
          timeline: timeline || null,
        },
      );
      setMessageValue("");
      setTimeline("");
      setBudgetBand("");
      setTurnstileToken("");
      setTurnstileKey((k) => k + 1);
      form.reset();
    } catch (error) {
      setStatus("error");
      setTurnstileToken("");
      setTurnstileKey((k) => k + 1);
      setErrorMessage(
        error instanceof Error
          ? error.message
          : "Something went wrong. Try email or WhatsApp.",
      );
    }
  }

  if (status === "success") {
    const summaryParts = [
      confirmation?.budgetBand
        ? `${confirmation.currency ?? currency}: ${confirmation.budgetBand}`
        : null,
      confirmation?.timeline ? `Timeline: ${confirmation.timeline}` : null,
    ].filter(Boolean);

    return (
      <div
        id="inquiry-form"
        role="status"
        className={cn(
          "scroll-mt-28 flex flex-col items-start rounded-2xl border border-emerald-200/80 bg-emerald-50/70 p-6 sm:p-8",
          className,
        )}
      >
        <span className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
          <CheckCircle2 className="h-5 w-5" aria-hidden />
        </span>
        <h2 className="mt-4 font-poppins text-xl font-medium tracking-[-0.02em] text-emerald-950">
          Project brief received
        </h2>
        <p className="mt-2 max-w-md text-[14px] leading-relaxed text-emerald-900/80">
          Thank you. The founder reviews every brief directly and will follow up
          by email with clarifying questions or next steps.
        </p>
        {summaryParts.length > 0 ? (
          <p className="mt-4 rounded-lg border border-emerald-200 bg-surface-base/70 px-3.5 py-2 text-[12.5px] font-medium text-emerald-900">
            {summaryParts.join(" · ")}
          </p>
        ) : null}
        <button
          type="button"
          onClick={handleResetToForm}
          className="mt-6 inline-flex min-h-[40px] items-center justify-center rounded-xl border border-emerald-300 bg-surface-base px-4 text-[13px] font-semibold text-emerald-900 transition-colors hover:bg-emerald-100/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400"
        >
          Send another brief
        </button>
      </div>
    );
  }

  return (
    <form
      id="inquiry-form"
      onSubmit={onSubmit}
      className={cn("scroll-mt-28 space-y-5", className)}
      aria-label="Project brief form"
    >
      {/* Honeypot field for automated bots */}
      <div
        className="pointer-events-none absolute -left-[9999px] h-px w-px overflow-hidden"
        aria-hidden="true"
      >
        <label htmlFor="contact-site-url-reference">Leave blank</label>
        <input
          id="contact-site-url-reference"
          name="site_url_reference"
          type="text"
          tabIndex={-1}
          autoComplete="off"
        />
      </div>

      {/* Essential details */}
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-1.5">
          <label htmlFor="contact-name" className={contactLabelClass}>
            Name
          </label>
          <input
            id="contact-name"
            name="name"
            required
            minLength={2}
            autoComplete="name"
            aria-invalid={Boolean(fieldErrors.name)}
            aria-describedby={
              fieldErrors.name ? "contact-name-error" : undefined
            }
            className={contactFieldClass}
            placeholder="Your name"
          />
          {fieldErrors.name ? (
            <p
              id="contact-name-error"
              className="text-[12.5px] text-brand"
              role="alert"
            >
              {fieldErrors.name}
            </p>
          ) : null}
        </div>

        <div className="space-y-1.5">
          <label htmlFor="contact-email" className={contactLabelClass}>
            Email
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={
              fieldErrors.email ? "contact-email-error" : undefined
            }
            className={contactFieldClass}
            placeholder="you@company.com"
          />
          {fieldErrors.email ? (
            <p
              id="contact-email-error"
              className="text-[12.5px] text-brand"
              role="alert"
            >
              {fieldErrors.email}
            </p>
          ) : null}
        </div>
      </div>

      <div className="space-y-1.5">
        <label htmlFor="contact-company" className={contactLabelClass}>
          Company or organization{" "}
          <span className="font-normal text-foreground/45">(optional)</span>
        </label>
        <input
          id="contact-company"
          name="company"
          autoComplete="organization"
          aria-invalid={Boolean(fieldErrors.company)}
          aria-describedby={
            fieldErrors.company ? "contact-company-error" : undefined
          }
          className={contactFieldClass}
          placeholder="Where you work or what you are building"
        />
        {fieldErrors.company ? (
          <p
            id="contact-company-error"
            className="text-[12.5px] text-brand"
            role="alert"
          >
            {fieldErrors.company}
          </p>
        ) : null}
      </div>

      {/* Primary project message elevated for zero friction */}
      <div className="space-y-1.5">
        <div className="flex items-baseline justify-between gap-2">
          <label htmlFor="contact-message" className={contactLabelClass}>
            What are you looking to build?
          </label>
          <span
            id="contact-message-hint"
            className={cn(
              "text-[12px] transition-colors",
              trimmedMessageLength === 0
                ? "text-foreground/45"
                : remainingChars > 0
                  ? "text-foreground/55"
                  : "font-medium text-emerald-700",
            )}
          >
            {trimmedMessageLength === 0
              ? `Min. ${MESSAGE_MIN_LENGTH} chars`
              : remainingChars > 0
                ? `${remainingChars} more`
                : "Ready"}
          </span>
        </div>
        <textarea
          id="contact-message"
          name="message"
          required
          minLength={MESSAGE_MIN_LENGTH}
          maxLength={5000}
          rows={5}
          value={messageValue}
          onChange={(e) => setMessageValue(e.target.value)}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={
            fieldErrors.message
              ? "contact-message-hint contact-message-error"
              : "contact-message-hint"
          }
          className={contactTextareaClass}
          placeholder="Briefly describe the goal, key features, or any links to designs or repositories."
        />
        {fieldErrors.message ? (
          <p
            id="contact-message-error"
            className="text-[12.5px] text-brand"
            role="alert"
          >
            {fieldErrors.message}
          </p>
        ) : null}
      </div>

      {/* One-tap timeline chips (no hidden select dropdown) */}
      <fieldset className="space-y-2">
        <legend className={contactLabelClass}>
          Target timeline{" "}
          <span className="font-normal text-foreground/45">(optional)</span>
        </legend>
        <div className="flex flex-wrap gap-2">
          {TIMELINE_OPTIONS.map((opt) => {
            const active = timeline === opt.value;
            return (
              <button
                key={opt.value}
                type="button"
                aria-pressed={active}
                onClick={() => setTimeline(active ? "" : opt.value)}
                className={cn(
                  "inline-flex min-h-[38px] items-center rounded-lg border px-3.5 text-[12.5px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30",
                  active
                    ? "border-brand/50 bg-brand/[0.08] text-brand"
                    : "border-foreground/[0.11] bg-surface-base text-foreground/70 hover:border-foreground/25 hover:text-foreground",
                )}
              >
                {opt.label}
              </button>
            );
          })}
        </div>
      </fieldset>

      {/* One-tap currency switch + budget qualification chips */}
      <fieldset className="space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <legend className={contactLabelClass}>
            Estimated budget{" "}
            <span className="font-normal text-foreground/45">(optional)</span>
          </legend>
          <div
            role="group"
            aria-label="Budget currency"
            className="inline-flex items-center rounded-lg border border-foreground/[0.1] bg-surface-muted p-0.5"
          >
            {(["INR", "USD"] as const).map((code) => {
              const active = currency === code;
              return (
                <button
                  key={code}
                  type="button"
                  aria-pressed={active}
                  onClick={() => handleCurrencyChange(code)}
                  className={cn(
                    "min-h-[28px] rounded-md px-2.5 text-[11.5px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30",
                    active
                      ? "bg-surface-base text-foreground shadow-[0_1px_2px_rgba(10,10,10,0.08)]"
                      : "text-foreground/55 hover:text-brand",
                  )}
                >
                  {code === "INR" ? "INR ₹" : "USD $"}
                </button>
              );
            })}
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {budgetOptions.map((band) => {
            const active = budgetBand === band;
            return (
              <button
                key={band}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setBudgetBand(active ? "" : band);
                  setFieldErrors((prev) => {
                    const next = { ...prev };
                    delete next.budget_band;
                    return next;
                  });
                }}
                className={cn(
                  "inline-flex min-h-[38px] items-center rounded-lg border px-3 text-[12.5px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/30",
                  active
                    ? "border-brand/50 bg-brand/[0.08] text-brand"
                    : "border-foreground/[0.11] bg-surface-base text-foreground/70 hover:border-foreground/25 hover:text-foreground",
                )}
              >
                {band}
              </button>
            );
          })}
        </div>
        <p className="text-[12px] text-foreground/48">
          Qualification range only, not published prices or binding quotes.
        </p>
        {fieldErrors.budget_currency ? (
          <p className="text-[12.5px] text-brand" role="alert">
            {fieldErrors.budget_currency}
          </p>
        ) : null}
        {fieldErrors.budget_band ? (
          <p className="text-[12.5px] text-brand" role="alert">
            {fieldErrors.budget_band}
          </p>
        ) : null}
      </fieldset>

      {TURNSTILE_SITE_KEY ? (
        <div className="pt-1">
          <Turnstile
            key={turnstileKey}
            siteKey={TURNSTILE_SITE_KEY}
            onSuccess={(token) => setTurnstileToken(token)}
            onExpire={() => setTurnstileToken("")}
            onError={() => setTurnstileToken("")}
          />
        </div>
      ) : null}

      {status === "error" ? (
        <p
          className="rounded-xl border border-brand/25 bg-brand/[0.06] px-4 py-3 text-[13.5px] text-brand"
          role="alert"
        >
          {errorMessage}
        </p>
      ) : null}

      <div className="flex flex-col gap-3 border-t border-foreground/[0.08] pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-[12px] leading-relaxed text-foreground/52">
          Reviewed directly by the founder. By submitting, you acknowledge our{" "}
          <Link
            href="/privacy-policy"
            className="font-medium text-foreground/75 underline underline-offset-2 hover:text-brand"
          >
            Privacy Policy
          </Link>{" "}
          and{" "}
          <Link
            href="/terms-and-conditions"
            className="font-medium text-foreground/75 underline underline-offset-2 hover:text-brand"
          >
            Terms
          </Link>
          .
        </p>
        <button
          type="submit"
          disabled={status === "loading"}
          className={cn(
            primaryGradientCtaClassName,
            "w-full justify-center whitespace-nowrap sm:w-auto",
            status === "loading" && "pointer-events-none opacity-80",
          )}
        >
          {status === "loading" ? "Sending…" : "Send project brief"}
        </button>
      </div>
    </form>
  );
}
