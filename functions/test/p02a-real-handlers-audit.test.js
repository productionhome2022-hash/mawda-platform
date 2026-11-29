import { describe, it } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const libIndexPath = path.resolve(process.cwd(), "lib/index.js");

describe("P02-A Real Compiled Functions Export Surface & Unauthenticated/Invalid Invocation Checks", () => {
  it("loads compiled functions/lib/index.js and verifies exported handler surface exists", () => {
    assert.equal(fs.existsSync(libIndexPath), true, "functions/lib/index.js must exist from build");
    const mod = require(libIndexPath);
    const exportKeys = Object.keys(mod || {});
    assert.ok(exportKeys.length > 0, "Expected non-empty exported handlers object from lib/index.js");
  });

  it("rejects or throws cleanly when invoking an exported callable handler without valid auth/context", async () => {
    const mod = require(libIndexPath);
    const candidateName = Object.keys(mod).find((k) => {
      const fn = mod[k];
      return typeof fn === "function" || (fn && typeof fn.run === "function");
    });
    assert.ok(candidateName, "Expected at least one callable/function export in lib/index.js");
    const target = mod[candidateName];
    let rejectedOrThrew = false;
    try {
      const res = typeof target.run === "function"
        ? await target.run({ auth: null, data: {} })
        : await target({ auth: null, data: {} });
      // If a handler returns an error payload rather than throwing, treat explicit error/unauthorized status as handled
      if (res && typeof res === "object" && (res.ok === false || res.error || res.code)) {
        rejectedOrThrew = true;
      }
    } catch (_err) {
      rejectedOrThrew = true;
    }
    assert.equal(rejectedOrThrew, true, `Handler ${candidateName} should reject/throw on unauthenticated/empty call`);
  });
});
