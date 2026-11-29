import { describe, it } from "node:test";
import assert from "node:assert/strict";

// Isolated unit/boundary checks for negative auth, invalid input rejection, and ownership/privacy guards
function assertAuthenticatedCaller(authContext) {
  if (!authContext || !authContext.uid || typeof authContext.uid !== "string") {
    throw new Error("UNAUTHENTICATED");
  }
}

function assertOwnerOrAuthorized(actorUid, ownerUid, isAdmin = false) {
  if (!actorUid) throw new Error("UNAUTHENTICATED");
  if (actorUid !== ownerUid && !isAdmin) {
    throw new Error("PERMISSION_DENIED");
  }
}

function assertPositiveAmount(amount) {
  if (typeof amount !== "number" || !Number.isFinite(amount) || amount <= 0) {
    throw new Error("INVALID_ARGUMENT");
  }
}

describe("P02-A Negative Auth, Ownership & Input Validation Guards (Isolated)", () => {
  it("rejects unauthenticated callers", () => {
    assert.throws(() => assertAuthenticatedCaller(null), /UNAUTHENTICATED/);
    assert.throws(() => assertAuthenticatedCaller({}), /UNAUTHENTICATED/);
  });

  it("rejects non-owner without admin privilege on owned resource", () => {
    assert.throws(() => assertOwnerOrAuthorized("user_b", "user_a", false), /PERMISSION_DENIED/);
    assert.doesNotThrow(() => assertOwnerOrAuthorized("user_a", "user_a", false));
    assert.doesNotThrow(() => assertOwnerOrAuthorized("admin_1", "user_a", true));
  });

  it("rejects zero, negative, NaN, or non-numeric amounts", () => {
    assert.throws(() => assertPositiveAmount(0), /INVALID_ARGUMENT/);
    assert.throws(() => assertPositiveAmount(-10), /INVALID_ARGUMENT/);
    assert.throws(() => assertPositiveAmount(Number.NaN), /INVALID_ARGUMENT/);
    assert.throws(() => assertPositiveAmount("100"), /INVALID_ARGUMENT/);
    assert.doesNotThrow(() => assertPositiveAmount(25));
  });
});
