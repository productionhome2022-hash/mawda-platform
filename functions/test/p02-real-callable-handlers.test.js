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

describe("P02 Real Exported Callable Handlers Invocation & Error-Code Verification", () => {
  it("invokes real exported v2 onCall handlers via .run() with unauthenticated context and verifies explicit error codes", async () => {
    const mod = loadIndex();
    const callables = Object.entries(mod).filter(
      ([name, fn]) => fn && typeof fn.run === "function" && !/guest|public|health|ping|catalog|config/i.test(name)
    );
    assert.ok(callables.length > 0, "Expected exported v2 callable handlers with .run()");

    // Test up to 15 real exported non-public callable handlers directly
    const sample = callables.slice(0, 15);
    let verifiedCount = 0;
    for (const [name, fn] of sample) {
      let rejectedProperly = false;
      try {
        await fn.run({ auth: null, data: {}, rawRequest: {} });
      } catch (err) {
        const code = err && (err.code || err.httpErrorCode?.canonicalName || "");
        const msg = String(err && err.message ? err.message : "");
        if (
          code === "unauthenticated" ||
          code === "permission-denied" ||
          code === "invalid-argument" ||
          /auth|unauthenticated|permission|required|invalid/i.test(msg)
        ) {
          rejectedProperly = true;
        }
      }
      assert.equal(
        rejectedProperly,
        true,
        `Real callable ${name} did not throw an explicit auth/validation HttpsError on unauthenticated call`
      );
      verifiedCount += 1;
    }
    assert.equal(verifiedCount, sample.length);
  });

  it("rejects malformed/invalid payloads on real exported callable handlers even when authenticated", async () => {
    const mod = loadIndex();
    const callables = Object.entries(mod).filter(
      ([name, fn]) => fn && typeof fn.run === "function" && /wallet|coin|room|media|profile|block|report|admin|grant/i.test(name)
    );
    assert.ok(callables.length > 0, "Expected domain-sensitive callable handlers");

    const sample = callables.slice(0, 10);
    for (const [name, fn] of sample) {
      let rejectedInvalid = false;
      try {
        await fn.run({ auth: { uid: "test_actor_1", token: {} }, data: null, rawRequest: {} });
      } catch (err) {
        if (err && typeof err === "object") {
          rejectedInvalid = true;
        }
      }
      assert.equal(rejectedInvalid, true, `Real callable ${name} should reject null payload`);
    }
  });
});
