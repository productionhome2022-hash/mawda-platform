export const CHAT_MEDIA_RETENTION_MS = 4 * 60 * 60 * 1000;
export const TEMPORARY_CHAT_RETENTION_MS = 4 * 60 * 60 * 1000;
export const NORMAL_CHAT_TEXT_RETENTION_MS = 7 * 24 * 60 * 60 * 1000;
export const IMPORTANT_CHAT_TEXT_RETENTION_MS = 30 * 24 * 60 * 60 * 1000;

export const CHAT_RETENTION_MODES = ["temporary", "normal", "important"] as const;
export type ChatRetentionMode = typeof CHAT_RETENTION_MODES[number];

export function isChatRetentionMode(value: unknown): value is ChatRetentionMode {
  return typeof value === "string" &&
    (CHAT_RETENTION_MODES as readonly string[]).includes(value);
}

/** The first successful sender-selected mode is immutable for the conversation. */
export function resolveChatRetentionMode(
  persistedMode: unknown,
  requestedMode?: unknown,
): ChatRetentionMode {
  if (persistedMode !== undefined && persistedMode !== null) {
    if (!isChatRetentionMode(persistedMode)) throw new Error("CHAT_RETENTION_MODE_CORRUPT");
    return persistedMode;
  }
  if (requestedMode === undefined || requestedMode === null) return "normal";
  if (!isChatRetentionMode(requestedMode)) throw new Error("CHAT_RETENTION_MODE_INVALID");
  return requestedMode;
}

export function chatTextRetentionMs(mode: ChatRetentionMode): number | null {
  if (mode === "temporary") return null;
  return mode === "important"
    ? IMPORTANT_CHAT_TEXT_RETENTION_MS
    : NORMAL_CHAT_TEXT_RETENTION_MS;
}

export function chatTextExpiryAtMs(createdAtMs: number, mode: ChatRetentionMode): number | null {
  const lifetimeMs = chatTextRetentionMs(mode);
  if (lifetimeMs === null) return null;
  if (!Number.isSafeInteger(createdAtMs) || createdAtMs < 0) {
    throw new Error("INVALID_RETENTION_CLOCK");
  }
  return createdAtMs + lifetimeMs;
}

/** Temporary expiry is anchored to the first successful message, never last activity. */
export function temporaryChatExpiryAtMs(firstMessageAtMs: number): number {
  if (!Number.isSafeInteger(firstMessageAtMs) || firstMessageAtMs < 0) {
    throw new Error("INVALID_RETENTION_CLOCK");
  }
  return firstMessageAtMs + TEMPORARY_CHAT_RETENTION_MS;
}

export function isTemporaryChatDeletionDue(
  mode: unknown,
  firstMessageAtMs: number,
  nowMs: number,
): boolean {
  if (mode !== "temporary") return false;
  if (!Number.isSafeInteger(nowMs) || nowMs < 0) throw new Error("INVALID_RETENTION_CLOCK");
  return temporaryChatExpiryAtMs(firstMessageAtMs) <= nowMs;
}

export function isChatTextDeletionDue(
  createdAtMs: number,
  mode: ChatRetentionMode,
  nowMs: number,
): boolean {
  if (!Number.isSafeInteger(nowMs) || nowMs < 0) throw new Error("INVALID_RETENTION_CLOCK");
  const expiry = chatTextExpiryAtMs(createdAtMs, mode);
  return expiry !== null && expiry <= nowMs;
}
