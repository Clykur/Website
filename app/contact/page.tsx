import type { Metadata } from "next";
import { ArrowUpRight, Mail, MapPin, MessageCircle } from "lucide-react";
import { CopyEmailButton } from "@/components/contact/copy-email-button";
import { InquiryForm } from "@/components/contact/inquiry-form";
import {
  StoryPageBackdrop,
  StoryPageHero,
  StoryPageMain,
  storySurfaceCardClass,
} from "@/components/layout/story-page-shell";
import { SeoFaq } from "@/components/seo/seo-faq";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema, faqPageSchema } from "@/lib/seo/schemas";
import { MARKET_CONFIG } from "@/lib/market";
import { getServerMarket } from "@/lib/market-server";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_WHATSAPP_URL,
} from "@/lib/site-config";
import { cn } from "@/lib/utils";

const CONTACT_FAQS = [
  {
    question: "How do I contact CLYKUR?",
    answer:
      "Use the project form on this page, WhatsApp, or email info@clykur.com. The founder reviews every inquiry directly.",
  },
  {
    question: "What should I include in my message?",
    answer:
      "Share what you are building, your preferred timeline, an optional INR or USD budget qualification band, and any links to designs or repositories.",
  },
  {
    question: "What services does CLYKUR provide?",
    answer:
      "Custom software development, web and mobile applications, SaaS and MVP builds, UI/UX design, AI-powered solutions, and software maintenance and integrations.",
  },
  {
    question: "Who owns the code and IP?",
    answer:
      "Clients own deliverables per our engagement terms and statement of work. See /engagement-terms for details.",
  },
];

const NEXT_STEPS = [
  {
    title: "Share a quick brief",
    body: "Tell us what you are building, any links or specs, and an optional timeline or budget range.",
  },
  {
    title: "Direct founder review",
    body: "No account managers or sales handoffs. The founder reviews every brief directly.",
  },
  {
    title: "Clear next step",
    body: "Receive clarifying questions or a scoped next step by email to decide how to proceed.",
  },
] as const;

export const metadata: Metadata = buildPageMetadata({
  title: "Contact",
  description:
    "Contact CLYKUR for custom software engineering, web and mobile applications, SaaS builds, and AI integrations. Direct project brief form, WhatsApp, and email.",
  path: "/contact",
});

export default async function ContactPage() {
  const market = await getServerMarket();
  const marketConfig = MARKET_CONFIG[market];
  const breadcrumbs = [
    { label: "Home", href: "/" },
    { label: "Contact", href: "/contact" },
  ];
  const schemas = [faqPageSchema(CONTACT_FAQS), breadcrumbSchema(breadcrumbs)];

  const whatsappMessage =
    "Hello CLYKUR, I would like to discuss a software project.";
  const whatsappHref = `${CONTACT_WHATSAPP_URL}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <>
      {schemas.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}

      <StoryPageBackdrop>
        <StoryPageHero
          titleId="contact-page-heading"
          title="Contact CLYKUR"
          eyebrow="Contact"
          contentWidth="wide"
          lede={marketConfig.contactHeroLede}
          breadcrumbs={breadcrumbs}
          headerExtra={
            <div className="mt-8 grid grid-cols-1 divide-y divide-foreground/[0.08] border-y border-foreground/[0.08] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
              <div className="flex items-center justify-between gap-3 py-4 sm:pr-6">
                <a
                  href={`mailto:${CONTACT_EMAIL}`}
                  className="group flex min-w-0 items-center gap-3"
                >
                  <Mail
                    className="h-4 w-4 shrink-0 text-brand"
                    strokeWidth={1.75}
                    aria-hidden
                  />
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground/[0.45]">
                      Email
                    </p>
                    <p className="truncate text-[14px] font-medium text-foreground transition-colors group-hover:text-brand">
                      {CONTACT_EMAIL}
                    </p>
                  </div>
                </a>
                <CopyEmailButton email={CONTACT_EMAIL} />
              </div>

              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 py-4 sm:px-6"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <MessageCircle
                    className="h-4 w-4 shrink-0 text-brand"
                    strokeWidth={1.75}
                    aria-hidden
                  />
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground/[0.45]">
                      WhatsApp
                    </p>
                    <p className="text-[14px] font-medium text-foreground transition-colors group-hover:text-brand">
                      {CONTACT_PHONE_DISPLAY}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-foreground/40 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand"
                  aria-hidden
                />
              </a>

              <div className="flex items-center gap-3 py-4 sm:pl-6">
                <MapPin
                  className="h-4 w-4 shrink-0 text-brand"
                  strokeWidth={1.75}
                  aria-hidden
                />
                <div className="min-w-0">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-foreground/[0.45]">
                    Based in
                  </p>
                  <p className="text-[14px] font-medium text-foreground">
                    Bengaluru, Karnataka, India
                  </p>
                </div>
              </div>
            </div>
          }
        />

        <StoryPageMain width="default">
          <div className="flex w-full min-w-0 flex-col gap-14 md:gap-16">
            {/* Unified hairline grid matching marketing & service pages */}
            <section
              aria-labelledby="contact-form-heading"
              className={cn(storySurfaceCardClass, "overflow-hidden")}
            >
              <div className="grid grid-cols-1 gap-px bg-foreground/[0.07] lg:grid-cols-12">
                <div className="flex flex-col justify-between gap-8 bg-secondary/70 p-6 md:p-9 lg:col-span-4">
                  <div>
                    <p className="mb-3 font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-foreground/[0.45]">
                      How it works
                    </p>
                    <h2
                      id="contact-form-heading"
                      className="font-poppins text-xl font-medium tracking-[-0.025em] text-foreground md:text-2xl"
                    >
                      Send a project brief
                    </h2>
                    <p className="mt-2.5 text-[14px] leading-[1.68] text-foreground/[0.6]">
                      {marketConfig.contactFormIntro}
                    </p>
                  </div>

                  <ol className="space-y-5 border-t border-foreground/[0.08] pt-6">
                    {NEXT_STEPS.map((step, idx) => (
                      <li key={step.title} className="space-y-1.5">
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono text-[11px] font-semibold tabular-nums text-brand">
                            {(idx + 1).toString().padStart(2, "0")}
                          </span>
                          <span
                            className="h-px flex-1 bg-foreground/[0.08]"
                            aria-hidden
                          />
                        </div>
                        <p className="font-poppins text-[14.5px] font-medium tracking-[-0.015em] text-foreground">
                          {step.title}
                        </p>
                        <p className="text-[13px] leading-[1.65] text-foreground/[0.58]">
                          {step.body}
                        </p>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="bg-surface-base p-6 md:p-9 lg:col-span-8">
                  <p className="mb-6 font-mono text-[10.5px] uppercase tracking-[0.14em] text-foreground/[0.45]">
                    {marketConfig.contactHelper}
                  </p>
                  <InquiryForm defaultCurrency={marketConfig.currency} />
                </div>
              </div>
            </section>

            <SeoFaq heading="Contact FAQ" faqs={CONTACT_FAQS} />
          </div>
        </StoryPageMain>
      </StoryPageBackdrop>
    </>
  );
}
