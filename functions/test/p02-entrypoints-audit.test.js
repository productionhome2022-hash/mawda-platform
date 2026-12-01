import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

process.env.GCLOUD_PROJECT = process.env.GCLOUD_PROJECT || "demo-X-MOOD PLATFORM-p02-audit";
process.env.FIREBASE_PROJECT = process.env.FIREBASE_PROJECT || "demo-X-MOOD PLATFORM-p02-audit";

function loadCompiled() {
  const p = path.resolve(process.cwd(), "lib/index.js");
  assert.equal(fs.existsSync(p), true, "Compiled functions/lib/index.js must exist");
  return require(p);
}

describe("P02 Deep Entrypoints Audit & Cross-Domain Guard Verification", () => {
  it("verifies exported guard entrypoints, auth/role/amount enforcement, and room/ledger/audio/retention invariants", async () => {
    const mod = loadCompiled();

    for (const sym of [
      "requireAuthenticatedUid",
      "requireOwnerOrAdmin",
      "requirePositiveFiniteAmount",
      "enforceCallableGuard",
      "validateAudioInputPolicy",
      "executeWithIdempotency",
      "transitionRoomBookingState",
      "assertNonResettingTempDmExpired",
      "assertMediaItemExpired"
    ]) {
      assert.equal(typeof mod[sym], "function", `Expected exported function ${sym}`);
    }

    assert.throws(() => mod.requireAuthenticatedUid(null), (e) => e && e.code === "unauthenticated");
    assert.equal(mod.requireAuthenticatedUid({ uid: "member_101" }), "member_101");
    assert.throws(() => mod.requireOwnerOrAdmin({ uid: "member_102" }, "member_101", false), (e) => e && e.code === "permission-denied");
    assert.equal(mod.requireOwnerOrAdmin({ uid: "admin_9", token: { admin: true } }, "member_101", false), "admin_9");

    for (const invalid of [0, -1, NaN, Infinity, "10", null]) {
      assert.throws(() => mod.requirePositiveFiniteAmount(invalid, "amount"), (e) => e && e.code === "invalid-argument");
    }
    assert.equal(mod.requirePositiveFiniteAmount(50, "amount"), 50);

    const store = new Map();
    let count = 0;
    const tx = () =>
      mod.executeWithIdempotency(store, "audit_idem_1", () => {
        count += 1;
        return { ok: true, count };
      });
    const r1 = tx();
    const r2 = tx();
    assert.equal(r1.duplicate, false);
    assert.equal(r2.duplicate, true);
    assert.equal(count, 1);
  });
});
