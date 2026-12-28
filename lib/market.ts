import type { BudgetCurrency } from "@/lib/contact/budget-bands";

export type Market = "india" | "global";

export const DEFAULT_MARKET: Market = "india";
export const MARKET_COOKIE_NAME = "clykur_market";
export const MARKET_HEADER_NAME = "x-clykur-market";
export const MARKET_COOKIE_MAX_AGE_SECONDS = 60 * 60 * 24 * 365; // 1 year

export type MarketConfig = {
  id: Market;
  label: string;
  shortLabel: string;
  currency: BudgetCurrency;
  currencySymbol: "₹" | "$";
  /** Primary landing route when switching from an unmapped page. */
  landingPath: "/" | "/global";
  /** Dedicated regional showcase route. */
  dedicatedPath: "/india" | "/global";
  /** Hero skyline image path for targeted opposite-market preloading. */
  heroImage: string;
  heroBadge: string;
  heroSummary: string;
  servicesIntro: string;
  contactHeroLede: string;
  contactFormIntro: string;
  contactHelper: string;
  contactFaqHint: string;
  proofStripText: string;
  footerTagline: string;
  aboutLocationNote: string;
  budgetHint: string;
};

/**
 * Single centralized market configuration.
 * Both markets share the exact same legal identity (Chandu Kalluru, Proprietor of CLYKUR),
 * Bengaluru sole-proprietorship base, phone/WhatsApp, email, and core engineering capabilities.
 * No fabricated offices, discounts, local phone numbers, or published prices.
 */
export const MARKET_CONFIG: Record<Market, MarketConfig> = {
  india: {
    id: "india",
    label: "India",
    shortLabel: "India",
    currency: "INR",
    currencySymbol: "₹",
    landingPath: "/",
    dedicatedPath: "/india",
    heroImage: "/images/regions/india-skyline-v2.webp",
    heroBadge: "Founder-Led Practice · Bengaluru, India",
    heroSummary:
      "Custom software, web and mobile applications, internal platforms, SaaS builds, UI/UX design, and practical AI solutions for businesses, operators, and founders across India. You work directly with the founder throughout discovery, engineering and delivery.",
    servicesIntro:
      "Seven focused service categories delivered directly in-house from Bengaluru for businesses, growing teams, and product owners across India.",
    contactHeroLede:
      "You work directly with the founder throughout discovery, engineering and delivery. Send a project brief with optional INR qualification bands, message on WhatsApp, or email info@clykur.com.",
    contactFormIntro:
      "You work directly with the founder throughout discovery, engineering and delivery. INR qualification bands are optional and not published prices or binding quotes.",
    contactHelper:
      "IST working hours · Direct email or WhatsApp · Udyam MSME: UDYAM-KR-03-0640844",
    contactFaqHint:
      "Share what you are building, your preferred timeline, an optional INR budget qualification band (or switch to USD), and any links to designs or repositories.",
    proofStripText:
      "Udyam MSME (Sole proprietorship) · Founder-led in-house engineering · Bengaluru, India",
    footerTagline:
      "Custom software engineering, web and mobile apps, SaaS platforms, and practical AI solutions for businesses and teams across India. Built in-house from Bengaluru.",
    aboutLocationNote:
      "Based in Bengaluru, Karnataka, India (IST). Serving businesses, teams, and product owners across India and internationally.",
    budgetHint:
      "Showing INR enquiry qualification bands by default (you can switch currency below). These are qualification ranges, not published prices or binding quotes.",
  },
  global: {
    id: "global",
    label: "Global",
    shortLabel: "Global",
    currency: "USD",
    currencySymbol: "$",
    landingPath: "/global",
    dedicatedPath: "/global",
    heroImage: "/images/regions/global-skyline-v2.webp",
    heroBadge: "Founder-Led Practice · Outside India",
    heroSummary:
      "Custom software, web and mobile applications, SaaS builds, UI/UX systems, and practical AI integrations for businesses, teams, and product owners in every country outside India. You work directly with the founder throughout discovery, engineering and delivery.",
    servicesIntro:
      "Seven focused service categories delivered directly in-house with async-friendly collaboration across time zones outside India.",
    contactHeroLede:
      "Working remotely with businesses, teams, and product owners in all countries outside India. You work directly with the founder throughout discovery, engineering and delivery.",
    contactFormIntro:
      "You work directly with the founder throughout discovery, engineering and delivery. USD qualification bands are optional and not published prices or binding quotes.",
    contactHelper:
      "Async-first remote collaboration · All countries outside India · SOW-governed IP handoff",
    contactFaqHint:
      "Share what you are building, your target launch window, an optional USD budget qualification band (or switch to INR), and any links to designs or repositories.",
    proofStripText:
      "Founder-led sole proprietorship · Remote delivery outside India · Based in Bengaluru, India",
    footerTagline:
      "Remote custom software, SaaS, and AI engineering for businesses and product owners in all countries outside India. Built in-house from Bengaluru, India.",
    aboutLocationNote:
      "Operating remotely from Bengaluru, Karnataka, India with async-friendly collaboration for organizations and founders across all countries outside India.",
    budgetHint:
      "Showing USD enquiry qualification bands by default (you can switch currency below). These are qualification ranges, not published prices or binding quotes.",
  },
};

export function normalizeMarket(value: string | null | undefined): Market {
  if (!value) return DEFAULT_MARKET;
  const cleaned = value.trim().toLowerCase();
  if (cleaned === "global") return "global";
  return DEFAULT_MARKET;
}

export function parseMarketStrict(value: string | null | undefined): Market | null {
  if (!value) return null;
  const cleaned = value.trim().toLowerCase();
  if (cleaned === "india" || cleaned === "global") return cleaned;
  return null;
}

/** Respects direct visits to dedicated regional landing pages. */
export function marketForDedicatedPath(pathname: string): Market | null {
  const normalized = pathname.replace(/\/+$/, "") || "/";
  if (normalized === "/india") return "india";
  if (normalized === "/global") return "global";
  return null;
}

export function readMarketCookieValue(cookieHeader: string): Market | null {
  if (!cookieHeader) return null;
  for (const pair of cookieHeader.split(";")) {
    const idx = pair.indexOf("=");
    if (idx === -1) continue;
    const key = pair.slice(0, idx).trim();
    if (key === MARKET_COOKIE_NAME) {
      return parseMarketStrict(decodeURIComponent(pair.slice(idx + 1).trim()));
    }
  }
  return null;
}

export function buildMarketCookieString(
  market: Market,
  isHttps: boolean,
): string {
  const parts = [
    `${MARKET_COOKIE_NAME}=${market}`,
    `Max-Age=${MARKET_COOKIE_MAX_AGE_SECONDS}`,
    "Path=/",
    "SameSite=Lax",
  ];
  if (isHttps) parts.push("Secure");
  return parts.join("; ");
}

/** Explicit route pairs between market-dedicated pages. */
const MARKET_EQUIVALENT_ROUTES: Record<string, Record<Market, string>> = {
  "/india": { india: "/india", global: "/global" },
  "/global": { india: "/india", global: "/global" },
  "/product-development-company-india": {
    india: "/product-development-company-india",
    global: "/global",
  },
};

/** Exact shared routes that exist identically for both markets. */
const SHARED_EXACT_ROUTES = new Set([
  "/",
  "/about",
  "/services",
  "/industries",
  "/process",
  "/faq",
  "/contact",
  "/careers",
  "/work",
  "/case-studies",
  "/blog",
  "/compliance",
  "/security",
  "/privacy-policy",
  "/terms-and-conditions",
  "/engagement-terms",
  "/refund-policy",
  "/employment-policy",
  "/hire-nextjs-developers",
  "/hire-react-developers",
  "/hire-fullstack-developers",
  "/startup-mvp-development-company",
  "/software-development-company-bangalore",
  "/appointment-booking-software-development",
]);

/** Shared dynamic route prefixes that exist identically for both markets. */
const SHARED_PREFIXES = [
  "/services/",
  "/industries/",
  "/case-studies/",
  "/blog/",
  "/careers/",
];

const SAFE_PRESERVED_QUERY_KEYS = new Set([
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "utm_term",
  "utm_content",
  "ref",
  "source",
]);

export function filterMarketQueryParams(search: string): string {
  if (!search) return "";
  const input = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  const output = new URLSearchParams();
  input.forEach((value, key) => {
    if (SAFE_PRESERVED_QUERY_KEYS.has(key.toLowerCase())) {
      output.set(key, value);
    }
  });
  const result = output.toString();
  return result ? `?${result}` : "";
}

/**
 * Resolves the destination path when switching markets from any current route.
 * - Dedicated market pages map to their explicit counterpart.
 * - Shared routes stay on the exact same route (re-rendered with the new market context).
 * - Unknown/unmapped routes fall back to the target market landing page (never a 404).
 */
export function getEquivalentMarketPath(
  pathname: string,
  targetMarket: Market,
): { path: string; isSameRoute: boolean } {
  const clean = pathname.replace(/\/+$/, "") || "/";

  const mapped = MARKET_EQUIVALENT_ROUTES[clean];
  if (mapped) {
    const dest = mapped[targetMarket];
    return { path: dest, isSameRoute: dest === clean };
  }

  if (
    SHARED_EXACT_ROUTES.has(clean) ||
    SHARED_PREFIXES.some((prefix) => clean.startsWith(prefix))
  ) {
    return { path: clean, isSameRoute: true };
  }

  const fallback = MARKET_CONFIG[targetMarket].landingPath;
  return { path: fallback, isSameRoute: fallback === clean };
}
