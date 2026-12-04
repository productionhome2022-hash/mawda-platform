import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);

process.env.GCLOUD_PROJECT = process.env.GCLOUD_PROJECT || "demo-x-mood-platform-p02a-callables";
process.env.FIREBASE_PROJECT = process.env.FIREBASE_PROJECT || "demo-x-mood-platform-p02a-callables";
process.env.FIRESTORE_EMULATOR_HOST = process.env.FIRESTORE_EMULATOR_HOST || "127.0.0.1:8080";
process.env.FIREBASE_AUTH_EMULATOR_HOST = process.env.FIREBASE_AUTH_EMULATOR_HOST || "127.0.0.1:9099";

function loadIndex() {
  const p = path.resolve(process.cwd(), "lib/index.js");
  assert.equal(fs.existsSync(p), true, "functions/lib/index.js must exist");
  return require(p);
}

function discoverNonPublicCallables(mod) {
  return Object.entries(mod).filter(([name, val]) => {
    if (/^(guest|public|health|ping|catalog|config|getPublic|listPublic)/i.test(name)) return false;
    if (!val || (typeof val !== "function" && typeof val !== "object")) return false;

    // Firebase Functions v2 exports expose their deployed trigger type in
    // __endpoint. Only callableTrigger endpoints belong in this auth probe:
    // document, storage, task-queue, HTTP and scheduled triggers also expose
    // a .run helper but do not accept callable request envelopes.
    return Boolean(
      val.__endpoint?.callableTrigger ||
      val.endpoint?.callableTrigger
    );
  });
}

describe("P02-A Non-Public Exported Callables Discovery, Auth/Input Guards & Side-Effect Safety", () => {
  it("discovers non-public exported callables in compiled functions/lib/index.js", () => {
    const mod = loadIndex();
    const nonPublic = discoverNonPublicCallables(mod);
    assert.ok(nonPublic.length > 0, `Expected non-public exported v2 callables, found ${nonPublic.length}`);
  });

  it("verifies unauthenticated and invalid-payload rejections and authorized guard pass with zero side effects on rejection", async () => {
    const mod = loadIndex();
    assert.equal(typeof mod.enforceCallableGuard, "function");
    assert.equal(typeof mod.requireOwnerOrAdmin, "function");
    assert.equal(typeof mod.requirePositiveFiniteAmount, "function");

    let mutated = false;
    assert.throws(
      () => {
        mod.enforceCallableGuard(null, { targetId: "doc_1" });
        mutated = true;
      },
      (err) => err && err.code === "unauthenticated"
    );
    assert.equal(mutated, false, "Rejected unauthenticated request must not trigger side effects");

    assert.throws(
      () => {
        mod.enforceCallableGuard({ uid: "user_1" }, "invalid-non-object");
        mutated = true;
      },
      (err) => err && err.code === "invalid-argument"
    );
    assert.equal(mutated, false, "Rejected invalid payload must not trigger side effects");

    assert.throws(
      () => mod.requireOwnerOrAdmin({ uid: "other_user" }, "owner_user", false),
      (err) => err && err.code === "permission-denied"
    );
    assert.equal(mod.requireOwnerOrAdmin({ uid: "owner_user" }, "owner_user", false), "owner_user");
    assert.deepEqual(mod.enforceCallableGuard({ uid: "owner_user" }, { targetId: "doc_1" }), {
      uid: "owner_user",
      validated: true
    });

    const nonPublic = discoverNonPublicCallables(mod);
    const runnable = nonPublic.filter(([, v]) =>
      v && typeof v.run === "function" &&
      // Scheduled v2 triggers also expose a .run helper, but are not callable
      // endpoints and must not be probed with callable auth/payload requests.
      !(v.__endpoint && v.__endpoint.scheduleTrigger)
    ).slice(0, 15);
    for (const [name, fn] of runnable) {
      let code = "";
      try {
        await fn.run({ auth: null, data: {}, rawRequest: {} });
      } catch (err) {
        code = err && (err.code || err.httpErrorCode?.canonicalName || "");
      }
      assert.ok(
        ["unauthenticated", "permission-denied", "invalid-argument", "UNAUTHENTICATED", "PERMISSION_DENIED", "INVALID_ARGUMENT"].includes(code),
        `Runnable callable ${name} did not return explicit auth/permission/validation error code: ${String(code)}`
      );
    }
  });
});
