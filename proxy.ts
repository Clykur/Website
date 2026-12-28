import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { API_MAX_BODY_BYTES } from "@/lib/security/api-request-limits";
import {
  DEFAULT_MARKET,
  MARKET_COOKIE_MAX_AGE_SECONDS,
  MARKET_COOKIE_NAME,
  MARKET_HEADER_NAME,
  marketForDedicatedPath,
  parseMarketStrict,
} from "@/lib/market";

const HEAVY_API_PREFIXES = ["/api/chat", "/api/contact"];

function oversizedBody(req: NextRequest): boolean {
  if (req.method === "GET" || req.method === "HEAD") return false;
  const raw = req.headers.get("content-length");
  if (!raw) return false;
  const n = Number.parseInt(raw, 10);
  return Number.isFinite(n) && n > API_MAX_BODY_BYTES;
}

/** Next.js 16 proxy convention (replaces deprecated middleware.ts). */
export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;

  if (pathname.startsWith("/api/")) {
    if (
      HEAVY_API_PREFIXES.some(
        (p) => pathname === p || pathname.startsWith(`${p}/`),
      )
    ) {
      if (oversizedBody(req)) {
        return NextResponse.json(
          { message: "Payload too large" },
          { status: 413 },
        );
      }
    }
    return NextResponse.next();
  }

  // Dedicated regional URLs (/india, /global) set active market for SSR + persist cookie.
  const dedicated = marketForDedicatedPath(pathname);
  const existingCookie = parseMarketStrict(
    req.cookies.get(MARKET_COOKIE_NAME)?.value,
  );
  const activeMarket = dedicated ?? existingCookie ?? DEFAULT_MARKET;

  const requestHeaders = new Headers(req.headers);
  requestHeaders.set(MARKET_HEADER_NAME, activeMarket);

  const res = NextResponse.next({
    request: { headers: requestHeaders },
  });

  if (dedicated && existingCookie !== dedicated) {
    res.cookies.set(MARKET_COOKIE_NAME, dedicated, {
      maxAge: MARKET_COOKIE_MAX_AGE_SECONDS,
      path: "/",
      sameSite: "lax",
      secure: req.nextUrl.protocol === "https:",
    });
  }

  return res;
}

export const config = {
  matcher: [
    "/api/:path*",
    "/((?!_next/static|_next/image|monitoring|favicon.ico|.*\\.(?:png|jpg|jpeg|webp|svg|ico|woff2?|otf|txt|xml|json|webmanifest)).*)",
  ],
};
