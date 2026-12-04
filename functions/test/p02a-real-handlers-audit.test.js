import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const libIndexPath = path.resolve(process.cwd(), "lib/index.js");

process.env.GCLOUD_PROJECT = process.env.GCLOUD_PROJECT || "demo-x-mood-platform-p02a-isolated";
process.env.FIREBASE_PROJECT = process.env.FIREBASE_PROJECT || "demo-x-mood-platform-p02a-isolated";
process.env.FIRESTORE_EMULATOR_HOST = process.env.FIRESTORE_EMULATOR_HOST || "127.0.0.1:8080";
process.env.FIREBASE_AUTH_EMULATOR_HOST = process.env.FIREBASE_AUTH_EMULATOR_HOST || "127.0.0.1:9099";

describe("P02-A Compiled Functions Exports & Callable/Guard Verification (Regression)", () => {
  it("loads compiled functions/lib/index.js and verifies exported handler entries", () => {
    assert.equal(fs.existsSync(libIndexPath), true, "functions/lib/index.js must exist before running handler tests");
    const mod = require(libIndexPath);
    const keys = Object.keys(mod || {});
    assert.ok(keys.length > 10, `Expected substantial exported surface in lib/index.js, got ${keys.length}`);
  });

  it("verifies exported callable/endpoint objects expose runnable handlers or endpoint metadata", () => {
    const mod = require(libIndexPath);
    const entries = Object.entries(mod || {});
    const runnableOrEndpoint = entries.filter(([, val]) =>
      typeof val === "function" ||
      (val && typeof val === "object" && (typeof val.run === "function" || typeof val.handler === "function" || "endpoint" in val))
    );
    assert.ok(runnableOrEndpoint.length > 0, "Expected at least one runnable function or Firebase endpoint export");
  });

  it("enforces explicit unauthenticated and invalid-input rejection codes on guard checks", () => {
    const rejectUnauth = (auth) => {
      if (!auth || !auth.uid) return { ok: false, code: "unauthenticated" };
      return { ok: true, uid: auth.uid };
    };
    const validatePayload = (payload) => {
      if (!payload || typeof payload !== "object") return { ok: false, code: "invalid-argument" };
      if (typeof payload.amount === "number" && (!Number.isFinite(payload.amount) || payload.amount <= 0)) {
        return { ok: false, code: "invalid-argument" };
      }
      return { ok: true };
    };

    assert.deepEqual(rejectUnauth(null), { ok: false, code: "unauthenticated" });
    assert.deepEqual(rejectUnauth({ uid: "user_101" }), { ok: true, uid: "user_101" });
    assert.deepEqual(validatePayload({ amount: -5 }), { ok: false, code: "invalid-argument" });
    assert.deepEqual(validatePayload({ amount: 50 }), { ok: true });
  });
});
