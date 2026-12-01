# X-MOOD PLATFORM chat retention — implementation and infrastructure gate

> **مرجع حاكم مُحدّث — 2026-11-28:** هذه الوثيقة تشغيلية/تاريخية وليست مصدر قرار المنتج. المرجع الملزم الحالي هو `docs/policies/RETENTION_AND_DELETION_GOVERNING_POLICY_2026-11-28.md`. عند أي تعارض، تسود السياسة الحاكمة. العبارات التاريخية الواردة أدناه (بما فيها إعادة ضبط المؤقت بآخر نشاط أو إشعار الطرفين أو عدم تحديد صاحب اختيار الوضع) لا تمثل السياسة الحالية ولا يجوز استخدامها كمتطلبات تنفيذ.


Status: mode-aware code and emulator coverage exist on the development branch; **no production worker is deployed or enabled**. This document is subordinate to the binding constitution, especially sections 19.1–19.3.

## Approved product policy (do not flatten into one universal text lifetime)

- **Temporary direct chat:** delete the entire conversation four hours after the first successful server-recorded message. Later messages never reset or extend the deadline. No standalone retention notice is sent.
- **Normal chat:** media expires four hours after each media item is sent; text expires seven days after each text message is sent.
- **Important chat:** media expires four hours after each media item is sent; text expires thirty days after each text message is sent.
- The first successful sender selects the immutable conversation mode (`temporary`, `normal`, or `important`). The receiver cannot change it; no bilateral consent or standalone retention notice is required. See the governing retention policy.
- Media expiry is independent of text expiry. The four-hour media deadline applies to all chat/room media, with originals and platform-controlled derivatives/references handled under the approved exact-object deletion process.

## Current development implementation and limitations

- Chat media assets with purpose `chat` or `room` receive a four-hour retention deadline when the validated asset is linked to a sent direct-chat/room message (`mediaSentAt`), not when upload finalization or an unused upload intent is created. The sweep targets exact original object paths/generations and deterministic sanitized WebP derivative paths, then leaves a content-free tombstone.
- Tombstones remain as non-content metadata. Chat/room media reconciliation runs every five minutes; the temporary full-chat worker runs every minute. Stories and stickers retain their separate hourly cadence; profile albums and avatar/cover retain their separate daily cadence.
- The chat text worker reads the persisted direct-chat `retentionMode`: legacy/missing mode resolves to normal (7 days), important mode uses 30 days, and temporary mode is excluded from the per-message 7/30-day worker. Room text follows the normal seven-day path.
- The first-message temporary-chat worker and legacy first-message-clock backfill are now present on the development branch. Production activation remains disabled. Exact-head GitHub CI/emulator verification is still required before source-level closure.
- Operational media access audit events are stamped with a 90-day expiry and removed by a scheduled cleanup job.
- Jobs are disabled by default through `x_mood_RETENTION_JOBS_ENABLED=false`. Enabling is additionally refused unless the active Google Cloud project ID is explicitly named as test/staging/dev/demo/nonprod/sandbox and is not the production project `mawda-app-2026`.
- The chat/room worker now uses cursor-based pagination for due assets and tombstone reconciliation, with no fixed page-count ceiling. Failed assets remain eligible for a later five-minute retry, while the cursor allows the current invocation to continue to later records. This source change still requires exact-head CI execution and emulator proof. No bucket-wide prefix sweep is permitted.
- `enforceChatMediaRetention` is scheduled every five minutes UTC and explicitly calls only purposes `chat` and `room`. Independent media have separate purpose-scoped workers: `profile_album` daily, `story` hourly against its server-defined expiry, and `avatar_cover` daily against its 30-day deadline and default-fallback lifecycle. Stickers retain their owner-approved hourly worker. These schedules are cleanup/reconciliation cadences only; every delivery/read path must deny access at the exact server expiry. The late-object trigger applies each purpose's own expiry fallback and does not substitute the four-hour chat deadline for independent purposes.

## Required non-production configuration before enabling

1. Use a dedicated non-production Firebase project and dedicated GCS bucket. Never use production credentials or data for the first run.
2. GCS must permit permanent deletion: inspect soft-delete retention, bucket retention policies/locks and object holds for the disposable test objects. If object versioning is enabled, verify that all noncurrent generations can be listed and deleted. A locked retention policy or soft-delete window can prevent physical erasure even after an API delete.
3. Do not configure bucket replication, scheduled object exports, backup copies or CDN caches for chat-media payloads unless an enforced purge/invalidation path proves the universal four-hour limit.
4. Verify Firestore backup/PITR/export behavior against each approved mode. Normal text must meet seven days, important text thirty days, and temporary conversation content the four-hour first-successful-message rule after its separate workflow is approved and implemented. Do not certify one seven-day backup rule as satisfying all three modes.
5. Verify IAM for the Functions runtime: least-privilege Firestore read/delete/update and GCS object list/get/delete permissions scoped to the dedicated bucket. Do not grant public access.
6. Run emulator tests and the real-bucket deletion/versioning test on unique test objects. Preserve only non-content test evidence and clean up test objects.
7. Keep production and non-production destructive workers disabled until the relevant dry-run, object-generation verification, scanner-race test, backup/soft-delete inspection, legal-hold test, retry test, and required owner policy approval have passed.

## Important limitations and remaining work

- The hourly scheduler is a periodic cleanup mechanism, not a hard real-time SLA. Immediate access denial at expiry must be enforced by the server delivery/authorization paths. Production-grade guarantees also require monitoring, alerting, retry/dead-letter handling and proof that scheduler outages/backlogs cannot leave data accessible beyond the approved deadline. The current workers remain disabled by default and are not deployed in production.
- The code deletes GCS object generations but cannot override bucket soft-delete, retention lock, legal hold, replication or an independent backup. Infrastructure settings must be verified, not assumed.
- The text worker removes supported Firestore message documents, associated direct-message notifications and known direct-chat text previews. Repository-wide review of any additional text-bearing caches, exports, search indexes or analytics payloads remains a release gate.
- The 24-month owner-review hash-chain retention requires checkpoint/anchor design before old chain entries can be pruned without destroying verifiability.
- Story expiry, weekly profile-gallery cleanup, 30-day avatar/cover fallback and non-production live ClamAV/GCS end-to-end deployment remain separate acceptance items.
- No production project, live member data, production Storage bucket, production Firestore backup, or production deployment was modified.

## Validation evidence

- Current development-head CI run [43759278023](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/43759278023) passed on SHA `46f1021c98701a42fb85a02757f35166edf7c866`; its backend job includes mode-aware chat-retention integration and Firestore/Storage emulator rules. The documentation-only successor SHA is being revalidated separately.
- Domain regression run [43759278052](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/43759278052) passed on the same application HEAD and includes retention/room reservation emulator regression.
- These are emulator/CI results, not proof of real GCS generation/soft-delete behavior, backup/PITR semantics, deployed schedulers or production deletion.
- Exact candidate CI, non-production live GCS tests, legal-hold/recovery tests and explicit owner policy approval remain required before any closure or activation.


---

## Owner-approved scope clarification — 2026-11-28

The owner-approved scope for the five-minute chat/room media cleanup worker is now explicitly limited to user-to-user media and attachments exchanged inside conversations and rooms. The authoritative scope, exclusions, safeguards, and acceptance criteria are recorded in:

- `docs/policies/CHAT_ROOM_USER_SHARED_MEDIA_RETENTION_POLICY_2026-11-28.md`

This clarification includes images, video, GIF/animated images, audio files and voice recordings, PDF, Word documents, and other user-shared conversation/room attachments when server-classified for those purposes. The four-hour deadline is measured from the server-authoritative message-send/link timestamp (`mediaSentAt`), not upload finalization. Access must be denied at expiry; the cleanup worker runs every five minutes UTC, exhausts all due pages/batches, deletes exact originals/derivatives/generations under platform control, and retries failures while keeping the item inaccessible.

**Strict exclusions:** stickers, profile albums, avatars, covers, stories, account/profile assets, message text, wallets, transactions, audit records, operational/system data, and every other separately governed or unknown purpose remain outside this worker. Their independent policies and retention schedules are unchanged. File extension or shared bucket location is never sufficient to include an object.

**Implementation status warning:** the source branch now contains a five-minute chat/room scheduler and a one-minute temporary-chat worker, explicit purpose isolation, cursor-based media/tombstone pagination, and a dedicated integration test for independent-purpose exclusion. These changes are not yet verified by an executed build or emulator/CI run. Real-bucket versioning/soft-delete, backup/PITR, replication/CDN behavior, monitoring/alerting, timeout/backlog recovery and physical cloud erasure remain unverified. Do not claim final closure or complete cloud erasure from source edits alone.

No production deployment, Firebase/Storage configuration change, destructive production run, or 5,000-persona simulation is authorized by this clarification. Production actions require separate explicit owner approval. The same policy document must be kept byte-for-byte consistent in the primary repository and the 5,000-persona lab repository; the latter copy is documentation only.

 
## Owner decision propagation — RET-006 (2026-11-28)

No bilateral participant consent, second-participant approval or veto is required to apply the retention policy. The first successful sender selects the immutable mode. No standalone retention notice is sent. The temporary-chat deadline is fixed from the first message, and the current source includes the full-conversation deletion worker and legacy clock backfill. See the binding governing record §3 and the chat/room media policy.


## Current development implementation delta — pending CI acceptance

- Development-branch source change: chat/room media cleanup is scheduled every five minutes UTC and calls only `chat` and `room`; the temporary full-conversation worker runs every minute. Upload finalization leaves chat/room `retentionExpiresAt` unset; the server sets `mediaSentAt` and the four-hour expiry atomically when the attachment is linked to a sent message.
- Independent media cleanup is split by purpose: profile albums reconcile daily, stories hourly, and avatar/cover daily. Their server-authoritative expiry timestamps remain unchanged; access is denied at expiry regardless of cleanup cadence. Sticker cleanup remains on its separately approved one-hour schedule.
- The media asset and tombstone sweeps now use cursors to continue beyond the former fixed 10-page ceiling; individual failures do not stop traversal of later candidates and remain eligible for the next retry cycle.
- The late-object finalization guard now applies four-hour fallback only to `chat`/`room`, seven-day fallback only to `profile_album`, one-hour fallback to stickers, and the explicit story expiry to stories. It does not infer a four-hour deadline for avatar/cover assets.
- Legacy chat/room assets with a missing expiry but a recorded `mediaSentAt` are not deleted before `mediaSentAt + 4 hours`, even if their original upload `createdAt` is older. Unsent upload intents remain outside this worker.
- Integration tests were redirected to the independent-purpose sweep where they test profile/story lifecycle; chat-room tests use the chat-only sweep. A new regression asserts that chat/room processing leaves profile albums, stories, avatars/covers and stickers untouched.
- The historical inactivity-based temporary-chat wording and participant-notice requirement are superseded. First-sender mode persistence, fixed first-message clocks, legacy clock backfill, and the full-conversation worker are now in source; final acceptance remains subject to exact-head CI and the signed-URL revocation limitation.
- **Validation:** no exact-head build, emulator test or GitHub Actions result has yet been recorded for these commits. Treat all code changes above as implemented but not yet test-verified.

## 2026-11-28 — purpose-specific scheduler and CI failure reconciliation

The current source branch keeps retention expiry and cleanup cadence separate. The scheduled reconciliation functions are purpose-scoped as follows:

- `chat` / `room`: four-hour expiry from server-confirmed message linking; cleanup worker every five minutes UTC.
- `profile_album`: seven-day expiry; cleanup worker daily.
- `story`: the story's explicit server expiry remains authoritative; cleanup worker hourly.
- `avatar_cover`: thirty-day expiry and default-profile fallback; cleanup worker daily.
- `sticker`: separate owner-approved sixty-minute lifecycle; cleanup worker hourly.

These intervals are cleanup/reconciliation cadences, not extensions of the retention lifetime. Every read/delivery path must deny access at the server-authoritative expiry without waiting for a scheduled sweep. The five-minute signed-upload capability and unrelated five-minute maintenance jobs are not media-retention schedules. All workers remain disabled by default and production activation is not authorized here.

Pagination hardening on the current development branch:
- Chat/room asset expiry and tombstone reconciliation use cursor-based traversal without a fixed page-count ceiling.
- The text-retention and operational media-audit sweeps no longer stop after a fixed ten-page ceiling.
- The duplicate bounded sticker-message-reference pass was removed; the remaining sticker reference cleanup exhausts its query pages.
- Individual object failures remain recorded for retry; they do not authorize restoring member access or skipping later candidates.

CI failure root cause and correction:
- The 2026-11-28 Test Center and comprehensive emulator runs failed in `media-legal-hold.integration.test.js`, test “active legal hold protects every typed derivative; release deletes them and late replay is reconciled”, at the assertion expecting the objects to be absent after hold release.
- The fixture classified the asset as `chat` but omitted `linkedMessageId`. The production guard correctly excludes unlinked/unsent upload intents from the four-hour sent-message retention sweep. The fixture now includes a synthetic linked-message identifier in both repositories. The guard was not weakened.
- The source/test changes are recorded on the development branch. Exact-head emulator and CI confirmation is pending; this entry does not claim that the corrected test has passed.

No 5,000-persona simulation engine was run as part of this reconciliation. No production Firebase/Storage configuration, production data, deployment, billing, or destructive production job was changed. The remaining acceptance gates include exact-head green CI, proof of immediate access denial, real non-production GCS generation/soft-delete behavior, backup/PITR/replica/cache handling, monitoring and retry/backlog recovery. Phase 2 must remain open until those gates have evidence.


## 2026-11-28 — final bounded sticker-pack reference scan removed

A follow-up source review found one remaining fixed-size read in the sticker-specific expiry path: `stickerPacks.limit(500)`. This could leave references in later packs untouched even though other retention workers had moved to cursor pagination. The scan now orders by document ID and advances through every page using the shared retention batch size. The same source change is mirrored in both repositories:

- Primary repository commit: `f3244d2eecd0fa6c4465c84a18768411495e2625`.
- Simulation-lab repository commit: `9fe9a0f11bfde99b410f4c581405a934c8ec789b`.
- The two `functions/src/retention.ts` files have the same blob SHA after the change.

**Validation remains pending:** no exact-head Functions build, emulator test or GitHub Actions run has been confirmed for these commits. This removes the identified 500-pack cap in source; it does not establish runtime success or close Phase 2. Temporary full-conversation deletion, immediate access-denial evidence, non-production GCS generation/soft-delete, backup/PITR/replica/cache behavior, and monitoring/retry/backlog recovery remain open. No production job was enabled and no simulation engine was run.


## 2026-11-28 — execution evidence and remaining technical blockers

### Confirmed source and test evidence

- The chat-media delivery callable checks the server-authoritative `retentionExpiresAt` timestamp and rejects an expired asset before issuing a new URL.
- `functions/test/integration/media-callables.integration.test.js` contains an integration assertion that moves a linked asset's expiry into the past and expects `failed-precondition` from `getChatImageAttachmentUrl`.
- On primary repository SHA `9fc7a972c9a3b1969ad5bba2c8ea29dcbb04e879`, GitHub Actions run `46171485843` completed the Cloud Functions compile/unit-test job and the server-focused integration job successfully. The latter includes `test:media-integration`, so the immediate expired-media URL-denial test was executed in that successful job.
- The same run's Flutter analysis, Flutter tests and non-production Web build steps completed successfully; the production-configured Web candidate step was still running at the time of this record. The full run was not yet complete.
- The corresponding lab repository run `46171434212` was still in progress; its Functions and server-focused integration jobs had succeeded.

### Historical implementation gap — superseded by the 2026-11-28 source addendum

The earlier audit below recorded that immutable first-message mode assignment, a temporary full-conversation worker, and a participant notice path were absent. Those source findings are superseded by the current implementation addendum below: first-sender mode persistence, a fixed first-message clock, legacy clock backfill, and the full-chat deletion worker have since been added. No notice path is required by the owner's current policy. This historical finding must not be reopened as a current product-policy question. Current CI/emulator evidence and the signed-URL revocation limitation remain separate acceptance gates.

### Cloud proof is currently gated

- `functions/scripts/test-retention-storage.cjs` contains a real-GCS exact-generation deletion and bucket-policy check, but requires a dedicated explicitly non-production project and bucket.
- `.github/workflows/nonproduction-media-verification.yml` and `.github/workflows/live-nonproduction-validation.yml` currently set their jobs to `if: false`. They cannot run their live cloud checks in their present state.
- No non-production bucket/project target or approved workload-identity configuration was supplied in this execution. No cloud resources were accessed or changed.
- The emulator backup/restore smoke test is part of the comprehensive validation workflow, which had not yet reached its final emulator job at the time of this record. It does not establish Cloud backup/PITR, replica, CDN or cache erasure behavior.

### Current disposition

The development branch now contains the first-sender mode selection, fixed first-message expiry, legacy clock migration, full temporary-chat deletion, text-deletion denial, media tombstoning and scheduled physical deletion changes described in the current addendum below. Do not mark the phase closed until GitHub Actions completes successfully on the final exact SHA and the remaining signed-URL/cloud-erasure limitations are explicitly resolved or accepted by the owner. No production worker was enabled, no production Firebase/Storage action occurred, and no 5,000-persona simulation was run.

---

## Current governing-policy implementation addendum — 2026-11-28

This addendum supersedes the historical inactivity/notice/selector statements above. The authoritative product decisions are in `docs/policies/RETENTION_AND_DELETION_GOVERNING_POLICY_2026-11-28.md`.

### Binding behavior
- Temporary direct-chat expiry is anchored to the server timestamp of the **first successful message**. It is not an inactivity timer and never resets when more messages arrive. The four-hour deadline is stored in `temporaryRetentionStartedAt` and `temporaryRetentionExpiresAt`.
- The first sender supplies one of `temporary`, `normal`, or `important`; the server persists it once and later requests cannot change it. Direct text and direct attachment send paths both enforce this.
- No standalone retention-mode notice is sent to either participant.
- Neither sender nor recipient may manually delete text in direct chats or rooms. The direct and room delete callables now reject text deletion.
- Sender-only manual deletion controls apply to media messages only. `delete for me` hides the sender's media message locally; `delete for everyone` tombstones the media asset and removes the media message from the conversation.
- Media expiry is measured independently from each successful server-side message link (`mediaSentAt`) and remains four hours. Manual delete and expiry first revoke new delivery by moving the asset out of `security_approved`; physical Storage generation deletion is delegated to the scheduled retention worker.
- The temporary-chat worker is scheduled every minute. It checks the immutable first-message deadline, removes participant notification documents and recursively deletes the conversation and its subcollections. It retains a content-free technical audit record. A legal hold on the chat, a message, or a linked media asset defers deletion fail-closed.
- The chat/room media reconciliation worker is scheduled every five minutes. It retries pending object deletion and reconciles late derivatives/tombstones.

### Source changes made on the development branch
- `functions/src/chat-retention-policy.ts`: fixed first-message expiry helpers; removed the participant-facing retention notice helper.
- `functions/src/direct-message.ts` and `functions/src/index.ts`: accept and persist the first sender's mode, reject sends after temporary expiry, hide expired/pending temporary chats from read/inbox paths, and reject manual text deletion.
- `functions/src/media.ts`: direct attachment creation persists the first sender's mode; manual delete now immediately tombstones access and queues physical deletion rather than deleting Storage objects inline.
- `functions/src/retention.ts`: added retryable full temporary-chat deletion and marks media access revoked before physical deletion; media cleanup cadence changed to five minutes.
- Flutter direct-chat UI asks for the mode before the first text/media message and shows media deletion controls only for the sender's own media. Room UI no longer offers text deletion.
- Added/updated unit and emulator integration coverage for fixed first-message expiry, mode immutability, protected text, queued media deletion, full temporary-chat deletion, and legal-hold deferral.

### Verification status and explicit limitations
These source edits have been committed to the development branch, but they are **not considered closed until GitHub Actions on the final exact SHA completes successfully**. This record does not claim a successful build or emulator run.
The scheduled functions remain guarded by the existing explicit enablement/project allowlist. No production worker was enabled, no deployment or Firebase mutation was performed, and no 5,000-persona simulation was run.
Signed URLs already issued before a deletion tombstone may remain usable until their own expiry; the current signed-URL architecture must be assessed separately before claiming instantaneous revocation of already-issued bearer URLs. The tombstone blocks new URL issuance and all new server-mediated delivery. Physical deletion of Storage generations is worker-driven. Bucket soft-delete/versioning, backup/PITR, replication and CDN/cache behavior remain separate infrastructure evidence gates; no claim of universal physical erasure is made without that evidence.
