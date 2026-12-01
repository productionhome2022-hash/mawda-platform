# Phase 2 media acceptance matrix

Status snapshot: 2026-11-13. This document is a release gate, not a claim that every gate has passed.

## Owner-approved chat attachment policy

- Ordinary members may send only ordinary images, animated GIF images, audio and video in direct chats, public rooms and rented private rooms. The same rule applies to their ability to receive peer-sent attachments: document attachments from another member are not deliverable.
- PDF and every other document/office-file category are prohibited for ordinary members in both directions.
- The sole platform owner may send documents and other supported media to any eligible member, public room or rented private room. Members may receive those owner-originated documents. Owner status is derived from the trusted platform-owner token claim plus the server-side recent-MFA session check; client flags are never authority.
- Current code allowlists PDF as the only document MIME type, and the owner-only authorization is covered by unit and emulator callable tests. Word/Excel/PowerPoint/RTF/plain-text and unknown document formats intentionally fail closed for everyone, including the owner, until type-specific signature validation, malware scanning and safe-delivery processing are implemented. This is a remaining implementation gate, not a claim that all owner document formats are currently deliverable.
- Image, audio and video upload intents are not equivalent to a complete send/receive experience. A type may be delivered only after a complete type-specific safe-processing pipeline and message-link authorization exist. The member-facing chat attachment UI and safe audio/video/document delivery remain open work.

## Implemented in the development branch

- Server-issued, short-lived, object-scoped upload intents; create-only Storage generation precondition and exact declared-size binding.
- Server-side finalization checks ownership, MIME allowlist, byte count, object generation and leading-byte signature.
- Authenticated uploader classification: Firebase anonymous provider is guest; other authenticated providers are member. Client-supplied classification is ignored.
- Owner media listing is paginated and filtered by status/uploader type. Owner access requires the sole-owner claim and recent MFA.
- Safe owner image preview uses a server-verified, re-encoded WebP derivative and returns bounded bytes; original quarantine bytes are not rendered in the Flutter UI.
- Scanner callback validates HMAC, provider, freshness, object generation and full-object hash. Files fail closed while scanning or when evidence is missing/mismatched.
- Scanner dispatch and isolated ClamAV gateway source exist; malicious verdicts delete only the exact scanned generation.
- Abandoned upload cleanup is scoped to exact quarantine paths and observed Storage generations, with grace periods and transactional quota handling.
- Media access events are written to the server-only media audit collection. Privileged owner-review audit uses a separate hash-linked chain.

## Automated validation evidence

- **Latest full green validation of the retention implementation:** commit `4f9d317291c3ecdab049256b32c8450f776aaaf5`, workflow run [43383055516](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/43383055516), completed successfully on 2026-11-13. Earlier baseline validation also passed on `45b707eee0f765af9ccf260753622fada47a753f` in run `43379943559`.
- The exact run passed all three jobs: Flutter analysis, Flutter tests and Web release build; Cloud Functions TypeScript compilation/unit tests, media callable authorization/audit integration tests, and Firestore/Storage rules emulator tests; isolated ClamAV scanner source/security tests, container build and EICAR signature detection.
- Earlier run [43379722894](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/43379722894) failed because it attempted a V4 signed HTTP PUT against the Storage Emulator, which returns HTTP 501 for that endpoint. The current emulator integration test now uses the supported Admin Storage API to exercise object creation with the generation precondition and callable finalization. The test explicitly does not claim to validate the signed HTTP wire protocol.
- **Real Cloud Storage signed URL HTTP verification remains pending.** The opt-in script `functions/scripts/test-signed-urls-http.cjs` must be run against a disposable non-production GCS bucket with approved credentials; it covers real PUT/GET, create-only replay, exact byte-range rejection and expiry. Emulator success is not a substitute.
- PR #3 workflow run [43379722396](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/43379722396) passed its CI jobs, but PR #3 remains based on a divergent development snapshot and its changes must be reconciled selectively, not merged wholesale.
- Track the remaining non-production infrastructure, real-GCS, audit export/retention and owner-approval gates in [issue #4](https://github.com/productionhome2022-hash/x-mood-platform/issues/4).

## Required release gates

| Gate | Required proof | Status |
|---|---|---|
| Owner authorization | Owner succeeds only with sole-owner claim and fresh MFA; stale MFA, non-owner and revoked sessions denied and audited | Emulator coverage exists; latest run must pass |
| Member/guest isolation | Member and anonymous guest cannot list, inspect, preview or read another uploader's media | Emulator coverage exists; latest run must pass |
| Upload integrity | Exact content type, byte count, signature and create-only generation; mismatch rejected and audited | Code and emulator coverage exist; real bucket HTTP run pending |
| Replay/expiry | Emulator generation-precondition/finalization checks plus real GCS HTTP PUT/GET, replay and expiry | Emulator checks pass on run 43379943559; real bucket HTTP run pending |
| Malware scan | Clean, EICAR/malicious, malformed, timeout, unavailable, stale, duplicate, tampered HMAC/hash/generation cases | Scanner unit/CI work in progress; non-production end-to-end run pending |
| Safe preview | Only sanitized derivative, bounded response, generation/hash/provenance rechecked | Code and Flutter owner UI exist; full image corpus/device validation pending |
| Cleanup | Grace period, exact path/generation deletion, missing-object recheck, retry and quota release | Code and unit/emulator coverage exist; latest run must pass |
| Audit | Upload, validation, listing, preview, denial and scan outcomes are server-written; no raw file bytes or signed URLs | Core event writes exist; export/retention controls remain pending |
| Retention | Approved 4-hour media / 7-day text policy; exact-generation deletion, tombstone reconciliation, operational log expiry, legal holds and backup/cache behavior validated in non-production | Policy approved; chat deletion code and emulator tests pass; workers disabled and real GCS/backup/legal-hold gates pending |
| Infrastructure | Cloud Run IAM, least-privilege bucket access, Secret Manager rotation, callback URL, CORS, monitoring and retry/dead-letter handling | Source exists; non-production provisioning/verification pending |
| Storage/Firestore release | Rules tests pass; production rules remain deny-all for client media access | Emulator tests exist; no production mutation authorized |

## Owner-approved retention policy (recorded 2026-11-13; implementation and tests still required)

1. **Stories:** delete the story media immediately when the story expires. No post-expiry retention window or ordinary grace period is allowed. Any legally binding preservation order must be isolated as a documented legal hold, not treated as routine retention.
2. **All chat text messages (direct one-to-one, public chats and rented private rooms):** permanently delete every text message no later than 7 days after sending, across all three chat types. This includes message bodies and any platform-controlled text archive, backup, export cache or recoverable copy; after expiry, no original message text may remain recoverable in platform-controlled systems. Delete associated text-search/index copies and message-content caches. Keep only minimal non-content audit metadata where required for security/accountability. Do not wait for a room-level weekly batch if an individual message has already reached its 7-day deadline.
3. **Chat media remains a separate universal rule:** all media in all three chat types is destroyed within 4 hours, not retained until the 7-day text-message purge.
4. **Universal chat-media self-destruction (all chat types):** every image, animated image, video, audio/voice recording, document, file and other attachment sent in direct one-to-one conversations, public chats or rented private rooms must be destroyed no later than 4 hours after sending/upload. This is independent of message retention and applies equally to all chat types. No chat media may be retained as a cloud archive or kept beyond that 4-hour lifecycle. This prohibition includes platform-controlled backup copies, object generations/versions, soft-deleted or recoverable objects, snapshots, replicas, archive tiers, CDN/cache copies and disaster-recovery copies. Storage lifecycle/configuration must prevent those mechanisms from retaining chat-media payloads beyond the four-hour deadline; metadata may retain only non-content audit evidence needed for security/accountability. Delete the original object and every platform-controlled derivative/copy (thumbnail, preview, transcoded/sanitized version, temporary processing object and cached copy), revoke access capabilities, and remove or tombstone database references. Run frequent scheduled deletion plus event-driven cleanup, with retries and exact-generation checks; the 7-day text-message purge must never extend media lifetime. Do not claim control over copies a recipient independently downloaded, screen-recorded or captured outside the platform.
5. **Profile gallery media:** every 7 days, purge member-uploaded gallery media so uploaded photos and other media do not remain in the profile gallery. A valid deletion request must be processed sooner where technically possible; do not retain gallery originals as a long-term archive.
6. **Avatar and cover:** retain only the currently selected avatar/cover asset. A superseded asset must be deleted within 30 days. A selected avatar/cover is valid for at most 30 days from its selection/upload; at expiry the member must replace it, otherwise the platform must switch the profile to the built-in X-MOOD PLATFORM default avatar/cover and delete the expired custom object. Confirm product behavior for separate avatar and cover defaults during implementation.
7. **Operational media logs:** retain for 3 months (90 days), then expire them through a controlled scheduled process.
8. **Owner-review and sensitive security audit evidence:** retain for 24 months. Preserve integrity verification, exportability and legal-hold support; never silently shorten this period.
9. **Unfinished upload intents:** clean only after the signed upload capability expires plus the configured grace period, with a missing-object recheck and exact-generation safety.
10. **Legal holds and exceptions:** a documented, authorized legal hold may suspend deletion only for the specifically scoped objects/records and duration required. Record who authorized it, legal basis/reference, scope, start/review/end dates and every access. On release, deletion resumes immediately according to the underlying policy.
11. **Deletion controls:** all scheduled purges must use dry-run previews, exact object generations, idempotent batches, retry/dead-letter handling, audit evidence and recovery checks. Never sweep an entire bucket prefix. Backups/caches must have an aligned, documented expiry and must not silently reintroduce deleted content.
12. **Unified chat-text retention:** the owner-approved schedule is to delete all text messages in direct, public and rented-private chats no later than 7 days after sending. Media is separately destroyed within 4 hours.

A successful malware verdict does not by itself authorize member delivery. Only types with a completed safe-processing pipeline may become eligible for delivery. Images use sanitized WebP derivatives; video, audio and PDF remain unavailable until type-specific processing is implemented.

## Per-user media deletion isolation (13 November 2026)

- Firestore/Storage emulator tests now prove that delete-for-me hides a media message only for the requester, leaves it visible to the peer, and preserves the original Storage object and media asset in both direct chats and rooms.
- Full CI passed on `faf5a2e20fc4d6c8874db8cc86ecac3c0d8e7b67` in [run 43391790845](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/43391790845), including all backend integration, Flutter, rules and scanner jobs.

## Cross-client refresh and all attachment categories (13 November 2026)

- Direct and room message reads suppress `deletionPending` messages. Both Flutter chat screens refresh from their trusted callable every 8 seconds to converge across active devices; this is eventual polling, not realtime push.
- Integration tests now cover image, video, audio and PDF/document media IDs, including multiple attachments in one direct message. Legal-hold blocking and retry-after-release are tested.
- Full validation on `8da2204f0325d19a172979da33125fb29e03e4db` passed in [run 43390815304](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/43390815304), including Flutter analyze/tests/Web release, Functions compile/unit/integration, Firestore/Storage rules, scanner tests, container build and EICAR.
- This does not create a media upload/send/rendering UX. All media categories are supported by the deletion reference contract, but member-facing upload/delivery integration remains a separate open gate.

## Manual message-media deletion update (13 November 2026)

- Direct and room delete-for-everyone now recognize message-linked `mediaId` / `mediaIds`, hide the message while erasure is pending, and delete the exact original object generations, sanitized WebP preview and validated known derived object paths before removing the message and notifications.
- An active legal hold blocks media erasure. The original expiry clock is preserved; after release, the same deletion request can be retried. The media asset becomes a content-free `manually_deleted` tombstone and receives an operational audit event.
- Integration tests run against Firestore and Storage emulators and cover direct and room media erasure, original/preview object removal, pending visibility during a legal hold, and successful retry after release.
- Full CI passed on `602f29a02d9c569c8c252913a3b1bc1dfb671428` in [run 43390455210](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/43390455210), including Flutter, Functions, all emulator integration suites, rules, scanner tests, container build and EICAR.
- Still not complete: member-facing media send/delivery is not wired for all media types; deletion of CDN/cache/backup/PITR replicas and real GCS soft-delete/version behavior is not proven. The helper deletes exact known object paths and visible generations only.

## Latest CI result (13 November 2026)

- Commit `8b82bd2d72c1bec461ba9f57fd34f4a7c0eae6c3` passed full workflow [43389618699](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/43389618699).
- All Flutter analysis/tests/Web release build, Functions compile/unit tests, media/retention/deletion/audit-export/legal-hold Firestore emulator integration tests, Firestore/Storage rules tests, scanner security tests, Docker build and EICAR detection passed.
- Real non-production GCS signed URL, generation/soft-delete, Cloud Run scanner deployment, backup/PITR, cache/CDN and production infrastructure evidence remain unverified.

## Owner audit export implementation update (13 November 2026)

- Added an MFA/sole-owner protected callable `exportOwnerReviewAuditPage` for bounded, cursor-based export of the owner-review hash chain.
- Export pages are capped at 100 returned records and scan at most 500 chain records per request. The cursor tracks the last scanned sequence so filtered pages do not repeatedly rescan the same range.
- Filters support sequence cursor, event-time range, actor UID and action. Invalid cursors, page sizes, dates and filter values fail closed.
- Exported event payloads are recursively projected to omit credentials, signed/download URLs, raw content/text/body and file bytes. The export operation itself is appended to the same hash-linked audit chain.
- Added unit tests for validation and recursive redaction. GitHub Actions validation for the new callable and tests is pending; this does not yet prove export retrieval against a populated Firestore emulator or production-like data.
- The 24-month retention/deletion control for audit evidence is **still not implemented**. It must not be implemented as a blind TTL on hash-chain events: verified checkpoints/anchoring and legally scoped holds must exist first, or deletion would make historical chain verification impossible.

## Media legal-hold implementation update (13 November 2026)

- Sole-owner/MFA callables now place, list, review and release legal holds for one exact chat-media asset. Every hold records authority, legal basis, reference, scope, start, review and end dates.
- Review updates the review date and note without extending the recorded end date. Release/expiry restores the original retention policy and original expiry timestamp.
- Chat-media expiry workers skip assets with an active legal hold. An hourly expiry function exists but is disabled by default and only runs when explicitly enabled on a named non-production project.
- Unit and Firestore-emulator integration tests cover validation, hold placement, review/list, release, owner-only access and the original expiry clock. Latest CI is pending.
- **Limitations:** this does not yet implement holds for text messages or profile/story media, review reminders, authority-document verification, or production-grade legal workflow approval. A hold must be treated as narrowly scoped technical metadata, not a substitute for legal review.

## Signed upload replay cleanup and latest verification (13 November 2026)

- Manual deletion tombstones retain exact object-name references in `deletedObjectPaths`, allowing the Storage-finalized trigger to remove an original object recreated by a still-live signed PUT URL, as well as known derivatives. The manual delete helper also retries against tombstoned paths.
- The Firestore/Storage emulator integration test simulates a post-delete upload replay and verifies a second exact-generation cleanup.
- Commit `1a6c6ad3686b887c75416e039e553ecb5b95aefc` passed full CI in [run 43391265176](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/43391265176), including all backend integration suites, Flutter analysis/tests/Web build, Firestore/Storage rules, ClamAV/container/EICAR.
- This is emulator proof only. The separate manual non-production GCS workflow must still be dispatched successfully to prove real signed URL expiry/replay and real bucket generation/soft-delete behavior.

## Real GCS verification workflow (manual, non-production only)

A manual workflow is now available at `.github/workflows/nonproduction-media-verification.yml`. It runs only on `workflow_dispatch`, refuses the production Firebase project and bucket names, and authenticates with GitHub OIDC (no service-account JSON key).

Before running it, configure these repository variables:
- `x_mood_WIF_PROVIDER`: Workload Identity Federation provider resource name.
- `x_mood_NONPROD_TEST_SERVICE_ACCOUNT`: dedicated non-production test service account email.

The selected service account needs `roles/storage.objectAdmin` on the dedicated test bucket, permission to read bucket metadata, and `roles/iam.serviceAccountTokenCreator` on itself so the signed URL HTTP tests can call signBlob. Dispatch the workflow with a project ID and bucket name containing an explicit marker such as `test`, `staging`, `dev`, `nonprod`, `sandbox` or `qa`. The scripts independently reject production-like targets, bucket soft-delete retention and bucket retention policies, and verify signed PUT replay (412), size rejection (400), GET/PUT expiry, uniform bucket-level access, public access prevention and exact-generation purge.

**Not yet executed or dispatchable:** this workflow is staged on the development branch. GitHub requires a `workflow_dispatch` workflow to exist on the default branch before it can be dispatched; PR #2 has not been merged, and no merge is authorized here. No GCP project, WIF provider, service account or bucket credentials are available to this session. Phase 2 remains open until the workflow is approved for the default branch and run successfully against a dedicated non-production bucket.

## Delete-for-me notification and explicit bucket configuration (13 November 2026)

- Direct delete-for-me removes the requester's direct-message notification atomically with the per-user hide marker; it does not delete the message or media object for the peer.
- `x_mood_MEDIA_BUCKET_NAME` is now an explicit Functions parameter. The non-production scanner deployment workflow writes the same bucket into the project-specific Functions environment, preventing the scanner and Firebase Functions from silently targeting different default buckets.
- Full CI passed on `912f48a86a90eee851dc212d84c65c05628cb75b` in [run 43392935983](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/43392935983).

## Live non-production ClamAV deployment and Firebase connection workflow

A manual workflow `.github/workflows/deploy-nonproduction-media-scanner.yml` now:
1. Refuses production or unmarked project/bucket names and authenticates through GitHub OIDC.
2. Builds the isolated scanner image and pushes it to Artifact Registry.
3. Grants the scanner runtime service account Secret Manager access and object-create access only to the `processed/` managed folder; grants the Functions runtime service account bucket object-view, Cloud Run invoke and its own signBlob permission.
4. Deploys Cloud Run with IAM authentication only, verifies the authenticated `/healthz` endpoint, and removes the temporary deployer invoker binding.
5. Runs the real GCS signed PUT/GET expiry, replay and size-limit test plus exact-generation purge/bucket-safeguard test before deployment. It writes the non-production bucket/scanner URL/callback/provider parameters into a temporary project-specific Functions env file, deploys Functions only to the selected non-production Firebase project, then runs a live clean-PNG plus EICAR end-to-end scan through Firebase trigger → private Cloud Run → signed callback. The E2E test also reuses the still-live signed PUT URL after manual deletion and malware rejection, and verifies the Storage-finalized trigger removes the newly created exact generation.

Required repository variables:
- `x_mood_WIF_PROVIDER`
- `x_mood_NONPROD_DEPLOY_SERVICE_ACCOUNT`

Required pre-created Secret Manager secrets in the selected project:
- `x_mood_MEDIA_SCANNER_API_TOKEN`
- `x_mood_MEDIA_SCANNER_HMAC_SECRET`

The deployer service account needs Artifact Registry, Cloud Run, API enablement, Secret Manager IAM, service-account IAM, Firebase Functions deployment and Eventarc permissions. For the real GCS signed-URL and purge tests it also needs `roles/storage.objectAdmin` on the dedicated non-production test bucket and `roles/iam.serviceAccountTokenCreator` on itself (for signBlob). For the live E2E fixture it additionally needs Firestore data read/write (for example `roles/datastore.owner` on the dedicated non-production project). These elevated test permissions must not be granted in production. The scanner runtime service account receives only Secret Accessor plus object-create on the `processed/` managed folder. The Functions runtime service account receives object-admin only on the `quarantine/` and `processed/` managed folders (for signed uploads, safe preview reads, exact-generation deletion and retention), plus signBlob permission on itself. The workflow explicitly configures `x_mood_MEDIA_BUCKET_NAME` so the Functions and scanner runtimes target the same bucket. The Functions runtime service account must be the actual runtime identity configured for that non-production Firebase project.

**Not yet executed or dispatchable:** the workflow is staged on the development branch and requires an approved merge to the default branch before GitHub will allow manual dispatch. No GCP/WIF credentials or non-production Firebase project are available in this session. No merge or deployment has been performed; deployment and live EICAR callback remain unverified.

## Validation completed — commit `72218e7` (13 November 2026)

- GitHub Actions `43394918004`: **success** for Cloud Functions compile/unit tests, media callable authorization, seven-day chat retention, direct/room message deletion with Storage emulator erasure and late-upload replay, owner audit export, media legal-hold integration, Firestore/Storage rules, Flutter analyze/tests/Web release build, and ClamAV scanner tests/container/EICAR.
- GitHub Advanced Security `43394925324`: **success**.
- These are CI/emulator results on the development branch, not production Firebase/GCS verification. No production deploy or destructive retention schedule is enabled.
- Phase 2 remains open pending the purpose-specific story/gallery/avatar/cover retention workflows, real bucket and backup lifecycle verification, deployed scanner gateway, client-side media upload/send/read integration, and end-to-end cross-device checks.

## Profile gallery retention — implementation and CI verification (13 November 2026)

- Validated `profile_album` uploads receive the `seven_day_profile_album` policy. The seven-day clock starts only after server-side upload validation/finalization.
- The retention sweep includes profile gallery assets, deletes exact generations from the configured media bucket, records a content-free tombstone, and reconciles late previews. Active legal holds suspend deletion of the exact held asset.
- Firestore + Storage emulator integration test proves original/preview deletion and hold preservation.
- Commit `d66b2fd` passed GitHub Actions run `43395785257`: Functions compile/unit/integration tests, Firestore/Storage rules, Flutter analyze/tests/Web build, ClamAV image/EICAR and security workflow.
- Still open: story expiry linkage, avatar/cover rollover/default fallback, Flutter member-side media upload/read/send experience, real production bucket/backup lifecycle verification, and deployed scanner gateway.

## Story media expiry — implementation and CI verification (13 November 2026)

- Story media upload intents require an explicit future expiry timestamp; the server persists it and copies it to `retentionExpiresAt` only after upload validation.
- The media retention sweep and late-object reconciliation include story assets. Exact original/preview generations are removed at the recorded story expiry; documented active legal holds remain respected.
- Unit, callable integration, and Firestore + Storage emulator tests pass, including expiry timestamp propagation and original/preview deletion.
- GitHub Actions run `43396442797` passed on commit `e2427da`: Functions compile/integration/rules, Flutter analyze/tests/Web release, ClamAV container/EICAR.
- Remaining: a complete member-facing story creation/view lifecycle is not yet implemented in Flutter. Story duration is not hard-coded; it must be supplied by the trusted story workflow.

## Avatar/cover 30-day lifecycle — backend and CI verification (13 November 2026)

- Validated custom `avatar_cover` uploads receive a 30-day expiry. A member-only callable selects a clean asset for exactly one slot and starts the selected 30-day clock.
- Replaced assets receive a superseded deadline no later than 30 days after replacement, without extending an earlier expiry.
- At expiry, if the asset is still current, the backend atomically switches the member record to the X-MOOD PLATFORM default flag before deleting exact original/preview generations. Under an active legal hold, the default fallback still occurs on time while the object remains preserved until release.
- Firestore + Storage emulator tests cover selection, supersession, expiry, default fallback and legal-hold release; upload-finalization expiry is tested separately.
- GitHub Actions run `43397290259` passed on commit `0ae25ab`: Functions/integration/rules, Flutter analyze/tests/Web release, ClamAV container/EICAR.
- Remaining: Flutter upload/select/display UI and member-side media access are not yet connected to this backend lifecycle.

## Merge and deployment boundary

PR #2 and PR #3 are separate draft proposals. PR #3's head is based on an older snapshot of the development branch and the refs currently diverge; do not merge either PR until the phase-2 changes are reconciled onto one current branch and the exact final commit has a green full CI run. No production Firebase mutation, production deployment, public Storage access or merge to `main` is authorized by this engineering record.


## Chat retention implementation added (13 November 2026)

- Chat media retention begins at server-side upload finalization. A four-hour expiry timestamp is stored for every `chat` / `room` media asset.
- A gated, once-per-minute worker deletes the exact original object and every visible GCS generation, the safe WebP derivative and scan-job reference. It then keeps only a content-free tombstone and rechecks the deterministic derivative path every five minutes to catch a scanner already in flight.
- A separate gated worker permanently deletes message documents in `directChats/{chatId}/messages` and `rooms/{roomId}/messages` at seven days, deletes direct-message notification documents, and clears expired direct-chat text previews.
- Media access audit events receive 90-day expiry and a scheduled cleanup path.
- Retention workers default to disabled and refuse to run unless the project is explicitly identified as non-production. No production deletion has run.
- Full CI passed on `4f9d317291c3ecdab049256b32c8450f776aaaf5` in [run 43383055516](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/43383055516): backend compile/unit tests, chat-retention Firestore integration, media callable integration, Firestore/Storage rules, ClamAV EICAR container, Flutter analyze/tests and Web release build.
- Still pending: real non-production GCS generation/soft-delete test, real signed-URL HTTP test, live Cloud Run scanner lifecycle, backup/PITR configuration proof, legal-hold behavior, audit export/checkpoint retention, and story/gallery/avatar/cover jobs.


## Chat image message linking — implementation status

The backend now exposes `sendChatImageAttachment` and `getChatImageAttachmentUrl`. They link only a member-owned, scanner-approved, raster-sanitized JPEG/PNG/WebP derivative to a direct-chat or room message. The direct-chat callable checks both accounts, age-band compatibility, and mutual blocks; the room callable checks active room membership and mute status. Delivery is participant-gated, generation-pinned, short-lived, and audited.

This is intentionally **not** a general attachment implementation yet:
- GIF, audio, video and documents are rejected by this message-linking path until their distinct processors and persisted safe derivatives exist.
- PDF remains owner-upload-only at intake, but owner PDF message delivery is not enabled until the PDF sanitization pipeline exists.
- The Flutter chat picker, upload orchestration, progress/error states, previews and receive UI remain outstanding.
- The four-hour retention sweeper must be verified to remove linked message documents and notifications as well as every media generation; do not claim full chat attachment lifecycle closure until that integration test passes.

## Follow-up — chat image attachment delivery and deletion retry (13 November 2026)

- Added direct-chat and room Flutter image pick/upload/send/receive UI using the trusted quarantine upload intent, server finalization and scanner-approved WebP derivative only.
- Added short-lived signed-URL refresh in both chat screens; cached links are refreshed before the two-minute server expiry.
- GIF uploads are explicitly rejected by the current chat image picker client until the separate animation-preserving sanitizer is available. Audio/video/PDF/office files remain fail-closed.
- Tightened image delivery checks: exact conversation scope/ID binding, safe derivative generation/hash and scanner metadata checks, and denial when the message is hidden for the requesting participant.
- Manual message-media deletion failures are now eligible for the gated retention retry sweep. Successful retries become manually_deleted tombstones and receive the same five-minute late-object reconciliation. Added emulator integration coverage for retry and late replay.
- The exact current head still requires a full green CI run. No live GCS, Cloud Run, backup/PITR, or production environment behavior is claimed from emulator checks.

## Typed chat media processors and Flutter send/receive candidate — 13 November 2026

The current development candidate now contains separate processor implementations and delivery contracts for:

- **Animated GIF:** Sharp decodes and re-encodes the animation, preserves the frame count, caps frames at 100 and total decoded pixels at 40 million, and writes a bounded GIF derivative.
- **Audio attachments:** FFmpeg probes the streams and duration, rejects video-containing audio inputs, strips source metadata, and transcodes to mono MP3. The current chat/room upload pipeline enforces a 60-second maximum for both `chat` and `room` purposes. This is a temporary shared technical ceiling, not the final economic policy for prerecorded audio files; any distinct uploaded-audio duration/bitrate/output-size policy must be separately specified, cost-tested and owner-approved. It must never relax the 60-second live-microphone recording cap.
- **Video:** FFmpeg rejects files without a video stream or longer than 90 seconds, strips metadata/chapters, transcodes to bounded 1280×720 H.264/AAC MP4, and limits the output size.
- **Owner PDF:** only a verified platform-owner upload is eligible. Poppler rasterizes each page with bounded dimensions and the image-only pages are rebuilt as a new PDF, removing the original text layer, active PDF objects, embedded files, forms, annotations and links. The limit is 30 pages and 20 MiB. Office formats and all other document MIME types remain unsupported and denied.
- Every derivative is uploaded create-only beneath the owner's media namespace and carries source generation, source SHA-256, scanner provider and exact processor version. Firebase independently checks derivative generation, content type, size, provenance and SHA-256 before it marks the asset eligible.

Flutter direct-chat and room screens now include a general file picker for JPEG/PNG/WebP/GIF, MP3/M4A/OGG/WAV, MP4 and PDF. Image/GIF previews render inline; audio/video/PDF use a short-lived signed URL and an explicit external open/download action. The UI waits for the server's safe-derivative status before linking a message.

Deletion and retention paths now enumerate all canonical derivatives (preview.webp, animation.gif, audio.mp3, video.mp4, document.pdf), validate their exact per-media paths, remove every visible generation and reconcile late object replays.

**Release status: NOT YET VERIFIED.** These changes are a candidate implementation, not a declaration that these categories are enabled. Keep non-image delivery blocked until the exact candidate passes the container processor integration tests, scanner callback contract tests, callable authorization tests, Flutter analyze/tests/Web build, and Firestore/Storage emulator suites. Then run the isolated scanner lifecycle and real Storage generation/expiry checks in the dedicated non-production environment. A clean ClamAV verdict alone is never sufficient for delivery.


## Acceptance status update — 13 November 2026

Latest fully green CI evidence is run 43445820387 on commit 2754b74560d5a49996c3582187b45bc8ab63c7e0:
- Scanner container built; real GIF/audio/video/PDF processor integration tests passed; ClamAV EICAR detection passed.
- Cloud Functions compiled and all integration suites passed, including typed media authorization/delivery, four-hour media retention, seven-day text retention, deletion/late derivative reconciliation, media legal hold/release, message legal hold, profile media lifecycle, owner audit export, and Firestore/Storage rules.
- Flutter dependency resolution, analysis, tests and Web release build passed.

A further legal-hold integration test has been added on the current head to exercise all five derivative object paths during an active hold, release, expiry deletion and late PDF replay. Its exact-head CI is pending; do not count this additional test as passed until that run completes.

Remaining acceptance gaps:
- Live microphone voice-note capture is implemented in the member direct-chat, member room and guest-room flows. Direct chat and room UI timers must all stop at 60 seconds; the trusted scanner independently rejects chat/room audio longer than 60 seconds. Existing MP3/M4A/OGG/WAV attachments use the same current 60-second server ceiling pending a separately approved economic policy.
- Audio playback is available in-app through the authorized short-lived media URL. Video and owner-only PDF still use the current external-handler flow; full in-app video/PDF experience remains separate work.
- Only PDF is supported for owner-originated documents. DOC/DOCX/XLS/XLSX/PPT/PPTX and other document formats remain denied.
- No real-device Android/iOS verification has been completed.
- Live Cloud Run scanner deployment, real GCS generation-pinned signed URL expiry, object versioning/soft-delete, backup/PITR, CDN/cache/replica behavior and operational restore evidence remain non-production infrastructure gates.
- Retention schedules remain disabled; no destructive production operation has been enabled.

**Phase 2 status: NOT CLOSED.** CI now validates the candidate processors and app build, but the external infrastructure and device acceptance rows remain open.


## Authoritative exact-head reconciliation — 13 November 2026

This section supersedes older statements above that describe the typed media CI or expanded legal-hold test as pending. Those statements are historical snapshots.

- Development branch: `codex/X-MOOD PLATFORM-full-platform-implementation`.
- Exact tested head: `5d89d4a3fb7deb607535afab41eae5c1f510fdfe`.
- GitHub Actions run: [43446631493](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/43446631493) — completed **success** on this exact head; all three jobs and every listed step completed successfully.
- Scanner job: scanner source/security contract tests, isolated Docker image build, actual GIF/audio/video/PDF processing integration tests inside the image, and harmless EICAR detection.
- Functions job: TypeScript compile and unit suite; media callable authorization/audit; seven-day chat retention; direct-message deletion/erasure; owner audit export pagination/redaction; expanded media legal-hold/release including original and all derivative classes plus late derivative reconciliation; avatar/cover lifecycle; message legal-hold/resumed retention; Firestore and Storage rules emulator tests.
- Flutter job: strict dependency install from committed lockfile, `flutter analyze`, `flutter test`, and `flutter build web --release`.
- The run produced Web build, Functions build, and dependency-lock artifacts. These are CI artifacts, not a deployment.
- The expanded legal-hold test previously marked pending is now covered by the successful exact-head Functions job.

### Current code/CI acceptance

| Area | Exact-head evidence | Result |
|---|---|---|
| Image/GIF/audio/video/PDF safe processors | Scanner container integration tests; output bounds, animation preservation, transcoding and PDF raster flattening | Passed in CI |
| Scanner malware gate | ClamAV container and EICAR detection | Passed in CI |
| Typed derivative trust | Callback path/version/generation/hash and provenance validation; backend independently verifies derivative object | Passed in unit/integration suites |
| Chat send/receive authorization | Direct/room callable tests, participant/outsider checks, owner-only PDF policy | Passed in emulator suites |
| Media deletion/retention | Original and derivative cleanup, retry/tombstone/late-object reconciliation, legal-hold block/release | Passed in emulator suites |
| Profile media | Avatar/cover and story lifecycle tests | Passed in emulator suites |
| Firestore/Storage access | Rules emulator suite | Passed in CI |
| Flutter application | Analyze, tests, Web release build | Passed in CI |

### Remaining gates — not represented as passed by CI

1. Real non-production Cloud Storage signed HTTP PUT/GET, replay/expiry, exact generation deletion, versioning/soft-delete and retention safeguards. The manual workflow `.github/workflows/nonproduction-media-verification.yml` exists, but requires owner-provisioned non-production WIF variables and an explicitly named disposable test project/bucket. No such live run is claimed here.
2. Live non-production Cloud Run scanner deployment and end-to-end upload → scan → sanitized derivative → callback → member delivery, including IAM, Secret Manager, callback authentication, retry/dead-letter and monitoring. Container tests do not prove deployed Cloud Run operation.
3. Backup/PITR/export/replica/cache/CDN deletion and restore exercises, including evidence that chat media cannot be recovered after the four-hour deadline and text after seven days. Emulator object deletion does not prove backup expiry.
4. Real Android/iOS device verification, including camera/file picker, permissions, upload/resume, URL expiry, accessibility, background/poor-network behavior and layout.
5. Voice-note recording is not implemented; selecting an existing audio file is supported. Audio/video/PDF use external open/download handlers, not in-app playback. PDF is the only supported document type and is owner-originated only; Office formats remain denied.
6. Phase-one product/legal/operational items explicitly listed as incomplete in PR #2 remain open where applicable: finalized localized privacy/legal policy and legal review; guest lifecycle beyond Firebase Anonymous Auth; push notifications and complete abuse/block/report/appeal/age-safety workflows; room billing/lifecycle/voice-video/events; full store entitlements and real-money payments/refunds; biometric provider/capture and recurring verification; owner audit immutable checkpoint/24-month archive and restore; production Firebase options/owner MFA recovery; monitoring, penetration, accessibility, performance and device testing.

### Closure decision

The exact-head automated code gate is **green**. Phase 2 is **not closed** because the external infrastructure, backup/restore, and real-device gates above have no evidence yet, and several product capabilities remain explicitly incomplete. Retention workers remain disabled by default. No production deployment, production data mutation, or destructive retention activation has occurred. Do not merge the draft PR or move to production on the strength of CI alone.
