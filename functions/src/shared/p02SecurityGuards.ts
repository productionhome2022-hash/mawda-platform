import { HttpsError } from "firebase-functions/v2/https";

export interface CallerAuthLike {
  uid?: string | null;
  token?: Record<string, unknown> | null;
}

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
  if (actorUid !== ownerUid && !isAdmin) {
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

export function assertNonResettingTempDmExpired(firstMessageAtMs: number, nowMs: number): boolean {
  const FOUR_HOURS_MS = 4 * 60 * 60 * 1000;
  return nowMs - firstMessageAtMs >= FOUR_HOURS_MS;
}

export function assertMediaItemExpired(mediaSentAtMs: number, nowMs: number): boolean {
  const FOUR_HOURS_MS = 4 * 60 * 60 * 1000;
  return nowMs - mediaSentAtMs >= FOUR_HOURS_MS;
}
