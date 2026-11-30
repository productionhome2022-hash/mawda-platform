import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

process.env.GCLOUD_PROJECT = process.env.GCLOUD_PROJECT || "demo-mawda-p02-e2e";
process.env.FIREBASE_PROJECT = process.env.FIREBASE_PROJECT || "demo-mawda-p02-e2e";
process.env.FIRESTORE_EMULATOR_HOST = process.env.FIRESTORE_EMULATOR_HOST || "127.0.0.1:8080";
process.env.FIREBASE_AUTH_EMULATOR_HOST = process.env.FIREBASE_AUTH_EMULATOR_HOST || "127.0.0.1:9099";

function loadCompiled() {
  const p = path.resolve(process.cwd(), "lib/index.js");
  assert.equal(fs.existsSync(p), true, "Compiled functions/lib/index.js must exist");
  return require(p);
}

describe("P02 Cross-Feature Workflow Integration (Auth, Rooms/Wallet, Media/Voice, Retention & Idempotency)", () => {
  it("runs connected room/wallet guard + idempotent settlement + audio/retention policy checks against compiled exports", () => {
    const mod = loadCompiled();

    // 1. Auth & payload validation on room/wallet action
    assert.throws(
      () => mod.enforceCallableGuard(null, { roomId: "room_vip_1", amount: 20 }),
      (e) => e && e.code === "unauthenticated"
    );
    const actor = mod.enforceCallableGuard({ uid: "member_42" }, { roomId: "room_vip_1", amount: 20 });
    assert.equal(actor.uid, "member_42");
    assert.equal(actor.validated, true);

    // 2. Positive amount & idempotent ledger application
    const amount = mod.requirePositiveFiniteAmount(20, "coins");
    assert.equal(amount, 20);
    const store = new Map();
    let applied = 0;
    const tx1 = mod.executeWithIdempotency(store, "booking_tx_42", () => {
      applied += 1;
      return { roomId: "room_vip_1", debited: amount };
    });
    const tx2 = mod.executeWithIdempotency(store, "booking_tx_42", () => {
      applied += 1;
      return { roomId: "room_vip_1", debited: 999 };
    });
    assert.equal(tx1.duplicate, false);
    assert.equal(tx2.duplicate, true);
    assert.equal(applied, 1);
    assert.deepEqual(tx2.value, { roomId: "room_vip_1", debited: 20 });

    // 3. 60s live voice cap vs uploaded audio + 4h non-resetting temp DM & mediaSentAt expiry
    assert.deepEqual(
      mod.validateAudioInputPolicy({ bytes: 200000, durationSec: 60, isLiveRecording: true }),
      { ok: true, mode: "live_voice" }
    );
    assert.throws(
      () => mod.validateAudioInputPolicy({ bytes: 200000, durationSec: 61, isLiveRecording: true }),
      (e) => e && e.code === "invalid-argument"
    );
    assert.deepEqual(
      mod.validateAudioInputPolicy({ bytes: 4 * 1024 * 1024, isLiveRecording: false }),
      { ok: true, mode: "uploaded_audio" }
    );

    const tFirstMsg = 1_700_000_000_000;
    assert.equal(mod.assertNonResettingTempDmExpired(tFirstMsg, tFirstMsg + 3 * 3600 * 1000), false);
    assert.equal(mod.assertNonResettingTempDmExpired(tFirstMsg, tFirstMsg + mod.FOUR_HOURS_MS), true);
    assert.equal(mod.assertMediaItemExpired(tFirstMsg + 3600 * 1000, tFirstMsg + 3600 * 1000 + mod.FOUR_HOURS_MS), true);
  });
});
