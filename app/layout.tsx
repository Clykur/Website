import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Poppins } from "next/font/google";
import "./globals.css";
import { Navigation } from "@/components/navigation";
import { Footer } from "@/components/footer";
import { JsonLd } from "@/components/json-ld";
import { SmoothScroll } from "@/components/landing/smooth-scroll";
import {
  SITE_URL,
  SITE_NAME,
  DEFAULT_OG_IMAGE,
  DEFAULT_META,
} from "@/lib/site-config";

import { ChatWidget } from "@/components/layout/chat-widget-loader";
import { ConsentBanner } from "@/components/analytics/consent-banner";
import { SiteAnalytics } from "@/components/analytics/site-analytics";
import { SkipToMain } from "@/components/layout/skip-to-main";
import { MarketProvider } from "@/components/market/market-provider";
import { getServerMarket } from "@/lib/market-server";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
  adjustFontFallback: true,
});

const poppins = Poppins({
  subsets: ["latin"],
  variable: "--font-poppins",
  weight: ["400", "500", "600"],
  display: "swap",
  preload: true,
  adjustFontFallback: true,
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600"],
  display: "swap",
  preload: false,
  adjustFontFallback: true,
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover" as const,
  themeColor: "#ffffff",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: DEFAULT_META.title,
    template: `%s | ${SITE_NAME}`,
  },
  description: DEFAULT_META.description,
  keywords: DEFAULT_META.keywords,
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  formatDetection: { email: false, address: false, telephone: false },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: DEFAULT_META.title,
    description: DEFAULT_META.description,
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: SITE_NAME,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: DEFAULT_META.title,
    description: DEFAULT_META.description,
    images: [DEFAULT_OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  alternates: {
    canonical: SITE_URL,
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const initialMarket = await getServerMarket();

  return (
    <html
      lang={initialMarket === "india" ? "en-IN" : "en"}
      data-market={initialMarket}
      className={`${inter.variable} ${poppins.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased" suppressHydrationWarning>
        <SkipToMain />
        <MarketProvider initialMarket={initialMarket}>
          <SmoothScroll>
            <JsonLd />
            <Navigation />
            <main
              id="main-content"
              className="clykur-content-justify relative z-10 min-h-screen"
            >
              {/* IntersectionObserver target: first ~20px of scroll (no scroll listener for nav background). */}
              <div
                id="nav-scroll-sentinel"
                aria-hidden
                className="pointer-events-none absolute left-0 right-0 top-0 z-0 h-5 w-full"
              />
              {children}
            </main>
            <Footer />
          </SmoothScroll>
          <ChatWidget />
        </MarketProvider>
        <ConsentBanner />
        <SiteAnalytics />
      </body>
    </html>
  );
}
