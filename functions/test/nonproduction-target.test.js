const test = require("node:test");
const assert = require("node:assert/strict");
const { isExplicitNonProductionTarget } = require("../lib/nonproduction-target");

const markers = ["test", "staging", "dev", "demo", "nonprod", "sandbox", "qa"];

test("accepts explicitly marked non-production names, including nonprod and nonproduction", () => {
  assert.equal(isExplicitNonProductionTarget("X-MOOD PLATFORM-nonprod-test", markers), true);
  assert.equal(isExplicitNonProductionTarget("X-MOOD PLATFORM-nonproduction-test", markers), true);
  assert.equal(isExplicitNonProductionTarget("X-MOOD PLATFORM-dev-eu", markers), true);
  assert.equal(isExplicitNonProductionTarget("X-MOOD PLATFORM-STAGING-1", markers), true);
});

test("rejects production-like names even when they also contain a test marker", () => {
  assert.equal(isExplicitNonProductionTarget("X-MOOD PLATFORM-prod-test", markers), false);
  assert.equal(isExplicitNonProductionTarget("X-MOOD PLATFORM-production-sandbox", markers), false);
  assert.equal(isExplicitNonProductionTarget("X-MOOD PLATFORM-test-production", markers), false);
});

test("rejects missing, blank, whitespace-padded and unmarked names", () => {
  assert.equal(isExplicitNonProductionTarget(undefined, markers), false);
  assert.equal(isExplicitNonProductionTarget("", markers), false);
  assert.equal(isExplicitNonProductionTarget(" X-MOOD PLATFORM-dev ", markers), false);
  assert.equal(isExplicitNonProductionTarget("X-MOOD PLATFORM-europe", markers), false);
});
