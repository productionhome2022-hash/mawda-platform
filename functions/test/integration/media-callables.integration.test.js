const test = require("node:test");
const { after } = require("node:test");
const assert = require("node:assert/strict");

// Configure the Admin Storage SDK before importing any module that loads it.
// The emulator listens on plain HTTP even when the CLI host variable carries a scheme.
const rawStorageEmulatorHost = process.env.FIREBASE_STORAGE_EMULATOR_HOST ?? "127.0.0.1:9199";
const storageEmulatorHost = rawStorageEmulatorHost.replace("https://", "").replace("http://", "");
process.env.STORAGE_EMULATOR_HOST = `http://${storageEmulatorHost}`;
const MEDIA_TEST_PROJECT_ID = "demo-x-mood-platform-media";
const testScannerSecret = "scanner-callback-test-secret-".padEnd(48, "x");
const testScannerProvider = "clamav-x-mood-platform-gateway";
// defineString defaults are deployment configuration; explicitly seed the
// emulator test process so the callback exercises the same provider identity.
process.env.x_mood_MEDIA_SCANNER_HMAC_SECRET = testScannerSecret;
process.env.x_mood_MEDIA_SCANNER_PROVIDER = testScannerProvider;
if (process.env.x_mood_MEDIA_SCANNER_HMAC_SECRET !== testScannerSecret ||
    process.env.x_mood_MEDIA_SCANNER_PROVIDER !== testScannerProvider) {
  throw new Error("SCANNER_CALLBACK_TEST_CONFIGURATION_MISSING");
}
const { EventEmitter } = require("node:events");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const { generateKeyPairSync } = require("node:crypto");

// Import the callable module before initializeApp(). This intentionally guards
// against eager Admin SDK access during the Functions entry-point import phase.
const {
  createMediaUploadIntent,
  listOwnerMediaAssets,
  finalizeMediaUpload,
  getOwnerMediaInspectionUrl,
  ownerMediaInspectionStream,
  getOwnerMediaSafePreview,
  cleanupExpiredMediaUploadIntents,
  sendChatImageAttachment,
  getChatImageAttachmentUrl,
  getMediaSaverAttachmentUrl,
  sendChatMediaAttachment,
  getChatMediaAttachmentUrl,
  deleteMediaAssetForMessage,
  createMediaScanVerdictHandler,
} = require("../../lib/media");

const { createMemberStory, listMemberStories, placeMediaLegalHold, getRoomMessages, getDirectMessages, deleteDirectMessageForEveryone } = require("../../lib/index");
const { initializeApp, getApps } = require("firebase-admin/app");
const { getFirestore, Timestamp } = require("firebase-admin/firestore");
const { getStorage } = require("firebase-admin/storage");
const { randomUUID, createHash, createHmac } = require("node:crypto");

// Signed URL generation needs a signer even when the target is the Storage Emulator.
// Generate an ephemeral, test-only service account key; never use production credentials.
const testKey = generateKeyPairSync("rsa", { modulusLength: 2048 }).privateKey
  .export({ type: "pkcs8", format: "pem" });
const testCredentialsPath = path.join(os.tmpdir(), `X-Mood-Platform-media-test-${process.pid}.json`);
fs.writeFileSync(testCredentialsPath, JSON.stringify({
  type: "service_account", project_id: MEDIA_TEST_PROJECT_ID, private_key_id: "test-only",
  private_key: testKey,
  client_email: `firebase-adminsdk@${MEDIA_TEST_PROJECT_ID}.iam.gserviceaccount.com`,
  client_id: "123456789012345678901", token_uri: "https://oauth2.googleapis.com/token",
}), { mode: 0o600 });
process.env.GOOGLE_APPLICATION_CREDENTIALS = testCredentialsPath;
after(() => { try { fs.unlinkSync(testCredentialsPath); } catch {} });

if (getApps().length === 0) {
  initializeApp({ projectId: MEDIA_TEST_PROJECT_ID, storageBucket: `${MEDIA_TEST_PROJECT_ID}.appspot.com` });
}
const db = getFirestore();
const { runChatMediaRetentionSweep } = require("../../lib/retention");

function ownerRequest(uid, data = {}) {
  return {
    data,
    auth: {
      uid,
      token: {
        platformOwner: true,
        platformOwnerUid: uid,
        auth_time: Math.floor(Date.now() / 1000),
        firebase: { sign_in_provider: "password", sign_in_second_factor: "phone" },
      },
    },
  };
}

function memberRequest(uid, provider = "password") {
  return {
    data: { status: "pending_security_scan", uploaderType: "all" },
    auth: {
      uid,
      token: {
        auth_time: Math.floor(Date.now() / 1000),
        firebase: { sign_in_provider: provider },
      },
    },
  };
}

async function reserveFixtureQuota(uid, bytes) {
  await db.collection("mediaUploadQuotas").doc(uid).set({
    activeUploads: 1,
    activeBytes: bytes,
    dailyBytes: bytes,
    dailyWindow: new Date().toISOString().slice(0, 10),
  });
}

async function auditEvents(uid) {
  const snapshot = await db.collection("mediaAccessAudit")
    .where("actorUid", "==", uid)
    .get();
  return snapshot.docs.map((doc) => doc.data());
}


test("members cannot create PDF chat or room upload intents", async () => {
  for (const purpose of ["chat", "room"]) {
    const uid = `member-pdf-denied-${purpose}-${Date.now()}-${Math.random()}`;
    await assert.rejects(
      () => createMediaUploadIntent.run({
        data: { originalName: "policy.pdf", contentType: "application/pdf", sizeBytes: 12, purpose },
        auth: memberRequest(uid).auth,
      }),
      (error) => error && error.code === "permission-denied",
    );
    const assets = await db.collection("mediaAssets").where("ownerUid", "==", uid).get();
    assert.equal(assets.empty, true);
  }
});

test("only a fresh MFA-authenticated platform owner may create PDF chat and room upload intents", async () => {
  for (const purpose of ["chat", "room"]) {
    const uid = `owner-pdf-allowed-${purpose}-${Date.now()}-${Math.random()}`;
    const intent = await createMediaUploadIntent.run(ownerRequest(uid, {
      originalName: "owner-document.pdf", contentType: "application/pdf", sizeBytes: 12, purpose,
    }));
    const assetRef = db.collection("mediaAssets").doc(intent.mediaId);
    const asset = await assetRef.get();
    assert.equal(asset.data().uploaderRole, "platform_owner");
    assert.equal(asset.data().mediaPurpose, purpose);
    await Promise.all([
      assetRef.delete(),
      db.collection("mediaUploadQuotas").doc(uid).delete(),
    ]);
  }

  const staleUid = `owner-pdf-stale-mfa-${Date.now()}-${Math.random()}`;
  const stale = ownerRequest(staleUid, {
    originalName: "stale.pdf", contentType: "application/pdf", sizeBytes: 12, purpose: "chat",
  });
  stale.auth.token.auth_time -= 16 * 60;
  await assert.rejects(
    () => createMediaUploadIntent.run(stale),
    (error) => error && error.code === "permission-denied",
  );
});

test("owner media privileges require the owner claim UID to match the authenticated UID", async () => {
  const uid = `owner-claim-mismatch-${Date.now()}-${Math.random()}`;
  const request = ownerRequest(uid, {
    originalName: "forged-owner.pdf", contentType: "application/pdf", sizeBytes: 12, purpose: "chat",
  });
  request.auth.token.platformOwnerUid = "different-owner-uid";
  await assert.rejects(
    () => createMediaUploadIntent.run(request),
    (error) => error && error.code === "permission-denied",
  );
  await assert.rejects(
    () => listOwnerMediaAssets.run(request),
    (error) => error && error.code === "permission-denied",
  );
  const assets = await db.collection("mediaAssets").where("ownerUid", "==", uid).get();
  assert.equal(assets.empty, true);
});

test("owner media listing succeeds and writes a success audit event", async () => {
  const uid = `owner-${Date.now()}-${Math.random()}`;
  const result = await listOwnerMediaAssets.run(ownerRequest(uid));
  assert.deepEqual(result.assets, []);
  assert.equal(result.hasMore, false);
  const events = await auditEvents(uid);
  assert.ok(events.some((event) =>
    event.action === "owner_media_asset_listed" && event.outcome === "success"));
});

for (const [label, request] of [
  ["ordinary member", (uid) => memberRequest(uid)],
  ["anonymous guest", (uid) => memberRequest(uid, "anonymous")],
  ["owner with stale MFA", (uid) => ({
    ...ownerRequest(uid),
    auth: {
      ...ownerRequest(uid).auth,
      token: {
        ...ownerRequest(uid).auth.token,
        auth_time: Math.floor(Date.now() / 1000) - 16 * 60,
      },
    },
  })],
]) {
  test(`${label} is denied and the denial is audited`, async () => {
    const uid = `${label.replace(/[^a-z]/gi, "-")}-${Date.now()}-${Math.random()}`;
    await assert.rejects(
      () => listOwnerMediaAssets.run(request(uid)),
      (error) => error && error.code === "permission-denied",
    );
    const events = await auditEvents(uid);
    assert.ok(events.some((event) =>
      event.action === "owner_media_asset_list_attempt" &&
      event.outcome === "denied" &&
      event.failureCode === "permission-denied"));
  });
}

test("owner invalid filters are rejected and audited", async () => {
  const uid = `owner-invalid-filter-${Date.now()}-${Math.random()}`;
  await assert.rejects(
    () => listOwnerMediaAssets.run(ownerRequest(uid, { uploaderType: "guest;member" })),
    (error) => error && error.code === "invalid-argument",
  );
  const events = await auditEvents(uid);
  assert.ok(events.some((event) =>
    event.action === "owner_media_asset_list_attempt" &&
    event.outcome === "denied" &&
    event.failureCode === "invalid-uploader-type"));
});

test("finalize callable accepts a matching quarantined PNG and audits the result", async () => {
  const uid = `uploader-${Date.now()}-${Math.random()}`;
  const mediaId = randomUUID();
  const objectPath = `quarantine/${uid}/${mediaId}`;
  const bytes = Buffer.from([0x89,0x50,0x4e,0x47,0x0d,0x0a,0x1a,0x0a,0x00,0x00,0x00,0x00]);
  await reserveFixtureQuota(uid, bytes.length);
  await db.collection("mediaAssets").doc(mediaId).create({
    mediaId, ownerUid: uid, objectPath, uploaderType: "member", mediaPurpose: "profile_album",
    retentionPolicyStatus: "seven_day_profile_album",
    declaredContentType: "image/png", declaredSizeBytes: bytes.length,
    status: "upload_authorized",
  });
  await getStorage().bucket().file(objectPath).save(bytes, {
    metadata: { contentType: "image/png" },
  });

  const result = await finalizeMediaUpload.run({
    data: { mediaId },
    auth: { uid, token: { firebase: { sign_in_provider: "password" } } },
  });
  assert.equal(result.status, "pending_security_scan");
  const asset = await db.collection("mediaAssets").doc(mediaId).get();
  assert.equal(asset.data().status, "pending_security_scan");
  assert.equal(asset.data().retentionPolicyStatus, "seven_day_profile_album");
  assert.ok(asset.data().retentionExpiresAt instanceof Timestamp);
  assert.ok(asset.data().retentionExpiresAt.toMillis() >= Date.now() + 6 * 24 * 60 * 60 * 1000);
  assert.ok(asset.data().retentionExpiresAt.toMillis() <= Date.now() + 7 * 24 * 60 * 60 * 1000 + 5000);
  assert.ok((await auditEvents(uid)).some((event) =>
    event.action === "media_upload_validation" && event.outcome === "pending_security_scan"));
});

test("story upload requires and preserves its explicit expiry as the retention deadline", async () => {
  const uid = `story-uploader-${Date.now()}-${Math.random()}`;
  const intentExpiry = Date.now() + 60 * 60 * 1000;
  const intent = await createMediaUploadIntent.run({
    data: {
      originalName: "story.png",
      contentType: "image/png",
      sizeBytes: 12,
      purpose: "story",
      storyExpiresAtMs: intentExpiry,
    },
    auth: { uid, token: { firebase: { sign_in_provider: "password" } } },
  });
  const assetRef = db.collection("mediaAssets").doc(intent.mediaId);
  const before = await assetRef.get();
  assert.equal(before.data().retentionPolicyStatus, "delete_at_story_expiry");
  assert.equal(before.data().storyExpiresAt.toMillis(), intentExpiry);
  const bytes = Buffer.from([0x89,0x50,0x4e,0x47,0x0d,0x0a,0x1a,0x0a,0x00,0x00,0x00,0x00]);
  const file = getStorage().bucket().file(before.data().objectPath);
  await file.save(bytes, { metadata: { contentType: "image/png" } });

  const result = await finalizeMediaUpload.run({
    data: { mediaId: intent.mediaId },
    auth: { uid, token: { firebase: { sign_in_provider: "password" } } },
  });
  assert.equal(result.status, "pending_security_scan");
  const after = await assetRef.get();
  assert.equal(after.data().retentionExpiresAt.toMillis(), intentExpiry);
  assert.equal(after.data().storyExpiresAt.toMillis(), intentExpiry);
  await Promise.all([
    assetRef.delete().catch(() => undefined),
    db.collection("mediaUploadQuotas").doc(uid).delete().catch(() => undefined),
    file.delete({ ignoreNotFound: true }).catch(() => undefined),
  ]);
});

test("custom avatar and cover uploads receive a 30-day expiry after validation", async () => {
  const uid = `avatar-cover-uploader-${Date.now()}-${Math.random()}`;
  const intent = await createMediaUploadIntent.run({
    data: {
      originalName: "avatar.png", contentType: "image/png", sizeBytes: 12,
      purpose: "avatar_cover",
    },
    auth: { uid, token: { firebase: { sign_in_provider: "password" } } },
  });
  const assetRef = db.collection("mediaAssets").doc(intent.mediaId);
  const before = await assetRef.get();
  assert.equal(before.data().retentionPolicyStatus, "thirty_day_avatar_cover");
  const bytes = Buffer.from([0x89,0x50,0x4e,0x47,0x0d,0x0a,0x1a,0x0a,0x00,0x00,0x00,0x00]);
  const file = getStorage().bucket().file(before.data().objectPath);
  await file.save(bytes, { metadata: { contentType: "image/png" } });
  const result = await finalizeMediaUpload.run({
    data: { mediaId: intent.mediaId },
    auth: { uid, token: { firebase: { sign_in_provider: "password" } } },
  });
  assert.equal(result.status, "pending_security_scan");
  const after = await assetRef.get();
  assert.ok(after.data().retentionExpiresAt instanceof Timestamp);
  assert.ok(after.data().retentionExpiresAt.toMillis() >= Date.now() + 29 * 24 * 60 * 60 * 1000);
  await Promise.all([
    assetRef.delete().catch(() => undefined),
    db.collection("mediaUploadQuotas").doc(uid).delete().catch(() => undefined),
    file.delete({ ignoreNotFound: true }).catch(() => undefined),
  ]);
});

test("finalize callable rejects and deletes a file whose bytes contradict its declared type", async () => {
  const uid = `uploader-invalid-${Date.now()}-${Math.random()}`;
  const mediaId = randomUUID();
  const objectPath = `quarantine/${uid}/${mediaId}`;
  const bytes = Buffer.from("MZ executable");
  await db.collection("mediaAssets").doc(mediaId).create({
    mediaId, ownerUid: uid, objectPath, uploaderType: "member",
    declaredContentType: "image/png", declaredSizeBytes: bytes.length,
    status: "upload_authorized",
  });
  await reserveFixtureQuota(uid, bytes.length);
  const file = getStorage().bucket().file(objectPath);
  await file.save(bytes, { metadata: { contentType: "image/png" } });

  await assert.rejects(
    () => finalizeMediaUpload.run({
      data: { mediaId },
      auth: { uid, token: { firebase: { sign_in_provider: "password" } } },
    }),
    (error) => error && error.code === "invalid-argument",
  );
  const asset = await db.collection("mediaAssets").doc(mediaId).get();
  assert.equal(asset.data().status, "rejected");
  const [exists] = await file.exists();
  assert.equal(exists, false);
  assert.ok((await auditEvents(uid)).some((event) =>
    event.action === "media_upload_validation" && event.outcome === "rejected"));
});

test("upload intent reserves per-user quota atomically and audits the capability issuance", async () => {
  const uid = `quota-uploader-${Date.now()}-${Math.random()}`;
  const result = await createMediaUploadIntent.run({
    data: { originalName: "quota.png", contentType: "image/png", sizeBytes: 1024, purpose: "profile_album" },
    auth: { uid, token: { firebase: { sign_in_provider: "password" } } },
  });
  assert.equal(typeof result.mediaId, "string");
  assert.equal(typeof result.uploadUrl, "string");
  assert.ok(result.uploadUrl.startsWith("http"));
  const quota = await db.collection("mediaUploadQuotas").doc(uid).get();
  assert.equal(quota.data().activeUploads, 1);
  assert.equal(quota.data().activeBytes, 1024);
  const asset = await db.collection("mediaAssets").doc(result.mediaId).get();
  assert.equal(asset.data().status, "upload_authorized");
  assert.equal(asset.data().mediaPurpose, "profile_album");
  assert.equal(asset.data().retentionPolicyStatus, "seven_day_profile_album");
  assert.equal(asset.data().retentionExpiresAt, null);
  assert.ok((await auditEvents(uid)).some((event) =>
    event.action === "media_upload_intent_created" && event.outcome === "success"));
});

test("upload intent rejects a user who has exhausted the concurrent upload quota", async () => {
  const uid = `quota-exhausted-${Date.now()}-${Math.random()}`;
  await db.collection("mediaUploadQuotas").doc(uid).set({
    activeUploads: 5, activeBytes: 1024, dailyBytes: 1024,
    dailyWindow: new Date().toISOString().slice(0, 10),
  });
  await assert.rejects(
    () => createMediaUploadIntent.run({
      data: { originalName: "blocked.png", contentType: "image/png", sizeBytes: 1024, purpose: "profile_album" },
      auth: { uid, token: { firebase: { sign_in_provider: "password" } } },
    }),
    (error) => error && error.code === "resource-exhausted",
  );
});


test("signed upload intent binds exact byte range and create-only precondition; emulator finalization succeeds", async () => {
  const uid = `http-upload-${Date.now()}-${Math.random()}`;
  const png = Buffer.from([0x89,0x50,0x4e,0x47,0x0d,0x0a,0x1a,0x0a,0x00,0x00,0x00,0x00]);
  const intent = await createMediaUploadIntent.run({
    data: { originalName: "http-check.png", contentType: "image/png", sizeBytes: png.length, purpose: "chat" },
    auth: { uid, token: { firebase: { sign_in_provider: "password" } } },
  });

  const signedUrl = new URL(intent.uploadUrl);
  assert.equal(signedUrl.searchParams.get("ifGenerationMatch"), "0");
  assert.equal(intent.requiredHeaders["Content-Type"], "image/png");
  assert.equal(intent.requiredHeaders["x-goog-content-length-range"], `${png.length},${png.length}`);

  // The Storage Emulator does not implement signed PUT endpoints (returns 501).
  // Exercise object creation and generation preconditions through its Admin API;
  // the opt-in real-GCS HTTP test covers the signed URL wire protocol itself.
  const assetRef = db.collection("mediaAssets").doc(intent.mediaId);
  const assetBeforeFinalize = await assetRef.get();
  const file = getStorage().bucket().file(assetBeforeFinalize.data().objectPath);
  await file.save(png, {
    resumable: false,
    preconditionOpts: { ifGenerationMatch: 0 },
    metadata: { contentType: "image/png" },
  });

  const finalized = await finalizeMediaUpload.run({
    data: { mediaId: intent.mediaId },
    auth: { uid, token: { firebase: { sign_in_provider: "password" } } },
  });
  assert.equal(finalized.status, "pending_security_scan");
  const asset = await assetRef.get();
  assert.ok(asset.data().storageGeneration);
  assert.equal(asset.data().retentionExpiresAt, null,
    "the four-hour media clock must not start before the message is sent");
});

test("legacy owner inspection URL is disabled; the authenticated streaming endpoint rejects missing credentials", async () => {
  const uid = `http-owner-disabled-${Date.now()}-${Math.random()}`;
  await assert.rejects(
    () => getOwnerMediaInspectionUrl.run(ownerRequest(uid, {
      mediaId: "123e4567-e89b-12d3-a456-426614174000",
    })),
    (error) => error && error.code === "failed-precondition",
  );

  const response = new EventEmitter();
  response.statusCode = 200;
  response.headers = {};
  response.status = function (code) { this.statusCode = code; return this; };
  response.set = function (name, value) { this.headers[name.toLowerCase()] = value; return this; };
  response.send = function (body) { this.body = body; this.ended = true; this.emit("finish"); return this; };
  response.end = function (body) { this.body = body; this.ended = true; this.emit("finish"); return this; };
  await ownerMediaInspectionStream({
    method: "POST",
    get: () => "",
    body: { mediaId: "123e4567-e89b-12d3-a456-426614174000" },
  }, response);
  assert.equal(response.statusCode, 401);
  assert.equal(response.headers["cache-control"], "no-store");
  assert.equal(response.ended, true);
});


test("owner receives only a hash-verified WebP derivative and never a Storage URL", async () => {
  const uid = `safe-preview-owner-${Date.now()}-${Math.random()}`;
  const mediaId = randomUUID();
  const objectPath = `quarantine/uploader/${mediaId}`;
  const previewPath = `processed/uploader/${mediaId}/preview.webp`;
  const sourceGeneration = "1740000000000000";
  const previewBytes = Buffer.from("RIFF0000WEBP-safe-preview-fixture");
  const previewFile = getStorage().bucket().file(previewPath);
  await previewFile.save(previewBytes, {
    metadata: {
      contentType: "image/webp",
      metadata: {
        mediaId,
        sourceGeneration,
        scannerProvider: "clamav-x-mood-platform-gateway",
        processing: "sharp-decode-reencode-v1",
      },
    },
  });
  const [previewMetadata] = await previewFile.getMetadata();
  const { createHash } = require("node:crypto");
  const safePreviewSha256 = createHash("sha256").update(previewBytes).digest("hex");
  await db.collection("mediaAssets").doc(mediaId).create({
    mediaId,
    ownerUid: "uploader",
    objectPath,
    storageGeneration: sourceGeneration,
    status: "security_approved",
    scannerProvider: "clamav-x-mood-platform-gateway",
    detectedContentType: "image/png",
    safePreviewPath: previewPath,
    safePreviewGeneration: String(previewMetadata.generation),
    safePreviewSha256,
    safePreviewContentType: "image/webp",
  });

  const result = await getOwnerMediaSafePreview.run(ownerRequest(uid, { mediaId }));
  assert.equal(result.contentType, "image/webp");
  assert.equal(result.sizeBytes, previewBytes.length);
  assert.deepEqual(Buffer.from(result.imageBase64, "base64"), previewBytes);
  assert.equal("downloadUrl" in result, false);
  assert.ok((await auditEvents(uid)).some((event) =>
    event.action === "owner_media_safe_preview" && event.outcome === "success"));
});

test("safe preview rejects stale generations and never falls back to original quarantine bytes", async () => {
  const uid = `safe-preview-stale-${Date.now()}-${Math.random()}`;
  const mediaId = randomUUID();
  const previewPath = `processed/uploader/${mediaId}/preview.webp`;
  const bytes = Buffer.from("RIFF0000WEBP-safe-preview-fixture");
  const file = getStorage().bucket().file(previewPath);
  await file.save(bytes, {
    metadata: {
      contentType: "image/webp",
      metadata: {
        mediaId,
        sourceGeneration: "10",
        scannerProvider: "clamav-x-mood-platform-gateway",
      },
    },
  });
  await db.collection("mediaAssets").doc(mediaId).create({
    mediaId, ownerUid: "uploader", objectPath: `quarantine/uploader/${mediaId}`,
    storageGeneration: "10", status: "security_approved",
    scannerProvider: "clamav-x-mood-platform-gateway", detectedContentType: "image/png",
    safePreviewPath: previewPath, safePreviewGeneration: "1",
    safePreviewSha256: "a".repeat(64), safePreviewContentType: "image/webp",
  });
  await assert.rejects(
    () => getOwnerMediaSafePreview.run(ownerRequest(uid, { mediaId })),
    (error) => error && error.code === "failed-precondition",
  );
});

test("scheduled cleanup deletes abandoned quarantine objects and releases active quota", async () => {
  const uid = `abandoned-${Date.now()}-${Math.random()}`;
  const mediaId = randomUUID();
  const objectPath = `quarantine/${uid}/${mediaId}`;
  const reservedBytes = 2048;
  await db.collection("mediaUploadQuotas").doc(uid).set({
    activeUploads: 1,
    activeBytes: reservedBytes,
    dailyBytes: reservedBytes,
    dailyWindow: new Date().toISOString().slice(0, 10),
  });
  await db.collection("mediaAssets").doc(mediaId).create({
    mediaId, ownerUid: uid, objectPath, originalName: "abandoned.png",
    declaredContentType: "image/png", declaredSizeBytes: reservedBytes,
    status: "upload_authorized",
    createdAt: Timestamp.fromMillis(Date.now() - 60 * 60 * 1000),
    uploadUrlExpiresAt: new Date(Date.now() - 55 * 60 * 1000),
  });
  const file = getStorage().bucket().file(objectPath);
  await file.save(Buffer.from("abandoned upload"), {
    metadata: { contentType: "image/png" },
  });

  await cleanupExpiredMediaUploadIntents.run();

  const asset = await db.collection("mediaAssets").doc(mediaId).get();
  assert.equal(asset.data().status, "expired");
  const [exists] = await file.exists();
  assert.equal(exists, false);
  const quota = await db.collection("mediaUploadQuotas").doc(uid).get();
  assert.equal(quota.data().activeUploads, 0);
  assert.equal(quota.data().activeBytes, 0);
  assert.equal(quota.data().dailyBytes, reservedBytes);
  assert.ok((await auditEvents(uid)).some((event) =>
    event.action === "media_upload_intent_expired" && event.outcome === "success"));
});




test("missing-object cleanup retains quota until a delayed recheck confirms no late upload", async () => {
  const uid = `missing-abandoned-${Date.now()}-${Math.random()}`;
  const mediaId = randomUUID();
  const objectPath = `quarantine/${uid}/${mediaId}`;
  const reservedBytes = 1024;
  await db.collection("mediaUploadQuotas").doc(uid).set({
    activeUploads: 1,
    activeBytes: reservedBytes,
    dailyBytes: reservedBytes,
    dailyWindow: new Date().toISOString().slice(0, 10),
  });
  const assetRef = db.collection("mediaAssets").doc(mediaId);
  await assetRef.create({
    mediaId, ownerUid: uid, objectPath, originalName: "missing.png",
    declaredContentType: "image/png", declaredSizeBytes: reservedBytes,
    status: "upload_authorized",
    createdAt: Timestamp.fromMillis(Date.now() - 60 * 60 * 1000),
    uploadUrlExpiresAt: new Date(Date.now() - 55 * 60 * 1000),
  });

  await cleanupExpiredMediaUploadIntents.run();
  let asset = await assetRef.get();
  assert.equal(asset.data().status, "expired_cleanup_in_progress");
  assert.ok(asset.data().cleanupMissingObjectRecheckAt.toMillis() > Date.now());
  let quota = await db.collection("mediaUploadQuotas").doc(uid).get();
  assert.equal(quota.data().activeUploads, 1);
  assert.equal(quota.data().activeBytes, reservedBytes);

  await assetRef.update({
    cleanupMissingObjectRecheckAt: Timestamp.fromMillis(Date.now() - 1),
  });
  await cleanupExpiredMediaUploadIntents.run();
  asset = await assetRef.get();
  assert.equal(asset.data().status, "expired");
  quota = await db.collection("mediaUploadQuotas").doc(uid).get();
  assert.equal(quota.data().activeUploads, 0);
  assert.equal(quota.data().activeBytes, 0);
  assert.equal(quota.data().dailyBytes, reservedBytes);
});

test("signed upload transport rejects bytes larger than the exact quota reservation", async () => {
  const uid = `http-size-mismatch-${Date.now()}-${Math.random()}`;
  const png = Buffer.from([0x89,0x50,0x4e,0x47,0x0d,0x0a,0x1a,0x0a,0x00,0x00,0x00,0x00]);
  const intent = await createMediaUploadIntent.run({
    data: { originalName: "oversized.png", contentType: "image/png", sizeBytes: 8, purpose: "chat" },
    auth: { uid, token: { firebase: { sign_in_provider: "password" } } },
  });
  assert.equal(intent.requiredHeaders["x-goog-content-length-range"], "8,8");
  const put = await fetch(intent.uploadUrl, {
    method: "PUT",
    headers: intent.requiredHeaders,
    body: png,
  });
  assert.notEqual(put.status, 200, "oversized payload must be rejected by Storage before object creation");
  const asset = await db.collection("mediaAssets").doc(intent.mediaId).get();
  const [exists] = await getStorage().bucket().file(asset.data().objectPath).exists();
  assert.equal(exists, false);
});


test("stories publish only after malware approval and active public stories appear in feed", async () => {
  const uid = `story-member-${Date.now()}`;
  const mediaId = randomUUID();
  const expiresAt = Timestamp.fromMillis(Date.now() + 60 * 60 * 1000);
  const userRef = db.collection("users").doc(uid);
  const assetRef = db.collection("mediaAssets").doc(mediaId);
  await Promise.all([
    userRef.set({ profileCompleted: true, profileVisibility: "public", displayName: "Story Member" }),
    assetRef.set({
      mediaId, ownerUid: uid, mediaPurpose: "story", status: "security_approved",
      processingStatus: "safe_raster_derivative_ready",
      safePreviewPath: `processed/${uid}/${mediaId}/preview.webp`,
      safePreviewContentType: "image/webp",
      retentionExpiresAt: expiresAt, storyExpiresAt: expiresAt,
    }),
  ]);
  try {
    const created = await createMemberStory.run({ data: { mediaId }, auth: { uid, token: {} } });
    assert.equal(created.mediaId, mediaId);
    assert.equal(created.expiresAt, expiresAt.toMillis());
    const replay = await createMemberStory.run({ data: { mediaId }, auth: { uid, token: {} } });
    assert.equal(replay.storyId, created.storyId);
    assert.equal(replay.idempotentReplay, true);
    assert.equal((await assetRef.get()).data().storyDocumentId, created.storyId);
    const feed = await listMemberStories.run({ data: {}, auth: { uid, token: {} } });
    assert.ok(feed.stories.some((story) => story.storyId === created.storyId));
    await db.collection("stories").doc(created.storyId).update({
      expiresAt: Timestamp.fromMillis(Date.now() - 1000),
    });
    const expiredFeed = await listMemberStories.run({ data: {}, auth: { uid, token: {} } });
    assert.ok(!expiredFeed.stories.some((story) => story.storyId === created.storyId));
  } finally {
    const stories = await db.collection("stories").where("ownerUid", "==", uid).get();
    await Promise.all([
      userRef.delete().catch(() => undefined),
      assetRef.delete().catch(() => undefined),
      ...stories.docs.map((doc) => doc.ref.delete()),
    ]);
  }
});

test("story publication rejects media that remains quarantined pending malware scan", async () => {
  const uid = `story-pending-${Date.now()}`;
  const mediaId = randomUUID();
  const userRef = db.collection("users").doc(uid);
  const assetRef = db.collection("mediaAssets").doc(mediaId);
  await Promise.all([
    userRef.set({ profileCompleted: true, profileVisibility: "public" }),
    assetRef.set({
      mediaId, ownerUid: uid, mediaPurpose: "story", status: "pending_security_scan",
      retentionExpiresAt: Timestamp.fromMillis(Date.now() + 60 * 60 * 1000),
    }),
  ]);
  try {
    await assert.rejects(
      () => createMemberStory.run({ data: { mediaId }, auth: { uid, token: {} } }),
      (error) => error && error.code === "failed-precondition",
    );
  } finally {
    await Promise.all([userRef.delete(), assetRef.delete()]);
  }
});

async function createReadyChatImage({ uid, purpose = "chat", mediaId = randomUUID() }) {
  const objectPath = `processed/${uid}/${mediaId}/preview.webp`;
  const bytes = Buffer.from("safe-webp-test-fixture");
  const sourceGeneration = "1740000000000000";
  const sourceSha256 = "c".repeat(64);
  const safePreviewSha256 = createHash("sha256").update(bytes).digest("hex");
  await getStorage().bucket().file(objectPath).save(bytes, {
    resumable: false,
    metadata: {
      contentType: "image/webp",
      metadata: {
        mediaId, sourceGeneration, sourceSha256,
        scannerProvider: "clamav-x-mood-platform-gateway",
        processing: "sharp-decode-reencode-v1",
      },
    },
  });
  const [stored] = await getStorage().bucket().file(objectPath).getMetadata();
  await db.collection("mediaAssets").doc(mediaId).set({
    mediaId, ownerUid: uid, uploaderRole: "member", uploaderType: "member",
    mediaPurpose: purpose, mediaCategory: "image", detectedContentType: "image/png",
    objectPath: `quarantine/${uid}/${mediaId}`,
    status: "security_approved", processingStatus: "safe_raster_derivative_ready",
    processingPipelineVersion: "sharp-decode-reencode-v1",
    storageGeneration: sourceGeneration, scannerSha256: sourceSha256,
    scannerProvider: "clamav-x-mood-platform-gateway",
    safePreviewPath: objectPath, safePreviewGeneration: String(stored.generation),
    safePreviewSha256, safePreviewContentType: "image/webp",
    safePreviewSizeBytes: bytes.length, retentionExpiresAt: Timestamp.fromMillis(Date.now() + 4 * 60 * 60 * 1000),
    legalHoldStatus: "none", deliveryState: "pending",
  });
  return mediaId;
}

async function createReadyTypedChatMedia({ uid, category, purpose = "chat", mediaId = randomUUID(), owner = false }) {
  const specs = {
    gif: { source: "image/gif", suffix: "animation.gif", output: "image/gif", path: "safeAnimationPath", generation: "safeAnimationGeneration", hash: "safeAnimationSha256", pipeline: "gif-sanitize-preserve-animation-v1", status: "safe_animation_derivative_ready" },
    audio: { source: "audio/wav", suffix: "audio.mp3", output: "audio/mpeg", path: "safeAudioPath", generation: "safeAudioGeneration", hash: "safeAudioSha256", pipeline: "ffmpeg-audio-purpose-limit-v2", status: "safe_audio_derivative_ready" },
    video: { source: "video/mp4", suffix: "video.mp4", output: "video/mp4", path: "safeVideoPath", generation: "safeVideoGeneration", hash: "safeVideoSha256", pipeline: "ffmpeg-video-transcode-v1", status: "safe_video_derivative_ready" },
    document: { source: "application/pdf", suffix: "document.pdf", output: "application/pdf", path: "safeDocumentPath", generation: "safeDocumentGeneration", hash: "safeDocumentSha256", pipeline: "pdf-raster-flatten-v1", status: "safe_document_derivative_ready" },
  };
  const spec = specs[category];
  const objectPath = "processed/" + uid + "/" + mediaId + "/" + spec.suffix;
  const bytes = Buffer.from("safe-" + category + "-fixture-" + mediaId);
  const sourceGeneration = "1740000000000000";
  const sourceSha256 = "c".repeat(64);
  const digest = createHash("sha256").update(bytes).digest("hex");
  const file = getStorage().bucket().file(objectPath);
  await file.save(bytes, {
    resumable: false,
    metadata: {
      contentType: spec.output,
      metadata: {
        mediaId, sourceGeneration, sourceSha256,
        scannerProvider: "clamav-x-mood-platform-gateway",
        processing: spec.pipeline,
      },
    },
  });
  const [stored] = await file.getMetadata();
  await db.collection("mediaAssets").doc(mediaId).set({
    mediaId, ownerUid: uid, uploaderRole: owner ? "platform_owner" : "member",
    uploaderType: "member", mediaPurpose: purpose, mediaCategory: category,
    detectedContentType: spec.source, status: "security_approved",
    processingStatus: spec.status, processingPipelineVersion: spec.pipeline,
    storageGeneration: sourceGeneration, scannerSha256: sourceSha256,
    scannerProvider: "clamav-x-mood-platform-gateway",
    [spec.path]: objectPath, [spec.generation]: String(stored.generation), [spec.hash]: digest,
    retentionExpiresAt: Timestamp.fromMillis(Date.now() + 4 * 60 * 60 * 1000),
    legalHoldStatus: "none", deliveryState: "pending",
  });
  return mediaId;
}

for (const item of [
  { category: "gif", owner: false },
  { category: "audio", owner: false },
  { category: "video", owner: false },
  { category: "document", owner: true },
]) {
  test("safe " + item.category + " attachment links and delivers only after its dedicated processor", async () => {
    const senderUid = (item.owner ? "platform-owner" : "member") + "-" + item.category + "-" + randomUUID();
    const recipientUid = "recipient-" + item.category + "-" + randomUUID();
    await db.collection("users").doc(recipientUid).set({ profileCompleted: true, age: 30, blockedUids: [] });
    if (!item.owner) {
      await db.collection("users").doc(senderUid).set({ profileCompleted: true, age: 30, blockedUids: [] });
    }
    const mediaId = await createReadyTypedChatMedia({
      uid: senderUid, category: item.category, owner: item.owner,
    });
    const clientMessageId = "typed_" + randomUUID().replace(/-/g, "");
    const auth = item.owner ? ownerRequest(senderUid).auth :
      { uid: senderUid, token: { firebase: { sign_in_provider: "password" } } };
    const sent = await sendChatMediaAttachment.run({
      data: { scope: "direct", recipientUid, mediaId, clientMessageId, retentionMode: "normal" },
      auth,
    });
    const messageId = createHash("sha256").update(senderUid + ":" + clientMessageId).digest("hex");
    const message = await db.collection("directChats").doc(sent.chatId)
      .collection("messages").doc(messageId).get();
    assert.equal(message.data().mediaCategory, item.category);
    const delivered = await getChatMediaAttachmentUrl.run({
      data: { scope: "direct", chatId: sent.chatId, messageId, mediaId },
      auth: { uid: recipientUid, token: { firebase: { sign_in_provider: "password" } } },
    });
    assert.match(delivered.url, /^https?:\/\//);
    assert.equal(delivered.category, item.category);
    assert.ok(delivered.contentType);
  });
}

test("Media Saver is receiver-usable, rechecks entitlement per save, and does not extend retention", async () => {
  const senderUid = `media-saver-sender-${randomUUID()}`;
  const recipientUid = `media-saver-recipient-${randomUUID()}`;
  const senderRef = db.collection("users").doc(senderUid);
  const recipientRef = db.collection("users").doc(recipientUid);
  const entitlementRef = recipientRef.collection("entitlements").doc("media_saver_24h");
  await Promise.all([
    senderRef.set({ profileCompleted: true, age: 30, blockedUids: [] }),
    recipientRef.set({ profileCompleted: true, age: 28, blockedUids: [] }),
  ]);
  const mediaId = await createReadyChatImage({ uid: senderUid });
  const clientMessageId = `saver_${randomUUID().replace(/-/g, "")}`;
  const sent = await sendChatImageAttachment.run({
    data: { scope: "direct", recipientUid, mediaId, clientMessageId, retentionMode: "normal" },
    auth: { uid: senderUid, token: { firebase: { sign_in_provider: "password" } } },
  });
  const messageId = createHash("sha256").update(senderUid + ":" + clientMessageId).digest("hex");
  const assetRef = db.collection("mediaAssets").doc(mediaId);
  const sentAsset = (await assetRef.get()).data();
  assert.ok(sentAsset.mediaSentAt instanceof Timestamp);
  assert.ok(sentAsset.retentionExpiresAt instanceof Timestamp);
  assert.equal(sentAsset.retentionPolicyStatus, "four_hour_self_destruct");
  const beforeExpiry = sentAsset.retentionExpiresAt.toMillis();
  assert.ok(beforeExpiry >= Date.now() + 4 * 60 * 60 * 1000 - 5000);
  assert.ok(beforeExpiry <= Date.now() + 4 * 60 * 60 * 1000 + 5000);

  try {
    const request = {
      data: { scope: "direct", chatId: sent.chatId, messageId, mediaId },
      auth: { uid: recipientUid, token: { firebase: { sign_in_provider: "password" } } },
    };
    await assert.rejects(
      () => getMediaSaverAttachmentUrl.run(request),
      (error) => error && error.code === "failed-precondition",
    );

    await entitlementRef.set({ status: "active" });
    const saved = await getMediaSaverAttachmentUrl.run(request);
    assert.ok(saved.url.startsWith("http://") || saved.url.startsWith("https://"));
    assert.equal(saved.category, "image");

    await entitlementRef.update({ status: "revoked" });
    await assert.rejects(
      () => getMediaSaverAttachmentUrl.run(request),
      (error) => error && error.code === "failed-precondition",
    );

    const afterExpiry = (await assetRef.get()).data().retentionExpiresAt.toMillis();
    assert.equal(afterExpiry, beforeExpiry);
  } finally {
    const chatRef = db.collection("directChats").doc(sent.chatId);
    const [messages, notifications] = await Promise.all([
      chatRef.collection("messages").get(),
      recipientRef.collection("notifications").get(),
    ]);
    await Promise.all([
      ...messages.docs.map((doc) => doc.ref.delete()),
      ...notifications.docs.filter((doc) => doc.id === messageId).map((doc) => doc.ref.delete()),
      chatRef.delete().catch(() => undefined),
      entitlementRef.delete().catch(() => undefined),
      senderRef.delete().catch(() => undefined),
      recipientRef.delete().catch(() => undefined),
      assetRef.delete().catch(() => undefined),
    ]);
  }
});

test("safe image can be linked to a direct message and delivered only to its participant", async () => {
  const senderUid = `attachment-sender-${randomUUID()}`;
  const recipientUid = `attachment-recipient-${randomUUID()}`;
  await db.collection("users").doc(senderUid).set({ profileCompleted: true, age: 30, blockedUids: [] });
  await db.collection("users").doc(recipientUid).set({ profileCompleted: true, age: 28, blockedUids: [] });
  const mediaId = await createReadyChatImage({ uid: senderUid });
  const clientMessageId = `img_${randomUUID().replace(/-/g, "")}`;
  const sent = await sendChatImageAttachment.run({
    data: { scope: "direct", recipientUid, mediaId, clientMessageId, retentionMode: "normal", caption: "صورة اختبار" },
    auth: { uid: senderUid, token: { firebase: { sign_in_provider: "password" } } },
  });
  assert.equal(sent.replayed, false);
  const messageId = createHash("sha256").update(senderUid + ":" + clientMessageId).digest("hex");
  const message = await db.collection("directChats").doc(sent.chatId).collection("messages").doc(messageId).get();
  assert.equal(message.data().mediaId, mediaId);
  assert.equal(message.data().attachmentStatus, "ready");
  const delivered = await getChatImageAttachmentUrl.run({
    data: { scope: "direct", chatId: sent.chatId, messageId, mediaId },
    auth: { uid: recipientUid, token: { firebase: { sign_in_provider: "password" } } },
  });
  assert.match(delivered.url, /^https?:\/\//);

  // Delivery is callable-only and requires a live, eligible account on both
  // sides of the direct conversation.
  await assert.rejects(
    () => getChatImageAttachmentUrl.run({
      data: { scope: "direct", chatId: sent.chatId, messageId, mediaId },
    }),
    (error) => error && error.code === "unauthenticated",
  );
  await db.collection("users").doc(senderUid).update({ accountStatus: "suspended" });
  await assert.rejects(
    () => getChatImageAttachmentUrl.run({
      data: { scope: "direct", chatId: sent.chatId, messageId, mediaId },
      auth: { uid: recipientUid, token: { firebase: { sign_in_provider: "password" } } },
    }),
    (error) => error && error.code === "permission-denied",
  );
  await db.collection("users").doc(senderUid).update({ accountStatus: "active" });
  await db.collection("users").doc(recipientUid).update({ accountStatus: "suspended" });
  await assert.rejects(
    () => getChatImageAttachmentUrl.run({
      data: { scope: "direct", chatId: sent.chatId, messageId, mediaId },
      auth: { uid: recipientUid, token: { firebase: { sign_in_provider: "password" } } },
    }),
    (error) => error && error.code === "permission-denied",
  );
  await db.collection("users").doc(recipientUid).update({ accountStatus: "active" });

  // Reuse the canonical account-standing predicate: boolean bans/suspensions
  // and unknown explicit statuses must fail closed for both conversation sides.
  for (const [uid, deniedState, restoredState] of [
    [recipientUid, { isSuspended: true }, { isSuspended: false }],
    [recipientUid, { isBanned: true }, { isBanned: false }],
    [senderUid, { isSuspended: true }, { isSuspended: false }],
    [senderUid, { isBanned: true }, { isBanned: false }],
    [recipientUid, { accountStatus: "review_pending" }, { accountStatus: "active" }],
    [senderUid, { accountStatus: "review_pending" }, { accountStatus: "active" }],
  ]) {
    await db.collection("users").doc(uid).update(deniedState);
    await assert.rejects(
      () => getChatImageAttachmentUrl.run({
        data: { scope: "direct", chatId: sent.chatId, messageId, mediaId },
        auth: { uid: recipientUid, token: { firebase: { sign_in_provider: "password" } } },
      }),
      (error) => error && error.code === "permission-denied",
    );
    await db.collection("users").doc(uid).update(restoredState);
  }

  await db.collection("users").doc(recipientUid).update({ blockedUids: [senderUid] });
  await assert.rejects(
    () => getChatImageAttachmentUrl.run({
      data: { scope: "direct", chatId: sent.chatId, messageId, mediaId },
      auth: { uid: recipientUid, token: { firebase: { sign_in_provider: "password" } } },
    }),
    (error) => error && error.code === "permission-denied",
  );
  await db.collection("users").doc(recipientUid).update({ blockedUids: [] });
  const messageRef = db.collection("directChats").doc(sent.chatId).collection("messages").doc(messageId);
  await messageRef.update({ deletedForUids: [recipientUid] });
  await assert.rejects(
    () => getChatImageAttachmentUrl.run({
      data: { scope: "direct", chatId: sent.chatId, messageId, mediaId },
      auth: { uid: recipientUid, token: { firebase: { sign_in_provider: "password" } } },
    }),
    (error) => error && error.code === "permission-denied",
  );
  await messageRef.update({ deletedForUids: [] });
  await db.collection("mediaAssets").doc(mediaId).update({ linkedScope: "room" });
  await assert.rejects(
    () => getChatImageAttachmentUrl.run({
      data: { scope: "direct", chatId: sent.chatId, messageId, mediaId },
      auth: { uid: recipientUid, token: { firebase: { sign_in_provider: "password" } } },
    }),
    (error) => error && error.code === "failed-precondition",
  );
  await db.collection("mediaAssets").doc(mediaId).update({ linkedScope: "direct" });
  await assert.rejects(
    () => getChatImageAttachmentUrl.run({
      data: { scope: "direct", chatId: sent.chatId, messageId, mediaId },
      auth: { uid: `intruder-${randomUUID()}`, token: { firebase: { sign_in_provider: "password" } } },
    }),
    (error) => error && error.code === "permission-denied",
  );
});

test("safe image can be linked to a room message; non-members cannot retrieve it", async () => {
  const senderUid = `room-attachment-sender-${randomUUID()}`;
  const roomId = `room-${randomUUID()}`;
  await db.collection("users").doc(senderUid).set({ status: "active" });
  await db.collection("rooms").doc(roomId).set({ status: "active", ownerUid: senderUid });
  await db.collection("rooms").doc(roomId).collection("members").doc(senderUid).set({ role: "member" });
  const mediaId = await createReadyChatImage({ uid: senderUid, purpose: "room" });
  const clientMessageId = `roomimg_${randomUUID().replace(/-/g, "")}`;
  const sent = await sendChatImageAttachment.run({
    data: { scope: "room", roomId, mediaId, clientMessageId, caption: "صورة غرفة" },
    auth: { uid: senderUid, token: { firebase: { sign_in_provider: "password" } } },
  });
  assert.equal(sent.replayed, false);
  const messageId = createHash("sha256").update(senderUid + ":" + clientMessageId).digest("hex");
  const delivered = await getChatImageAttachmentUrl.run({
    data: { scope: "room", roomId, messageId, mediaId },
    auth: { uid: senderUid, token: { firebase: { sign_in_provider: "password" } } },
  });
  assert.match(delivered.url, /^https?:\/\//);
  await assert.rejects(
    () => getChatImageAttachmentUrl.run({
      data: { scope: "room", roomId, messageId, mediaId },
      auth: { uid: `outsider-${randomUUID()}`, token: { firebase: { sign_in_provider: "password" } } },
    }),
    (error) => error && error.code === "permission-denied",
  );

  // A still-present membership record must not outlive an account suspension.
  await db.collection("users").doc(senderUid).update({ accountStatus: "suspended" });
  await assert.rejects(
    () => getChatImageAttachmentUrl.run({
      data: { scope: "room", roomId, messageId, mediaId },
      auth: { uid: senderUid, token: { firebase: { sign_in_provider: "password" } } },
    }),
    (error) => error && error.code === "permission-denied",
  );
  await db.collection("users").doc(senderUid).update({ accountStatus: "active" });

  // A closed room cannot issue new media URLs, even while its membership record remains.
  await db.collection("rooms").doc(roomId).update({ status: "closed" });
  await assert.rejects(
    () => getChatImageAttachmentUrl.run({
      data: { scope: "room", roomId, messageId, mediaId },
      auth: { uid: senderUid, token: { firebase: { sign_in_provider: "password" } } },
    }),
    (error) => error && error.code === "permission-denied",
  );
  await db.collection("rooms").doc(roomId).update({ status: "active" });

  // Revocation by removing the authoritative membership record must take
  // effect for subsequent URL issuance, even when the message remains stored.
  await db.collection("rooms").doc(roomId).collection("members").doc(senderUid).delete();
  await assert.rejects(
    () => getChatImageAttachmentUrl.run({
      data: { scope: "room", roomId, messageId, mediaId },
      auth: { uid: senderUid, token: { firebase: { sign_in_provider: "password" } } },
    }),
    (error) => error && error.code === "permission-denied",
  );
});

test("an image attachment cannot be linked twice or use a forged owner role", async () => {
  const uid = `forgery-member-${randomUUID()}`;
  const peer = `forgery-peer-${randomUUID()}`;
  await db.collection("users").doc(uid).set({ profileCompleted: true, age: 31, blockedUids: [] });
  await db.collection("users").doc(peer).set({ profileCompleted: true, age: 29, blockedUids: [] });
  const mediaId = await createReadyChatImage({ uid });
  const clientMessageId = `forge_${randomUUID().replace(/-/g, "")}`;
  const auth = { uid, token: { firebase: { sign_in_provider: "password" } } };
  await sendChatImageAttachment.run({ data: { scope: "direct", recipientUid: peer, mediaId, clientMessageId, retentionMode: "normal" }, auth });
  await assert.rejects(
    () => sendChatImageAttachment.run({ data: { scope: "direct", recipientUid: peer, mediaId, clientMessageId: `again_${randomUUID().replace(/-/g, "")}`, retentionMode: "normal" }, auth }),
    (error) => error && error.code === "failed-precondition",
  );
  const pdfId = randomUUID();
  await db.collection("mediaAssets").doc(pdfId).set({
    mediaId: pdfId, ownerUid: uid, uploaderRole: "platform_owner", mediaPurpose: "chat",
    detectedContentType: "application/pdf", status: "security_approved",
    processingStatus: "safe_document_derivative_ready",
    safeDocumentPath: `processed/${uid}/${pdfId}/document.pdf`,
    safeDocumentGeneration: "1", safeDocumentSha256: "b".repeat(64),
    processingPipelineVersion: "pdf-sanitize-v1",
  });
  await assert.rejects(
    () => sendChatImageAttachment.run({ data: { scope: "direct", recipientUid: peer, mediaId: pdfId, clientMessageId: `pdf_${randomUUID().replace(/-/g, "")}`, retentionMode: "normal" }, auth }),
    (error) => error && error.code === "failed-precondition",
  );
});

test("expired chat media retention blocks issuing a fresh signed delivery URL", async () => {
  const senderUid = `expired-media-sender-${randomUUID()}`;
  const recipientUid = `expired-media-recipient-${randomUUID()}`;
  await db.collection("users").doc(senderUid).set({ profileCompleted: true, age: 30, blockedUids: [] });
  await db.collection("users").doc(recipientUid).set({ profileCompleted: true, age: 28, blockedUids: [] });
  const mediaId = await createReadyChatImage({ uid: senderUid });
  const clientMessageId = `expired_${randomUUID().replace(/-/g, "")}`;
  const sent = await sendChatImageAttachment.run({
    data: { scope: "direct", recipientUid, mediaId, clientMessageId, retentionMode: "normal", caption: "تعليق نصي محمي" },
    auth: { uid: senderUid, token: { firebase: { sign_in_provider: "password" } } },
  });
  const messageId = createHash("sha256").update(senderUid + ":" + clientMessageId).digest("hex");
  await db.collection("mediaAssets").doc(mediaId).update({
    retentionExpiresAt: Timestamp.fromMillis(Date.now() - 1),
  });
  await assert.rejects(
    () => getChatImageAttachmentUrl.run({
      data: { scope: "direct", chatId: sent.chatId, messageId, mediaId },
      auth: { uid: recipientUid, token: { firebase: { sign_in_provider: "password" } } },
    }),
    (error) => error && error.code === "failed-precondition",
  );
  const senderAuth = { uid: senderUid, token: { firebase: { sign_in_provider: "password" } } };
  const visibleMessages = await getDirectMessages.run({ data: { chatId: sent.chatId }, auth: senderAuth });
  assert.equal(visibleMessages.messages.some((message) => message.messageId === messageId), true);
  assert.equal(visibleMessages.messages.find((message) => message.messageId === messageId).type, "text");
  assert.equal(visibleMessages.messages.find((message) => message.messageId === messageId).text, "تعليق نصي محمي");
  await assert.rejects(
    () => deleteDirectMessageForEveryone.run({ data: { chatId: sent.chatId, messageId }, auth: senderAuth }),
    (error) => error && error.code === "failed-precondition",
  );
});


test("active legal hold blocks permanent media deletion", async () => {
  const uid = `legal-hold-owner-${randomUUID()}`;
  const mediaId = await createReadyChatImage({ uid, purpose: "chat" });
  const assetRef = db.collection("mediaAssets").doc(mediaId);
  const assetBefore = (await assetRef.get()).data();
  const objectPath = assetBefore.safePreviewPath;
  const objectFile = getStorage().bucket().file(objectPath);

  await assetRef.update({ legalHoldStatus: "active" });
  try {
    await assert.rejects(
      () => deleteMediaAssetForMessage(mediaId, uid, "chat"),
      (error) => error && error.code === "failed-precondition",
    );
    const retainedAsset = await assetRef.get();
    assert.equal(retainedAsset.exists, true);
    assert.equal(retainedAsset.data().legalHoldStatus, "active");
    assert.equal(retainedAsset.data().status, "security_approved");
    const [objectExists] = await objectFile.exists();
    assert.equal(objectExists, true);
  } finally {
    await Promise.all([
      assetRef.delete().catch(() => undefined),
      objectFile.delete().catch(() => undefined),
    ]);
  }
});


test("malicious scanner callback rejects the asset, audits the verdict and deletes only the pinned quarantine generation", async () => {
  const mediaId = randomUUID();
  const ownerUid = `scanner-malicious-owner-${randomUUID()}`;
  const objectPath = `quarantine/${ownerUid}/${mediaId}`;
  const objectBytes = Buffer.from("isolated malicious scanner fixture");
  const objectFile = getStorage().bucket().file(objectPath);
  const assetRef = db.collection("mediaAssets").doc(mediaId);
  const jobRef = db.collection("mediaScanJobs").doc(mediaId);

  await objectFile.save(objectBytes, {
    resumable: false,
    metadata: { contentType: "image/png" },
  });
  const [metadata] = await objectFile.getMetadata();
  const generation = String(metadata.generation);
  const initial = {
    mediaId, ownerUid, mediaPurpose: "chat",
    status: "pending_security_scan",
    storageGeneration: generation,
    objectPath,
    detectedContentType: "image/png",
  };
  await assetRef.set(initial);
  await jobRef.set({ mediaId, ownerUid, objectPath, objectGeneration: generation, state: "dispatched" });

  try {
    const payload = {
      mediaId,
      purpose: "chat",
      provider: testScannerProvider,
      verdict: "malicious",
      objectGeneration: generation,
      sha256: createHash("sha256").update(objectBytes).digest("hex"),
      scannedAtMs: Date.now(),
      scanEngine: "ClamAV",
      engineVersion: "1.4.6",
      signatureDatabaseVersion: "28202",
      signatureDatabaseAgeMs: 60 * 60 * 1000,
    };
    const rawBody = Buffer.from(JSON.stringify(payload));
    const signature = createHmac("sha256", testScannerSecret).update(rawBody).digest("hex");
    const request = {
      method: "POST",
      rawBody,
      get: (name) => name.toLowerCase() === "x-x-mood-platform-scanner-signature" ? signature : undefined,
    };
    const response = new EventEmitter();
    Object.assign(response, {
      statusCode: 200,
      headers: {},
      body: undefined,
      status(code) { this.statusCode = code; return this; },
      set(name, value) { this.headers[name.toLowerCase()] = value; return this; },
      send(value) { this.body = value; this.emit("finish"); return this; },
      json(value) { this.body = value; this.emit("finish"); return this; },
    });

    const handler = createMediaScanVerdictHandler(() => testScannerSecret, () => testScannerProvider);
    await handler(request, response);

    assert.equal(response.statusCode, 200);
    assert.equal(response.body.status, "rejected");

    // The scanner gateway may retry a callback after a timeout. The exact same
    // provider/media/generation/hash verdict must be acknowledged idempotently.
    await handler(request, response);
    assert.equal(response.statusCode, 200);
    assert.equal(response.body.idempotentReplay, true);
    const rejected = await assetRef.get();
    assert.equal(rejected.data().status, "rejected");
    assert.equal(rejected.data().rejectionCode, "MALWARE_DETECTED");
    assert.equal(rejected.data().scannerVerdict, "malicious");
    assert.equal(rejected.data().scannerObjectGeneration, generation);

    const job = await jobRef.get();
    assert.equal(job.data().state, "rejected");
    assert.equal(job.data().verdict, "malicious");

    const audit = await db.collection("mediaAccessAudit").where("mediaId", "==", mediaId).get();
    const verdictAudits = audit.docs.filter((doc) =>
      doc.data().action === "media_security_scan_verdict" &&
      doc.data().outcome === "malicious" &&
      doc.data().objectGeneration === generation);
    assert.equal(verdictAudits.length, 1, "an idempotent callback replay must not duplicate audit events");

    const [objectExists] = await objectFile.exists();
    assert.equal(objectExists, false, "only the exact scanned quarantine generation should be deleted");
  } finally {
    await Promise.all([
      assetRef.delete().catch(() => undefined),
      jobRef.delete().catch(() => undefined),
      objectFile.delete().catch(() => undefined),
    ]);
    const audit = await db.collection("mediaAccessAudit").where("mediaId", "==", mediaId).get();
    await Promise.all(audit.docs.map((doc) => doc.ref.delete().catch(() => undefined)));
  }
});

test("scanner error callback returns retryable 503 without changing quarantined asset", async () => {
  const mediaId = randomUUID();
  const assetRef = db.collection("mediaAssets").doc(mediaId);
  const initial = {
    mediaId,
    ownerUid: `scanner-error-owner-${randomUUID()}`,
    mediaPurpose: "chat",
    status: "pending_security_scan",
    storageGeneration: "1740000000000000",
    objectPath: `quarantine/scanner-error-owner/${mediaId}`,
  };
  await assetRef.set(initial);
  try {
    const payload = {
      mediaId,
      purpose: "chat",
      provider: testScannerProvider,
      verdict: "error",
      objectGeneration: initial.storageGeneration,
      sha256: "a".repeat(64),
      scannedAtMs: Date.now(),
      scanEngine: "ClamAV",
      engineVersion: "1.4.6",
      signatureDatabaseVersion: "28202",
      signatureDatabaseAgeMs: 60 * 60 * 1000,
    };
    const rawBody = Buffer.from(JSON.stringify(payload));
    const signature = createHmac("sha256", testScannerSecret).update(rawBody).digest("hex");
    const request = {
      method: "POST",
      rawBody,
      get: (name) => name.toLowerCase() === "x-x-mood-platform-scanner-signature" ? signature : undefined,
    };
    const response = new EventEmitter();
    Object.assign(response, {
      statusCode: 200,
      headers: {},
      body: undefined,
      status(code) { this.statusCode = code; return this; },
      set(name, value) { this.headers[name.toLowerCase()] = value; return this; },
      send(value) { this.body = value; this.emit("finish"); return this; },
      json(value) { this.body = value; this.emit("finish"); return this; },
    });
    // Inject test-only config into the same callback core; SecretParam values are
    // supplied by the Functions runtime and are not emulated by this direct call.
    const handler = createMediaScanVerdictHandler(() => testScannerSecret, () => testScannerProvider);
    await handler(request, response);
    assert.equal(response.statusCode, 503);
    assert.match(String(response.body), /retry required/i);
    const after = await assetRef.get();
    assert.deepEqual(after.data(), initial);
  } finally {
    await assetRef.delete().catch(() => undefined);
  }
});


test("media legal-hold placement and permanent deletion serialize safely under a concurrent race", async () => {
  const uid = `media-hold-delete-race-${randomUUID()}`;
  const mediaId = await createReadyChatImage({ uid, purpose: "chat" });
  const assetRef = db.collection("mediaAssets").doc(mediaId);
  const assetBefore = (await assetRef.get()).data();
  const objectPath = assetBefore.safePreviewPath;
  const objectFile = getStorage().bucket().file(objectPath);
  const now = Date.now();
  const holdInput = {
    mediaId,
    authority: "Court order",
    legalBasis: "Preservation required for an identified legal proceeding.",
    reference: `case-${randomUUID()}`,
    reviewAtMs: now + 60 * 60 * 1000,
    endsAtMs: now + 24 * 60 * 60 * 1000,
  };

  try {
    const outcomes = await Promise.allSettled([
      placeMediaLegalHold.run(ownerRequest(uid, holdInput)),
      deleteMediaAssetForMessage(mediaId, uid, "chat"),
    ]);
    const holdResult = outcomes[0];
    const deleteResult = outcomes[1];
    assert.notEqual(holdResult.status, deleteResult.status,
      "the Firestore asset transaction must serialize hold placement against deletion claim");

    const latest = await assetRef.get();
    assert.equal(latest.exists, true, "the media tombstone/record must remain available for audit");

    if (holdResult.status === "fulfilled") {
      assert.equal(deleteResult.status, "rejected");
      assert.equal(latest.data().legalHoldStatus, "active");
      assert.equal(latest.data().status, "security_approved");
      const [exists] = await objectFile.exists();
      assert.equal(exists, true, "a successfully placed hold must prevent object deletion");
      const activeHolds = await db.collection("mediaLegalHolds")
        .where("mediaId", "==", mediaId).where("status", "==", "active").get();
      assert.equal(activeHolds.size, 1);
    } else {
      assert.equal(deleteResult.status, "fulfilled");
      assert.equal(latest.data().status, "manual_deletion_pending");
      assert.notEqual(latest.data().legalHoldStatus, "active");
      const [existsBeforeWorker] = await objectFile.exists();
      assert.equal(existsBeforeWorker, true, "physical deletion is deferred to the first worker cycle");
      await runChatMediaRetentionSweep(["chat", "room"]);
      assert.equal((await assetRef.get()).data().status, "manually_deleted");
      const [exists] = await objectFile.exists();
      assert.equal(exists, false, "the first worker cycle destroys the claimed object");
      const activeHolds = await db.collection("mediaLegalHolds")
        .where("mediaId", "==", mediaId).where("status", "==", "active").get();
      assert.equal(activeHolds.size, 0);
    }
  } finally {
    const holds = await db.collection("mediaLegalHolds").where("mediaId", "==", mediaId).get();
    await Promise.all([
      ...holds.docs.map((doc) => doc.ref.delete().catch(() => undefined)),
      assetRef.delete().catch(() => undefined),
      objectFile.delete().catch(() => undefined),
    ]);
  }
});


test("manual-deletion tombstone retry sweeps a late safe derivative by exact object name", async () => {
  const uid = `late-derivative-owner-${randomUUID()}`;
  const mediaId = randomUUID();
  const derivativePath = `processed/${uid}/${mediaId}/preview.webp`;
  const derivativeBytes = Buffer.from("late derivative must be removed");
  const derivativeFile = getStorage().bucket().file(derivativePath);
  const assetRef = db.collection("mediaAssets").doc(mediaId);

  await derivativeFile.save(derivativeBytes, {
    resumable: false,
    metadata: { contentType: "image/webp" },
  });
  await assetRef.set({
    mediaId,
    ownerUid: uid,
    uploaderType: "member",
    mediaPurpose: "chat",
    status: "manually_deleted",
    retentionReconcileAt: Timestamp.fromMillis(Date.now() - 1000),
    deletedObjectPaths: [derivativePath],
  });

  try {
    await deleteMediaAssetForMessage(mediaId, uid, "chat");
    await runChatMediaRetentionSweep(["chat", "room"]);
    const [exists] = await derivativeFile.exists();
    assert.equal(exists, false,
      "a retry must sweep a late derivative even when the asset is already a content-free tombstone");
    const tombstone = await assetRef.get();
    assert.equal(tombstone.data().status, "manually_deleted");
    assert.ok(tombstone.data().deletedObjectPaths.includes(derivativePath));
  } finally {
    await Promise.all([
      assetRef.delete().catch(() => undefined),
      derivativeFile.delete().catch(() => undefined),
    ]);
  }
});


test("room message reads fail closed when the member account is suspended despite retained membership", async () => {
  const uid = `suspended-room-reader-${randomUUID()}`;
  const roomId = `room-suspended-reader-${randomUUID()}`;
  const roomRef = db.collection("rooms").doc(roomId);
  const memberRef = roomRef.collection("members").doc(uid);
  const userRef = db.collection("users").doc(uid);
  const messageRef = roomRef.collection("messages").doc(`msg_${randomUUID().replace(/-/g, "")}`);
  await Promise.all([
    userRef.set({ profileCompleted: true, accountStatus: "active" }),
    roomRef.set({ status: "active", ownerUid: `room-owner-${randomUUID()}`, kind: "public", audience: "all_ages" }),
    memberRef.set({ uid, accountType: "member", role: "member" }),
    messageRef.set({
      senderUid: uid, content: "room message fixture", type: "text",
      createdAt: Timestamp.now(), isDeleted: false,
    }),
  ]);
  const auth = { uid, token: { firebase: { sign_in_provider: "password" } } };
  try {
    const page = await getRoomMessages.run({ data: { roomId, limit: 10 }, auth });
    assert.equal(page.messages.length, 1);
    await userRef.update({ accountStatus: "suspended" });
    await assert.rejects(
      () => getRoomMessages.run({ data: { roomId, limit: 10 }, auth }),
      (error) => error && error.code === "permission-denied",
    );
    await userRef.update({ accountStatus: "banned" });
    await assert.rejects(
      () => getRoomMessages.run({ data: { roomId, limit: 10 }, auth }),
      (error) => error && error.code === "permission-denied",
    );
  } finally {
    await Promise.all([
      db.recursiveDelete(roomRef).catch(() => undefined),
      userRef.delete().catch(() => undefined),
    ]);
  }
});


test("biometric upload intents bind one audio and one video asset to an open member request", async () => {
  const uid = "biometric_upload_owner_" + randomUUID().replaceAll("-", "");
  const requestId = randomUUID();
  const requestRef = db.collection("biometricVerificationRequests").doc(requestId);
  await requestRef.set({ uid, status: "uploading", audioMediaId: null, videoMediaId: null });
  const auth = { uid, token: { firebase: { sign_in_provider: "password" } } };
  const created = [];
  try {
    const audio = await createMediaUploadIntent.run({
      data: { originalName: "voice.m4a", contentType: "audio/mp4", sizeBytes: 1024,
        purpose: "biometric", biometricRequestId: requestId },
      auth,
    });
    created.push(audio.mediaId);
    const video = await createMediaUploadIntent.run({
      data: { originalName: "proof.mp4", contentType: "video/mp4", sizeBytes: 2048,
        purpose: "biometric", biometricRequestId: requestId },
      auth,
    });
    created.push(video.mediaId);
    const request = (await requestRef.get()).data();
    assert.equal(request.audioMediaId, audio.mediaId);
    assert.equal(request.videoMediaId, video.mediaId);
    assert.equal((await db.collection("mediaAssets").doc(audio.mediaId).get()).data().biometricRequestId, requestId);
    assert.equal((await db.collection("mediaAssets").doc(video.mediaId).get()).data().biometricRequestId, requestId);
    await assert.rejects(() => createMediaUploadIntent.run({
      data: { originalName: "voice-again.m4a", contentType: "audio/mp4", sizeBytes: 1024,
        purpose: "biometric", biometricRequestId: requestId },
      auth,
    }), error => error && error.code === "failed-precondition");
    await requestRef.update({ status: "pending" });
    await assert.rejects(() => finalizeMediaUpload.run({
      data: { mediaId: audio.mediaId }, auth,
    }), error => error && error.code === "permission-denied");
  } finally {
    for (const id of created) {
      const assetRef = db.collection("mediaAssets").doc(id);
      const asset = (await assetRef.get()).data() || {};
      if (asset.objectPath) await getStorage().bucket().file(asset.objectPath).delete({ ignoreNotFound: true }).catch(() => undefined);
      await assetRef.delete().catch(() => undefined);
    }
    await requestRef.delete().catch(() => undefined);
    await db.collection("mediaUploadQuotas").doc(uid).delete().catch(() => undefined);
  }
});
