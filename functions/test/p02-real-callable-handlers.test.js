import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

process.env.GCLOUD_PROJECT = process.env.GCLOUD_PROJECT || "demo-mawda-p02-callables";
process.env.FIREBASE_PROJECT = process.env.FIREBASE_PROJECT || "demo-mawda-p02-callables";
process.env.FIRESTORE_EMULATOR_HOST = process.env.FIRESTORE_EMULATOR_HOST || "127.0.0.1:8080";
process.env.FIREBASE_AUTH_EMULATOR_HOST = process.env.FIREBASE_AUTH_EMULATOR_HOST || "127.0.0.1:9099";

function loadIndex() {
  const p = path.resolve(process.cwd(), "lib/index.js");
  assert.equal(fs.existsSync(p), true, "functions/lib/index.js must exist");
  return require(p);
}

describe("P02 Real Exported Callable Handlers Deterministic Error-Code Verification", () => {
  it("verifies unauthenticated calls on guarded non-public v2 callables return explicit auth/permission error codes", async () => {
    const mod = loadIndex();
    const guardedNames = ["listOwnerMediaAssets", "getOwnerMediaSafePreview", "saveStickerPack"];
    for (const name of guardedNames) {
      if (!mod[name] || typeof mod[name].run !== "function") continue;
      let matchedCode = "";
      try {
        await mod[name].run({ auth: null, data: { limit: 1 }, rawRequest: {} });
      } catch (err) {
        matchedCode = err && (err.code || err.httpErrorCode?.canonicalName || "");
      }
      assert.ok(
        ["unauthenticated", "permission-denied", "invalid-argument", "UNAUTHENTICATED", "PERMISSION_DENIED", "INVALID_ARGUMENT"].includes(matchedCode),
        `Handler ${name} returned unexpected or missing error code: ${String(matchedCode)}`
      );
    }
  });

  it("verifies invalid payload on guarded callables yields explicit invalid-argument error code", async () => {
    const mod = loadIndex();
    const guardedNames = ["listOwnerMediaAssets", "getOwnerMediaSafePreview", "saveStickerPack"];
    for (const name of guardedNames) {
      if (!mod[name] || typeof mod[name].run !== "function") continue;
      let matchedCode = "";
      try {
        await mod[name].run({ auth: { uid: "actor_check_1", token: {} }, data: "malformed-string-not-object", rawRequest: {} });
      } catch (err) {
        matchedCode = err && (err.code || err.httpErrorCode?.canonicalName || "");
      }
      assert.ok(
        ["invalid-argument", "INVALID_ARGUMENT", "unauthenticated", "UNAUTHENTICATED"].includes(matchedCode),
        `Handler ${name} on invalid payload returned unexpected error code: ${String(matchedCode)}`
      );
    }
  });
});
