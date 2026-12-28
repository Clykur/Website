import assert from "node:assert/strict";
import {
  MARKET_COVERED_MIN_HOLD_MS,
  MARKET_HERO_SETTLE_DURATION_MS,
  MARKET_INDICATOR_DURATION_MS,
  MARKET_INTRO_HOLD_MS,
  MARKET_INTRO_OUT_MS,
  MARKET_SCRIBBLE_IN_MS,
  MARKET_SCRIBBLE_OUT_MS,
  computeRevealRadius,
  easeInOutSine,
  sampleOvalSweep,
} from "../lib/market-transition";

let passed = 0;
function test(name: string, fn: () => void) {
  fn();
  passed += 1;
  console.log(`PASS ${name}`);
}

test("timing constants deliver smooth free-flowing pacing", () => {
  assert.equal(MARKET_INDICATOR_DURATION_MS, 220);
  assert.equal(MARKET_SCRIBBLE_IN_MS, 950);
  assert.equal(MARKET_COVERED_MIN_HOLD_MS, 850);
  assert.equal(MARKET_SCRIBBLE_OUT_MS, 900);
  assert.equal(MARKET_INTRO_HOLD_MS, 320);
  assert.equal(MARKET_INTRO_OUT_MS, 1100);
  assert.equal(MARKET_HERO_SETTLE_DURATION_MS, 480);
});

test("easeInOutSine starts, centers, and ends smoothly", () => {
  assert.equal(easeInOutSine(0), 0);
  assert.ok(Math.abs(easeInOutSine(0.5) - 0.5) < 1e-6);
  assert.ok(Math.abs(easeInOutSine(1) - 1) < 1e-6);
  assert.ok(easeInOutSine(0.25) < 0.25 && easeInOutSine(0.75) > 0.75);
});

test("oval sweep starts at exact desktop navbar button and expands smoothly", () => {
  const origin = {
    x: 1180,
    y: 40,
    vw: 1440,
    vh: 900,
    maxRadius: computeRevealRadius(1180, 40, 1440, 900),
  };
  const samples = sampleOvalSweep(origin, 160);
  assert.equal(samples.length, 161);
  assert.ok(Math.abs(samples[0].x - 1180) < 0.5);
  assert.ok(Math.abs(samples[0].y - 40) < 0.5);
  assert.ok(samples[samples.length - 1].width > samples[0].width * 2);
});

test("oval sweep works cleanly from footer and mobile origins", () => {
  const footer = sampleOvalSweep({
    x: 140,
    y: 780,
    vw: 1440,
    vh: 900,
    maxRadius: computeRevealRadius(140, 780, 1440, 900),
  });
  assert.ok(Math.abs(footer[0].x - 140) < 0.5);
  assert.ok(Math.abs(footer[0].y - 780) < 0.5);

  const mobile = sampleOvalSweep({
    x: 195,
    y: 110,
    vw: 390,
    vh: 844,
    maxRadius: computeRevealRadius(195, 110, 390, 844),
  });
  assert.ok(Math.abs(mobile[0].x - 195) < 0.5);
  assert.ok(Math.abs(mobile[0].y - 110) < 0.5);
});

console.log(`\nALL ${passed} MARKET TRANSITION TESTS PASSED`);
