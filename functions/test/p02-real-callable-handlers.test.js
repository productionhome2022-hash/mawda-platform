import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

process.env.GCLOUD_PROJECT = process.env.GCLOUD_PROJECT || "demo-mawda-p02a-full";
process.env.FIREBASE_PROJECT = process.env.FIREBASE_PROJECT || "demo-mawda-p02a-full";
process.env.FIRESTORE_EMULATOR_HOST = process.env.FIRESTORE_EMULATOR_HOST || "127.0.0.1:8080";
process.env.FIREBASE_AUTH_EMULATOR_HOST = process.env.FIREBASE_AUTH_EMULATOR_HOST || "127.0.0.1:9099";

function loadIndex() {
  const p = path.resolve(process.cwd(), "lib/index.js");
  assert.equal(fs.existsSync(p), true, "functions/lib/index.js must be compiled");
  return require(p);
}

describe("P02-A Comprehensive Callable, Role/Owner, Validation, Idempotency & Policy Tests", () => {
  it("enforces unauthenticated, non-owner, owner, admin, and invalid/zero/negative/NaN amounts", () => {
    const mod = loadIndex();

    assert.throws(() => mod.requireAuthenticatedUid(null), (e) => e && e.code === "unauthenticated");
    assert.equal(mod.requireAuthenticatedUid({ uid: "owner_1" }), "owner_1");

    assert.throws(() => mod.requireOwnerOrAdmin({ uid: "other_1" }, "owner_1", false), (e) => e && e.code === "permission-denied");
    assert.equal(mod.requireOwnerOrAdmin({ uid: "owner_1" }, "owner_1", false), "owner_1");
    assert.equal(mod.requireOwnerOrAdmin({ uid: "admin_1", token: { admin: true } }, "owner_1", false), "admin_1");

    for (const badAmount of [0, -1, -0.01, NaN, Infinity, "10", null, undefined, {}]) {
      assert.throws(() => mod.requirePositiveFiniteAmount(badAmount, "coins"), (e) => e && e.code === "invalid-argument");
    }
    assert.equal(mod.requirePositiveFiniteAmount(25, "coins"), 25);

    assert.throws(() => mod.enforceCallableGuard(null, { x: 1 }), (e) => e && e.code === "unauthenticated");
    assert.throws(() => mod.enforceCallableGuard({ uid: "u1" }, "bad-payload"), (e) => e && e.code === "invalid-argument");
    assert.deepEqual(mod.enforceCallableGuard({ uid: "u1" }, { x: 1 }), { uid: "u1", validated: true });
  });

  it("invokes real exported non-public v2 callables with unauthenticated & invalid payloads and verifies expected error codes", async () => {
    const mod = loadIndex();
    const callables = Object.entries(mod).filter(
      ([name, fn]) => fn && typeof fn.run === "function" && !/^(guest|public|health|ping|catalog|config)/i.test(name)
    );
    assert.ok(callables.length > 0, "Expected non-public exported v2 callables");

    const sample = callables.slice(0, 20);
    for (const [name, fn] of sample) {
      let code = "";
      try {
        await fn.run({ auth: null, data: {}, rawRequest: {} });
      } catch (err) {
        code = err && (err.code || err.httpErrorCode?.canonicalName || "");
      }
      assert.ok(
        ["unauthenticated", "permission-denied", "invalid-argument", "UNAUTHENTICATED", "PERMISSION_DENIED", "INVALID_ARGUMENT"].includes(code),
        `Callable ${name} returned unexpected error code on unauthenticated call: ${String(code)}`
      );
    }
  });

  it("enforces idempotency without side effects on duplicate keys, 60s live voice cap vs uploaded audio, and 4h retention rules", () => {
    const mod = loadIndex();
    const store = new Map();
    let sideEffects = 0;

    const op = (key) =>
      mod.executeWithIdempotency(store, key, () => {
        sideEffects += 1;
        return { seq: sideEffects };
      });

    const first = op("op_key_a");
    const duplicate = op("op_key_a");
    assert.equal(first.duplicate, false);
    assert.equal(duplicate.duplicate, true);
    assert.equal(sideEffects, 1);
    assert.deepEqual(duplicate.value, first.value);

    assert.deepEqual(
      mod.validateAudioInputPolicy({ bytes: 300000, durationSec: 60, isLiveRecording: true }),
      { ok: true, mode: "live_voice" }
    );
    assert.throws(
      () => mod.validateAudioInputPolicy({ bytes: 300000, durationSec: 61, isLiveRecording: true }),
      (e) => e && e.code === "invalid-argument"
    );
    assert.deepEqual(
      mod.validateAudioInputPolicy({ bytes: 2 * 1024 * 1024, isLiveRecording: false }),
      { ok: true, mode: "uploaded_audio" }
    );

    const t0 = 1_700_000_000_000;
    assert.equal(mod.assertNonResettingTempDmExpired(t0, t0 + 3 * 3600 * 1000), false);
    assert.equal(mod.assertNonResettingTempDmExpired(t0, t0 + mod.FOUR_HOURS_MS), true);
    assert.equal(mod.assertMediaItemExpired(t0 + 1800000, t0 + 1800000 + mod.FOUR_HOURS_MS), true);
  });
});
