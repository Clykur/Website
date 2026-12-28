import Image from "next/image";
import Link from "next/link";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE_DISPLAY,
  CONTACT_PHONE_E164,
  CONTACT_WHATSAPP_URL,
} from "@/lib/site-config";
import { FOOTER_LINKS } from "@/lib/site-navigation";
import {
  CLYKUR_SOCIAL_LINKS,
  footerSocialLinkClassName,
} from "@/lib/social-links";
import { PrivacyPreferencesButton } from "@/components/analytics/privacy-preferences-button";
import { MarketSelector } from "@/components/market/market-selector";
import { MARKET_CONFIG } from "@/lib/market";
import { getServerMarket } from "@/lib/market-server";
import { cn } from "@/lib/utils";

const linkClass =
  "inline-flex min-h-[40px] items-center rounded-sm py-1 text-left text-[13px] leading-snug text-foreground/65 transition-colors duration-200 hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand/25 focus-visible:ring-offset-2 focus-visible:ring-offset-[#faf9f6] sm:min-h-[34px] sm:py-0.5";

const navHeadingClass =
  "text-[10px] font-semibold uppercase tracking-[0.2em] text-foreground/50";

export async function Footer() {
  const year = new Date().getFullYear();
  const market = await getServerMarket();
  const marketConfig = MARKET_CONFIG[market];

  return (
    <footer className="relative z-[12] mb-0 w-full overflow-x-hidden border-t border-border/40 pb-0 font-poppins">
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-gradient-to-b from-[#faf9f6] via-[#f6f7f4] to-[#e9eee7]"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-[radial-gradient(ellipse_120%_80%_at_50%_100%,rgba(var(--brand-rgb),0.05),transparent_55%)]"
        aria-hidden
      />

      <div className="clykur-container relative z-10 pt-10 sm:pt-14 lg:pt-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-x-12 lg:grid-cols-12 lg:gap-x-14">
          <div className="flex flex-col gap-4 border-b border-foreground/[0.08] pb-8 md:col-span-1 md:gap-5 md:border-b-0 md:pb-0 lg:col-span-4">
            <Link
              href="/"
              className="flex w-fit shrink-0 items-center"
              aria-label="CLYKUR home"
            >
              <Image
                src="/ClykurLogo.png"
                alt="CLYKUR"
                width={1192}
                height={392}
                className="h-8 w-auto object-contain sm:h-10 lg:h-10"
                unoptimized
              />
            </Link>
            <p className="max-w-sm text-[13.5px] leading-[1.68] text-foreground/65">
              {marketConfig.footerTagline}
            </p>
            <div className="flex flex-col gap-1 text-[13px] leading-relaxed text-foreground/65">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex min-h-[32px] w-fit items-center transition-colors hover:text-brand"
              >
                {CONTACT_EMAIL}
              </a>
              <div className="flex flex-wrap items-center gap-x-2">
                <a
                  href={`tel:${CONTACT_PHONE_E164}`}
                  className="inline-flex min-h-[32px] items-center transition-colors hover:text-brand"
                >
                  {CONTACT_PHONE_DISPLAY}
                </a>
                <span className="text-foreground/30" aria-hidden>
                  ·
                </span>
                <a
                  href={CONTACT_WHATSAPP_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[32px] items-center transition-colors hover:text-brand"
                >
                  WhatsApp
                </a>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <MarketSelector variant="footer" />
            </div>
            <p className="text-[12px] leading-relaxed text-foreground/45">
              © {year} CLYKUR · Sole proprietorship · Bengaluru, India
            </p>
          </div>

          <div className="md:col-span-1 lg:col-span-8">
            <div className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4 sm:gap-x-8 lg:gap-x-6">
              <nav
                className="min-w-0 space-y-2.5 sm:space-y-3"
                aria-labelledby="footer-services-heading"
              >
                <h2 id="footer-services-heading" className={navHeadingClass}>
                  Services
                </h2>
                <ul className="flex flex-col space-y-0 sm:space-y-0.5">
                  {FOOTER_LINKS.services.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className={linkClass}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <nav
                className="min-w-0 space-y-2.5 sm:space-y-3"
                aria-labelledby="footer-resources-heading"
              >
                <h2 id="footer-resources-heading" className={navHeadingClass}>
                  Resources
                </h2>
                <ul className="flex flex-col space-y-0 sm:space-y-0.5">
                  {FOOTER_LINKS.resources.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className={linkClass}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <nav
                className="min-w-0 space-y-2.5 sm:space-y-3"
                aria-labelledby="footer-company-heading"
              >
                <h2 id="footer-company-heading" className={navHeadingClass}>
                  Company
                </h2>
                <ul className="flex flex-col space-y-0 sm:space-y-0.5">
                  {FOOTER_LINKS.company.map((item) => (
                    <li key={item.href}>
                      <Link href={item.href} className={linkClass}>
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
              <nav
                className="min-w-0 space-y-2.5 sm:space-y-3"
                aria-labelledby="footer-social-heading"
              >
                <h2 id="footer-social-heading" className={navHeadingClass}>
                  Social
                </h2>
                <ul className="flex flex-col space-y-0 sm:space-y-0.5">
                  {CLYKUR_SOCIAL_LINKS.map((item) => (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={footerSocialLinkClassName}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          </div>
        </div>

        <nav
          className="mt-8 border-t border-foreground/[0.08] pt-6 sm:mt-10"
          aria-labelledby="footer-legal-heading"
        >
          <h2 id="footer-legal-heading" className={cn(navHeadingClass, "mb-3")}>
            Legal
          </h2>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-0.5 sm:flex sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-1">
            {FOOTER_LINKS.legal.map((item) => (
              <li key={item.href} className="flex items-center">
                <Link
                  href={item.href}
                  className={cn(linkClass, "sm:whitespace-nowrap")}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li className="flex items-center">
              <PrivacyPreferencesButton
                className={cn(linkClass, "cursor-pointer sm:whitespace-nowrap")}
              />
            </li>
          </ul>
        </nav>
      </div>

      {/* In-flow giant wordmark: guaranteed zero overlap with Legal links at every viewport width */}
      <div
        className="pointer-events-none relative z-10 mt-8 flex w-full select-none items-end justify-center overflow-hidden sm:mt-10 md:mt-12"
        aria-hidden
      >
        <span className="m-0 inline-block max-w-none translate-y-[4%] whitespace-nowrap p-0 text-center text-[22vw] font-semibold uppercase leading-[0.82] text-brand opacity-[0.52] sm:opacity-[0.58] md:opacity-[0.62] lg:opacity-[0.66]">
          CLYKUR
        </span>
      </div>
    </footer>
  );
}
