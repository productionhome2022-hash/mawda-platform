import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

process.env.GCLOUD_PROJECT = process.env.GCLOUD_PROJECT || "demo-mawda-p02-multi";
process.env.FIREBASE_PROJECT = process.env.FIREBASE_PROJECT || "demo-mawda-p02-multi";

function loadCompiled() {
  const p = path.resolve(process.cwd(), "lib/index.js");
  assert.equal(fs.existsSync(p), true, "Compiled functions/lib/index.js must exist");
  return require(p);
}

describe("P02 Multi-Scenario Cross-Feature Integration (Auth/Owner/Admin, Rooms/Wallet, Media/Voice, Retention & Idempotency)", () => {
  it("Scenario 1: enforces auth, owner vs non-owner vs admin, and positive amounts across room & wallet flows", () => {
    const mod = loadCompiled();

    assert.throws(() => mod.enforceCallableGuard(null, { roomId: "r_10" }), (e) => e && e.code === "unauthenticated");
    assert.throws(() => mod.requireOwnerOrAdmin({ uid: "intruder" }, "room_owner", false), (e) => e && e.code === "permission-denied");
    assert.equal(mod.requireOwnerOrAdmin({ uid: "room_owner" }, "room_owner", false), "room_owner");
    assert.equal(mod.requireOwnerOrAdmin({ uid: "mod_1", token: { admin: true } }, "room_owner", false), "mod_1");

    for (const bad of [0, -5, NaN, Infinity, "25", null]) {
      assert.throws(() => mod.requirePositiveFiniteAmount(bad, "coins"), (e) => e && e.code === "invalid-argument");
    }
    assert.equal(mod.requirePositiveFiniteAmount(15, "coins"), 15);
  });

  it("Scenario 2: enforces idempotent settlement under repeated/concurrent-like keys without side-effect duplication", async () => {
    const mod = loadCompiled();
    const ledger = new Map();
    let executions = 0;

    const settle = async (txKey, amount) =>
      mod.executeWithIdempotency(ledger, txKey, () => {
        executions += 1;
        return { settledAmount: amount, runNumber: executions };
      });

    const [a, b] = await Promise.all([settle("tx_multi_99", 30), settle("tx_multi_99", 30)]);
    assert.equal(executions, 1);
    assert.deepEqual(a.value, { settledAmount: 30, runNumber: 1 });
    assert.deepEqual(b.value, { settledAmount: 30, runNumber: 1 });
    assert.equal(b.duplicate, true);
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
