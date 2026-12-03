const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const source = fs.readFileSync(path.join(__dirname, "../src/biometric-lifecycle.ts"), "utf8");
const barrel = fs.readFileSync(path.join(__dirname, "../src/index.ts"), "utf8");
const start = source.indexOf("export const completeBiometricVerificationCycle = onCall(async request => {");
const end = source.indexOf("\n\nexport const cleanupDecidedBiometricEvidence", start);
const callable = source.slice(start, end);

test("biometric reward callable remains exported and closed pending Super Owner manual review", () => {
  assert.notEqual(start, -1, "biometric reward callable must remain present in its domain module");
  assert.notEqual(end, -1, "biometric reward callable boundary must remain identifiable");
  assert.match(barrel, /completeBiometricVerificationCycle/);
  assert.match(callable, /failed-precondition/);
  assert.match(callable, /اكتمال المراجعة اليدوية الخادمية بواسطة Super Owner/);
  assert.doesNotMatch(callable, /runTransaction|walletLedger|rewardCoins|transaction\.update|transaction\.create/);
});

test("client booleans and attempt IDs cannot bypass the Super Owner manual-review gate", () => {
  assert.doesNotMatch(callable, /localAuthenticationSucceeded|clientAttemptId|local_os_biometric_prompt/);
});
}
