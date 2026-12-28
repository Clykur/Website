/**
 * Site-wide config for SEO, canonical URLs, and shared metadata.
 * Optimized for: software product company, SaaS startup, engineering services.
 */
export const SITE_URL = "https://www.clykur.com";
export const SITE_NAME = "CLYKUR";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.png`;

export const CONTACT_EMAIL = "info@clykur.com";
export const CONTACT_PHONE_COUNTRY_CODE = "91";
export const CONTACT_PHONE_WHATSAPP = "8179299096";
export const CONTACT_WHATSAPP_NUMBER = `${CONTACT_PHONE_COUNTRY_CODE}${CONTACT_PHONE_WHATSAPP}`;
export const CONTACT_PHONE_E164 = `+${CONTACT_WHATSAPP_NUMBER}`;
export const CONTACT_PHONE_DISPLAY = `+${CONTACT_PHONE_COUNTRY_CODE} ${CONTACT_PHONE_WHATSAPP}`;
export const CONTACT_WHATSAPP_URL = `https://wa.me/${CONTACT_WHATSAPP_NUMBER}`;

/** @deprecated Use CLYKUR_SOCIAL_LINKS from @/lib/social-links */
export const SOCIAL_PROFILES = [
  "https://www.linkedin.com/company/clykur",
  "https://www.instagram.com/clykur",
  "https://clutch.co/profile/clykur",
  "https://www.producthunt.com/products/clykur",
  "https://dev.to/clykur",
  "https://hashnode.com/@clykur",
] as const;

export const DEFAULT_META = {
  title: "CLYKUR - A Click Away",
  description:
    "CLYKUR is a Bengaluru-based software product engineering company specializing in custom software development, web and mobile applications, SaaS platforms, UI/UX design, and practical AI solutions for India and international markets.",
  keywords: [
    "software product engineering",
    "custom software development",
    "web and mobile app development",
    "SaaS development",
    "MVP development",
    "AI solutions and automation",
    "UI/UX design",
  ].join(", "),
};
