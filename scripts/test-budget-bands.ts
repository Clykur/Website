import assert from "node:assert/strict";
import {
  BUDGET_BANDS_BY_CURRENCY,
  formatBudgetSummary,
  isValidBudgetBandForCurrency,
} from "../lib/contact/budget-bands";

let passed = 0;
function test(name: string, fn: () => void) {
  fn();
  passed += 1;
  console.log(`PASS ${name}`);
}

test("INR bands match exact approved qualification ranges", () => {
  assert.deepEqual(BUDGET_BANDS_BY_CURRENCY.INR, [
    "Under ₹1 lakh",
    "₹1–5 lakh",
    "₹5–15 lakh",
    "₹15–30 lakh",
    "Above ₹30 lakh",
    "Not sure yet",
  ]);
});

test("USD bands match exact approved qualification ranges", () => {
  assert.deepEqual(BUDGET_BANDS_BY_CURRENCY.USD, [
    "Under $2,500",
    "$2,500–$5,000",
    "$5,000–$10,000",
    "$10,000–$25,000",
    "$25,000–$50,000",
    "Above $50,000",
    "Not sure yet",
  ]);
});

test("cross-currency mismatches are rejected", () => {
  assert.equal(isValidBudgetBandForCurrency("INR", "₹5–15 lakh"), true);
  assert.equal(isValidBudgetBandForCurrency("USD", "₹5–15 lakh"), false);
  assert.equal(isValidBudgetBandForCurrency("USD", "$10,000–$25,000"), true);
  assert.equal(isValidBudgetBandForCurrency("INR", "$10,000–$25,000"), false);
  assert.equal(isValidBudgetBandForCurrency("INR", "Under $10k"), false);
});

test("formatBudgetSummary handles INR, USD, and empty bands", () => {
  assert.equal(formatBudgetSummary("INR", "₹1–5 lakh"), "INR: ₹1–5 lakh");
  assert.equal(formatBudgetSummary("USD", "$5,000–$10,000"), "USD: $5,000–$10,000");
  assert.equal(formatBudgetSummary("INR", ""), null);
  assert.equal(formatBudgetSummary(undefined, undefined), null);
});

console.log(`\nALL ${passed} BUDGET BAND TESTS PASSED`);
