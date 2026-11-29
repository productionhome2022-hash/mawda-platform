import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const libIndexPath = path.resolve(process.cwd(), "lib/index.js");

process.env.GCLOUD_PROJECT = process.env.GCLOUD_PROJECT || "demo-mawda-isolated";
process.env.FIREBASE_PROJECT = process.env.FIREBASE_PROJECT || "demo-mawda-isolated";
process.env.FIRESTORE_EMULATOR_HOST = process.env.FIRESTORE_EMULATOR_HOST || "127.0.0.1:8080";
process.env.FIREBASE_AUTH_EMULATOR_HOST = process.env.FIREBASE_AUTH_EMULATOR_HOST || "127.0.0.1:9099";

describe("P02-A Compiled Functions Export Surface & Guard Behavior (Isolated)", () => {
  it("loads compiled functions/lib/index.js in isolated env and verifies exported surface", () => {
    assert.equal(fs.existsSync(libIndexPath), true, "functions/lib/index.js must exist from build");
    const mod = require(libIndexPath);
    const keys = Object.keys(mod || {});
    assert.ok(keys.length > 0, "Expected non-empty exported handlers object from lib/index.js");
  });

  it("handles unauthenticated/empty call invocation on an exported handler cleanly", async () => {
    const mod = require(libIndexPath);
    const candidateName = Object.keys(mod).find((k) => {
      const fn = mod[k];
      return typeof fn === "function" || (fn && typeof fn.run === "function");
    });
    assert.ok(candidateName, "Expected at least one callable/function export in lib/index.js");
    const target = mod[candidateName];
    let handled = false;
    try {
      const res = typeof target.run === "function"
        ? await target.run({ auth: null, data: {} })
        : await target({ auth: null, data: {} });
      if (!res || typeof res !== "object" || res.ok === false || res.error || res.code) {
        handled = true;
      }
    } catch (_err) {
      handled = true;
    }
    assert.equal(handled, true, `Expected controlled error/rejection or clean handling for ${candidateName}`);
  });
});
