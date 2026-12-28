import { cookies, headers } from "next/headers";
import {
  DEFAULT_MARKET,
  MARKET_COOKIE_NAME,
  MARKET_HEADER_NAME,
  type Market,
  parseMarketStrict,
} from "@/lib/market";

/**
 * Reads the active market on the server so SSR and client hydration agree 100%.
 * Precedence:
 * 1. Dedicated route header injected by proxy.ts (/india, /global).
 * 2. Explicit visitor choice stored in the clykur_market cookie.
 * 3. Default India market (no IP geolocation).
 */
export async function getServerMarket(): Promise<Market> {
  const headerStore = await headers();
  const fromHeader = parseMarketStrict(headerStore.get(MARKET_HEADER_NAME));
  if (fromHeader) return fromHeader;

  const cookieStore = await cookies();
  const fromCookie = parseMarketStrict(
    cookieStore.get(MARKET_COOKIE_NAME)?.value,
  );
  if (fromCookie) return fromCookie;

  return DEFAULT_MARKET;
}
