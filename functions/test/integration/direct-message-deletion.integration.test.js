const test = require("node:test");
const assert = require("node:assert/strict");
const { createHash } = require("node:crypto");

// Configure the isolated Firestore/Storage Emulator before importing Firebase Admin
// or any Functions module that can resolve the Admin SDK.
const projectId = process.env.GCLOUD_PROJECT || "demo-x-mood-platform-message-deletion";
const rawStorageEmulatorHost = process.env.FIREBASE_STORAGE_EMULATOR_HOST ?? "127.0.0.1:9199";
process.env.STORAGE_EMULATOR_HOST = `http://${rawStorageEmulatorHost.replace("https://", "").replace("http://", "")}`;
process.env.GCLOUD_PROJECT = projectId;
process.env.FIREBASE_CONFIG = JSON.stringify({
  projectId, storageBucket: `${projectId}.appspot.com`,
});
const { initializeApp, getApps } = require("firebase-admin/app");
if (getApps().length === 0) {
  initializeApp({ projectId, storageBucket: `${projectId}.appspot.com` });
}

// Functions are invoked directly against the Firestore Emulator. No production
// project or credentials are used by this suite.
const {
  deleteDirectMessageForMe,
  deleteDirectMessageForEveryone,
  deleteRoomMessage,
  deleteRoomMessageForMe,
  getDirectMessages,
  getMyDirectChats,
  markDirectChatRead,
  getRoomMessages,
  setMemberBlock,
  sendDirectMessage,
} = require("../../lib/index");
const { getFirestore, Timestamp } = require("firebase-admin/firestore");
const { getStorage } = require("firebase-admin/storage");
const { deleteMediaAssetForMessage } = require("../../lib/media");
const { createDirectChatId } = require("../../lib/direct-chat-id");
const { runChatMediaRetentionSweep } = require("../../lib/retention");
const db = getFirestore();

const id = (value) => createHash("sha256").update(value).digest("hex");
const memberRequest = (uid, data) => ({
  data,
  auth: { uid, token: { firebase: { sign_in_provider: "password" } } },
});

test("member block and unblock are server-authorized, idempotent state updates", async () => {
  assert.ok(process.env.FIRESTORE_EMULATOR_HOST, "Firestore emulator is required");
  const suffix = Date.now().toString();
  const actorUid = `blocker-${suffix}`;
  const targetUid = `blocked-${suffix}`;
  const actorRef = db.collection("users").doc(actorUid);
  const targetRef = db.collection("users").doc(targetUid);
  await actorRef.set({ uid: actorUid, profileCompleted: true, age: 30, accountStatus: "active", blockedUids: [] });
  await targetRef.set({ uid: targetUid, profileCompleted: true, age: 30, accountStatus: "active" });

  try {
    const block = await setMemberBlock.run(memberRequest(actorUid, {
      targetUid, blocked: true,
    }));
    assert.deepEqual(block, { targetUid, blocked: true });
    assert.deepEqual((await actorRef.get()).data().blockedUids, [targetUid]);
    await assert.rejects(
      () => sendDirectMessage.run(memberRequest(actorUid, {
        recipientUid: targetUid, text: "blocked delivery must fail", clientMessageId: `blocked-${suffix}`,
      })),
      (error) => error && error.code === "permission-denied",
    );

    const replay = await setMemberBlock.run(memberRequest(actorUid, {
      targetUid, blocked: true,
    }));
    assert.equal(replay.blocked, true);
    assert.deepEqual((await actorRef.get()).data().blockedUids, [targetUid]);

    const unblock = await setMemberBlock.run(memberRequest(actorUid, {
      targetUid, blocked: false,
    }));
    assert.equal(unblock.blocked, false);
    assert.deepEqual((await actorRef.get()).data().blockedUids, []);

    await assert.rejects(
      () => setMemberBlock.run(memberRequest(actorUid, { targetUid: actorUid, blocked: true })),
      (error) => error && error.code === "invalid-argument",
    );
    await assert.rejects(
      () => setMemberBlock.run(memberRequest(actorUid, {
        targetUid: `missing-${suffix}`, blocked: true,
      })),
      (error) => error && error.code === "not-found",
    );
  } finally {
    await Promise.all([actorRef.delete().catch(() => undefined), targetRef.delete().catch(() => undefined)]);
  }
});

test("member inbox is recent, unread-aware, and hides conversations when either side blocks", async () => {
  assert.ok(process.env.FIRESTORE_EMULATOR_HOST, "Firestore emulator is required");
  const suffix = Date.now().toString();
  const [alice, bob] = [`inbox-alice-${suffix}`, `inbox-bob-${suffix}`];
  const aliceRef = db.collection("users").doc(alice);
  const bobRef = db.collection("users").doc(bob);
  const messageId = `inbox-message-${suffix}`;
  const notificationRef = bobRef.collection("notifications").doc(id(`${alice}:${messageId}`));

  await Promise.all([
    aliceRef.set({
      uid: alice, profileCompleted: true, accountStatus: "active", age: 30,
      displayName: "Alice Inbox", blockedUids: [],
    }),
    bobRef.set({
      uid: bob, profileCompleted: true, accountStatus: "active", age: 31,
      displayName: "Bob Inbox", blockedUids: [],
    }),
  ]);

  let chatId;
  try {
    await assert.rejects(
      () => sendDirectMessage.run(memberRequest(alice, {
        recipientUid: bob,
        text: "يجب اختيار وضع الاحتفاظ قبل أول رسالة",
        clientMessageId: messageId + "-no-mode",
      })),
      (error) => error && error.code === "invalid-argument",
    );
    const sent = await sendDirectMessage.run(memberRequest(alice, {
      recipientUid: bob,
      text: "رسالة اختبار صندوق الوارد",
      clientMessageId: messageId,
      retentionMode: "normal",
    }));
    chatId = sent.chatId;
    assert.equal((await db.collection("directChats").doc(chatId).get()).data().retentionMode, "normal");
    await sendDirectMessage.run(memberRequest(alice, {
      recipientUid: bob,
      text: "رسالة لاحقة لا تغير وضع الاحتفاظ",
      clientMessageId: messageId + "-later",
      retentionMode: "important",
    }));
    assert.equal((await db.collection("directChats").doc(chatId).get()).data().retentionMode, "normal");

    const unreadInbox = await getMyDirectChats.run(memberRequest(bob));
    assert.equal(unreadInbox.chats.length, 1);
    assert.equal(unreadInbox.chats[0].chatId, chatId);
    assert.equal(unreadInbox.chats[0].peerUid, alice);
    assert.equal(unreadInbox.chats[0].peerName, "Alice Inbox");
    assert.equal(unreadInbox.chats[0].hasUnread, true);
    assert.equal(unreadInbox.chats[0].lastMessagePreview, "رسالة لاحقة لا تغير وضع الاحتفاظ");

    const messages = await getDirectMessages.run(memberRequest(bob, { chatId }));
    assert.equal(messages.messages.length, 2);
    await markDirectChatRead.run(memberRequest(bob, { chatId }));
    const readInbox = await getMyDirectChats.run(memberRequest(bob));
    assert.equal(readInbox.chats[0].hasUnread, false);

    await setMemberBlock.run(memberRequest(bob, { targetUid: alice, blocked: true }));
    assert.equal((await getMyDirectChats.run(memberRequest(bob))).chats.length, 0);
    assert.equal((await getMyDirectChats.run(memberRequest(alice))).chats.length, 0);
    await assert.rejects(
      () => getDirectMessages.run(memberRequest(bob, { chatId })),
      (error) => error && error.code === "permission-denied",
    );
    await assert.rejects(
      () => markDirectChatRead.run(memberRequest(alice, { chatId })),
      (error) => error && error.code === "permission-denied",
    );

    await setMemberBlock.run(memberRequest(bob, { targetUid: alice, blocked: false }));
    const restoredInbox = await getMyDirectChats.run(memberRequest(bob));
    assert.equal(restoredInbox.chats.length, 1);
    assert.equal(restoredInbox.chats[0].hasUnread, false);
  } finally {
    if (chatId) {
      const chatRef = db.collection("directChats").doc(chatId);
      const [messages, receipts] = await Promise.all([
        chatRef.collection("messages").get(),
        chatRef.collection("readReceipts").get(),
      ]);
      await Promise.all([
        ...messages.docs.map((document) => document.ref.delete()),
        ...receipts.docs.map((document) => document.ref.delete()),
        chatRef.delete().catch(() => undefined),
      ]);
    }
    await Promise.all([
      notificationRef.delete().catch(() => undefined),
      aliceRef.delete().catch(() => undefined),
      bobRef.delete().catch(() => undefined),
    ]);
  }
});


test("direct text is protected from manual deletion by either participant", async () => {
  assert.ok(process.env.FIRESTORE_EMULATOR_HOST, "Firestore emulator is required");
  const suffix = Date.now().toString();
  const [alice, bob] = [`alice-${suffix}`, `bob-${suffix}`];
  const chatId = id(`chat-${suffix}`);
  const messageId = id(`message-${suffix}`);
  const chatRef = db.collection("directChats").doc(chatId);
  const messageRef = chatRef.collection("messages").doc(messageId);
  await chatRef.set({ participantUids: [alice, bob] });
  await messageRef.set({ messageId, chatId, senderUid: alice, recipientUid: bob, text: "protected private text", type: "text" });
  try {
    await assert.rejects(() => deleteDirectMessageForMe.run(memberRequest(alice, { chatId, messageId })),
      (error) => error && error.code === "failed-precondition");
    await assert.rejects(() => deleteDirectMessageForMe.run(memberRequest(bob, { chatId, messageId })),
      (error) => error && error.code === "failed-precondition");
    const stored = await messageRef.get();
    assert.equal(stored.exists, true);
    assert.equal(stored.data().text, "protected private text");
    assert.equal(stored.data().deletedForUids, undefined);
  } finally {
    await Promise.all([chatRef.delete().catch(() => undefined), messageRef.delete().catch(() => undefined)]);
  }
});

test("direct text cannot be deleted for everyone and notifications remain intact", async () => {
  assert.ok(process.env.FIRESTORE_EMULATOR_HOST, "Firestore emulator is required");
  const suffix = Date.now().toString();
  const [alice, bob] = [`alice-${suffix}`, `bob-${suffix}`];
  const chatId = id(`chat-everyone-${suffix}`);
  const messageId = id(`message-everyone-${suffix}`);
  const chatRef = db.collection("directChats").doc(chatId);
  const messageRef = chatRef.collection("messages").doc(messageId);
  const notificationRef = db.collection("users").doc(bob).collection("notifications").doc(messageId);
  const sentAt = Timestamp.now();
  await chatRef.set({ participantUids: [alice, bob], lastMessageAt: sentAt, lastMessageId: messageId });
  await messageRef.set({ messageId, chatId, senderUid: alice, recipientUid: bob, text: "protected text", type: "text", createdAt: sentAt });
  await notificationRef.set({ type: "direct_message", messageId, chatId });
  try {
    await assert.rejects(() => deleteDirectMessageForEveryone.run(memberRequest(alice, { chatId, messageId })),
      (error) => error && error.code === "failed-precondition");
    assert.equal((await messageRef.get()).exists, true);
    assert.equal((await notificationRef.get()).exists, true);
    assert.equal((await chatRef.get()).data().lastMessageId, messageId);
  } finally {
    await Promise.all([chatRef.delete().catch(() => undefined), messageRef.delete().catch(() => undefined), notificationRef.delete().catch(() => undefined)]);
    await db.collection("users").doc(bob).delete().catch(() => undefined);
  }
});

test("direct delete-for-everyone denies peer and refuses media records without deleting them", async () => {
  assert.ok(process.env.FIRESTORE_EMULATOR_HOST, "Firestore emulator is required");
  const suffix = Date.now().toString();
  const [alice, bob] = [`alice-${suffix}`, `bob-${suffix}`];
  const chatId = id(`chat-media-${suffix}`);
  const messageId = id(`message-media-${suffix}`);
  const chatRef = db.collection("directChats").doc(chatId);
  const messageRef = chatRef.collection("messages").doc(messageId);
  await chatRef.set({ participantUids: [alice, bob] });
  await messageRef.set({
    messageId, chatId, senderUid: alice, recipientUid: bob,
    text: "image", type: "image", storagePath: "chat-media/example",
  });

  try {
    await assert.rejects(
      () => deleteDirectMessageForEveryone.run(memberRequest(bob, { chatId, messageId })),
      (error) => error && error.code === "permission-denied",
    );
    await assert.rejects(
      () => deleteDirectMessageForEveryone.run(memberRequest(alice, { chatId, messageId })),
      (error) => error && error.code === "failed-precondition",
    );
    assert.equal((await messageRef.get()).exists, true);
    assert.equal((await messageRef.get()).data().storagePath, "chat-media/example");
  } finally {
    await Promise.all([chatRef.delete().catch(() => undefined), messageRef.delete().catch(() => undefined)]);
  }
});

test("room text is protected from manual deletion by sender and recipient", async () => {
  assert.ok(process.env.FIRESTORE_EMULATOR_HOST, "Firestore emulator is required");
  const suffix = Date.now().toString();
  const [alice, bob] = [`room-alice-${suffix}`, `room-bob-${suffix}`];
  const roomId = `room-${suffix}`;
  const messageId = id(`room-message-${suffix}`);
  const roomRef = db.collection("rooms").doc(roomId);
  const messageRef = roomRef.collection("messages").doc(messageId);
  await roomRef.set({ ownerUid: alice, status: "active" });
  await Promise.all([alice, bob].map((uid) => roomRef.collection("members").doc(uid).set({ uid, role: "member" })));
  await messageRef.set({ messageId, senderUid: alice, content: "protected room text", type: "text", isDeleted: false });
  try {
    for (const uid of [alice, bob]) {
      await assert.rejects(() => deleteRoomMessageForMe.run(memberRequest(uid, { roomId, messageId })),
        (error) => error && error.code === "failed-precondition");
    }
    await assert.rejects(() => deleteRoomMessage.run(memberRequest(alice, { roomId, messageId })),
      (error) => error && error.code === "failed-precondition");
    assert.equal((await messageRef.get()).exists, true);
    assert.equal((await messageRef.get()).data().content, "protected room text");
  } finally {
    await Promise.all([
      roomRef.delete().catch(() => undefined), messageRef.delete().catch(() => undefined),
      roomRef.collection("members").doc(alice).delete().catch(() => undefined),
      roomRef.collection("members").doc(bob).delete().catch(() => undefined),
    ]);
  }
});

test("room delete-for-everyone refuses media records rather than orphaning Storage objects", async () => {
  assert.ok(process.env.FIRESTORE_EMULATOR_HOST, "Firestore emulator is required");
  const suffix = Date.now().toString();
  const alice = `room-media-owner-${suffix}`;
  const roomId = `room-media-${suffix}`;
  const messageId = id(`room-media-message-${suffix}`);
  const roomRef = db.collection("rooms").doc(roomId);
  const messageRef = roomRef.collection("messages").doc(messageId);
  await roomRef.set({ ownerUid: alice, status: "active" });
  await roomRef.collection("members").doc(alice).set({ uid: alice, role: "owner" });
  await messageRef.set({
    messageId, senderUid: alice, content: "media", type: "image",
    storagePath: "room-media/example",
  });
  try {
    await assert.rejects(
      () => deleteRoomMessage.run(memberRequest(alice, { roomId, messageId })),
      (error) => error && error.code === "failed-precondition",
    );
    assert.equal((await messageRef.get()).exists, true);
  } finally {
    await Promise.all([
      roomRef.delete().catch(() => undefined),
      messageRef.delete().catch(() => undefined),
      roomRef.collection("members").doc(alice).delete().catch(() => undefined),
    ]);
  }
});


test("direct and room delete-for-everyone erase original and sanitized media generations", async () => {
  assert.ok(process.env.FIRESTORE_EMULATOR_HOST, "Firestore emulator is required");
  assert.ok(process.env.FIREBASE_STORAGE_EMULATOR_HOST, "Storage emulator is required");
  const bucket = getStorage().bucket();
  const suffix = Date.now().toString();
  const alice = `media-owner-${suffix}`;
  const bob = `media-peer-${suffix}`;
  const directChatId = id(`media-direct-chat-${suffix}`);
  const directMessageId = id(`media-direct-message-${suffix}`);
  const directMediaId = `12345678-1234-1234-1234-${suffix.padStart(12, "0").slice(-12)}`;
  const directObjectPath = `quarantine/${alice}/${directMediaId}`;
  const directPreviewPath = `processed/${alice}/${directMediaId}/preview.webp`;
  const directAssetRef = db.collection("mediaAssets").doc(directMediaId);
  const directChatRef = db.collection("directChats").doc(directChatId);
  const directMessageRef = directChatRef.collection("messages").doc(directMessageId);
  const directOriginal = bucket.file(directObjectPath);
  const directPreview = bucket.file(directPreviewPath);

  const roomId = `media-room-${suffix}`;
  const roomMessageId = id(`media-room-message-${suffix}`);
  const roomMediaId = `87654321-4321-4321-4321-${suffix.padStart(12, "0").slice(-12)}`;
  const roomObjectPath = `quarantine/${alice}/${roomMediaId}`;
  const roomPreviewPath = `processed/${alice}/${roomMediaId}/preview.webp`;
  const roomAssetRef = db.collection("mediaAssets").doc(roomMediaId);
  const roomRef = db.collection("rooms").doc(roomId);
  const roomMessageRef = roomRef.collection("messages").doc(roomMessageId);
  const roomOriginal = bucket.file(roomObjectPath);
  const roomPreview = bucket.file(roomPreviewPath);

  await directChatRef.set({ participantUids: [alice, bob] });
  await Promise.all([
    directOriginal.save(Buffer.from("original image bytes"), { resumable: false, metadata: { contentType: "image/jpeg" } }),
    directPreview.save(Buffer.from("sanitized webp bytes"), { resumable: false, metadata: { contentType: "image/webp" } }),
    roomOriginal.save(Buffer.from("original room image bytes"), { resumable: false, metadata: { contentType: "image/jpeg" } }),
    roomPreview.save(Buffer.from("sanitized room webp bytes"), { resumable: false, metadata: { contentType: "image/webp" } }),
  ]);
  const [[directOriginalMeta], [directPreviewMeta], [roomOriginalMeta], [roomPreviewMeta]] = await Promise.all([
    directOriginal.getMetadata(), directPreview.getMetadata(),
    roomOriginal.getMetadata(), roomPreview.getMetadata(),
  ]);
  const now = Timestamp.now();
  await Promise.all([
    directAssetRef.set({
      mediaId: directMediaId, ownerUid: alice, uploaderType: "member",
      mediaPurpose: "chat", objectPath: directObjectPath, storageGeneration: String(directOriginalMeta.generation),
      safePreviewPath: directPreviewPath, safePreviewGeneration: String(directPreviewMeta.generation),
      status: "security_approved", deliveryState: "ready", retentionPolicyStatus: "four_hour_self_destruct",
      linkedMessageId: directMessageId, linkedConversationId: directChatId, linkedScope: "direct",
      mediaSentAt: now, retentionExpiresAt: Timestamp.fromMillis(Date.now() + 4 * 60 * 60 * 1000), createdAt: now,
    }),
    roomAssetRef.set({
      mediaId: roomMediaId, ownerUid: alice, uploaderType: "member",
      mediaPurpose: "room", objectPath: roomObjectPath, storageGeneration: String(roomOriginalMeta.generation),
      safePreviewPath: roomPreviewPath, safePreviewGeneration: String(roomPreviewMeta.generation),
      status: "security_approved", deliveryState: "ready", retentionPolicyStatus: "four_hour_self_destruct",
      linkedMessageId: roomMessageId, linkedConversationId: roomId, linkedScope: "room",
      mediaSentAt: now, retentionExpiresAt: Timestamp.fromMillis(Date.now() + 4 * 60 * 60 * 1000), createdAt: now,
    }),
    directMessageRef.set({
      messageId: directMessageId, chatId: directChatId, senderUid: alice, recipientUid: bob,
      type: "image", mediaId: directMediaId, mediaContentType: "image/webp", text: "تعليق نصي محمي", createdAt: now,
    }),
    roomRef.set({ ownerUid: alice, status: "active" }),
  ]);
  await roomRef.collection("members").doc(alice).set({ uid: alice, role: "owner" });
  await roomMessageRef.set({
    messageId: roomMessageId, senderUid: alice, type: "image",
    mediaId: roomMediaId, mediaContentType: "image/webp", content: "تعليق غرفة محمي", createdAt: now,
  });

  try {
    const directResult = await deleteDirectMessageForEveryone.run(
      memberRequest(alice, { chatId: directChatId, messageId: directMessageId }),
    );
    assert.equal(directResult.deleted, true);
    const directAfterDelete = (await directMessageRef.get()).data();
    assert.equal(directAfterDelete.type, "text");
    assert.equal(directAfterDelete.text, "تعليق نصي محمي");
    assert.equal(directAfterDelete.mediaId, undefined);
    const directTombstone = (await directAssetRef.get()).data();
    assert.equal(directTombstone.status, "manual_deletion_pending");
    assert.equal((await directOriginal.exists())[0], true);
    assert.equal((await directPreview.exists())[0], true);
    await runChatMediaRetentionSweep(["chat", "room"]);
    assert.equal((await directAssetRef.get()).data().status, "manually_deleted");
    assert.equal((await directOriginal.exists())[0], false);
    assert.equal((await directPreview.exists())[0], false);

    // Simulate a still-live signed PUT capability replay after message deletion.
    await directOriginal.save(Buffer.from("late signed upload replay"), { resumable: false });
    await deleteMediaAssetForMessage(directMediaId, alice, "chat");
    await directAssetRef.update({ retentionReconcileAt: Timestamp.fromMillis(Date.now() - 1000) });
    await runChatMediaRetentionSweep(["chat", "room"]);
    assert.equal((await directOriginal.exists())[0], false);

    const roomResult = await deleteRoomMessage.run(
      memberRequest(alice, { roomId, messageId: roomMessageId }),
    );
    assert.equal(roomResult.deleted, true);
    const roomAfterDelete = (await roomMessageRef.get()).data();
    assert.equal(roomAfterDelete.type, "text");
    assert.equal(roomAfterDelete.content, "تعليق غرفة محمي");
    assert.equal(roomAfterDelete.mediaId, undefined);
    assert.equal((await roomAssetRef.get()).data().status, "manual_deletion_pending");
    await runChatMediaRetentionSweep(["chat", "room"]);
    assert.equal((await roomAssetRef.get()).data().status, "manually_deleted");
    assert.equal((await roomOriginal.exists())[0], false);
    assert.equal((await roomPreview.exists())[0], false);
  } finally {
    await Promise.all([
      directAssetRef.delete().catch(() => undefined),
      roomAssetRef.delete().catch(() => undefined),
      directChatRef.delete().catch(() => undefined),
      roomRef.delete().catch(() => undefined),
      roomRef.collection("members").doc(alice).delete().catch(() => undefined),
      directOriginal.delete({ ignoreNotFound: true }).catch(() => undefined),
      directPreview.delete({ ignoreNotFound: true }).catch(() => undefined),
      roomOriginal.delete({ ignoreNotFound: true }).catch(() => undefined),
      roomPreview.delete({ ignoreNotFound: true }).catch(() => undefined),
    ]);
  }
});

test("a legal hold hides the message while preventing media erasure; retry after release completes deletion", async () => {
  assert.ok(process.env.FIRESTORE_EMULATOR_HOST, "Firestore emulator is required");
  assert.ok(process.env.FIREBASE_STORAGE_EMULATOR_HOST, "Storage emulator is required");
  const bucket = getStorage().bucket();
  const suffix = Date.now().toString();
  const [alice, bob] = [`held-media-owner-${suffix}`, `held-media-peer-${suffix}`];
  const chatId = id(`held-media-chat-${suffix}`);
  const messageId = id(`held-media-message-${suffix}`);
  const mediaId = `abcdefab-cdef-abcd-efab-${suffix.padStart(12, "0").slice(-12)}`;
  const objectPath = `quarantine/${alice}/${mediaId}`;
  const previewPath = `processed/${alice}/${mediaId}/preview.webp`;
  const assetRef = db.collection("mediaAssets").doc(mediaId);
  const chatRef = db.collection("directChats").doc(chatId);
  const messageRef = chatRef.collection("messages").doc(messageId);
  const original = bucket.file(objectPath);
  const preview = bucket.file(previewPath);
  await Promise.all([
    original.save(Buffer.from("held original"), { resumable: false }),
    preview.save(Buffer.from("held derivative"), { resumable: false }),
  ]);
  const [originalMeta] = await original.getMetadata();
  const [previewMeta] = await preview.getMetadata();
  await chatRef.set({ participantUids: [alice, bob] });
  await Promise.all([alice, bob].map((uid) =>
    db.collection("users").doc(uid).set({ profileCompleted: true, accountStatus: "active" }),
  ));
  await assetRef.set({
    mediaId, ownerUid: alice, mediaPurpose: "chat", objectPath,
    storageGeneration: String(originalMeta.generation),
    safePreviewPath: previewPath, safePreviewGeneration: String(previewMeta.generation),
    status: "security_approved", legalHoldStatus: "active", activeLegalHoldId: "test-hold",
    retentionPolicyStatus: "legal_hold", createdAt: Timestamp.now(),
  });
  await messageRef.set({
    messageId, senderUid: alice, recipientUid: bob, type: "image", mediaId,
    createdAt: Timestamp.now(),
  });
  const notificationRef = db.collection("users").doc(bob)
    .collection("notifications").doc(messageId);
  await notificationRef.set({
    notificationId: messageId, type: "direct_message", chatId, messageId,
    isRead: false, createdAt: Timestamp.now(),
  });
  try {
    await assert.rejects(
      () => deleteDirectMessageForEveryone.run(memberRequest(alice, { chatId, messageId })),
      (error) => error && error.code === "unavailable",
    );
    const pending = await messageRef.get();
    assert.equal(pending.data().mediaDeletionPending, true);
    assert.equal((await notificationRef.get()).exists, false);
    assert.equal((await original.exists())[0], true);
    assert.equal((await preview.exists())[0], true);

    const visible = await getDirectMessages.run(memberRequest(alice, { chatId }));
    assert.equal(visible.messages.some((message) => message.messageId === messageId), false);

    await assetRef.update({
      legalHoldStatus: "released",
      activeLegalHoldId: require("firebase-admin/firestore").FieldValue.delete(),
      retentionPolicyStatus: "four_hour_self_destruct",
    });
    const retry = await deleteDirectMessageForEveryone.run(memberRequest(alice, { chatId, messageId }));
    assert.equal(retry.deleted, true);
    assert.equal((await messageRef.get()).exists, false);
    assert.equal((await assetRef.get()).data().status, "manual_deletion_pending");
    await runChatMediaRetentionSweep(["chat", "room"]);
    assert.equal((await assetRef.get()).data().status, "manually_deleted");
    assert.equal((await original.exists())[0], false);
    assert.equal((await preview.exists())[0], false);
  } finally {
    await Promise.all([
      assetRef.delete().catch(() => undefined),
      chatRef.delete().catch(() => undefined),
      notificationRef.delete().catch(() => undefined),
      db.collection("users").doc(alice).delete().catch(() => undefined),
      db.collection("users").doc(bob).delete().catch(() => undefined),
      original.delete({ ignoreNotFound: true }).catch(() => undefined),
      preview.delete({ ignoreNotFound: true }).catch(() => undefined),
    ]);
  }
});


test("delete-for-everyone erases video, audio and document assets in one message", async () => {
  assert.ok(process.env.FIRESTORE_EMULATOR_HOST, "Firestore emulator is required");
  assert.ok(process.env.FIREBASE_STORAGE_EMULATOR_HOST, "Storage emulator is required");
  const bucket = getStorage().bucket();
  const suffix = Date.now().toString();
  const [alice, bob] = [`multi-media-owner-${suffix}`, `multi-media-peer-${suffix}`];
  const chatId = id(`multi-media-chat-${suffix}`);
  const messageId = id(`multi-media-message-${suffix}`);
  const media = [
    { id: `11111111-1111-1111-1111-${suffix.padStart(12, "0").slice(-12)}`, type: "video", contentType: "video/mp4", bytes: "video-bytes" },
    { id: `22222222-2222-2222-2222-${suffix.padStart(12, "0").slice(-12)}`, type: "audio", contentType: "audio/mpeg", bytes: "audio-bytes" },
    { id: `33333333-3333-3333-3333-${suffix.padStart(12, "0").slice(-12)}`, type: "document", contentType: "application/pdf", bytes: "pdf-bytes" },
  ].map((item) => ({
    ...item,
    path: `quarantine/${alice}/${item.id}`,
    ref: db.collection("mediaAssets").doc(item.id),
  }));
  const chatRef = db.collection("directChats").doc(chatId);
  const messageRef = chatRef.collection("messages").doc(messageId);
  await chatRef.set({ participantUids: [alice, bob] });

  try {
    for (const item of media) {
      const object = bucket.file(item.path);
      await object.save(Buffer.from(item.bytes), {
        resumable: false, metadata: { contentType: item.contentType },
      });
      const [metadata] = await object.getMetadata();
      await item.ref.set({
        mediaId: item.id,
        ownerUid: alice,
        uploaderType: "member",
        mediaPurpose: "chat",
        objectPath: item.path,
        storageGeneration: String(metadata.generation),
        detectedContentType: item.contentType,
        status: "scanner_clean_pending_processing",
        retentionPolicyStatus: "four_hour_self_destruct",
        retentionExpiresAt: Timestamp.fromMillis(Date.now() + 4 * 60 * 60 * 1000),
        createdAt: Timestamp.now(),
      });
    }
    await messageRef.set({
      messageId, senderUid: alice, recipientUid: bob, type: "attachment",
      mediaIds: media.map((item) => item.id),
      createdAt: Timestamp.now(),
    });

    const result = await deleteDirectMessageForEveryone.run(
      memberRequest(alice, { chatId, messageId }),
    );
    assert.equal(result.deleted, true);
    assert.equal((await messageRef.get()).exists, false);
    for (const item of media) assert.equal((await item.ref.get()).data().status, "manual_deletion_pending");
    await runChatMediaRetentionSweep(["chat", "room"]);
    for (const item of media) {
      assert.equal((await item.ref.get()).data().status, "manually_deleted");
      assert.equal((await bucket.file(item.path).exists())[0], false);
    }
  } finally {
    await Promise.all([
      chatRef.delete().catch(() => undefined),
      ...media.map((item) => item.ref.delete().catch(() => undefined)),
      ...media.map((item) => bucket.file(item.path).delete({ ignoreNotFound: true }).catch(() => undefined)),
    ]);
  }
});


test("delete-for-me hides media only for the requester and preserves the shared cloud object", async () => {
  assert.ok(process.env.FIRESTORE_EMULATOR_HOST, "Firestore emulator is required");
  assert.ok(process.env.FIREBASE_STORAGE_EMULATOR_HOST, "Storage emulator is required");
  const bucket = getStorage().bucket();
  const suffix = Date.now().toString();
  const [alice, bob] = [`hide-media-owner-${suffix}`, `hide-media-peer-${suffix}`];
  const directChatId = id(`hide-media-direct-${suffix}`);
  const directMessageId = id(`hide-media-direct-message-${suffix}`);
  const directMediaId = `aaaaaaaa-aaaa-aaaa-aaaa-${suffix.padStart(12, "0").slice(-12)}`;
  const directObjectPath = `quarantine/${alice}/${directMediaId}`;
  const directAssetRef = db.collection("mediaAssets").doc(directMediaId);
  const directObject = bucket.file(directObjectPath);
  const directChatRef = db.collection("directChats").doc(directChatId);
  const directMessageRef = directChatRef.collection("messages").doc(directMessageId);

  const roomId = `hide-media-room-${suffix}`;
  const roomMessageId = id(`hide-media-room-message-${suffix}`);
  const roomMediaId = `bbbbbbbb-bbbb-bbbb-bbbb-${suffix.padStart(12, "0").slice(-12)}`;
  const roomObjectPath = `quarantine/${alice}/${roomMediaId}`;
  const roomAssetRef = db.collection("mediaAssets").doc(roomMediaId);
  const roomObject = bucket.file(roomObjectPath);
  const roomRef = db.collection("rooms").doc(roomId);
  const roomMessageRef = roomRef.collection("messages").doc(roomMessageId);

  await Promise.all([
    directObject.save(Buffer.from("shared direct media"), { resumable: false }),
    roomObject.save(Buffer.from("shared room media"), { resumable: false }),
    directChatRef.set({ participantUids: [alice, bob] }),
    roomRef.set({ ownerUid: alice, status: "active" }),
    ...[alice, bob].map((uid) => db.collection("users").doc(uid)
      .set({ profileCompleted: true, accountStatus: "active" })),
  ]);
  const [directMetadata, roomMetadata] = await Promise.all([
    directObject.getMetadata(), roomObject.getMetadata(),
  ]);
  await Promise.all([
    directAssetRef.set({
      mediaId: directMediaId, ownerUid: alice, mediaPurpose: "chat",
      objectPath: directObjectPath, storageGeneration: String(directMetadata[0].generation),
      status: "security_approved", deliveryState: "ready", retentionPolicyStatus: "four_hour_self_destruct",
      linkedMessageId: directMessageId, linkedConversationId: directChatId, linkedScope: "direct",
      mediaSentAt: Timestamp.now(),
      retentionExpiresAt: Timestamp.fromMillis(Date.now() + 4 * 60 * 60 * 1000),
      createdAt: Timestamp.now(),
    }),
    roomAssetRef.set({
      mediaId: roomMediaId, ownerUid: alice, mediaPurpose: "room",
      objectPath: roomObjectPath, storageGeneration: String(roomMetadata[0].generation),
      status: "security_approved", deliveryState: "ready", retentionPolicyStatus: "four_hour_self_destruct",
      linkedMessageId: roomMessageId, linkedConversationId: roomId, linkedScope: "room",
      mediaSentAt: Timestamp.now(),
      retentionExpiresAt: Timestamp.fromMillis(Date.now() + 4 * 60 * 60 * 1000),
      createdAt: Timestamp.now(),
    }),
    directMessageRef.set({
      messageId: directMessageId, senderUid: alice, recipientUid: bob,
      type: "image", mediaId: directMediaId, text: "تعليق خاص بالمرسل محفوظ", createdAt: Timestamp.now(),
    }),
    db.collection("users").doc(bob).collection("notifications").doc(directMessageId).set({
      notificationId: directMessageId, type: "direct_message", chatId: directChatId,
      messageId: directMessageId, isRead: false, createdAt: Timestamp.now(),
    }),
    roomRef.collection("members").doc(alice).set({ uid: alice, role: "owner" }),
    roomRef.collection("members").doc(bob).set({ uid: bob, role: "member" }),
    roomMessageRef.set({
      messageId: roomMessageId, senderUid: alice, type: "image",
      mediaId: roomMediaId, content: "تعليق غرفة محفوظ", createdAt: Timestamp.now(),
    }),
  ]);

  try {
    await deleteDirectMessageForMe.run(memberRequest(alice, {
      chatId: directChatId, messageId: directMessageId,
    }));
    assert.equal((await db.collection("users").doc(bob)
      .collection("notifications").doc(directMessageId).get()).exists, true,
      "delete-for-me must not remove the other participant notification");
    const [directBob, directAlice] = await Promise.all([
      getDirectMessages.run(memberRequest(bob, { chatId: directChatId })),
      getDirectMessages.run(memberRequest(alice, { chatId: directChatId })),
    ]);
    const directBobMessage = directBob.messages.find((message) => message.messageId === directMessageId);
    const directAliceMessage = directAlice.messages.find((message) => message.messageId === directMessageId);
    assert.ok(directBobMessage);
    assert.equal(directBobMessage.mediaId, directMediaId);
    assert.ok(directAliceMessage);
    assert.equal(directAliceMessage.type, "text");
    assert.equal(directAliceMessage.text, "تعليق خاص بالمرسل محفوظ");
    assert.equal(directAliceMessage.mediaId, null);
    assert.equal((await directAssetRef.get()).data().status, "security_approved");
    assert.equal((await directObject.exists())[0], true);

    await deleteRoomMessageForMe.run(memberRequest(alice, {
      roomId, messageId: roomMessageId,
    }));
    const [roomBob, roomAlice] = await Promise.all([
      getRoomMessages.run(memberRequest(bob, { roomId })),
      getRoomMessages.run(memberRequest(alice, { roomId })),
    ]);
    const roomBobMessage = roomBob.messages.find((message) => message.messageId === roomMessageId);
    const roomAliceMessage = roomAlice.messages.find((message) => message.messageId === roomMessageId);
    assert.ok(roomBobMessage);
    assert.equal(roomBobMessage.mediaId, roomMediaId);
    assert.ok(roomAliceMessage);
    assert.equal(roomAliceMessage.type, "text");
    assert.equal(roomAliceMessage.content, "تعليق غرفة محفوظ");
    assert.equal(roomAliceMessage.mediaId, null);
    assert.equal((await roomAssetRef.get()).data().status, "security_approved");
    assert.equal((await roomObject.exists())[0], true);
  } finally {
    await Promise.all([
      directAssetRef.delete().catch(() => undefined),
      roomAssetRef.delete().catch(() => undefined),
      directChatRef.delete().catch(() => undefined),
      directMessageRef.delete().catch(() => undefined),
      db.collection("users").doc(bob).collection("notifications").doc(directMessageId).delete().catch(() => undefined),
      roomRef.delete().catch(() => undefined),
      roomMessageRef.delete().catch(() => undefined),
      roomRef.collection("members").doc(alice).delete().catch(() => undefined),
      roomRef.collection("members").doc(bob).delete().catch(() => undefined),
      ...[alice, bob].map((uid) => db.collection("users").doc(uid).delete().catch(() => undefined)),
      directObject.delete({ ignoreNotFound: true }).catch(() => undefined),
      roomObject.delete({ ignoreNotFound: true }).catch(() => undefined),
    ]);
  }
});


test("manual deletion re-sweeps canonical Storage paths after a retention tombstone", async () => {
  assert.ok(process.env.FIRESTORE_EMULATOR_HOST, "Firestore emulator is required");
  assert.ok(process.env.FIREBASE_STORAGE_EMULATOR_HOST, "Storage emulator is required");
  const suffix = Date.now().toString();
  const ownerUid = `late-replay-owner-${suffix}`;
  const mediaId = `fedcba98-7654-4321-8765-${suffix.padStart(12, "0").slice(-12)}`;
  const objectPath = `quarantine/${ownerUid}/${mediaId}`;
  const previewPath = `processed/${ownerUid}/${mediaId}/preview.webp`;
  const assetRef = db.collection("mediaAssets").doc(mediaId);
  const original = getStorage().bucket().file(objectPath);
  const preview = getStorage().bucket().file(previewPath);
  await Promise.all([
    original.save(Buffer.from("late signed upload replay"), { resumable: false }),
    preview.save(Buffer.from("late derivative replay"), { resumable: false }),
  ]);
  await assetRef.set({
    mediaId, ownerUid, uploaderType: "member", mediaPurpose: "chat",
    status: "self_destructed", retentionPolicyStatus: "four_hour_self_destructed",
    createdAt: Timestamp.now(), retentionExpiresAt: Timestamp.now(),
  });
  try {
    await assetRef.update({ retentionReconcileAt: Timestamp.fromMillis(Date.now() - 1000) });
    await runChatMediaRetentionSweep(["chat", "room"]);
    assert.equal((await original.exists())[0], false);
    assert.equal((await preview.exists())[0], false);
    const tombstone = (await assetRef.get()).data();
    assert.equal(tombstone.status, "self_destructed");
    assert.equal(tombstone.deletedObjectPaths, undefined,
      "content-free tombstones must not retain Storage object paths");
  } finally {
    await Promise.all([
      assetRef.delete().catch(() => undefined),
      original.delete({ ignoreNotFound: true }).catch(() => undefined),
      preview.delete({ ignoreNotFound: true }).catch(() => undefined),
    ]);
  }
});


test("direct-message incremental cursors handle timestamp ties and deletion reconciliation", async () => {
  assert.ok(process.env.FIRESTORE_EMULATOR_HOST, "Firestore emulator is required");
  const suffix = Date.now().toString();
  const [alice, bob] = [`cursor-alice-${suffix}`, `cursor-bob-${suffix}`];
  const chatId = id(`cursor-chat-${suffix}`);
  const chatRef = db.collection("directChats").doc(chatId);
  const firstMessageId = "1".repeat(64);
  const secondMessageId = "2".repeat(64);
  const thirdMessageId = "3".repeat(64);
  const createdAt = Timestamp.fromMillis(Date.now());

  await Promise.all([
    db.collection("users").doc(alice).set({
      uid: alice, profileCompleted: true, accountStatus: "active", age: 30, blockedUids: [],
    }),
    db.collection("users").doc(bob).set({
      uid: bob, profileCompleted: true, accountStatus: "active", age: 31, blockedUids: [],
    }),
    chatRef.set({ participantUids: [alice, bob] }),
  ]);
  const messageRefs = [firstMessageId, secondMessageId, thirdMessageId]
    .map((messageId) => chatRef.collection("messages").doc(messageId));

  try {
    await Promise.all([
      messageRefs[0].set({
        messageId: firstMessageId, chatId, senderUid: bob, recipientUid: alice,
        text: "first", type: "text", createdAt,
      }),
      messageRefs[1].set({
        messageId: secondMessageId, chatId, senderUid: bob, recipientUid: alice,
        text: "second", type: "text", createdAt,
      }),
    ]);

    const initial = await getDirectMessages.run(memberRequest(alice, { chatId, limit: 1 }));
    assert.equal(initial.messages.length, 1);
    assert.equal(initial.messages[0].messageId, secondMessageId);
    assert.equal(initial.hasMore, true);
    assert.equal(initial.messageDeletionRevision, 0);
    assert.equal(typeof initial.latestMessagePageToken, "string");

    const olderPage = await getDirectMessages.run(memberRequest(alice, {
      chatId, limit: 1, beforePageToken: initial.nextPageToken,
    }));
    assert.deepEqual(olderPage.messages.map((message) => message.messageId), [firstMessageId]);

    await messageRefs[2].set({
      messageId: thirdMessageId, chatId, senderUid: bob, recipientUid: alice,
      text: "third", type: "text", createdAt,
    });
    const incremental = await getDirectMessages.run(memberRequest(alice, {
      chatId, limit: 50, afterPageToken: initial.latestMessagePageToken,
    }));
    assert.deepEqual(incremental.messages.map((message) => message.messageId), [thirdMessageId]);
    assert.equal(typeof incremental.latestMessagePageToken, "string");

    await assert.rejects(
      () => deleteDirectMessageForMe.run(memberRequest(alice, {
        chatId, messageId: thirdMessageId,
      })),
      (error) => error && error.code === "failed-precondition",
    );
    assert.equal((await chatRef.get()).data().messageDeletionRevision ?? 0, 0);

    const changes = await getDirectMessages.run(memberRequest(alice, {
      chatId, limit: 50, afterPageToken: incremental.latestMessagePageToken,
    }));
    assert.equal(changes.messages.length, 0);
    assert.equal(changes.messageDeletionRevision ?? 0, 0);

    const reconciled = await getDirectMessages.run(memberRequest(alice, { chatId }));
    assert.deepEqual(
      reconciled.messages.map((message) => message.messageId).sort(),
      [firstMessageId, secondMessageId, thirdMessageId],
    );
  } finally {
    const [messageSnapshot, receiptSnapshot, auditSnapshot] = await Promise.all([
      chatRef.collection("messages").get(),
      chatRef.collection("readReceipts").get(),
      db.collection("directMessageDeletionAudit").where("chatId", "==", chatId).get(),
    ]);
    await Promise.all([
      ...messageSnapshot.docs.map((document) => document.ref.delete()),
      ...receiptSnapshot.docs.map((document) => document.ref.delete()),
      ...auditSnapshot.docs.map((document) => document.ref.delete()),
      chatRef.delete().catch(() => undefined),
      db.collection("users").doc(alice).delete().catch(() => undefined),
      db.collection("users").doc(bob).delete().catch(() => undefined),
    ]);
  }
});


test("expired temporary chats are hidden and reject new messages before the scheduled purge", async () => {
  assert.ok(process.env.FIRESTORE_EMULATOR_HOST, "Firestore emulator is required");
  const suffix = Date.now().toString();
  const alice = "expired-alice-" + suffix;
  const bob = "expired-bob-" + suffix;
  const chatId = createDirectChatId(alice, bob);
  const firstMessageAt = Timestamp.fromMillis(Date.now() - 5 * 60 * 60 * 1000);
  const chatRef = db.collection("directChats").doc(chatId);
  const messageRef = chatRef.collection("messages").doc(id("expired-message-" + suffix));
  const userRefs = [alice, bob].map((uid) => db.collection("users").doc(uid));
  await Promise.all([
    ...userRefs.map((ref, index) => ref.set({
      uid: index === 0 ? alice : bob,
      profileCompleted: true, accountStatus: "active", status: "active",
      age: 30, displayName: "Expired chat fixture", blockedUids: [],
    })),
    chatRef.set({
      participantUids: [alice, bob],
      retentionMode: "temporary",
      temporaryRetentionStartedAt: firstMessageAt,
      temporaryRetentionExpiresAt: Timestamp.fromMillis(firstMessageAt.toMillis() + 4 * 60 * 60 * 1000),
      lastMessageAt: Timestamp.now(),
      lastMessageId: "old-message",
    }),
    messageRef.set({ messageId: messageRef.id, senderUid: alice, recipientUid: bob, text: "must be hidden", type: "text", createdAt: firstMessageAt }),
  ]);
  try {
    await assert.rejects(
      () => getDirectMessages.run(memberRequest(alice, { chatId })),
      (error) => error && error.code === "not-found",
    );
    const inbox = await getMyDirectChats.run(memberRequest(alice));
    assert.equal(inbox.chats.some((chat) => chat.chatId === chatId), false);
    await assert.rejects(
      () => sendDirectMessage.run(memberRequest(alice, {
        recipientUid: bob, text: "late message", clientMessageId: "late-message-" + suffix,
      })),
      (error) => error && error.code === "failed-precondition",
    );
    assert.equal((await messageRef.get()).exists, true);
  } finally {
    await Promise.all([
      db.recursiveDelete(chatRef).catch(() => undefined),
      ...userRefs.map((ref) => ref.delete().catch(() => undefined)),
    ]);
  }
});
