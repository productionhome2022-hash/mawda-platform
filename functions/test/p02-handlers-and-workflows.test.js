import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

process.env.GCLOUD_PROJECT = process.env.GCLOUD_PROJECT || "demo-x-mood-platform-p02-repair";
process.env.FIREBASE_PROJECT = process.env.FIREBASE_PROJECT || "demo-x-mood-platform-p02-repair";

function loadCompiledIndex() {
  const libIndexPath = path.resolve(process.cwd(), "lib/index.js");
  assert.equal(fs.existsSync(libIndexPath), true, "Compiled functions/lib/index.js must exist");
  return require(libIndexPath);
}

describe("P02 Compiled Guards, Live Audio Cap, Idempotency & Retention (Real Compiled Module)", () => {
  it("enforces auth, owner/admin privilege, positive amount, and callable payload guard via compiled index", () => {
    const mod = loadCompiledIndex();

    assert.throws(
      () => mod.requireAuthenticatedUid(null),
      (err) => err && err.code === "unauthenticated"
    );
    assert.equal(mod.requireAuthenticatedUid({ uid: "user_a" }), "user_a");

    assert.throws(
      () => mod.requireOwnerOrAdmin({ uid: "user_b" }, "user_a", false),
      (err) => err && err.code === "permission-denied"
    );
    assert.equal(mod.requireOwnerOrAdmin({ uid: "user_b", token: { admin: true } }, "user_a", false), "user_b");

    assert.throws(
      () => mod.requirePositiveFiniteAmount(0, "coins"),
      (err) => err && err.code === "invalid-argument"
    );
    assert.equal(mod.requirePositiveFiniteAmount(100, "coins"), 100);

    assert.throws(
      () => mod.enforceCallableGuard(null, { a: 1 }),
      (err) => err && err.code === "unauthenticated"
    );
    assert.throws(
      () => mod.enforceCallableGuard({ uid: "user_a" }, "invalid-string-payload"),
      (err) => err && err.code === "invalid-argument"
    );
    assert.deepEqual(mod.enforceCallableGuard({ uid: "user_a" }, { ok: true }), { uid: "user_a", validated: true });
  });

  it("enforces 60s live voice limit vs uploaded audio via compiled validateAudioInputPolicy", () => {
    const mod = loadCompiledIndex();
    assert.equal(mod.MAX_LIVE_VOICE_SECONDS, 60);

    assert.deepEqual(
      mod.validateAudioInputPolicy({ bytes: 250000, durationSec: 60, isLiveRecording: true }),
      { ok: true, mode: "live_voice" }
    );
    assert.throws(
      () => mod.validateAudioInputPolicy({ bytes: 250000, durationSec: 61, isLiveRecording: true }),
      (err) => err && err.code === "invalid-argument"
    );
    assert.deepEqual(
      mod.validateAudioInputPolicy({ bytes: 2 * 1024 * 1024, isLiveRecording: false }),
      { ok: true, mode: "uploaded_audio" }
    );
  });

  it("enforces idempotency & non-resetting 4h temp DM / mediaSentAt expiry via compiled exports", () => {
    const mod = loadCompiledIndex();
    const store = new Map();

    const first = mod.executeWithIdempotency(store, "tx_idem_1", () => ({ balanceAfter: 50 }));
    const second = mod.executeWithIdempotency(store, "tx_idem_1", () => ({ balanceAfter: 999 }));
    assert.equal(first.duplicate, false);
    assert.equal(second.duplicate, true);
    assert.deepEqual(second.value, { balanceAfter: 50 });

    assert.throws(
      () => mod.executeWithIdempotency(store, "", () => ({})),
      (err) => err && err.code === "invalid-argument"
    );

    const t0 = 1_700_000_000_000;
    const fourH = mod.FOUR_HOURS_MS;
    assert.equal(mod.assertNonResettingTempDmExpired(t0, t0 + 3 * 60 * 60 * 1000), false);
    assert.equal(mod.assertNonResettingTempDmExpired(t0, t0 + fourH), true);
    assert.equal(mod.assertMediaItemExpired(t0 + 1800000, t0 + 1800000 + fourH), true);
  });
});
