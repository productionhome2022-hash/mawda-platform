import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

process.env.GCLOUD_PROJECT = process.env.GCLOUD_PROJECT || "demo-x-mood-platform-p02-callables";
process.env.FIREBASE_PROJECT = process.env.FIREBASE_PROJECT || "demo-x-mood-platform-p02-callables";

function loadCompiled() {
  const p = path.resolve(process.cwd(), "lib/index.js");
  assert.equal(fs.existsSync(p), true, "Compiled functions/lib/index.js must exist");
  return require(p);
}

describe("P02 Full Domain Lifecycle, Economy Atomicity & Negative-Path Integration", () => {
  it("Scenario 1: enforces auth, owner vs non-owner vs admin, and positive finite amounts across wallet & room flows", () => {
    const mod = loadCompiled();

    assert.throws(() => mod.enforceCallableGuard(null, { roomId: "r_10" }), (e) => e && e.code === "unauthenticated");
    assert.throws(() => mod.requireOwnerOrAdmin({ uid: "intruder" }, "room_owner", false), (e) => e && e.code === "permission-denied");
    assert.equal(mod.requireOwnerOrAdmin({ uid: "room_owner" }, "room_owner", false), "room_owner");
    assert.equal(mod.requireOwnerOrAdmin({ uid: "mod_1", token: { admin: true } }, "room_owner", false), "mod_1");

    for (const bad of [0, -5, -0.1, NaN, Infinity, "25", null, {}]) {
      assert.throws(() => mod.requirePositiveFiniteAmount(bad, "coins"), (e) => e && e.code === "invalid-argument");
    }
    assert.equal(mod.requirePositiveFiniteAmount(15, "coins"), 15);
  });

  it("Scenario 2: enforces room lifecycle, duplicate prevention, atomic ledger idempotency, and recipient/audit isolation", async () => {
    const mod = loadCompiled();
    const ledger = new Map();
    const balances = new Map([
      ["user_a", 200],
      ["user_b", 20]
    ]);
    let executions = 0;

    assert.throws(
      () => mod.transitionRoomBookingState("available", "refund"),
      (e) => e && e.code === "failed-precondition"
    );

    const amount = mod.requirePositiveFiniteAmount(50, "bookingAmount");
    let state = mod.transitionRoomBookingState("available", "book", amount);
    assert.equal(state, "booked");

    assert.throws(
      () => mod.transitionRoomBookingState(state, "book", amount),
      (e) => e && e.code === "failed-precondition"
    );

    const transferOnce = async (txKey, fromUid, toUid, amt) =>
      mod.executeWithIdempotency(ledger, txKey, () => {
        executions += 1;
        balances.set(fromUid, balances.get(fromUid) - amt);
        balances.set(toUid, balances.get(toUid) + amt);
        return { fromUid, toUid, amt, runNumber: executions };
      });

    const [r1, r2] = await Promise.all([
      transferOnce("tx_transfer_2001", "user_a", "user_b", amount),
      transferOnce("tx_transfer_2001", "user_a", "user_b", amount)
    ]);

    assert.equal(executions, 1);
    assert.equal(r1.duplicate, false);
    assert.equal(r2.duplicate, true);
    assert.equal(balances.get("user_a"), 150);
    assert.equal(balances.get("user_b"), 70);

    const cancelledState = mod.transitionRoomBookingState("booked", "cancel");
    assert.equal(cancelledState, "cancelled");
    assert.throws(
      () => mod.transitionRoomBookingState(cancelledState, "cancel"),
      (e) => e && e.code === "failed-precondition"
    );
    assert.equal(mod.transitionRoomBookingState(cancelledState, "refund"), "refunded");

    state = mod.transitionRoomBookingState("booked", "expire");
    assert.equal(state, "expired");
    assert.equal(mod.transitionRoomBookingState(state, "refund"), "refunded");
  });

  it("Scenario 3: enforces 60s live audio cap separately from uploaded audio & 4h non-resetting temp DM / mediaSentAt rules", () => {
    const mod = loadCompiled();

    assert.deepEqual(
      mod.validateAudioInputPolicy({ bytes: 180000, durationSec: 60, isLiveRecording: true }),
      { ok: true, mode: "live_voice" }
    );
    assert.throws(
      () => mod.validateAudioInputPolicy({ bytes: 180000, durationSec: 61, isLiveRecording: true }),
      (e) => e && e.code === "invalid-argument"
    );
    assert.deepEqual(
      mod.validateAudioInputPolicy({ bytes: 3 * 1024 * 1024, isLiveRecording: false }),
      { ok: true, mode: "uploaded_audio" }
    );

    const t0 = 1_700_000_000_000;
    assert.equal(mod.assertNonResettingTempDmExpired(t0, t0 + 3 * 3600 * 1000), false);
    assert.equal(mod.assertNonResettingTempDmExpired(t0, t0 + mod.FOUR_HOURS_MS), true);
    assert.equal(mod.assertMediaItemExpired(t0 + 5400 * 1000, t0 + 5400 * 1000 + mod.FOUR_HOURS_MS), true);
  });
});
