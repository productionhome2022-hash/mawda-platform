import { FieldPath, FieldValue, Timestamp, getFirestore } from "firebase-admin/firestore";
import { getStorage } from "firebase-admin/storage";
import { onSchedule } from "firebase-functions/v2/scheduler";
import { onObjectFinalized } from "firebase-functions/v2/storage";
import { defineString } from "firebase-functions/params";
import { isExplicitNonProductionTarget } from "./nonproduction-target";
import { logger } from "firebase-functions";
import { mediaBucket } from "./media";
import { CHAT_MEDIA_RETENTION_MS, TEMPORARY_CHAT_RETENTION_MS, resolveChatRetentionMode, isTemporaryChatDeletionDue, isChatTextDeletionDue, chatTextRetentionMs, type ChatRetentionMode } from "./chat-retention-policy";
export { CHAT_MEDIA_RETENTION_MS } from "./chat-retention-policy";

export const STICKER_MEDIA_RETENTION_MS = 60 * 60 * 1000;
export const CHAT_TEXT_RETENTION_MS = 7 * 24 * 60 * 60 * 1000;
const RETENTION_BATCH_SIZE = 150;
const retentionJobsEnabled = defineString("x_mood_RETENTION_JOBS_ENABLED", { default: "false" });
const retentionProductionProjectId = defineString("x_mood_RETENTION_PRODUCTION_PROJECT_ID", { default: "" });

/** Fail closed when a specific media asset is under a documented active hold. */
export function shouldSuspendMediaDeletion(asset: Record<string, unknown>): boolean {
  return asset.legalHoldStatus === "active";
}

export function retentionDeadline(createdAtMs: number, lifetimeMs: number): number {
  if (!Number.isSafeInteger(createdAtMs) || createdAtMs < 0 ||
      !Number.isSafeInteger(lifetimeMs) || lifetimeMs <= 0) {
    throw new Error("INVALID_RETENTION_CLOCK");
  }
  return createdAtMs + lifetimeMs;
}

export function isRetentionDue(createdAtMs: number, lifetimeMs: number, nowMs: number): boolean {
  if (!Number.isSafeInteger(nowMs) || nowMs < 0) throw new Error("INVALID_RETENTION_CLOCK");
  return retentionDeadline(createdAtMs, lifetimeMs) <= nowMs;
}

export function isSupportedChatMessagePath(path: string): boolean {
  const parts = path.split("/");
  return parts.length === 4 &&
    (parts[0] === "directChats" || parts[0] === "rooms") &&
    parts[1].length > 0 && parts[2] === "messages" && parts[3].length > 0;
}

function nonProductionProject(projectId: string): boolean {
  return projectId !== "mawda-app-2026" &&
    isExplicitNonProductionTarget(projectId, ["test", "staging", "dev", "demo", "nonprod", "sandbox"]);
}

/** Production retention requires both the explicit enable switch and an exact project-ID allowlist match. */
export function canRunRetentionJobs(
  projectId: string,
  enabled: boolean,
  productionProjectId: string,
): boolean {
  if (!enabled || !projectId) return false;
  if (productionProjectId.trim().length > 0 && projectId === productionProjectId.trim()) return true;
  return nonProductionProject(projectId);
}

function jobsMayRun(): boolean {
  const projectId = process.env.GCLOUD_PROJECT ?? process.env.GCP_PROJECT ?? "";
  const enabled = retentionJobsEnabled.value() === "true";
  const productionProjectId = retentionProductionProjectId.value();
  if (!canRunRetentionJobs(projectId, enabled, productionProjectId)) {
    logger.error("Retention sweep refused: enablement and exact production project allowlisting are required.", {
      projectId: projectId || "unknown",
      enabled,
      productionProjectAllowlisted: productionProjectId.trim().length > 0 && projectId === productionProjectId.trim(),
    });
    return false;
  }
  return true;
}

/**
 * Deletes every live and noncurrent generation for one exact object name.
 * It deliberately never performs a prefix-wide deletion. Bucket soft-delete,
 * retention locks and backup policies are infrastructure controls and must be
 * disabled/validated separately before this job can be enabled.
 */
async function deleteAllObjectGenerations(objectPath: string): Promise<number> {
  if (!objectPath || objectPath.startsWith("/") || objectPath.split("/").includes("..")) {
    throw new Error("UNSAFE_MEDIA_OBJECT_PATH");
  }
  const bucket = mediaBucket();
  const [listed] = await bucket.getFiles({ prefix: objectPath, versions: true, autoPaginate: true });
  const exactVersions = listed.filter((file) => file.name === objectPath);
  let deleted = 0;
  for (const file of exactVersions) {
    const [metadata] = await file.getMetadata();
    const generation = Number(metadata.generation);
    if (!Number.isSafeInteger(generation) || generation <= 0) {
      throw new Error("INVALID_STORAGE_GENERATION");
    }
    await file.delete({ ignoreNotFound: true, ifGenerationMatch: generation });
    deleted += 1;
  }
  return deleted;
}

const ACTIVE_MEDIA_STATES = [
  "upload_authorized", "pending_security_scan", "scanner_clean_pending_processing",
  "security_approved", "rejected", "expired_cleanup_in_progress", "expired", "manual_deletion_pending",
];

export const CHAT_MEDIA_RETENTION_PURPOSES = ["chat", "room"] as const;
export const INDEPENDENT_MEDIA_RETENTION_PURPOSES = ["profile_album", "story", "avatar_cover"] as const;
export const STICKER_MEDIA_RETENTION_PURPOSES = ["sticker"] as const;
type MediaRetentionPurpose =
  | typeof CHAT_MEDIA_RETENTION_PURPOSES[number]
  | typeof INDEPENDENT_MEDIA_RETENTION_PURPOSES[number]
  | typeof STICKER_MEDIA_RETENTION_PURPOSES[number];

function mediaDerivativeRecheckDelayMs(purpose: MediaRetentionPurpose): number {
  return purpose === "profile_album" || purpose === "avatar_cover"
    ? 24 * 60 * 60 * 1000
    : 60 * 60 * 1000;
}

export async function runChatMediaRetentionSweep(
  purposes: readonly MediaRetentionPurpose[] = CHAT_MEDIA_RETENTION_PURPOSES,
): Promise<{ assets: number; objects: number; failures: number }> {
  const db = getFirestore();
  let assets = 0;
  let objects = 0;
  let failures = 0;

  for (const purpose of purposes) {
    const lifetimeMs = purpose === "profile_album" ? 7 * 24 * 60 * 60 * 1000
      : purpose === "sticker" ? STICKER_MEDIA_RETENTION_MS
        : purpose === "story" || purpose === "avatar_cover" ? null : CHAT_MEDIA_RETENTION_MS;
    const cutoff = lifetimeMs === null ? null : Timestamp.fromMillis(Date.now() - lifetimeMs);
    const deletedPolicyStatus = purpose === "profile_album" ? "seven_day_profile_album_deleted"
      : purpose === "sticker" ? "one_hour_sticker_asset_deleted"
        : purpose === "story" ? "story_expired_deleted"
          : purpose === "avatar_cover" ? "thirty_day_avatar_cover_expired" : "four_hour_self_destructed";
    const deletionAuditAction = purpose === "profile_album" ? "profile_album_media_deleted"
      : purpose === "sticker" ? "sticker_asset_expired_deleted"
        : purpose === "story" ? "story_media_expired"
          : purpose === "avatar_cover" ? "avatar_cover_media_expired" : "chat_media_self_destructed";
    // Revisit content-free tombstones on a separate clock. This catches a
    // derivative written by a scanner that was already running at expiry,
    // without allowing tombstones to occupy the active-expiry query forever.
    let tombstoneCursor: FirebaseFirestore.QueryDocumentSnapshot | undefined;
    while (true) {
      let tombstoneQuery = db.collection("mediaAssets")
        .where("mediaPurpose", "==", purpose)
        .where("status", "in", ["self_destructed", "manually_deleted"])
        .where("retentionReconcileAt", "<=", Timestamp.fromMillis(Date.now()))
        .orderBy("retentionReconcileAt", "asc")
        .limit(RETENTION_BATCH_SIZE);
      if (tombstoneCursor) tombstoneQuery = tombstoneQuery.startAfter(tombstoneCursor);
      const tombstones = await tombstoneQuery.get();
      if (tombstones.empty) break;
      tombstoneCursor = tombstones.docs[tombstones.docs.length - 1];
      for (const tombstoneDoc of tombstones.docs) {
      const ownerUid = tombstoneDoc.data().ownerUid;
      const mediaId = tombstoneDoc.id;
      if (typeof ownerUid !== "string" || !/^[0-9a-f-]{36}$/i.test(mediaId)) continue;
      try {
        const originalPath = `quarantine/${ownerUid}/${mediaId}`;
        objects += await deleteAllObjectGenerations(originalPath);
        for (const filename of [
          "preview.webp", "animation.gif", "audio.mp3", "video.mp4", "document.pdf",
        ]) {
          objects += await deleteAllObjectGenerations(`processed/${ownerUid}/${mediaId}/${filename}`);
        }
        await tombstoneDoc.ref.update({
          retentionReconcileAt: Timestamp.fromMillis(Date.now() + mediaDerivativeRecheckDelayMs(purpose)),
          updatedAt: FieldValue.serverTimestamp(),
        });
      } catch (error) {
        failures += 1;
        logger.error("Late media derivative reconciliation failed; retry remains scheduled.", {
          mediaId, purpose, errorName: error instanceof Error ? error.name : "unknown",
        });
      }
      }
    }

    let dueCursor: FirebaseFirestore.QueryDocumentSnapshot | undefined;
    let legacyCursor: FirebaseFirestore.QueryDocumentSnapshot | undefined;
    let manualCursor: FirebaseFirestore.QueryDocumentSnapshot | undefined;
    while (true) {
      const dueAt = Timestamp.fromMillis(Date.now());
      let dueQuery = db.collection("mediaAssets")
        .where("mediaPurpose", "==", purpose)
        .where("status", "in", ACTIVE_MEDIA_STATES)
        .where("retentionExpiresAt", "<=", dueAt)
        .orderBy("retentionExpiresAt", "asc")
        .limit(RETENTION_BATCH_SIZE);
      if (dueCursor) dueQuery = dueQuery.startAfter(dueCursor);
      const due = await dueQuery.get();
      if (!due.empty) dueCursor = due.docs[due.docs.length - 1];

      // Sender "delete for everyone" is an immediate access tombstone and
      // must not wait for the original four-hour expiry. Query it separately
      // so the first worker cycle performs physical destruction.
      let manualQuery = db.collection("mediaAssets")
        .where("mediaPurpose", "==", purpose)
        .where("status", "==", "manual_deletion_pending")
        .orderBy(FieldPath.documentId())
        .limit(RETENTION_BATCH_SIZE);
      if (manualCursor) manualQuery = manualQuery.startAfter(manualCursor);
      const manualPending = purpose === "chat" || purpose === "room"
        ? await manualQuery.get()
        : null;
      if (manualPending && !manualPending.empty) {
        manualCursor = manualPending.docs[manualPending.docs.length - 1];
      }

      let legacyQuery = db.collection("mediaAssets")
        .where("mediaPurpose", "==", purpose)
        .where("status", "in", ACTIVE_MEDIA_STATES)
        .where("retentionExpiresAt", "==", null)
        .where("createdAt", "<=", cutoff ?? Timestamp.fromMillis(0))
        .orderBy("createdAt", "asc")
        .limit(RETENTION_BATCH_SIZE);
      if (legacyCursor) legacyQuery = legacyQuery.startAfter(legacyCursor);
      const legacy = lifetimeMs === null || cutoff === null ? null : await legacyQuery.get();
      if (legacy && !legacy.empty) legacyCursor = legacy.docs[legacy.docs.length - 1];
      const legacyDocs = legacy?.docs ?? [];
      const candidates = new Map<string, (typeof due.docs)[number]>();
      for (const doc of [...due.docs, ...legacyDocs, ...(manualPending?.docs ?? [])]) candidates.set(doc.id, doc);
      if (candidates.size === 0) break;

      for (const assetDoc of candidates.values()) {
        const asset = assetDoc.data();
        // A documented owner legal hold suspends deletion only for this exact asset.
        // The original retention deadline is preserved and resumes on release/expiry.
        const ownerUid = typeof asset.ownerUid === "string" ? asset.ownerUid : "";
        const mediaId = assetDoc.id;
        if ((purpose === "chat" || purpose === "room") &&
            typeof asset.linkedMessageId !== "string" &&
            !["manual_deletion_pending", "rejected", "expired_cleanup_in_progress", "expired"].includes(String(asset.status))) {
          // Unsent upload intents are governed by upload-intent cleanup, not the sent-media four-hour clock.
          continue;
        }
        if ((purpose === "chat" || purpose === "room") &&
            asset.mediaSentAt instanceof Timestamp &&
            asset.mediaSentAt.toMillis() + CHAT_MEDIA_RETENTION_MS > Date.now() &&
            !["manual_deletion_pending", "rejected", "expired_cleanup_in_progress", "expired"].includes(String(asset.status))) {
          // Legacy records without retentionExpiresAt must still expire from send time, not upload creation.
          continue;
        }
        if (shouldSuspendMediaDeletion(asset)) {
          // Legal preservation does not extend the member-facing custom-image
          // lifetime: switch the profile to the X-Mood-Platform default at expiry, but
          // retain the held object until the hold is released.
          if (purpose === "avatar_cover" && !asset.defaultFallbackAppliedAt) {
            const userRef = ownerUid ? db.collection("users").doc(ownerUid) : null;
            await db.runTransaction(async (transaction) => {
              const [freshAsset, userSnapshot] = await Promise.all([
                transaction.get(assetDoc.ref),
                userRef ? transaction.get(userRef) : Promise.resolve(null),
              ]);
              if (!freshAsset.exists || freshAsset.data()?.legalHoldStatus !== "active" ||
                  freshAsset.data()?.defaultFallbackAppliedAt) return;
              const fresh = freshAsset.data() ?? {};
              const expiry = fresh.retentionExpiresAt;
              if (!(expiry instanceof Timestamp) || expiry.toMillis() > Date.now()) return;
              const slot = fresh.profileMediaSlot;
              if (userRef && userSnapshot?.exists && (slot === "avatar" || slot === "cover")) {
                const user = userSnapshot.data() ?? {};
                const mediaField = slot === "avatar" ? "avatarMediaId" : "coverMediaId";
                const defaultField = slot === "avatar" ? "avatarUsesDefault" : "coverUsesDefault";
                if (user[mediaField] === mediaId) {
                  transaction.update(userRef, {
                    [mediaField]: FieldValue.delete(),
                    [defaultField]: true,
                    [`${slot}DefaultAppliedAt`]: FieldValue.serverTimestamp(),
                    updatedAt: FieldValue.serverTimestamp(),
                  });
                }
              }
              transaction.update(assetDoc.ref, {
                defaultFallbackAppliedAt: FieldValue.serverTimestamp(),
                updatedAt: FieldValue.serverTimestamp(),
              });
            });
          }
          continue;
        }
        if (purpose === "avatar_cover") {
          const userRef = ownerUid ? db.collection("users").doc(ownerUid) : null;
          const prepared = await db.runTransaction(async (transaction) => {
            const [freshAsset, userSnapshot] = await Promise.all([
              transaction.get(assetDoc.ref),
              userRef ? transaction.get(userRef) : Promise.resolve(null),
            ]);
            if (!freshAsset.exists || shouldSuspendMediaDeletion(freshAsset.data() ?? {})) return false;
            const fresh = freshAsset.data() ?? {};
            const expiry = fresh.retentionExpiresAt;
            if (!(expiry instanceof Timestamp) || expiry.toMillis() > Date.now()) return false;
            const slot = fresh.profileMediaSlot;
            if (userRef && userSnapshot?.exists && (slot === "avatar" || slot === "cover")) {
              const user = userSnapshot.data() ?? {};
              const mediaField = slot === "avatar" ? "avatarMediaId" : "coverMediaId";
              const defaultField = slot === "avatar" ? "avatarUsesDefault" : "coverUsesDefault";
              if (user[mediaField] === mediaId) {
                transaction.update(userRef, {
                  [mediaField]: FieldValue.delete(),
                  [defaultField]: true,
                  [`${slot}DefaultAppliedAt`]: FieldValue.serverTimestamp(),
                  updatedAt: FieldValue.serverTimestamp(),
                });
              }
            }
            transaction.update(assetDoc.ref, {
              status: "expired_cleanup_in_progress",
              defaultFallbackAppliedAt: FieldValue.serverTimestamp(),
              updatedAt: FieldValue.serverTimestamp(),
            });
            return true;
          });
          if (!prepared) continue;
        }
        if (purpose === "sticker") {
          // Expiry removes catalogue and message references before physical object deletion.
          let packCursor: FirebaseFirestore.QueryDocumentSnapshot | undefined;
          while (true) {
            let packQuery = db.collection("stickerPacks")
              .orderBy(FieldPath.documentId())
              .limit(RETENTION_BATCH_SIZE);
            if (packCursor) packQuery = packQuery.startAfter(packCursor);
            const packs = await packQuery.get();
            if (packs.empty) break;
            packCursor = packs.docs[packs.docs.length - 1];
            for (const packDoc of packs.docs) {
              const packData = packDoc.data();
              if (!Array.isArray(packData.stickers) ||
                  !packData.stickers.some((item: unknown) =>
                    !!item && typeof item === "object" &&
                    (item as Record<string, unknown>).assetId === mediaId)) continue;
              const remaining = packData.stickers.filter((item: unknown) =>
                !item || typeof item !== "object" ||
                (item as Record<string, unknown>).assetId !== mediaId);
              await packDoc.ref.update({
                stickers: remaining,
                status: remaining.length > 0 ? packData.status : "archived",
                approved: remaining.length > 0 && packData.approved === true,
                version: (Number.isSafeInteger(packData.version) ? Number(packData.version) : 0) + 1,
                stickerExpiryUpdatedAt: FieldValue.serverTimestamp(),
                updatedAt: FieldValue.serverTimestamp(),
              });
            }
          }
          while (true) {
            const messages = await db.collectionGroup("messages")
              .where("type", "==", "sticker")
              .where("mediaId", "==", mediaId)
              .limit(RETENTION_BATCH_SIZE).get();
            if (messages.empty) break;
            const batch = db.batch();
            for (const message of messages.docs) {
              batch.update(message.ref, {
                mediaId: FieldValue.delete(),
                stickerPackId: FieldValue.delete(),
                stickerId: FieldValue.delete(),
                attachmentStatus: "expired",
                stickerExpired: true,
                stickerExpiredAt: FieldValue.serverTimestamp(),
              });
            }
            await batch.commit();
            if (messages.size < RETENTION_BATCH_SIZE) break;
          }
        }

        // Revoke all delivery paths before touching Storage. The status gate
        // is read by the signed-URL issuer and every attachment resolver.
        const deletionPrepared = await db.runTransaction(async (transaction) => {
          const freshSnapshot = await transaction.get(assetDoc.ref);
          if (!freshSnapshot.exists) return false;
          const fresh = freshSnapshot.data() ?? {};
          if (shouldSuspendMediaDeletion(fresh)) return false;
          if (!ACTIVE_MEDIA_STATES.includes(String(fresh.status))) return false;
          const manual = fresh.status === "manual_deletion_pending";
          if (!manual && fresh.retentionExpiresAt instanceof Timestamp &&
              fresh.retentionExpiresAt.toMillis() > Date.now()) return false;
          const linkedScope = fresh.linkedScope;
          const linkedConversationId = fresh.linkedConversationId;
          const linkedMessageId = fresh.linkedMessageId;
          let linkedMessageRef: FirebaseFirestore.DocumentReference | null = null;
          if ((purpose === "chat" || purpose === "room") &&
              (linkedScope === "direct" || linkedScope === "room") &&
              typeof linkedConversationId === "string" &&
              typeof linkedMessageId === "string") {
            linkedMessageRef = linkedScope === "direct"
              ? db.collection("directChats").doc(linkedConversationId).collection("messages").doc(linkedMessageId)
              : db.collection("rooms").doc(linkedConversationId).collection("messages").doc(linkedMessageId);
            const linkedMessage = await transaction.get(linkedMessageRef);
            if (linkedMessage.exists) {
              transaction.update(linkedMessageRef, {
                mediaDeletionPending: true,
                attachmentStatus: "expired",
                mediaAccessRevokedAt: FieldValue.serverTimestamp(),
                updatedAt: FieldValue.serverTimestamp(),
              });
            }
          }
          transaction.update(assetDoc.ref, {
            status: manual ? "manual_deletion_pending" : "expired_cleanup_in_progress",
            accessRevokedAt: fresh.accessRevokedAt ?? FieldValue.serverTimestamp(),
            retentionDeletionStartedAt: FieldValue.serverTimestamp(),
            updatedAt: FieldValue.serverTimestamp(),
          });
          return true;
        });
        if (!deletionPrepared) continue;

        const paths = new Set<string>();
        if (typeof asset.objectPath === "string") paths.add(asset.objectPath);
        if (!ownerUid || !/^[0-9a-f-]{36}$/i.test(mediaId)) {
          throw new Error("INVALID_MEDIA_OWNER_OR_ID_FOR_RETENTION");
        }
        const derivativeFields: Record<string, string> = {
          safePreviewPath: `processed/${ownerUid}/${mediaId}/preview.webp`,
          safeAnimationPath: `processed/${ownerUid}/${mediaId}/animation.gif`,
          safeAudioPath: `processed/${ownerUid}/${mediaId}/audio.mp3`,
          safeVideoPath: `processed/${ownerUid}/${mediaId}/video.mp4`,
          safeDocumentPath: `processed/${ownerUid}/${mediaId}/document.pdf`,
        };
        for (const [field, expectedPath] of Object.entries(derivativeFields)) {
          const candidate = asset[field];
          if (typeof candidate === "string" && candidate !== expectedPath) {
            throw new Error("UNSAFE_MEDIA_DERIVATIVE_PATH");
          }
          if (typeof candidate === "string") paths.add(candidate);
          paths.add(expectedPath);
        }

        try {
          for (const path of paths) objects += await deleteAllObjectGenerations(path);
          if (purpose === "story" && typeof asset.storyDocumentId === "string") {
            await db.collection("stories").doc(asset.storyDocumentId).delete().catch((error) => {
              logger.warn("Expired story document cleanup will retry with its media tombstone.", {
                mediaId, storyId: asset.storyDocumentId,
                errorName: error instanceof Error ? error.name : "unknown",
              });
              throw error;
            });
          }
          const tombstone: Record<string, unknown> = {};
          for (const key of Object.keys(asset)) {
            if (!["ownerUid", "uploaderType", "mediaPurpose", "createdAt", "retentionExpiresAt"].includes(key)) {
              tombstone[key] = FieldValue.delete();
            }
          }
          const createdAt = asset.createdAt instanceof Timestamp ? asset.createdAt : null;
          const manualDeleteRetry = asset.status === "manual_deletion_pending";
          tombstone.status = manualDeleteRetry ? "manually_deleted" : "self_destructed";
          tombstone.retentionPolicyStatus = manualDeleteRetry
            ? "manual_delete_for_everyone_completed" : deletedPolicyStatus;
          tombstone.retentionExpiresAt = asset.retentionExpiresAt ??
            (createdAt && lifetimeMs !== null ? Timestamp.fromMillis(createdAt.toMillis() + lifetimeMs) : Timestamp.fromMillis(Date.now()));
          tombstone.retentionDeletedAt = FieldValue.serverTimestamp();
          tombstone.retentionReconcileAt = Timestamp.fromMillis(Date.now() + mediaDerivativeRecheckDelayMs(purpose));
          tombstone.updatedAt = FieldValue.serverTimestamp();
          await assetDoc.ref.set(tombstone, { merge: true });
          await db.collection("mediaScanJobs").doc(mediaId).delete().catch(() => undefined);
          await db.collection("mediaAccessAudit").add({
            actorUid: "system-retention", mediaId,
            action: manualDeleteRetry ? "chat_media_manual_delete_for_everyone_completed" : deletionAuditAction,
            outcome: "success", purpose, objectCount: paths.size,
            createdAt: FieldValue.serverTimestamp(),
            expiresAt: Timestamp.fromMillis(Date.now() + 90 * 24 * 60 * 60 * 1000),
          });
          assets += 1;
        } catch (error) {
          failures += 1;
          await db.collection("mediaAccessAudit").add({
            actorUid: "system-retention", mediaId, action: asset.status === "manual_deletion_pending" ? "chat_media_manual_delete_retry" : purpose === "profile_album" ? "profile_album_media_delete" : purpose === "story" ? "story_media_expiry_delete_retry" : purpose === "avatar_cover" ? "avatar_cover_media_expiry_delete_retry" : "chat_media_self_destruct",
            outcome: "retry_required", purpose,
            failureCode: error instanceof Error ? error.name : "unknown",
            createdAt: FieldValue.serverTimestamp(),
            expiresAt: Timestamp.fromMillis(Date.now() + 90 * 24 * 60 * 60 * 1000),
          });
          logger.error("Chat media deletion failed; asset remains for retry.", {
            mediaId, purpose, errorName: error instanceof Error ? error.name : "unknown",
          });
        }
      }
    }
  }
  // Expired story documents are part of the general media sweep only.
  // Purpose-scoped sweeps (notably stickers) must not mutate unrelated stories.
  if (purposes.includes("story")) {
    let storyCursor: FirebaseFirestore.QueryDocumentSnapshot | undefined;
    while (true) {
      const expiredStoriesQuery = db.collection("stories")
        .where("status", "==", "active")
        .where("expiresAt", "<=", Timestamp.fromMillis(Date.now()))
        .orderBy("expiresAt", "asc")
        .limit(RETENTION_BATCH_SIZE);
      const query = storyCursor
        ? expiredStoriesQuery.startAfter(storyCursor)
        : expiredStoriesQuery;
      const expiredStories = await query.get();
      if (expiredStories.empty) break;
      storyCursor = expiredStories.docs[expiredStories.docs.length - 1];
      const batch = db.batch();
      for (const story of expiredStories.docs) batch.delete(story.ref);
      await batch.commit();
      if (expiredStories.size < RETENTION_BATCH_SIZE) break;
    }
  }

  return { assets, objects, failures };
}

export async function runIndependentMediaRetentionSweep(): Promise<{ assets: number; objects: number; failures: number }> {
  return runChatMediaRetentionSweep(INDEPENDENT_MEDIA_RETENTION_PURPOSES);
}

export async function runProfileAlbumRetentionSweep(): Promise<{ assets: number; objects: number; failures: number }> {
  return runChatMediaRetentionSweep(["profile_album"]);
}

export async function runStoryMediaRetentionSweep(): Promise<{ assets: number; objects: number; failures: number }> {
  return runChatMediaRetentionSweep(["story"]);
}

export async function runAvatarCoverRetentionSweep(): Promise<{ assets: number; objects: number; failures: number }> {
  return runChatMediaRetentionSweep(["avatar_cover"]);
}

/** Runs only the owner sticker asset lifecycle; never part of the general five-minute sweep. */
export async function runStickerMediaRetentionSweep(): Promise<{ assets: number; objects: number; failures: number }> {
  return runChatMediaRetentionSweep(STICKER_MEDIA_RETENTION_PURPOSES);
}

export async function runChatTextRetentionSweep(): Promise<{ messages: number; failures: number }> {
  const db = getFirestore();
  // Scan from the shortest text lifetime (normal = seven days), then apply
  // the exact per-chat policy. This includes every message that could be due
  // while preserving important conversations until their thirty-day deadline.
  const scanCutoff = Timestamp.fromMillis(Date.now() - CHAT_TEXT_RETENTION_MS);
  let messages = 0;
  let failures = 0;
  let cursor: any = null;

  while (true) {
    let query = db.collectionGroup("messages")
      .where("createdAt", "<=", scanCutoff)
      .orderBy("createdAt", "asc")
      .limit(RETENTION_BATCH_SIZE);
    if (cursor) query = query.startAfter(cursor);
    const snapshot = await query.get();
    if (snapshot.empty) break;
    cursor = snapshot.docs[snapshot.docs.length - 1];

    const batch = db.batch();
    const directChatIds = new Set<string>();
    const directChatModes = new Map<string, ChatRetentionMode>();
    let batchMessages = 0;
    for (const messageDoc of snapshot.docs) {
      if (!isSupportedChatMessagePath(messageDoc.ref.path)) continue;
      const data = messageDoc.data();
      if (data.legalHoldStatus === "active") continue;
      if (!(data.createdAt instanceof Timestamp)) continue;

      const parts = messageDoc.ref.path.split("/");
      const conversationId = parts[1];
      let mode: ChatRetentionMode = "normal";
      if (parts[0] === "directChats") {
        const cachedMode = directChatModes.get(conversationId);
        if (cachedMode) {
          mode = cachedMode;
        } else {
          const conversationRef = messageDoc.ref.parent.parent;
          if (!conversationRef) {
            failures += 1;
            continue;
          }
          try {
            const conversation = await conversationRef.get();
            if (!conversation.exists) {
              failures += 1;
              continue;
            }
            mode = resolveChatRetentionMode(conversation.data()?.retentionMode);
            directChatModes.set(conversationId, mode);
          } catch (error) {
            failures += 1;
            logger.error("Chat retention mode is invalid; message deletion failed closed.", {
              conversationId,
              errorName: error instanceof Error ? error.name : "unknown",
            });
            continue;
          }
        }
      }

      // Temporary private conversations require a separate full-conversation
      // inactivity sweep. No bilateral participant consent gate applies to
      // the retention policy; never delete individual messages in this 7/30-day job.
      if (mode === "temporary") continue;
      const lifetimeMs = chatTextRetentionMs(mode);
      if (lifetimeMs === null ||
          !isChatTextDeletionDue(data.createdAt.toMillis(), mode, Date.now())) continue;

      if (parts[0] === "directChats") {
        const recipientUid = typeof data.recipientUid === "string" ? data.recipientUid : "";
        if (recipientUid) {
          batch.delete(db.collection("users").doc(recipientUid)
            .collection("notifications").doc(messageDoc.id));
        }
        directChatIds.add(conversationId);
      }
      batch.delete(messageDoc.ref);
      batchMessages += 1;
    }

    if (batchMessages > 0) {
      // A bounded page of 150 messages can create at most 150 notification
      // deletes and 150 chat-preview updates, remaining below Firestore's
      // 500-write batch ceiling.
      for (const chatId of directChatIds) {
        const chatRef = db.collection("directChats").doc(chatId);
        const chat = await chatRef.get();
        const mode = directChatModes.get(chatId) ?? "normal";
        if (mode === "temporary") continue;
        const lifetimeMs = chatTextRetentionMs(mode);
        if (lifetimeMs === null) continue;
        const previewCutoff = Timestamp.fromMillis(Date.now() - lifetimeMs);
        const lastMessageAt = chat.data()?.lastMessageAt;
        if (chat.exists) {
          const chatUpdate: Record<string, unknown> = {
            messageDeletionRevision: FieldValue.increment(1),
            updatedAt: FieldValue.serverTimestamp(),
          };
          if (!(lastMessageAt instanceof Timestamp) ||
              lastMessageAt.toMillis() <= previewCutoff.toMillis()) {
            Object.assign(chatUpdate, {
              lastMessagePreview: FieldValue.delete(),
              lastMessageAt: FieldValue.delete(),
              lastMessageSenderUid: FieldValue.delete(),
              textRetentionPurgedAt: FieldValue.serverTimestamp(),
            });
          }
          batch.update(chatRef, chatUpdate);
        }
      }

      try {
        await batch.commit();
        messages += batchMessages;
      } catch (error) {
        logger.error("Chat text deletion batch failed; scheduled sweep will retry.", {
          errorName: error instanceof Error ? error.name : "unknown",
        });
        failures += batchMessages;
        break;
      }
    }
    if (snapshot.size < RETENTION_BATCH_SIZE) break;
  }
  return { messages, failures };
}

/**
 * Hides and recursively removes temporary direct conversations four hours
 * after the first server-recorded message. Message activity never moves expiry.
 * Active legal holds fail closed and defer the whole conversation.
 */
/**
 * One-time, cursor-persisted migration for legacy temporary chats that predate
 * immutable first-message timestamps. It derives the clock only from the
 * earliest server-created message; it never substitutes chat creation/last activity.
 */
async function backfillLegacyTemporaryChatClocks(): Promise<number> {
  const db = getFirestore();
  const controlRef = db.collection("chatRetentionControl").doc("temporary-first-message-clock-v1");
  const control = await controlRef.get();
  if (control.data()?.completed === true) return 0;
  const cursorId = typeof control.data()?.cursorChatId === "string"
    ? control.data()!.cursorChatId as string
    : null;
  let query = db.collection("directChats")
    .where("retentionMode", "==", "temporary")
    .orderBy(FieldPath.documentId())
    .limit(RETENTION_BATCH_SIZE);
  if (cursorId) query = query.startAfter(cursorId);
  const page = await query.get();
  let failures = 0;
  for (const chat of page.docs) {
    const data = chat.data();
    if (data.temporaryRetentionStartedAt instanceof Timestamp &&
        data.temporaryRetentionExpiresAt instanceof Timestamp) continue;
    const firstMessagePage = await chat.ref.collection("messages")
      .orderBy("createdAt", "asc")
      .limit(1)
      .get();
    const firstMessage = firstMessagePage.docs[0]?.data();
    if (!(firstMessage?.createdAt instanceof Timestamp)) {
      // No trustworthy first-message timestamp: fail closed and leave the
      // conversation untouched for explicit data repair rather than guessing.
      await chat.ref.set({
        retentionMigrationStatus: "first_message_clock_unavailable",
        retentionMigrationCheckedAt: FieldValue.serverTimestamp(),
      }, { merge: true });
      failures += 1;
      continue;
    }
    const firstMessageAt = firstMessage.createdAt as Timestamp;
    await chat.ref.set({
      temporaryRetentionStartedAt: firstMessageAt,
      temporaryRetentionExpiresAt: Timestamp.fromMillis(firstMessageAt.toMillis() + TEMPORARY_CHAT_RETENTION_MS),
      temporaryRetentionClockVersion: 1,
      retentionMigrationStatus: "first_message_clock_backfilled",
      retentionMigrationCheckedAt: FieldValue.serverTimestamp(),
      updatedAt: FieldValue.serverTimestamp(),
    }, { merge: true });
  }
  await controlRef.set({
    cursorChatId: page.empty ? FieldValue.delete() : page.docs[page.docs.length - 1].id,
    completed: page.size < RETENTION_BATCH_SIZE,
    processedAt: FieldValue.serverTimestamp(),
    failures: FieldValue.increment(failures),
    updatedAt: FieldValue.serverTimestamp(),
  }, { merge: true });
  return failures;
}

export async function runTemporaryChatRetentionSweep(): Promise<{
  chats: number; messages: number; notifications: number; mediaAssets: number; failures: number;
}> {
  const db = getFirestore();
  const now = Date.now();
  const dueAt = Timestamp.fromMillis(now);
  let failures = await backfillLegacyTemporaryChatClocks();
  let chats = 0;
  let messages = 0;
  let notifications = 0;
  let mediaAssets = 0;
  let cursor: FirebaseFirestore.QueryDocumentSnapshot | undefined;

  while (true) {
    let query = db.collection("directChats")
      .where("retentionMode", "==", "temporary")
      .where("temporaryRetentionExpiresAt", "<=", dueAt)
      .orderBy("temporaryRetentionExpiresAt", "asc")
      .limit(RETENTION_BATCH_SIZE);
    if (cursor) query = query.startAfter(cursor);
    const page = await query.get();
    if (page.empty) break;
    cursor = page.docs[page.docs.length - 1];

    for (const chatDoc of page.docs) {
      const chatRef = chatDoc.ref;
      try {
        const prepared = await db.runTransaction(async (transaction) => {
          const fresh = await transaction.get(chatRef);
          if (!fresh.exists) return { ready: false as const, reason: "missing" as const };
          const data = fresh.data() ?? {};
          if (data.retentionMode !== "temporary") return { ready: false as const, reason: "mode_changed" as const };
          if (data.retentionDeletionStatus === "completed") return { ready: false as const, reason: "completed" as const };
          if (!(data.temporaryRetentionStartedAt instanceof Timestamp) ||
              !(data.temporaryRetentionExpiresAt instanceof Timestamp)) {
            throw new Error("TEMPORARY_CHAT_FIRST_MESSAGE_CLOCK_MISSING");
          }
          if (!isTemporaryChatDeletionDue(
            data.retentionMode,
            data.temporaryRetentionStartedAt.toMillis(),
            now,
          )) return { ready: false as const, reason: "not_due" as const };
          if (data.legalHoldStatus === "active") {
            transaction.update(chatRef, {
              retentionDeletionStatus: "legal_hold_blocked",
              retentionDeletionCheckedAt: FieldValue.serverTimestamp(),
              updatedAt: FieldValue.serverTimestamp(),
            });
            return { ready: false as const, reason: "legal_hold" as const };
          }
          transaction.update(chatRef, {
            retentionDeletionStatus: "deletion_pending",
            retentionDeletionRequestedAt: FieldValue.serverTimestamp(),
            retentionDeletionReason: "temporary_first_message_four_hour_expiry",
            updatedAt: FieldValue.serverTimestamp(),
          });
          return {
            ready: true as const,
            participantUids: Array.isArray(data.participantUids)
              ? data.participantUids.filter((value: unknown): value is string => typeof value === "string")
              : [],
            firstMessageAt: data.temporaryRetentionStartedAt,
          };
        });
        if (!prepared.ready) continue;

        const messageIds: string[] = [];
        const mediaIds = new Set<string>();
        let messageCursor: FirebaseFirestore.QueryDocumentSnapshot | undefined;
        let heldContentFound = false;
        let queuedMediaCount = 0;
        while (true) {
          let messageQuery = chatRef.collection("messages")
            .orderBy(FieldPath.documentId())
            .limit(RETENTION_BATCH_SIZE);
          if (messageCursor) messageQuery = messageQuery.startAfter(messageCursor);
          const messagePage = await messageQuery.get();
          if (messagePage.empty) break;
          messageCursor = messagePage.docs[messagePage.docs.length - 1];
          for (const messageDoc of messagePage.docs) {
            const data = messageDoc.data();
            if (data.legalHoldStatus === "active") heldContentFound = true;
            messageIds.push(messageDoc.id);
            if (typeof data.mediaId === "string") mediaIds.add(data.mediaId);
            if (Array.isArray(data.mediaIds)) {
              for (const id of data.mediaIds) if (typeof id === "string") mediaIds.add(id);
            }
            if (Array.isArray(data.attachments)) {
              for (const item of data.attachments) {
                if (item && typeof item === "object" &&
                    typeof (item as Record<string, unknown>).mediaId === "string") {
                  mediaIds.add((item as Record<string, unknown>).mediaId as string);
                }
              }
            }
          }
          if (messagePage.size < RETENTION_BATCH_SIZE) break;
        }

        // Include every asset linked to the conversation, even if a legacy
        // message document lost its mediaId reference.
        let linkedAssetCursor: FirebaseFirestore.QueryDocumentSnapshot | undefined;
        while (true) {
          let linkedAssetQuery = db.collection("mediaAssets")
            .where("linkedConversationId", "==", chatRef.id)
            .limit(RETENTION_BATCH_SIZE);
          if (linkedAssetCursor) linkedAssetQuery = linkedAssetQuery.startAfter(linkedAssetCursor);
          const linkedAssetPage = await linkedAssetQuery.get();
          if (linkedAssetPage.empty) break;
          linkedAssetCursor = linkedAssetPage.docs[linkedAssetPage.docs.length - 1];
          for (const assetDoc of linkedAssetPage.docs) mediaIds.add(assetDoc.id);
          if (linkedAssetPage.size < RETENTION_BATCH_SIZE) break;
        }
        const assetRefs = [...mediaIds].map((id) => db.collection("mediaAssets").doc(id));
        for (let offset = 0; offset < assetRefs.length; offset += 100) {
          const snapshots = await db.getAll(...assetRefs.slice(offset, offset + 100));
          if (snapshots.some((asset) => asset.exists && asset.data()?.legalHoldStatus === "active")) {
            heldContentFound = true;
            break;
          }
        }
        if (heldContentFound) {
          await chatRef.update({
            retentionDeletionStatus: "legal_hold_blocked",
            retentionDeletionCheckedAt: FieldValue.serverTimestamp(),
            updatedAt: FieldValue.serverTimestamp(),
          });
          continue;
        }

        for (let offset = 0; offset < assetRefs.length; offset += 100) {
          const assetSnapshots = await db.getAll(...assetRefs.slice(offset, offset + 100));
          for (const assetSnapshot of assetSnapshots) {
          if (!assetSnapshot.exists) continue;
          const asset = assetSnapshot.data() ?? {};
          if (!["chat", "room"].includes(String(asset.mediaPurpose))) continue;
          await assetSnapshot.ref.update({
            status: "manual_deletion_pending",
            retentionExpiresAt: Timestamp.fromMillis(now),
            manualDeletionRequestedAt: FieldValue.serverTimestamp(),
            deletionReason: "temporary_chat_full_expiry",
            updatedAt: FieldValue.serverTimestamp(),
          });
          mediaAssets += 1;
          queuedMediaCount += 1;
          }
        }

        for (const participantUid of prepared.participantUids) {
          const notificationRef = db.collection("users").doc(participantUid).collection("notifications");
          let notificationCursor: FirebaseFirestore.QueryDocumentSnapshot | undefined;
          while (true) {
            let notificationQuery = notificationRef.where("chatId", "==", chatRef.id)
              .limit(RETENTION_BATCH_SIZE);
            if (notificationCursor) notificationQuery = notificationQuery.startAfter(notificationCursor);
            const notificationPage = await notificationQuery.get();
            if (notificationPage.empty) break;
            notificationCursor = notificationPage.docs[notificationPage.docs.length - 1];
            const batch = db.batch();
            for (const notification of notificationPage.docs) batch.delete(notification.ref);
            await batch.commit();
            notifications += notificationPage.size;
            if (notificationPage.size < RETENTION_BATCH_SIZE) break;
          }
          // Legacy direct-message notifications may not carry chatId.
          for (let offset = 0; offset < messageIds.length; offset += 400) {
            const batch = db.batch();
            const ids = messageIds.slice(offset, offset + 400);
            for (const messageId of ids) batch.delete(notificationRef.doc(messageId));
            await batch.commit();
          }
        }

        // Persist a content-free audit intent before recursive deletion so a
        // crash cannot erase the evidence that cleanup was requested.
        const auditId = `${chatRef.id}_${prepared.firstMessageAt.toMillis()}`;
        const auditRef = db.collection("chatRetentionDeletionAudit").doc(auditId);
        await auditRef.set({
          chatId: chatRef.id,
          auditId,
          retentionMode: "temporary",
          firstMessageAt: prepared.firstMessageAt,
          deletionStartedAt: FieldValue.serverTimestamp(),
          deletedMessageCount: messageIds.length,
          queuedMediaCount,
          outcome: "deletion_started",
          createdAt: FieldValue.serverTimestamp(),
        }, { merge: true });
        // recursiveDelete covers messages, read receipts and any future chat
        // subcollections; the audit record contains no message/media content.
        await db.recursiveDelete(chatRef);
        await auditRef.set({
          deletedAt: FieldValue.serverTimestamp(),
          outcome: "conversation_data_deleted_media_queued",
        }, { merge: true });
        chats += 1;
        messages += messageIds.length;
      } catch (error) {
        failures += 1;
        logger.error("Temporary chat deletion failed; pending conversation remains retryable.", {
          chatId: chatRef.id,
          errorName: error instanceof Error ? error.name : "unknown",
        });
      }
    }
    if (page.size < RETENTION_BATCH_SIZE) break;
  }

  if (mediaAssets > 0) {
    const mediaResult = await runChatMediaRetentionSweep(["chat", "room"]);
    failures += mediaResult.failures;
  }
  return { chats, messages, notifications, mediaAssets, failures };
}

export const enforceTemporaryChatRetention = onSchedule(
  { schedule: "every 1 minutes", timeZone: "UTC", timeoutSeconds: 540, memory: "512MiB" },
  async () => {
    if (!jobsMayRun()) return;
    const result = await runTemporaryChatRetentionSweep();
    logger.info("Temporary full-conversation retention sweep completed.", result);
  },
);

async function deleteExpiredMediaOperationalAudit(): Promise<number> {
  const db = getFirestore();
  const cutoff = Timestamp.fromMillis(Date.now() - 90 * 24 * 60 * 60 * 1000);
  let deleted = 0;
  while (true) {
    const snapshot = await db.collection("mediaAccessAudit")
      .where("createdAt", "<=", cutoff)
      .orderBy("createdAt", "asc")
      .limit(RETENTION_BATCH_SIZE)
      .get();
    if (snapshot.empty) break;
    const batch = db.batch();
    for (const entry of snapshot.docs) batch.delete(entry.ref);
    await batch.commit();
    deleted += snapshot.size;
    if (snapshot.size < RETENTION_BATCH_SIZE) break;
  }
  return deleted;
}

function configuredMediaBucketName(): string | null {
  if (typeof process.env.x_mood_MEDIA_BUCKET_NAME === "string" && process.env.x_mood_MEDIA_BUCKET_NAME.trim()) {
    return process.env.x_mood_MEDIA_BUCKET_NAME.trim();
  }
  try {
    const config = JSON.parse(process.env.FIREBASE_CONFIG ?? "{}") as Record<string, unknown>;
    return typeof config.storageBucket === "string" && config.storageBucket.trim()
      ? config.storageBucket.trim()
      : null;
  } catch {
    return null;
  }
}

export function isKnownDeletedMediaObjectPath(
  asset: Record<string, unknown>,
  objectPath: string,
  ownerUid: string,
  mediaId: string,
): boolean {
  const deterministicOriginal = `quarantine/${ownerUid}/${mediaId}`;
  const deterministicDerivatives = [
    "preview.webp", "animation.gif", "audio.mp3", "video.mp4", "document.pdf",
  ].map((filename) => `processed/${ownerUid}/${mediaId}/${filename}`);
  const candidates = [
    asset.objectPath,
    deterministicOriginal,
    ...deterministicDerivatives,
    ...(Array.isArray(asset.derivedObjectPaths) ? asset.derivedObjectPaths : []),
    ...(Array.isArray(asset.deletedObjectPaths) ? asset.deletedObjectPaths : []),
  ];
  return candidates.some((candidate) => candidate === objectPath);
}

async function handleLateExpiredChatMediaDerivative(event: Parameters<typeof onObjectFinalized>[1] extends (event: infer T) => unknown ? T : never): Promise<void> {
  const object = event.data;
  const objectPath = typeof object.name === "string" ? object.name : "";
  const parts = objectPath.split("/");
  const isOriginal = parts.length === 3 && parts[0] === "quarantine";
  const isDerived = parts.length === 4 && parts[0] === "processed" &&
    ["preview.webp", "animation.gif", "audio.mp3", "video.mp4", "document.pdf"].includes(parts[3]);
  if (!isOriginal && !isDerived) return;
  const ownerUid = parts[1];
  const mediaId = parts[2];
  const generation = Number(object.generation);
  if (!/^[0-9a-f-]{36}$/i.test(mediaId) || !Number.isSafeInteger(generation) || generation <= 0) return;

  const db = getFirestore();
  const assetRef = db.collection("mediaAssets").doc(mediaId);
  const assetSnapshot = await assetRef.get();
  if (!assetSnapshot.exists) return;
  const asset = assetSnapshot.data() ?? {};
  if (asset.ownerUid !== ownerUid ||
      !["chat", "room", "profile_album", "story", "avatar_cover", "sticker"].includes(String(asset.mediaPurpose)) ||
      asset.legalHoldStatus === "active" ||
      !isKnownDeletedMediaObjectPath(asset, objectPath, ownerUid, mediaId)) return;

  const manualDeletionState = ["manual_deletion_pending", "manually_deleted", "rejected"].includes(String(asset.status));
  const purpose = String(asset.mediaPurpose);
  const expiry = asset.retentionExpiresAt instanceof Timestamp
    ? asset.retentionExpiresAt
    : purpose === "sticker" && asset.finalizedAt instanceof Timestamp
      ? Timestamp.fromMillis(asset.finalizedAt.toMillis() + STICKER_MEDIA_RETENTION_MS)
      : purpose === "chat" || purpose === "room"
        ? typeof asset.linkedMessageId !== "string"
          ? null
          : asset.mediaSentAt instanceof Timestamp
            ? Timestamp.fromMillis(asset.mediaSentAt.toMillis() + CHAT_MEDIA_RETENTION_MS)
            : asset.createdAt instanceof Timestamp
              ? Timestamp.fromMillis(asset.createdAt.toMillis() + CHAT_MEDIA_RETENTION_MS)
              : null
        : purpose === "profile_album"
          ? asset.createdAt instanceof Timestamp
            ? Timestamp.fromMillis(asset.createdAt.toMillis() + 7 * 24 * 60 * 60 * 1000)
            : null
          : purpose === "story" && asset.storyExpiresAt instanceof Timestamp
            ? asset.storyExpiresAt
            : null;
  if (!manualDeletionState && asset.status !== "self_destructed" &&
      (!expiry || expiry.toMillis() > Date.now())) return;

  await getStorage().bucket(object.bucket).file(objectPath, { generation }).delete({
    ignoreNotFound: true,
    ifGenerationMatch: generation,
  });
  await db.collection("mediaAccessAudit").add({
    actorUid: "system-retention",
    mediaId,
    action: isOriginal
      ? "late_chat_media_original_deleted"
      : "late_chat_media_derivative_deleted",
    objectGeneration: String(generation),
    outcome: "success",
    purpose: asset.mediaPurpose,
    createdAt: FieldValue.serverTimestamp(),
    expiresAt: Timestamp.fromMillis(Date.now() + 90 * 24 * 60 * 60 * 1000),
  });
}

// Storage trigger registration needs a real bucket name. Unit tests intentionally
// import this module without Firebase deployment config, so do not register an
// unusable trigger in that environment.
const configuredBucket = configuredMediaBucketName();
export const removeLateExpiredChatMediaDerivative = configuredBucket
  ? onObjectFinalized({ bucket: configuredBucket }, handleLateExpiredChatMediaDerivative)
  : undefined;

/** Deletes only user-shared direct-chat and room media; independent media purposes are excluded. */
export const enforceChatMediaRetention = onSchedule(
  { schedule: "every 5 minutes", timeZone: "UTC", timeoutSeconds: 540, memory: "512MiB" },
  async () => {
    if (!jobsMayRun()) return;
    const result = await runChatMediaRetentionSweep(["chat", "room"]);
    logger.info("Chat and room media retention sweep completed.", result);
  },
);

/** Daily reconciliation for the seven-day profile gallery lifecycle. */
export const enforceProfileAlbumRetention = onSchedule(
  { schedule: "every 24 hours", timeZone: "UTC", timeoutSeconds: 540, memory: "512MiB" },
  async () => {
    if (!jobsMayRun()) return;
    const result = await runProfileAlbumRetentionSweep();
    logger.info("Profile album retention sweep completed.", result);
  },
);

/** Hourly reconciliation for stories; the story's server expiry remains authoritative. */
export const enforceStoryMediaRetention = onSchedule(
  { schedule: "every 1 hours", timeZone: "UTC", timeoutSeconds: 540, memory: "512MiB" },
  async () => {
    if (!jobsMayRun()) return;
    const result = await runStoryMediaRetentionSweep();
    logger.info("Story media retention sweep completed.", result);
  },
);

/** Daily reconciliation for the thirty-day avatar/cover lifecycle and default fallback. */
export const enforceAvatarCoverRetention = onSchedule(
  { schedule: "every 24 hours", timeZone: "UTC", timeoutSeconds: 540, memory: "512MiB" },
  async () => {
    if (!jobsMayRun()) return;
    const result = await runAvatarCoverRetentionSweep();
    logger.info("Avatar and cover retention sweep completed.", result);
  },
);

/** Reconciles owner sticker assets on their independent one-hour UTC lifecycle. */
export const enforceStickerMediaRetention = onSchedule(
  { schedule: "every 1 hours", timeZone: "UTC", timeoutSeconds: 540, memory: "512MiB" },
  async () => {
    if (!jobsMayRun()) return;
    const result = await runStickerMediaRetentionSweep();
    logger.info("Sticker media retention sweep completed.", result);
  },
);

/** Applies normal seven-day and important thirty-day text retention; temporary chats await their separate full-conversation technical lifecycle. Bilateral participant consent is not required. */
export const enforceChatTextRetention = onSchedule(
  { schedule: "every 24 hours", timeZone: "UTC", timeoutSeconds: 540, memory: "512MiB" },
  async () => {
    if (!jobsMayRun()) return;
    const result = await runChatTextRetentionSweep();
    logger.info("Chat text retention sweep completed.", result);
  },
);

/** Removes operational media access logs after the approved 90-day period. */
export const enforceMediaOperationalAuditRetention = onSchedule(
  { schedule: "every 24 hours", timeZone: "UTC", timeoutSeconds: 300, memory: "256MiB" },
  async () => {
    if (!jobsMayRun()) return;
    const deleted = await deleteExpiredMediaOperationalAudit();
    logger.info("Media operational audit retention sweep completed.", { deleted });
  },
);
