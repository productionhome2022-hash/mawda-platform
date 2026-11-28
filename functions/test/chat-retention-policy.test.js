const test = require("node:test");
const assert = require("node:assert/strict");
const {
  TEMPORARY_CHAT_RETENTION_MS,
  NORMAL_CHAT_TEXT_RETENTION_MS,
  IMPORTANT_CHAT_TEXT_RETENTION_MS,
  resolveChatRetentionMode,
  chatTextRetentionMs,
  chatTextExpiryAtMs,
  temporaryChatExpiryAtMs,
  isTemporaryChatDeletionDue,
  isChatTextDeletionDue,
} = require("../lib/chat-retention-policy");

test("legacy conversations resolve to normal and a persisted mode is immutable", () => {
  assert.equal(resolveChatRetentionMode(undefined), "normal");
  assert.equal(resolveChatRetentionMode(null, "important"), "important");
  assert.equal(resolveChatRetentionMode("temporary", "important"), "temporary");
  assert.throws(() => resolveChatRetentionMode("unknown"), /CHAT_RETENTION_MODE_CORRUPT/);
  assert.throws(() => resolveChatRetentionMode(undefined, "unknown"), /CHAT_RETENTION_MODE_INVALID/);
});

test("normal and important text retention have exact seven and thirty day boundaries", () => {
  const createdAt = 1_800_000_000_000;
  assert.equal(chatTextRetentionMs("normal"), NORMAL_CHAT_TEXT_RETENTION_MS);
  assert.equal(chatTextRetentionMs("important"), IMPORTANT_CHAT_TEXT_RETENTION_MS);
  assert.equal(chatTextExpiryAtMs(createdAt, "normal"), createdAt + 7 * 24 * 60 * 60 * 1000);
  assert.equal(chatTextExpiryAtMs(createdAt, "important"), createdAt + 30 * 24 * 60 * 60 * 1000);
  assert.equal(isChatTextDeletionDue(createdAt, "normal", createdAt + NORMAL_CHAT_TEXT_RETENTION_MS - 1), false);
  assert.equal(isChatTextDeletionDue(createdAt, "normal", createdAt + NORMAL_CHAT_TEXT_RETENTION_MS), true);
  assert.equal(isChatTextDeletionDue(createdAt, "important", createdAt + IMPORTANT_CHAT_TEXT_RETENTION_MS - 1), false);
  assert.equal(isChatTextDeletionDue(createdAt, "important", createdAt + IMPORTANT_CHAT_TEXT_RETENTION_MS), true);
});

test("temporary expiry is fixed at first message and never moves when later messages arrive", () => {
  const firstMessageAt = 1_800_000_000_000;
  const deadline = firstMessageAt + TEMPORARY_CHAT_RETENTION_MS;
  assert.equal(temporaryChatExpiryAtMs(firstMessageAt), deadline);
  assert.equal(isTemporaryChatDeletionDue("temporary", firstMessageAt, deadline - 1), false);
  assert.equal(isTemporaryChatDeletionDue("temporary", firstMessageAt, deadline), true);
  // A hundred subsequent messages do not enter the expiry calculation.
  const laterMessageAt = firstMessageAt + 3 * 60 * 60 * 1000;
  assert.equal(temporaryChatExpiryAtMs(firstMessageAt), deadline);
  assert.equal(isTemporaryChatDeletionDue("temporary", firstMessageAt, laterMessageAt), false);
  assert.equal(isTemporaryChatDeletionDue("normal", firstMessageAt, deadline + 1), false);
  assert.equal(isTemporaryChatDeletionDue("important", firstMessageAt, deadline + 1), false);
});

test("temporary mode does not independently expire individual text messages", () => {
  assert.equal(chatTextRetentionMs("temporary"), null);
  assert.equal(chatTextExpiryAtMs(1_800_000_000_000, "temporary"), null);
  assert.equal(isChatTextDeletionDue(1_800_000_000_000, "temporary", 9_999_999_999_999), false);
});

test("retention policy rejects invalid clocks", () => {
  assert.throws(() => chatTextExpiryAtMs(-1, "normal"), /INVALID_RETENTION_CLOCK/);
  assert.throws(() => temporaryChatExpiryAtMs(-1), /INVALID_RETENTION_CLOCK/);
  assert.throws(() => isTemporaryChatDeletionDue("temporary", 1, -1), /INVALID_RETENTION_CLOCK/);
});
