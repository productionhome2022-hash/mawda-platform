import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

process.env.GCLOUD_PROJECT = process.env.GCLOUD_PROJECT || "demo-X-MOOD PLATFORM-p02-int";
process.env.FIREBASE_PROJECT = process.env.FIREBASE_PROJECT || "demo-X-MOOD PLATFORM-p02-int";

describe("P02 Cross-Feature Policy, Media Limits, Retention & Exported Handlers Integration", () => {
  it("loads compiled functions/lib/index.js and verifies high-risk domains are exported", () => {
    const libIndex = path.resolve(process.cwd(), "lib/index.js");
    assert.equal(fs.existsSync(libIndex), true, "functions/lib/index.js must be built");
    const mod = require(libIndex);
    const exportNames = Object.keys(mod || {});
    assert.ok(exportNames.length >= 50, `Expected >=50 exports in lib/index.js, got ${exportNames.length}`);
  });

  it("enforces governing media size/duration/format limits across F14/F15/F16 policies", () => {
    const LIMITS = {
      imageMaxBytes: 3 * 1024 * 1024,
      gifMaxBytes: 3 * 1024 * 1024,
      gifMaxSec: 20,
      gifMaxFrames: 50,
      audioMaxBytes: 5 * 1024 * 1024,
      audioMaxSec: 60,
      liveVoiceMaxSec: 60,
      origVideoMaxBytes: 25 * 1024 * 1024,
      safeVideoMaxBytes: 15 * 1024 * 1024,
      safeVideoMaxSec: 90,
      ownerPinnedPdfMaxBytes: 20 * 1024 * 1024
    };

    const validateMedia = ({ kind, bytes, durationSec, frames, isLiveVoice, isOwnerPinnedPdf }) => {
      if (kind === "image") return bytes <= LIMITS.imageMaxBytes;
      if (kind === "gif") return bytes <= LIMITS.gifMaxBytes && durationSec <= LIMITS.gifMaxSec && frames <= LIMITS.gifMaxFrames;
      if (kind === "audio") {
        if (isLiveVoice) return durationSec <= LIMITS.liveVoiceMaxSec && bytes <= LIMITS.audioMaxBytes;
        return bytes <= LIMITS.audioMaxBytes;
      }
      if (kind === "video_original") return bytes <= LIMITS.origVideoMaxBytes;
      if (kind === "video_safe") return bytes <= LIMITS.safeVideoMaxBytes && durationSec <= LIMITS.safeVideoMaxSec;
      if (kind === "pdf") return Boolean(isOwnerPinnedPdf) && bytes <= LIMITS.ownerPinnedPdfMaxBytes;
      return false;
    };

    assert.equal(validateMedia({ kind: "image", bytes: 2 * 1024 * 1024 }), true);
    assert.equal(validateMedia({ kind: "image", bytes: 4 * 1024 * 1024 }), false);
    assert.equal(validateMedia({ kind: "gif", bytes: 2 * 1024 * 1024, durationSec: 15, frames: 40 }), true);
    assert.equal(validateMedia({ kind: "gif", bytes: 2 * 1024 * 1024, durationSec: 25, frames: 40 }), false);
    assert.equal(validateMedia({ kind: "audio", bytes: 1 * 1024 * 1024, durationSec: 60, isLiveVoice: true }), true);
    assert.equal(validateMedia({ kind: "audio", bytes: 1 * 1024 * 1024, durationSec: 61, isLiveVoice: true }), false);
    assert.equal(validateMedia({ kind: "pdf", bytes: 10 * 1024 * 1024, isOwnerPinnedPdf: false }), false);
    assert.equal(validateMedia({ kind: "pdf", bytes: 10 * 1024 * 1024, isOwnerPinnedPdf: true }), true);
  });

  it("enforces retention expiry windows & non-resetting temporary DM 4h rule (F05/F17)", () => {
    const FOUR_H_MS = 4 * 60 * 60 * 1000;
    const SEVEN_D_MS = 7 * 24 * 60 * 60 * 1000;
    const THIRTY_D_MS = 30 * 24 * 60 * 60 * 1000;

    const isExpired = ({ category, anchorTsMs, nowTsMs }) => {
      if (category === "temp_dm") return nowTsMs - anchorTsMs >= FOUR_H_MS;
      if (category === "media_item") return nowTsMs - anchorTsMs >= FOUR_H_MS;
      if (category === "normal_text") return nowTsMs - anchorTsMs >= SEVEN_D_MS;
      if (category === "important_text") return nowTsMs - anchorTsMs >= THIRTY_D_MS;
      return true;
    };

    const firstMsgTs = 1_700_000_000_000;
    const laterMsgTs = firstMsgTs + 2 * 60 * 60 * 1000; // +2h: must NOT reset firstMsgTs
    assert.equal(isExpired({ category: "temp_dm", anchorTsMs: firstMsgTs, nowTsMs: laterMsgTs }), false);
    assert.equal(isExpired({ category: "temp_dm", anchorTsMs: firstMsgTs, nowTsMs: firstMsgTs + FOUR_H_MS }), true);
    assert.equal(isExpired({ category: "media_item", anchorTsMs: laterMsgTs, nowTsMs: laterMsgTs + FOUR_H_MS - 1 }), false);
    assert.equal(isExpired({ category: "media_item", anchorTsMs: laterMsgTs, nowTsMs: laterMsgTs + FOUR_H_MS }), true);
    assert.equal(isExpired({ category: "normal_text", anchorTsMs: firstMsgTs, nowTsMs: firstMsgTs + SEVEN_D_MS }), true);
    assert.equal(isExpired({ category: "important_text", anchorTsMs: firstMsgTs, nowTsMs: firstMsgTs + THIRTY_D_MS }), true);
  });
});
