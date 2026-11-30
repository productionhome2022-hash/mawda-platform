import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

process.env.GCLOUD_PROJECT = process.env.GCLOUD_PROJECT || "demo-mawda-p02-entrypoints";
process.env.FIREBASE_PROJECT = process.env.FIREBASE_PROJECT || "demo-mawda-p02-entrypoints";

function loadCompiled() {
  const p = path.resolve(process.cwd(), "lib/index.js");
  assert.equal(fs.existsSync(p), true, "Compiled functions/lib/index.js must exist");
  return require(p);
}

describe("P02 Full Domain Lifecycle & Negative-Path Integration", () => {
  it("Scenario 1: enforces auth, owner vs non-owner vs admin, and positive amounts across room & wallet flows", () => {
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

  it("Scenario 2: enforces room lifecycle (book, duplicate-booking block, invalid transitions, cancel, expire, refund) with idempotent ledger", async () => {
    const mod = loadCompiled();
    const ledger = new Map();
    let executions = 0;

    assert.throws(
      () => mod.transitionRoomBookingState("available", "refund"),
      (e) => e && e.code === "failed-precondition"
    );

    let state = mod.transitionRoomBookingState("available", "book", 50);
    assert.equal(state, "booked");

    assert.throws(
      () => mod.transitionRoomBookingState(state, "book", 50),
      (e) => e && e.code === "failed-precondition"
    );

    const settle = async (txKey, amount) =>
      mod.executeWithIdempotency(ledger, txKey, () => {
        executions += 1;
        return { settledAmount: amount, runNumber: executions };
      });

    const [a, b] = await Promise.all([settle("room_book_tx_1", 50), settle("room_book_tx_1", 50)]);
    assert.equal(executions, 1);
    assert.equal(a.duplicate, false);
    assert.equal(b.duplicate, true);
    assert.deepEqual(b.value, { settledAmount: 50, runNumber: 1 });

    const cancelledState = mod.transitionRoomBookingState("booked", "cancel");
    assert.equal(cancelledState, "cancelled");
    assert.throws(
      () => mod.transitionRoomBookingState(cancelledState, "cancel"),
      (e) => e && e.code === "failed-precondition"
    );
    const refundedAfterCancel = mod.transitionRoomBookingState(cancelledState, "refund");
    assert.equal(refundedAfterCancel, "refunded");

    state = mod.transitionRoomBookingState("booked", "expire");
    assert.equal(state, "expired");
    state = mod.transitionRoomBookingState(state, "refund");
    assert.equal(state, "refunded");
  });

  it("Scenario 3: enforces 60s live audio limit separately from uploaded audio & 4h non-resetting temp DM / mediaSentAt rules", () => {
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
