import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

process.env.GCLOUD_PROJECT = process.env.GCLOUD_PROJECT || "demo-x-mood-platform-p02-full";
process.env.FIREBASE_PROJECT = process.env.FIREBASE_PROJECT || "demo-x-mood-platform-p02-full";

function loadIndex() {
  const p = path.resolve(process.cwd(), "lib/index.js");
  assert.equal(fs.existsSync(p), true, "functions/lib/index.js must be compiled");
  return require(p);
}

describe("P02 Cross-Feature End-to-End Guard, Media, Retention & Ledger Integration", () => {
  it("enforces auth, ownership/admin, payload, and positive amount across account/wallet flows", () => {
    const mod = loadIndex();
    assert.throws(() => mod.enforceCallableGuard(null, { roomId: "r1" }), (e) => e && e.code === "unauthenticated");
    assert.throws(() => mod.enforceCallableGuard({ uid: "u1" }, "bad-payload"), (e) => e && e.code === "invalid-argument");
    assert.deepEqual(mod.enforceCallableGuard({ uid: "u1" }, { roomId: "r1" }), { uid: "u1", validated: true });

    assert.throws(() => mod.requireOwnerOrAdmin({ uid: "u2" }, "u1", false), (e) => e && e.code === "permission-denied");
    assert.equal(mod.requireOwnerOrAdmin({ uid: "u2", token: { role: "owner" } }, "u1", false), "u2");

    assert.throws(() => mod.requirePositiveFiniteAmount(0, "bookingAmount"), (e) => e && e.code === "invalid-argument");
    assert.equal(mod.requirePositiveFiniteAmount(25, "bookingAmount"), 25);
  });

  it("enforces 60s live audio limit separately from uploaded audio & validates retention windows", () => {
    const mod = loadIndex();
    assert.deepEqual(
      mod.validateAudioInputPolicy({ bytes: 400000, durationSec: 60, isLiveRecording: true }),
      { ok: true, mode: "live_voice" }
    );
    assert.throws(
      () => mod.validateAudioInputPolicy({ bytes: 400000, durationSec: 61, isLiveRecording: true }),
      (e) => e && e.code === "invalid-argument"
    );
    assert.deepEqual(
      mod.validateAudioInputPolicy({ bytes: 3 * 1024 * 1024, isLiveRecording: false }),
      { ok: true, mode: "uploaded_audio" }
    );

    const baseMs = 1_700_000_000_000;
    assert.equal(mod.assertNonResettingTempDmExpired(baseMs, baseMs + 3.5 * 3600 * 1000), false);
    assert.equal(mod.assertNonResettingTempDmExpired(baseMs, baseMs + mod.FOUR_HOURS_MS), true);
    assert.equal(mod.assertMediaItemExpired(baseMs + 7200 * 1000, baseMs + 7200 * 1000 + mod.FOUR_HOURS_MS), true);
  });

  it("enforces idempotent ledger execution without duplicate side effects", () => {
    const mod = loadIndex();
    const ledger = new Map();
    let sideEffectCount = 0;

    const runTx = (key, delta) =>
      mod.executeWithIdempotency(ledger, key, () => {
        sideEffectCount += 1;
        return { delta, appliedSeq: sideEffectCount };
      });

    const r1 = runTx("idem_room_booking_1", 10);
    const r2 = runTx("idem_room_booking_1", 10);
    assert.equal(r1.duplicate, false);
    assert.equal(r2.duplicate, true);
    assert.equal(sideEffectCount, 1);
    assert.deepEqual(r2.value, r1.value);
  });
});
