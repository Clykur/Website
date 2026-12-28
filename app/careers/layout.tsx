import { buildPageMetadata } from "@/lib/seo/metadata";

export const metadata = buildPageMetadata({
  title: "Careers",
  description:
    "Current staffing status at CLYKUR. One-person, founder-led Indian sole proprietorship with no open positions right now.",
  path: "/careers",
});

export default function CareersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
