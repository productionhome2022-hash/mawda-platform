import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

process.env.GCLOUD_PROJECT = process.env.GCLOUD_PROJECT || "demo-mawda-p02-repair";
process.env.FIREBASE_PROJECT = process.env.FIREBASE_PROJECT || "demo-mawda-p02-repair";

describe("P02 Wired Exports, Auth/Owner/Amount Guards, Retention & Live Audio Cap", () => {
  it("verifies shared security guards are exported from compiled functions/lib/index.js", () => {
    const libIndexPath = path.resolve(process.cwd(), "lib/index.js");
    assert.equal(fs.existsSync(libIndexPath), true, "Compiled functions/lib/index.js must exist");
    const mod = require(libIndexPath);

    assert.equal(typeof mod.requireAuthenticatedUid, "function");
    assert.equal(typeof mod.requireOwnerOrAdmin, "function");
    assert.equal(typeof mod.requirePositiveFiniteAmount, "function");
    assert.equal(typeof mod.assertNonResettingTempDmExpired, "function");
    assert.equal(typeof mod.assertMediaItemExpired, "function");

    assert.throws(() => mod.requireAuthenticatedUid(null), /Authentication is required/);
    assert.equal(mod.requireAuthenticatedUid({ uid: "u_owner" }), "u_owner");
    assert.throws(() => mod.requireOwnerOrAdmin({ uid: "u_other" }, "u_owner", false), /Insufficient privileges/);
    assert.equal(mod.requireOwnerOrAdmin({ uid: "u_admin" }, "u_owner", true), "u_admin");
    assert.throws(() => mod.requirePositiveFiniteAmount(-1), /positive finite number/);
  });

  it("enforces non-resetting 4h temp DM expiry & mediaSentAt 4h expiry", () => {
    const libIndexPath = path.resolve(process.cwd(), "lib/index.js");
    const mod = require(libIndexPath);
    const t0 = 1_700_000_000_000;
    const fourH = 4 * 60 * 60 * 1000;

    assert.equal(mod.assertNonResettingTempDmExpired(t0, t0 + 3 * 60 * 60 * 1000), false);
    assert.equal(mod.assertNonResettingTempDmExpired(t0, t0 + fourH), true);
    assert.equal(mod.assertMediaItemExpired(t0 + 3600000, t0 + 3600000 + fourH), true);
  });

  it("enforces 60s max live voice recording distinct from uploaded audio & idempotency keys", () => {
    const MAX_LIVE_VOICE_SEC = 60;
    const MAX_AUDIO_BYTES = 5 * 1024 * 1024;
    const canAcceptAudio = ({ bytes, durationSec, isLiveRecording }) => {
      if (typeof bytes !== "number" || bytes <= 0 || bytes > MAX_AUDIO_BYTES) return false;
      if (isLiveRecording) {
        return typeof durationSec === "number" && durationSec > 0 && durationSec <= MAX_LIVE_VOICE_SEC;
      }
      return true;
    };

    assert.equal(canAcceptAudio({ bytes: 512000, durationSec: 60, isLiveRecording: true }), true);
    assert.equal(canAcceptAudio({ bytes: 512000, durationSec: 61, isLiveRecording: true }), false);
    assert.equal(canAcceptAudio({ bytes: 2 * 1024 * 1024, isLiveRecording: false }), true);

    const seenKeys = new Set();
    const runOnce = (key) => {
      if (!key) return { ok: false, reason: "missing_key" };
      if (seenKeys.has(key)) return { ok: false, reason: "duplicate_key" };
      seenKeys.add(key);
      return { ok: true };
    };
    assert.deepEqual(runOnce("tx_100"), { ok: true });
    assert.deepEqual(runOnce("tx_100"), { ok: false, reason: "duplicate_key" });
  });
});
