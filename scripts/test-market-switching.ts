import assert from "node:assert/strict";
import {
  DEFAULT_MARKET,
  MARKET_CONFIG,
  buildMarketCookieString,
  filterMarketQueryParams,
  getEquivalentMarketPath,
  marketForDedicatedPath,
  normalizeMarket,
  parseMarketStrict,
  readMarketCookieValue,
} from "../lib/market";

let passed = 0;
function test(name: string, fn: () => void) {
  fn();
  passed += 1;
  console.log(`PASS ${name}`);
}

test("default market is India with INR currency", () => {
  assert.equal(DEFAULT_MARKET, "india");
  assert.equal(MARKET_CONFIG.india.currency, "INR");
  assert.equal(MARKET_CONFIG.global.currency, "USD");
});

test("normalizeMarket defaults safely to India for missing/invalid values", () => {
  assert.equal(normalizeMarket(null), "india");
  assert.equal(normalizeMarket(""), "india");
  assert.equal(normalizeMarket("mars"), "india");
  assert.equal(normalizeMarket("GLOBAL"), "global");
  assert.equal(normalizeMarket("india"), "india");
});

test("parseMarketStrict returns null for invalid cookie values", () => {
  assert.equal(parseMarketStrict("unknown"), null);
  assert.equal(parseMarketStrict("india"), "india");
  assert.equal(parseMarketStrict("global"), "global");
});

test("cookie string persists for 1 year with SameSite=Lax and Secure on HTTPS", () => {
  const cookie = buildMarketCookieString("global", true);
  assert.match(cookie, /^clykur_market=global;/);
  assert.match(cookie, /Max-Age=31536000/);
  assert.match(cookie, /Path=\//);
  assert.match(cookie, /SameSite=Lax/);
  assert.match(cookie, /Secure/);
  assert.equal(
    readMarketCookieValue(`other=1; ${cookie.split(";")[0]}; foo=bar`),
    "global",
  );
});

test("dedicated route detection identifies /india and /global only", () => {
  assert.equal(marketForDedicatedPath("/india"), "india");
  assert.equal(marketForDedicatedPath("/india/"), "india");
  assert.equal(marketForDedicatedPath("/global"), "global");
  assert.equal(marketForDedicatedPath("/services"), null);
});

test("route mapping switches dedicated pages and preserves shared equivalent pages", () => {
  assert.deepEqual(getEquivalentMarketPath("/india", "global"), {
    path: "/global",
    isSameRoute: false,
  });
  assert.deepEqual(getEquivalentMarketPath("/global", "india"), {
    path: "/india",
    isSameRoute: false,
  });
  assert.deepEqual(
    getEquivalentMarketPath("/product-development-company-india", "global"),
    { path: "/global", isSameRoute: false },
  );
  for (const shared of [
    "/",
    "/services",
    "/services/web-development",
    "/about",
    "/contact",
    "/work",
    "/blog/mvp-development-cost-2026",
    "/industries/saas",
  ]) {
    assert.deepEqual(getEquivalentMarketPath(shared, "global"), {
      path: shared,
      isSameRoute: true,
    });
    assert.deepEqual(getEquivalentMarketPath(shared, "india"), {
      path: shared,
      isSameRoute: true,
    });
  }
});

test("unknown/unmapped routes fall back to market landing page instead of 404", () => {
  assert.deepEqual(getEquivalentMarketPath("/nonexistent-page", "global"), {
    path: "/global",
    isSameRoute: false,
  });
  assert.deepEqual(getEquivalentMarketPath("/nonexistent-page", "india"), {
    path: "/",
    isSameRoute: false,
  });
});

test("filterMarketQueryParams preserves campaign params and strips market-specific ones", () => {
  assert.equal(
    filterMarketQueryParams(
      "?utm_source=linkedin&budget_band=Under&currency=INR&utm_campaign=launch",
    ),
    "?utm_source=linkedin&utm_campaign=launch",
  );
  assert.equal(filterMarketQueryParams("?market=india&currency=INR"), "");
});

console.log(`\nALL ${passed} MARKET SWITCHING TESTS PASSED`);
