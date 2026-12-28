import {
  CONTACT_EMAIL,
  CONTACT_PHONE_E164,
  DEFAULT_OG_IMAGE,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site-config";
import { getSocialUrlsForSchema } from "@/lib/social-links";
import { LEGAL_ENTITY } from "@/lib/legal-entity";
import type { CareerRole } from "@/lib/careers-roles";
import type {
  SeoBreadcrumbItem,
  SeoFaqItem,
  SeoLandingPage,
} from "@/lib/seo/types";

const LOGO_URL = `${SITE_URL}/icon-512.png`;
export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    name: SITE_NAME,
    alternateName: LEGAL_ENTITY.tradeName,
    legalName: LEGAL_ENTITY.legalName,
    founder: {
      "@type": "Person",
      name: LEGAL_ENTITY.proprietorName,
    },
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: LOGO_URL,
      width: 512,
      height: 512,
    },
    description:
      "CLYKUR is a founder-led software product engineering sole proprietorship offering custom software development, web and mobile app development, UI/UX design, SaaS/MVP builds, and practical AI integrations.",
    sameAs: getSocialUrlsForSchema(),
    address: {
      "@type": "PostalAddress",
      addressLocality: "Bengaluru",
      addressRegion: "Karnataka",
      addressCountry: "IN",
    },
    identifier: {
      "@type": "PropertyValue",
      name: "Udyam Registration Number",
      value: LEGAL_ENTITY.udyamRegistrationNumber,
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "sales",
      email: CONTACT_EMAIL,
      telephone: CONTACT_PHONE_E164,
      availableLanguage: ["English"],
      areaServed: "Worldwide",
    },
  };
}

export function productSchema(input: {
  name: string;
  description: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: input.name,
    description: input.description,
    brand: { "@id": ORGANIZATION_ID },
    url: input.url,
  };
}

export function articleSchema(input: {
  title: string;
  description: string;
  path: string;
  datePublished: string;
  dateModified?: string;
  image?: string;
}) {
  const url = `${SITE_URL}${input.path}`;
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: input.title,
    description: input.description,
    image: input.image ?? DEFAULT_OG_IMAGE,
    datePublished: input.datePublished,
    dateModified: input.dateModified ?? input.datePublished,
    author: { "@id": ORGANIZATION_ID },
    publisher: { "@id": ORGANIZATION_ID },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
  };
}

export function jobPostingSchema(role: CareerRole, url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "JobPosting",
    title: role.title,
    description: role.description.join("\n"),
    ...(role.datePosted ? { datePosted: role.datePosted } : {}),
    ...(role.validThrough ? { validThrough: role.validThrough } : {}),
    employmentType:
      role.employmentType === "Full-time"
        ? "FULL_TIME"
        : role.employmentType === "Part-time"
          ? "PART_TIME"
          : "CONTRACTOR",
    jobLocation: {
      "@type": "Place",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Bengaluru",
        addressRegion: "Karnataka",
        addressCountry: "IN",
      },
    },
    ...(role.location === "Remote" ? { jobLocationType: "TELECOMMUTE" } : {}),
    hiringOrganization: { "@id": ORGANIZATION_ID },
    url,
  };
}

export function serviceSchema(page: SeoLandingPage) {
  const name = page.serviceName ?? page.h1;
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description: page.description,
    provider: { "@id": ORGANIZATION_ID },
    areaServed: "Worldwide",
    url: `${SITE_URL}${page.path}`,
  };
}

export function faqPageSchema(faqs: SeoFaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function breadcrumbSchema(items: SeoBreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: item.href.startsWith("http")
        ? item.href
        : `${SITE_URL}${item.href}`,
    })),
  };
}

export function webPageSchemaFromPath(input: {
  title: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: input.title,
    description: input.description,
    url: `${SITE_URL}${input.path}`,
    isPartOf: { "@id": WEBSITE_ID },
  };
}

export function webPageSchema(page: SeoLandingPage) {
  return webPageSchemaFromPath({
    title: page.title,
    description: page.description,
    path: page.path,
  });
}
