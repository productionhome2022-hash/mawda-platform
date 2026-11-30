import { HttpsError } from "firebase-functions/v2/https";

export interface CallerAuthLike {
  uid?: string | null;
  token?: Record<string, unknown> | null;
}

export interface AudioPolicyInput {
  bytes: number;
  durationSec?: number;
  isLiveRecording: boolean;
}

export interface IdempotencyRecordStore {
  has(key: string): boolean;
  set(key: string, value: unknown): void;
  get(key: string): unknown;
}

export type RoomBookingState = "available" | "booked" | "cancelled" | "expired" | "refunded";

export function transitionRoomBookingState(
  currentState: RoomBookingState,
  action: "book" | "cancel" | "refund" | "expire",
  amount?: unknown
): RoomBookingState {
  if (action === "book") {
    requirePositiveFiniteAmount(amount, "bookingAmount");
    if (currentState === "booked") {
      throw new HttpsError("failed-precondition", "Room is already booked; duplicate booking prevented.");
    }
    return "booked";
  }
  if (action === "cancel") {
    if (currentState !== "booked") {
      throw new HttpsError("failed-precondition", "Only an active booking can be cancelled.");
    }
    return "cancelled";
  }
  if (action === "refund") {
    if (currentState !== "cancelled" && currentState !== "expired") {
      throw new HttpsError("failed-precondition", "Refund requires a cancelled or expired booking.");
    }
    return "refunded";
  }
  if (action === "expire") {
    if (currentState !== "booked") {
      throw new HttpsError("failed-precondition", "Only an active booking can expire.");
    }
    return "expired";
  }
  throw new HttpsError("invalid-argument", "Unsupported room booking action.");
}

export const MAX_LIVE_VOICE_SECONDS = 60;
export const MAX_AUDIO_UPLOAD_BYTES = 5 * 1024 * 1024;
export const MAX_IMAGE_UPLOAD_BYTES = 3 * 1024 * 1024;
export const MAX_ORIGINAL_VIDEO_BYTES = 25 * 1024 * 1024;
export const MAX_SAFE_VIDEO_BYTES = 15 * 1024 * 1024;
export const MAX_SAFE_VIDEO_SECONDS = 90;
export const MAX_OWNER_PINNED_PDF_BYTES = 20 * 1024 * 1024;
export const FOUR_HOURS_MS = 4 * 60 * 60 * 1000;

export function requireAuthenticatedUid(auth: CallerAuthLike | null | undefined): string {
  const uid = typeof auth?.uid === "string" ? auth.uid.trim() : "";
  if (!uid) {
    throw new HttpsError("unauthenticated", "Authentication is required.");
  }
  return uid;
}

export function requireOwnerOrAdmin(
  auth: CallerAuthLike | null | undefined,
  ownerUid: string,
  isAdmin = false
): string {
  const actorUid = requireAuthenticatedUid(auth);
  const tokenAdmin = Boolean(auth?.token && (auth.token["admin"] === true || auth.token["role"] === "owner"));
  if (actorUid !== ownerUid && !isAdmin && !tokenAdmin) {
    throw new HttpsError("permission-denied", "Insufficient privileges for resource.");
  }
  return actorUid;
}

export function requirePositiveFiniteAmount(amount: unknown, fieldName = "amount"): number {
  if (typeof amount !== "number" || !Number.isFinite(amount) || amount <= 0) {
    throw new HttpsError("invalid-argument", `${fieldName} must be a positive finite number.`);
  }
  return amount;
}

export function enforceCallableGuard(
  auth: CallerAuthLike | null | undefined,
  payload?: unknown
): { uid: string; validated: true } {
  const uid = requireAuthenticatedUid(auth);
  if (payload !== undefined && payload !== null && typeof payload !== "object") {
    throw new HttpsError("invalid-argument", "Request payload must be a valid object.");
  }
  return { uid, validated: true };
}

export function validateAudioInputPolicy(input: AudioPolicyInput): { ok: true; mode: "live_voice" | "uploaded_audio" } {
  if (!input || typeof input.bytes !== "number" || !Number.isFinite(input.bytes) || input.bytes <= 0) {
    throw new HttpsError("invalid-argument", "Audio size must be a positive finite byte count.");
  }
  if (input.bytes > MAX_AUDIO_UPLOAD_BYTES) {
    throw new HttpsError("invalid-argument", "Audio exceeds maximum allowed 5 MiB size.");
  }
  if (input.isLiveRecording) {
    if (
      typeof input.durationSec !== "number" ||
      !Number.isFinite(input.durationSec) ||
      input.durationSec <= 0 ||
      input.durationSec > MAX_LIVE_VOICE_SECONDS
    ) {
      throw new HttpsError("invalid-argument", "Live voice recording must be between 1 and 60 seconds.");
    }
    return { ok: true, mode: "live_voice" };
  }
  return { ok: true, mode: "uploaded_audio" };
}

export function executeWithIdempotency<T>(
  store: IdempotencyRecordStore,
  idempotencyKey: string,
  operation: () => T
): { duplicate: boolean; value: T } {
  const key = typeof idempotencyKey === "string" ? idempotencyKey.trim() : "";
  if (!key) {
    throw new HttpsError("invalid-argument", "Idempotency key is required.");
  }
  if (store.has(key)) {
    return { duplicate: true, value: store.get(key) as T };
  }
  const computed = operation();
  store.set(key, computed);
  return { duplicate: false, value: computed };
}

export function assertNonResettingTempDmExpired(firstMessageAtMs: number, nowMs: number): boolean {
  return nowMs - firstMessageAtMs >= FOUR_HOURS_MS;
}

export function assertMediaItemExpired(mediaSentAtMs: number, nowMs: number): boolean {
  return nowMs - mediaSentAtMs >= FOUR_HOURS_MS;
}
