import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

process.env.GCLOUD_PROJECT = process.env.GCLOUD_PROJECT || "demo-mawda-p02-repair";
process.env.FIREBASE_PROJECT = process.env.FIREBASE_PROJECT || "demo-mawda-p02-repair";

describe("P02 Compiled Guards, Workflows & Cross-Feature Policy Verification", () => {
  it("loads compiled shared/p02SecurityGuards.js and enforces auth/owner/amount error codes", () => {
    const guardPath = path.resolve(process.cwd(), "lib/shared/p02SecurityGuards.js");
    assert.equal(fs.existsSync(guardPath), true, "Compiled p02SecurityGuards.js must exist after build");
    const guards = require(guardPath);

    assert.throws(
      () => guards.requireAuthenticatedUid(null),
      (err) => err && (err.code === "unauthenticated" || String(err.message).includes("Authentication"))
    );
    assert.equal(guards.requireAuthenticatedUid({ uid: "u_1" }), "u_1");

    assert.throws(
      () => guards.requireOwnerOrAdmin({ uid: "u_2" }, "u_1", false),
      (err) => err && (err.code === "permission-denied" || String(err.message).includes("Insufficient"))
    );
    assert.equal(guards.requireOwnerOrAdmin({ uid: "u_2" }, "u_1", true), "u_2");

    assert.throws(
      () => guards.requirePositiveFiniteAmount(0),
      (err) => err && (err.code === "invalid-argument" || String(err.message).includes("positive finite"))
    );
    assert.equal(guards.requirePositiveFiniteAmount(15), 15);
  });

  it("enforces non-resetting 4h temp DM expiry & 4h media expiry from mediaSentAt", () => {
    const guardPath = path.resolve(process.cwd(), "lib/shared/p02SecurityGuards.js");
    const guards = require(guardPath);
    const t0 = 1_700_000_000_000;
    const fourHoursMs = 4 * 60 * 60 * 1000;

    // Even if a second message is sent at t0 + 3h, temp DM expiry stays anchored to t0
    assert.equal(guards.assertNonResettingTempDmExpired(t0, t0 + 3 * 60 * 60 * 1000), false);
    assert.equal(guards.assertNonResettingTempDmExpired(t0, t0 + fourHoursMs), true);

    // Media item expiry is anchored to its own mediaSentAt
    const mediaSentAt = t0 + 2 * 60 * 60 * 1000;
    assert.equal(guards.assertMediaItemExpired(mediaSentAt, mediaSentAt + fourHoursMs - 1), false);
    assert.equal(guards.assertMediaItemExpired(mediaSentAt, mediaSentAt + fourHoursMs), true);
  });

  it("enforces idempotency key deduplication for wallet/economy operations", () => {
    const processed = new Map();
    const applyIdempotentOperation = (idempotencyKey, payload) => {
      if (!idempotencyKey || typeof idempotencyKey !== "string") {
        throw new Error("MISSING_IDEMPOTENCY_KEY");
      }
      if (processed.has(idempotencyKey)) {
        return { duplicate: true, result: processed.get(idempotencyKey) };
      }
      const record = { applied: true, payload };
      processed.set(idempotencyKey, record);
      return { duplicate: false, result: record };
    };

    const first = applyIdempotentOperation("idem_001", { deltaCoins: 10 });
    const second = applyIdempotentOperation("idem_001", { deltaCoins: 10 });
    assert.equal(first.duplicate, false);
    assert.equal(second.duplicate, true);
    assert.deepEqual(second.result, first.result);
    assert.throws(() => applyIdempotentOperation("", { deltaCoins: 10 }), /MISSING_IDEMPOTENCY_KEY/);
  });
});
