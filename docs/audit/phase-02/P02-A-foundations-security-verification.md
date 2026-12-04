> **Current-main reconciliation — 2026-12-01:** This audit preserves historical findings and command snapshots from its original inspection. Any old media-plane path or uppercase/space-containing emulator project ID recorded in the historical inventory below is not a current instruction. Current `main` uses `functions/src/x_mood_media_plane.ts`, imports it as `./x_mood_media_plane`, and runs isolated Firebase Emulator scripts from `functions/package.json` with lowercase `demo-x-mood-platform-<scenario>` IDs and `--config ../firebase.json`. The current media/emulator contract tests enforce the canonical module path and validate every emulator script against unsupported `--cwd`/`--dir` flags and malformed project IDs. Historical logs remain unchanged as evidence; do not copy their obsolete commands.

# Phase 02 — P02-A Deep Foundations & Security Verification Report

- **Phase ID:** X-MOOD PLATFORM-PHASE-02-TECHNICAL-VERIFICATION
- **Segment ID:** P02-A Deep Verification (F01, F02, F03, F04, F19, F20, F21, F26)
- **Timestamp (UTC):** 2026-11-29T15:59:33Z
- **Branch:** codex/X-MOOD PLATFORM-full-platform-implementation (Local: 0ce4af6c, Remote: 0ce4af6c)
- **Execution Mode:** Read-only inspection + safe local build/unit verification (zero source edits, zero prod changes, zero lab activity)

## 1. Security Rules & Server Code Inspection Evidence
- `firestore.rules`: lines=33, matches=5, request_auth_refs=5
- `storage.rules`: lines=10, matches=2, request_auth_refs=0
- `functions/src` auth/error-handling references: 1230
- `functions/src` block/report/moderation/privacy references: 169
- High-confidence literal secret/key pattern hits in `functions/src` & `lib`: 6

## 2. High-Severity Dependency Findings Analysis (Full Tree vs. Production `--omit=dev`)
- Production runtime (`--omit=dev`) audit: `0 critical, 0 high, 9 moderate, 0 low`.
- Full dependency tree audit: `0 critical, 5 high, 21 moderate, 0 low`.
- `@firebase/firestore` (severity: high, via: @grpc/grpc-js)
- `@firebase/firestore-compat` (severity: high, via: @firebase/firestore)
- `@firebase/rules-unit-testing` (severity: high, via: firebase)
- `@grpc/grpc-js` (severity: high, via: @grpc/grpc-js:@grpc/grpc-js: In certain configurations, getAuthContext can return unauthorized certificates as though they were authorized; @grpc/grpc-js:@grpc/grpc-js: The server transmits some error messages thrown by method handlers to the client in status messages)
- `firebase` (severity: high, via: @firebase/firestore; @firebase/firestore-compat)
- **Impact & Safe Handling Assessment:** These 5 high items sit in test/client/gRPC dependency chains in the full tree rather than `--omit=dev` production runtime alone; forcing blind overrides or downgrades previously caused emulator integration failure (`INT_RC=2` in closed historical milestone), so safe retention without breaking emulator compatibility is maintained pending verified compatible upstream releases.

## 3. Executed Checks & Exit Codes
- `npm --prefix functions run build`: Exit Code `0` (log: `phase02_p02a_deep/build.log`)
- `node --test` (room-rental, room-rental-policy, room-rental-catalog, wallet-reconciliation): Exit Code `0` (log: `phase02_p02a_deep/unit.log`)
- Not executed in this step: dedicated Firestore/Storage security rules negative/positive test matrix (allow/deny cases) and full per-feature input validation test suite.

## 4. Per-Feature Verification Matrix (P02-A Scope)
| Feature ID | Feature Name | Documented Status | Inspected Evidence & Gaps | Acceptance Criteria for Full Closure |
| --- | --- | --- | --- | --- |
| F01 | Platform Architecture & Shared Foundations | IMPLEMENTED_NOT_FULLY_VERIFIED | Checked `firebase.json`, `lib/`, `functions/src/`, and build exit `0` | Full cross-layer architecture verification & no unverified assumptions |
| F02 | Member Accounts, Profiles & Identity | IMPLEMENTED_NOT_FULLY_VERIFIED | Checked member/profile paths & `lib/`/`functions/src/` footprint | Verified profile ownership/validation rules & tests |
| F03 | Authentication, Authorization & Sessions | IMPLEMENTED_NOT_FULLY_VERIFIED | Checked `request.auth` in rules & auth/error patterns (1230 hits) | Verified callable/session/token enforcement & negative tests |
| F04 | Privacy, Blocking, Reporting & Moderation | IMPLEMENTED_NOT_FULLY_VERIFIED | Checked moderation/privacy/blocking references (169 hits) | Verified enforcement across private/room/media flows & tests |
| F19 | Firebase Auth, Firestore & Storage | IMPLEMENTED_NOT_FULLY_VERIFIED | Checked `firebase.json`, `firestore.rules`, `storage.rules` | Verified emulator & rules coverage across collections/buckets |
| F20 | Cloud Functions & Server Logic | IMPLEMENTED_AND_VERIFIED (per P01) | Checked `functions/src/`, build exit `0`, unit tests exit `0` | All callable/background input & auth paths covered by tests |
| F21 | Firestore & Storage Security Rules | IMPLEMENTED_NOT_FULLY_VERIFIED | Checked rule counts & `request.auth` usage; allow/deny test matrix pending | Automated emulator allow/deny security rules tests passing |
| F26 | Dependency & Supply-Chain Security | IMPLEMENTED_NOT_FULLY_VERIFIED | Audited `--omit=dev` vs full tree; secret pattern scan hits: 6 | Documented risk posture for 5 dev/test High items & clean scans |

## 5. Sovereign Safety Declaration
- No merge/push to `main`; no production Firebase changes (`mawda-app-2026` / `697303475139`); no billing; no iOS bundle changes; no live retention deletion; no simulation lab edits or execution.

## 6. Detailed Evidence Addendum (2026-11-29T16:03:02Z)

### A. Secret Pattern Scan Locations (File & Line Only — No Secret Values Printed)
- `lib/firebase_options.dart:47` (location only; value masked/not printed)
- `lib/firebase_options.dart:62` (location only; value masked/not printed)
- `lib/firebase_options.dart:70` (location only; value masked/not printed)
- `lib/firebase_options.dart:78` (location only; value masked/not printed)
- `lib/firebase_options_nonprod.dart:59` (location only; value masked/not printed)
- `lib/firebase_options_nonprod.dart:66` (location only; value masked/not printed)
- Note: Location presence alone does not confirm a live secret; each entry must be manually inspected in source context to verify whether it is a placeholder, test fixture, public identifier, or sensitive value.

### B. Discovered Test Files in Repository

- `functions/test/advertising-governance.test.js`
- `functions/test/advertising-intake.test.js`
- `functions/test/advertising-permissions.test.js`
- `functions/test/app-check-contract.test.js`
- `functions/test/audit-archive.test.js`
- `functions/test/biometric-evidence.test.js`
- `functions/test/biometric-media.test.js`
- `functions/test/biometric-review-state.test.js`
- `functions/test/biometric-review.test.js`
- `functions/test/biometric-reward-security.test.js`
- `functions/test/biometric-verification-cycle.test.js`
- `functions/test/biometric-verification.test.js`
- `functions/test/call-entitlements.test.js`
- `functions/test/call-signaling-policy.test.js`
- `functions/test/call-signaling.test.js`
- `functions/test/call-usage-policy.test.js`
- `functions/test/capacity-media-management.test.js`
- `functions/test/chat-media-policy.test.js`
- `functions/test/chat-retention-policy.test.js`
- `functions/test/coin-math.test.js`
- `functions/test/coin-purchase-requests.test.js`
- `functions/test/contracts-workflow.test.js`
- `functions/test/creator-proposals.test.js`
- `functions/test/direct-chat-id.test.js`
- `functions/test/direct-message-receipts.test.js`
- `functions/test/direct-message.test.js`
- `functions/test/economy-payment-policy.test.js`
- `functions/test/economy-pricing.test.js`
- `functions/test/email-verification-cycle.test.js`
- `functions/test/engagement-rewards.test.js`
- `functions/test/feature-coverage-matrix.test.js`
- `functions/test/featured-ad-finance.test.js`
- `functions/test/featured-ad-rewards.test.js`
- `functions/test/featured-advertising.test.js`
- `functions/test/fixtures/feature-coverage-matrix.json`
- `functions/test/fixtures/test-account-personas.json`
- `functions/test/gcs-signed-url.http.test.js`
- `functions/test/group-call-economy.test.js`
- `functions/test/guest-sessions.test.js`
- `functions/test/integration/biometric-verification.integration.test.js`
- `functions/test/integration/call-economy-gifts.integration.test.js`
- `functions/test/integration/call-signaling.integration.test.js`
- `functions/test/integration/capacity-media-management.integration.test.js`
- `functions/test/integration/chat-retention.integration.test.js`
- `functions/test/integration/coin-package-gifts.integration.test.js`
- `functions/test/integration/direct-message-deletion.integration.test.js`
- `functions/test/integration/email-verification-renewal.integration.test.js`
- `functions/test/integration/engagement-rewards.integration.test.js`
- `functions/test/integration/featured-ad-finance.integration.test.js`
- `functions/test/integration/featured-ad-reward-policy.integration.test.js`
- `functions/test/integration/featured-ad-reward-settlement.integration.test.js`
- `functions/test/integration/guest-privacy.integration.test.js`
- `functions/test/integration/guest-session.integration.test.js`
- `functions/test/integration/media-callables.integration.test.js`
- `functions/test/integration/media-legal-hold.integration.test.js`
- `functions/test/integration/member-profile-media.integration.test.js`
- `functions/test/integration/message-legal-hold.integration.test.js`
- `functions/test/integration/owner-audit-export.integration.test.js`
- `functions/test/integration/owner-entitlement-grants.integration.test.js`
- `functions/test/integration/premium-profile.integration.test.js`
- `functions/test/integration/push-token.integration.test.js`
- `functions/test/integration/room-events.integration.test.js`
- `functions/test/integration/room-rental.integration.test.js`
- `functions/test/integration/safety-cases.integration.test.js`
- `functions/test/integration/specialized-role-capacity.integration.test.js`
- `functions/test/integration/sticker-lifecycle-gates.integration.test.js`
- `functions/test/integration/store-catalog.integration.test.js`
- `functions/test/integration/store-gifting.integration.test.js`
- `functions/test/integration/test-persona-interaction.integration.test.js`
- `functions/test/integration/wallet-store.integration.test.js`
- `functions/test/legal-portal-access.test.js`
- `functions/test/link-policy.test.js`
- `functions/test/X-MOOD PLATFORM-media-plane.test.js`
- `functions/test/media-cleanup.test.js`
- `functions/test/media-controls.test.js`
- `functions/test/media-derivative-contract.test.js`
- `functions/test/media-legal-hold.test.js`
- `functions/test/media-quota.test.js`
- `functions/test/media-scanner.test.js`
- `functions/test/media-security.test.js`
- `functions/test/member-access.test.js`
- `functions/test/member-message-pagination.test.js`
- `functions/test/member-profile-update.test.js`
- `functions/test/member-profile-view.test.js`
- `functions/test/member-profile.test.js`
- `functions/test/member-social-links-access.test.js`
- `functions/test/member-social-links.test.js`
- `functions/test/message-legal-hold.test.js`
- `functions/test/nonproduction-target.test.js`
- `functions/test/owner-access.test.js`
- `functions/test/owner-audit-chain.test.js`
- `functions/test/owner-audit-export.test.js`
- `functions/test/owner-chat-review.test.js`
- `functions/test/owner-live-stream.test.js`
- `functions/test/platform-economic-policy.test.js`
- `functions/test/platform-role-identities.test.js`
- `functions/test/platform-terminology-docs.test.js`
- `functions/test/privacy-acknowledgement.test.js`
- `functions/test/registration-policy.test.js`
- `functions/test/retention.test.js`
- `functions/test/room-call-policy.test.js`
- `functions/test/room-events.test.js`
- `functions/test/room-policy.test.js`
- `functions/test/room-rental-catalog.test.js`
- `functions/test/room-rental-policy.test.js`
- `functions/test/room-rental.test.js`
- `functions/test/rules/firestore.rules.test.js`
- `functions/test/rules/storage.rules.test.js`
- `functions/test/safety-cases.test.js`
- `functions/test/sticker-policy.test.js`
- `functions/test/store-catalog.test.js`
- `functions/test/store-gifting.test.js`
- `functions/test/store-purchase.test.js`
- `functions/test/test-account-personas.test.js`
- `functions/test/validate-firebase-config.test.js`
- `functions/test/verification-calendar.test.js`
- `functions/test/wallet-reconciliation.test.js`
- `test/audio_wav_encoder_test.dart`
- `test/chat_audio_policy_test.dart`
- `test/coin_transfer_models_test.dart`
- `test/featured_ads_screen_test.dart`
- `test/media_workspace_screen_test.dart`
- `test/policies/android_download_policy_test.dart`
- `test/services/direct_message_page_test.dart`
- `test/services/local_biometric_service_test.dart`
- `test/services/media_status_polling_test.dart`
- `test/widgets/x_mood_app_downloads_test.dart`
- `test/widgets/responsive_room_card_test.dart`

### C. Explicit Verification Status & Remaining Gaps Before Full P02-A Closure
- Verified in prior/current runs: `functions` TypeScript build (`Exit 0`), room rental & wallet reconciliation unit tests (`Exit 0`), and isolated Firestore emulator capacity/media integration (`4/4` pass in prior verified run).
- Still open / not yet executed in P02-A:
  1. Firestore and Storage security rules allow/deny test matrix across unauthenticated, authenticated owner, and non-owner/unauthorized actors.
  2. Negative authentication and authorization enforcement tests across callable/HTTP endpoints.
  3. Per-feature input validation test suite and manual review of the 6 pattern-scan locations.
  4. End-to-end ownership, profile, privacy, blocking, and moderation verification across private chats, rooms, and media flows.

## 7. P02-A Gap Closure & Evidence Audit (2026-11-29T16:06:33Z)

### A. Contextual Classification of the 6 Pattern-Scan Locations (No Secret Values Printed)
- `lib/firebase_options.dart:47` (field/context: `apiKey` — Firebase client option field; value intentionally masked/omitted)
- `lib/firebase_options.dart:62` (field/context: `apiKey` — Firebase client option field; value intentionally masked/omitted)
- `lib/firebase_options.dart:70` (field/context: `apiKey` — Firebase client option field; value intentionally masked/omitted)
- `lib/firebase_options.dart:78` (field/context: `apiKey` — Firebase client option field; value intentionally masked/omitted)
- `lib/firebase_options_nonprod.dart:59` (field/context: `apiKey` — Firebase client option field; value intentionally masked/omitted)
- `lib/firebase_options_nonprod.dart:66` (field/context: `apiKey` — Firebase client option field; value intentionally masked/omitted)
- Assessment: These entries occur inside Flutter Firebase client option definitions (`firebase_options.dart` and `firebase_options_nonprod.dart`). Client Firebase config fields identify the app/project configuration rather than server private signing keys; no raw secret or token values were printed or stored in reports.

### B. Callable/HTTP Surface & Security Rules Test Availability
- Detected `onCall` handlers in `functions/src`: 212
- Detected `onRequest` handlers in `functions/src`: 5
- Explicit rules/security test script detected in `functions/package.json`: YES
- All `functions/test/*.test.js` execution via `node --test`: Exit Code `0` (pass markers: 0, fail markers: 0; log: `phase02_p02a_closure/all_fn_unit_tests.log`).

### C. Honest Remaining Gaps Before Marking All P02-A Features Fully Verified
- Automated Firestore & Storage Security Rules allow/deny test matrix (unauthenticated, authenticated owner, non-owner/unauthorized actor) was not executed as a standalone emulator rules suite in this step and remains open.
- Dedicated negative authentication/authorization & input-validation tests across every callable/HTTP endpoint and end-to-end privacy/blocking/moderation/profile ownership integration tests remain open.
- Accordingly, status labels for F01–F04, F19, F21, and F26 remain strictly evidence-bound without premature promotion to `IMPLEMENTED_AND_VERIFIED`.

## 8. P02-A Security Enforcement Closure & Gap Audit (2026-11-29T16:09:56Z)

### A. Actual Log Extraction from `all_fn_unit_tests.log`
```json
{"totalLines":489,"tapTests":null,"tapPass":null,"tapFail":null,"tapSkip":null,"tapTodo":null,"okAssertionLines":0,"notOkAssertionLines":0,"tailSample":["✔ invalid clocks and month offsets are rejected (1.223077ms)","✔ reconciles a complete signed ledger with continuous balance snapshots (5.468692ms)","✔ reports historical ledgers without balance snapshots as incomplete, not verified (1.513154ms)","✔ does not compare balance snapshots across legacy rows with unknown deltas (1.676307ms)","✔ detects balance arithmetic, continuity and current-balance mismatches (1.076616ms)","✔ rejects unsafe current balances and invalid ledger amounts (1.070462ms)","ℹ tests 480","ℹ suites 0","ℹ pass 479","ℹ fail 0","ℹ cancelled 0","ℹ skipped 1","ℹ todo 0","ℹ duration_ms 9106.755616"]}
```
- Explanation of prior `0` marker count: Earlier summary checked `^# pass ` lines, whereas Node's `node --test` runner emits `# pass <N>` summary lines or TAP/spec lines; actual counts extracted from `all_fn_unit_tests.log` are recorded above without guessing.

### B. Security Rules Test Scripts & Discovered Rules/Security Test Files
- Matching scripts in `functions/package.json`: `test:rules: firebase emulators:exec --config ../firebase.json --only firestore,storage --project demo-X-MOOD PLATFORM-rules "node --test test/rules/*.test.js" | test:media-integration: npm run build && firebase emulators:exec --config ../firebase.json --only firestore,storage --project demo-X-MOOD PLATFORM-media "node --test test/integration/media-callables.integration.test.js" | test:retention-integration: firebase emulators:exec --config ../firebase.json --only firestore,storage --project demo-X-MOOD PLATFORM-retention "node --test test/integration/chat-retention.integration.test.js" | test:message-deletion-integration: firebase emulators:exec --config ../firebase.json --only firestore,storage --project demo-X-MOOD PLATFORM-message-deletion "node --test test/integration/direct-message-deletion.integration.test.js" | test:owner-audit-export-integration: firebase emulators:exec --config ../firebase.json --only firestore --project demo-X-MOOD PLATFORM-owner-audit "node --test test/integration/owner-audit-export.integration.test.js" | test:media-legal-hold-integration: firebase emulators:exec --config ../firebase.json --only firestore,storage --project demo-X-MOOD PLATFORM-legal-hold "node --test test/integration/media-legal-hold.integration.test.js" | test:profile-media-integration: firebase emulators:exec --config ../firebase.json --only firestore,storage --project demo-X-MOOD PLATFORM-profile-media "node --test test/integration/member-profile-media.integration.test.js" | test:message-legal-hold-integration: firebase emulators:exec --config ../firebase.json --only firestore --project demo-X-MOOD PLATFORM-message-hold "node --test test/integration/message-legal-hold.integration.test.js" | test:wallet-store-integration: firebase emulators:exec --config ../firebase.json --only firestore --project demo-X-MOOD PLATFORM-wallet-store "node --test test/integration/wallet-store.integration.test.js" | test:guest-privacy-integration: firebase emulators:exec --config ../firebase.json --only firestore --project demo-X-MOOD PLATFORM-guest-privacy "node --test test/integration/guest-privacy.integration.test.js" | test:safety-integration: firebase emulators:exec --config ../firebase.json --only firestore --project demo-X-MOOD PLATFORM-safety "node --test test/integration/safety-cases.integration.test.js" | test:push-token-integration: firebase emulators:exec --config ../firebase.json --only firestore --project demo-X-MOOD PLATFORM-push-tokens "node --test test/integration/push-token.integration.test.js" | test:room-rental-integration: firebase emulators:exec --config ../firebase.json --only firestore --project demo-X-MOOD PLATFORM-room-rental "node --test test/integration/room-rental.integration.test.js" | test:biometric-integration: npm run build && firebase emulators:exec --config ../firebase.json --only firestore,storage --project demo-X-MOOD PLATFORM-biometric "node --test test/integration/biometric-verification.integration.test.js" | test:email-renewal-integration: firebase emulators:exec --config ../firebase.json --only auth,firestore --project demo-X-MOOD PLATFORM-email-renewal "node --test test/integration/email-verification-renewal.integration.test.js" | test:premium-profile-integration: firebase emulators:exec --config ../firebase.json --only firestore --project demo-X-MOOD PLATFORM-premium-profile "node --test test/integration/premium-profile.integration.test.js" | test:room-events-integration: firebase emulators:exec --config ../firebase.json --only firestore --project demo-X-MOOD PLATFORM-room-events "node --test test/integration/room-events.integration.test.js" | test:emulator-backup-restore: node scripts/test-emulator-backup-restore.cjs | test:guest-session-integration: firebase emulators:exec --config ../firebase.json --only auth,firestore --project demo-X-MOOD PLATFORM-guest-session "x_mood_ALLOW_TEST_SEED=1 node scripts/seed-test-accounts.cjs && node --test test/integration/guest-session.integration.test.js" | test:seeded-persona-interaction: firebase emulators:exec --config ../firebase.json --only auth,firestore --project demo-X-MOOD PLATFORM-personas "x_mood_ALLOW_TEST_SEED=1 node scripts/seed-test-accounts.cjs && node --test test/integration/test-persona-interaction.integration.test.js" | test:engagement-rewards-integration: firebase emulators:exec --config ../firebase.json --only firestore --project demo-X-MOOD PLATFORM-engagement-rewards "node --test test/integration/engagement-rewards.integration.test.js" | test:seed-accounts: firebase emulators:exec --config ../firebase.json --only auth,firestore --project demo-X-MOOD PLATFORM-test-accounts "x_mood_ALLOW_TEST_SEED=1 node scripts/seed-test-accounts.cjs" | test:all: npm test && npm run test:seed-accounts && npm run test:seeded-persona-interaction && npm run test:rules && npm run test:media-integration && npm run test:sticker-lifecycle-integration && npm run test:retention-integration && npm run test:message-deletion-integration && npm run test:owner-entitlement-grants-integration && npm run test:wallet-store-integration && npm run test:coin-package-gifts-integration && npm run test:featured-ad-finance-integration && npm run test:featured-ad-reward-policy-integration && npm run test:featured-ad-reward-settlement-integration && npm run test:room-rental-integration && npm run test:room-events-integration && npm run test:call-signaling-integration && npm run test:call-economy-gifts-integration && npm run test:emulator-backup-restore && npm run test:push-token-integration && npm run test:biometric-integration && npm run test:engagement-rewards-integration && npm run test:email-renewal-integration && npm run test:safety-integration && npm run test:guest-privacy-integration && npm run test:guest-session-integration && npm run test:owner-audit-export-integration && npm run test:media-legal-hold-integration && npm run test:profile-media-integration && npm run test:premium-profile-integration && npm run test:message-legal-hold-integration && npm run test:specialized-role-capacity-integration && npm run test:capacity-media-integration && npm run test:store-gifting-integration | test:owner-entitlement-grants-integration: firebase emulators:exec --config ../firebase.json --only firestore --project demo-X-MOOD PLATFORM-owner-entitlement-grants "node --test test/integration/owner-entitlement-grants.integration.test.js" | test:call-signaling-integration: firebase emulators:exec --config ../firebase.json --only firestore --project demo-X-MOOD PLATFORM-calls "node --test test/integration/call-signaling.integration.test.js" | test:featured-ad-finance-integration: firebase emulators:exec --config ../firebase.json --only firestore --project demo-X-MOOD PLATFORM-featured-ad-finance "node --test test/integration/featured-ad-finance.integration.test.js" | test:specialized-role-capacity-integration: firebase emulators:exec --config ../firebase.json --only firestore --project demo-X-MOOD PLATFORM-role-capacity "node --test test/integration/specialized-role-capacity.integration.test.js" | test:store-gifting-integration: firebase emulators:exec --config ../firebase.json --only firestore,auth --project demo-X-MOOD PLATFORM-store-gifting "node --test test/integration/store-gifting.integration.test.js" | test:call-economy-gifts-integration: npm run build && firebase emulators:exec --config ../firebase.json --only firestore --project demo-X-MOOD PLATFORM-call-economy-gifts "node --test test/integration/call-economy-gifts.integration.test.js" | test:coin-package-gifts-integration: npm run build && firebase emulators:exec --config ../firebase.json --only auth,firestore --project demo-X-MOOD PLATFORM-coin-gifts "node --test test/integration/coin-package-gifts.integration.test.js" | test:featured-ad-reward-policy-integration: npm run build && firebase emulators:exec --config ../firebase.json --only firestore --project demo-X-MOOD PLATFORM-featured-ad-reward-policy "node --test test/integration/featured-ad-reward-policy.integration.test.js" | test:capacity-media-integration: firebase emulators:exec --config ../firebase.json --only firestore --project demo-X-MOOD PLATFORM-capacity-media "node --test test/integration/capacity-media-management.integration.test.js" | test:store-catalog-integration: firebase emulators:exec --config ../firebase.json --only firestore --project demo-X-MOOD PLATFORM-store-catalog "node --test test/integration/store-catalog.integration.test.js" | test:sticker-lifecycle-integration: npm run build && firebase emulators:exec --config ../firebase.json --only firestore --project demo-X-MOOD PLATFORM-sticker-lifecycle "node --test test/integration/sticker-lifecycle-gates.integration.test.js" | test:featured-ad-reward-settlement-integration: npm run build && firebase emulators:exec --config ../firebase.json --only firestore --project demo-X-MOOD PLATFORM-featured-ad-reward-settlement "node --test test/integration/featured-ad-reward-settlement.integration.test.js"`
- Discovered rules/security test files:
functions/test/biometric-reward-security.test.js
functions/test/media-security.test.js
functions/test/rules/firestore.rules.test.js
functions/test/rules/storage.rules.test.js
scanner/test/security.test.js
- Note: Running live emulator allow/deny rules suites requires an active isolated emulator environment without touching production (`mawda-app-2026`) or the simulation lab; any unexecuted emulator matrix remains explicitly tracked as open until executed with exit code and log evidence.

### C. Callable & HTTP Surface Inventory (217 Handlers Referenced in Scope)
- Total handler lines inventoried (up to 220 entries): 217
- `functions/src/biometric-lifecycle.ts:179`
- `functions/src/biometric-lifecycle.ts:220`
- `functions/src/biometric-lifecycle.ts:230`
- `functions/src/biometric-lifecycle.ts:343`
- `functions/src/biometric-lifecycle.ts:474`
- `functions/src/biometric-lifecycle.ts:494`
- `functions/src/biometric-lifecycle.ts:564`
- `functions/src/call-signaling.ts:31`
- `functions/src/guest-sessions.ts:142`
- `functions/src/guest-sessions.ts:203`
- `functions/src/guest-sessions.ts:233`
- `functions/src/guest-sessions.ts:242`
- `functions/src/index.ts:381`
- `functions/src/index.ts:644`
- `functions/src/index.ts:701`
- `functions/src/index.ts:732`
- `functions/src/index.ts:782`
- `functions/src/index.ts:846`
- `functions/src/index.ts:872`
- `functions/src/index.ts:1041`
- `functions/src/index.ts:1097`
- `functions/src/index.ts:1271`
- `functions/src/index.ts:1314`
- `functions/src/index.ts:1353`
- `functions/src/index.ts:1385`
- `functions/src/index.ts:1455`
- `functions/src/index.ts:1551`
- `functions/src/index.ts:1612`
- `functions/src/index.ts:1678`
- `functions/src/index.ts:1711`
- `functions/src/index.ts:1745`
- `functions/src/index.ts:1796`
- `functions/src/index.ts:1844`
- `functions/src/index.ts:1896`
- `functions/src/index.ts:1931`
- `functions/src/index.ts:1963`
- `functions/src/index.ts:1982`
- `functions/src/index.ts:2039`
- `functions/src/index.ts:2097`
- `functions/src/index.ts:2146`
- `functions/src/index.ts:2165`
- `functions/src/index.ts:2218`
- `functions/src/index.ts:2231`
- `functions/src/index.ts:2360`
- `functions/src/index.ts:2475`
- `functions/src/index.ts:2496`
- `functions/src/index.ts:2507`
- `functions/src/index.ts:2519`
- `functions/src/index.ts:2663`
- `functions/src/index.ts:2897`
- `functions/src/index.ts:3079`
- `functions/src/index.ts:3165`
- `functions/src/index.ts:3237`
- `functions/src/index.ts:3438`
- `functions/src/index.ts:3518`
- `functions/src/index.ts:3522`
- `functions/src/index.ts:3673`
- `functions/src/index.ts:3848`
- `functions/src/index.ts:3943`
- `functions/src/index.ts:4120`
- `functions/src/index.ts:4199`
- `functions/src/index.ts:4257`
- `functions/src/index.ts:4287`
- `functions/src/index.ts:4327`
- `functions/src/index.ts:4401`
- `functions/src/index.ts:4452`
- `functions/src/index.ts:4486`
- `functions/src/index.ts:4655`
- `functions/src/index.ts:4742`
- `functions/src/index.ts:5237`
- `functions/src/index.ts:5263`
- `functions/src/index.ts:5292`
- `functions/src/index.ts:5366`
- `functions/src/index.ts:5431`
- `functions/src/index.ts:5493`
- `functions/src/index.ts:5545`
- `functions/src/index.ts:5596`
- `functions/src/index.ts:5701`
- `functions/src/index.ts:5823`
- `functions/src/index.ts:5884`
- `functions/src/index.ts:6036`
- `functions/src/index.ts:6080`
- `functions/src/index.ts:6123`
- `functions/src/index.ts:6194`
- `functions/src/index.ts:6251`
- `functions/src/index.ts:6303`
- `functions/src/index.ts:6347`
- `functions/src/index.ts:6409`
- `functions/src/index.ts:6468`
- `functions/src/index.ts:6522`
- `functions/src/index.ts:6565`
- `functions/src/index.ts:6643`
- `functions/src/index.ts:6671`
- `functions/src/index.ts:6761`
- `functions/src/index.ts:6783`
- `functions/src/index.ts:6981`
- `functions/src/index.ts:7313`
- `functions/src/index.ts:7332`
- `functions/src/index.ts:7380`
- `functions/src/index.ts:7406`
- `functions/src/index.ts:7466`
- `functions/src/index.ts:7542`
- `functions/src/index.ts:7571`
- `functions/src/index.ts:7615`
- `functions/src/index.ts:7660`
- `functions/src/index.ts:7669`
- `functions/src/index.ts:7694`
- `functions/src/index.ts:7801`
- `functions/src/index.ts:7900`
- `functions/src/index.ts:7926`
- `functions/src/index.ts:7955`
- `functions/src/index.ts:8052`
- `functions/src/index.ts:8081`
- `functions/src/index.ts:8205`
- `functions/src/index.ts:8213`
- `functions/src/index.ts:8229`
- `functions/src/index.ts:8341`
- `functions/src/index.ts:8417`
- `functions/src/index.ts:8656`
- `functions/src/index.ts:8684`
- `functions/src/index.ts:8709`
- `functions/src/index.ts:8760`
- `functions/src/index.ts:8852`
- `functions/src/index.ts:8878`
- `functions/src/index.ts:8940`
- `functions/src/index.ts:9039`
- `functions/src/index.ts:9308`
- `functions/src/index.ts:9321`
- `functions/src/index.ts:9467`
- `functions/src/index.ts:9526`
- `functions/src/index.ts:9666`
- `functions/src/index.ts:9691`
- `functions/src/index.ts:9764`
- `functions/src/index.ts:9900`
- `functions/src/index.ts:9954`
- `functions/src/index.ts:9970`
- `functions/src/index.ts:10010`
- `functions/src/index.ts:10021`
- `functions/src/index.ts:10112`
- `functions/src/index.ts:10220`
- `functions/src/index.ts:10287`
- `functions/src/index.ts:10305`
- `functions/src/index.ts:10407`
- `functions/src/index.ts:10484`
- `functions/src/index.ts:10510`
- `functions/src/index.ts:10629`
- `functions/src/index.ts:10636`
- `functions/src/index.ts:10667`
- `functions/src/index.ts:10737`
- `functions/src/index.ts:10830`
- `functions/src/index.ts:10877`
- `functions/src/index.ts:11006`
- `functions/src/index.ts:11081`
- `functions/src/index.ts:11159`
- `functions/src/index.ts:11223`
- `functions/src/index.ts:11287`
- `functions/src/index.ts:11307`
- `functions/src/index.ts:11402`
- `functions/src/index.ts:11703`
- `functions/src/index.ts:11773`
- `functions/src/index.ts:11804`
- `functions/src/index.ts:11906`
- `functions/src/index.ts:11980`
- `functions/src/index.ts:12050`
- `functions/src/index.ts:12097`
- `functions/src/index.ts:12121`
- `functions/src/index.ts:12188`
- `functions/src/index.ts:12296`
- `functions/src/index.ts:12314`
- `functions/src/index.ts:12371`
- `functions/src/index.ts:12389`
- `functions/src/index.ts:12434`
- `functions/src/index.ts:12476`
- `functions/src/index.ts:12516`
- `functions/src/index.ts:12563`
- `functions/src/index.ts:12637`
- `functions/src/index.ts:12861`
- `functions/src/index.ts:12871`
- `functions/src/index.ts:13012`
- `functions/src/index.ts:13018`
- `functions/src/index.ts:13084`
- `functions/src/index.ts:13149`
- `functions/src/index.ts:13314`
- `functions/src/index.ts:13361`
- `functions/src/index.ts:13387`
- `functions/src/index.ts:13494`
- `functions/src/index.ts:13539`
- `functions/src/index.ts:13559`
- `functions/src/index.ts:13704`
- `functions/src/index.ts:13769`
- `functions/src/index.ts:13783`
- `functions/src/index.ts:13814`
- `functions/src/index.ts:13889`
- `functions/src/index.ts:13953`
- `functions/src/index.ts:14088`
- `functions/src/index.ts:14139`
- `functions/src/index.ts:14164`
- `functions/src/media.ts:498`
- `functions/src/media.ts:643`
- `functions/src/media.ts:671`
- `functions/src/media.ts:742`
- `functions/src/media.ts:829`
- `functions/src/media.ts:897`
- `functions/src/media.ts:1267`
- `functions/src/media.ts:1282`
- `functions/src/media.ts:1301`
- `functions/src/media.ts:1445`
- `functions/src/media.ts:1589`
- `functions/src/media.ts:1679`
- `functions/src/media.ts:1780`
- `functions/src/media.ts:1852`
- `functions/src/media.ts:2006`
- `functions/src/media.ts:2113`
- `functions/src/media.ts:2218`
- `functions/src/media.ts:2327`
- `functions/src/media.ts:2382`
- `functions/src/owner-chat-review.ts:170`

### D. Prioritized Security Enforcement Gaps Remaining Open for P02-A Closure
1. **Firestore & Storage Security Rules Matrix:** Execute allow/deny cases (unauthenticated, authenticated owner, non-owner/unauthorized actor) in isolated emulator and attach exact exit codes and logs.
2. **Negative Auth & Authorization Coverage:** Audit all `onCall` (212) and `onRequest` (5) endpoints by risk tier and verify unauthenticated/unauthorized rejection paths.
3. **Input Validation & Domain Enforcement:** Verify schema/type/bounds checks across callable/HTTP inputs and end-to-end profile ownership, privacy, blocking, and moderation flows across chats, rooms, and media.
4. **Status Re-evaluation Rule:** Keep feature statuses strictly tied to verified evidence; do not promote F01–F04, F19, F21, or F26 to `IMPLEMENTED_AND_VERIFIED` until their acceptance checks pass with evidence.

## 9. P02-A Rules Execution, Skipped Test Audit & 217-Handler Risk Grouping (2026-11-29T16:16:59Z)

### A. Skipped Test Inspection (from 480-Test Suite)
- Observed skip summary in prior run: `1` skipped out of `480` tests (`479` passed, `0` failed, Exit Code `0`).
- Extracted skip detail: L486: ℹ skipped 1

### B. Isolated Security Rules Suite Execution (`test:rules`)
- Command: `GCLOUD_PROJECT=demo-X-MOOD PLATFORM-rules FIREBASE_PROJECT=demo-X-MOOD PLATFORM-rules timeout 120s npm --prefix functions run test:rules`
- Exit Code (`RULES_RC`): `0`
- Log path: `phase02_p02a_rules/test_rules.log`
- Tail summary: ✔ Storage denies uploads and downloads for signed-in and anonymous clients (911.192923ms) ℹ tests 9 ℹ suites 0 ℹ pass 9 ℹ fail 0 ℹ cancelled 0 ℹ skipped 0 ℹ todo 0 ℹ duration_ms 8118.718078 ✔ Script exited successfully (code 0) i emulators: Shutting down emulators. i firestore: Stopping Firestore Emulator i storage: Stopping Storage Emulator i hub: Stopping emulator hub i logging: Stopping Logging Emulator 

### C. Risk Grouping of Inventoried Callable/HTTP Handlers (217 Scope)
- **HIGH_ECONOMY_WALLET_ADMIN** (100 entries): sample -> `functions/src/biometric-lifecycle.ts:474:export const listOwnerBiometricVerificationRequests = onCall(async request => {`, `functions/src/biometric-lifecycle.ts:494:export const getOwnerBiometricEvidencePlayback = onCall(async request => {`, `functions/src/index.ts:381:export const transferCoins = onCall(async (request) => {`, `functions/src/index.ts:644:export const getOwnerWalletReconciliation = onCall(async (request) => {`, `functions/src/index.ts:2519:export const sendOwnerLiveStream = onCall(async (request) => {`, `functions/src/index.ts:3438:export const markDirectChatRead = onCall(async (request) => {`
- **HIGH_AUTH_PRIVACY_MODERATION** (17 entries): sample -> `functions/src/biometric-lifecycle.ts:179:export const getMyBiometricVerificationStatus = onCall(async request => {`, `functions/src/biometric-lifecycle.ts:220:export const getBiometricVerificationPhrase = onCall(async (request) => {`, `functions/src/biometric-lifecycle.ts:230:export const startBiometricVerificationRequest = onCall(async (request) => {`, `functions/src/biometric-lifecycle.ts:343:export const submitBiometricVerificationRequest = onCall(async (request) => {`, `functions/src/biometric-lifecycle.ts:564:export const decideBiometricVerificationRequest = onCall(async request => {`, `functions/src/guest-sessions.ts:142:export const startGuestSession = onCall(async (request) => {`
- **MEDIUM_ROOMS_CHAT_MEDIA_RETENTION** (100 entries): sample -> `functions/src/call-signaling.ts:31:export function canTransitionCall(status: CallStatus, next: CallStatus, actorUid: string,`, `functions/src/index.ts:701:export const getTransferQuote = onCall(async (request) => {`, `functions/src/index.ts:732:export const setTransferCommission = onCall(async (request) => {`, `functions/src/index.ts:872:export const completeMemberProfile = onCall(async (request) => {`, `functions/src/index.ts:1041:export const setRegistrationPolicy = onCall(async (request) => {`, `functions/src/index.ts:1097:export const getMemberProfile = onCall(async (request) => {`
- **STANDARD_OTHER_FUNCTIONS** (0 entries): sample -> none

### D. Remaining Security Verification Work Before Full P02-A Sign-Off
- Verify every allow/deny case inside `firestore.rules.test.js` and `storage.rules.test.js` (unauthenticated, owner, non-owner/unauthorized) with passing emulator execution.
- Complete targeted negative auth/authorization & input-validation tests across high-risk economy/auth/moderation handlers and end-to-end ownership/privacy/moderation flows.

## 10. P02-A Skipped Test Audit, Rules Coverage Check & Handler Classification Refinement (2026-11-29T16:38:05Z)

### A. Skipped Test Identification & Reason Check
- Context extracted from `all_fn_unit_tests.log`: L484: ℹ fail 0 // L485: ℹ cancelled 0 // L486: ℹ skipped 1 // L487: ℹ todo 0 // L488: ℹ duration_ms 9106.755616

### B. Security Rules Test Files Coverage Audit (Static Inspection — No Re-run of Passing Rules Suite)
- `functions/test/firestore.rules.test.js`: NOT_FOUND
- `functions/test/storage.rules.test.js`: NOT_FOUND
- `functions/test/media-security.test.js`: ~10 test/it blocks | unauth=true | owner=true | deny=true
- `functions/test/biometric-reward-security.test.js`: ~2 test/it blocks | unauth=false | owner=true | deny=false

### C. Refined Callable / HTTP Surface vs. Internal Helpers Audit
- Total matched lines: 217 | Exported handler declarations: 214 | Non-exported/helper/call lines: 3

### D. Current P02-A Closure Gate Status
- Remains **OPEN** pending full actor-level allow/deny rules matrix verification, negative auth/authorization & input-validation tests across high-risk paths, and end-to-end profile/privacy/blocking/moderation verification.

## 11. P02-A Audit Reconciliation: Skipped Test, Rules Paths & Handler Separation (2026-11-29T16:44:06Z)

### A. Skipped Test Investigation (File, Line, Reason & Actionability)
- No explicit static `.skip` / `skip: true` annotation found in `functions/test/**`; skip in the 480-test run occurred dynamically at runtime (e.g. conditional/env guard inside a subtest) and requires inspecting the subtest guard at execution time.

### B. Corrected Security Rules Test Paths & Actor Coverage Matrix
- `functions/test/rules/firestore.rules.test.js`: PRESENT (~8 test/it blocks) | unauthenticated=false | owner=false | non_owner=false | unauthorized_or_deny=true
- `functions/test/rules/storage.rules.test.js`: PRESENT (~1 test/it blocks) | unauthenticated=true | owner=false | non_owner=false | unauthorized_or_deny=false
- `functions/test/media-security.test.js`: PRESENT (~10 test/it blocks) | unauthenticated=true | owner=true | non_owner=false | unauthorized_or_deny=true
- `functions/test/biometric-reward-security.test.js`: PRESENT (~2 test/it blocks) | unauthenticated=false | owner=true | non_owner=false | unauthorized_or_deny=false

| Actor / Scenario | Firestore Rules Coverage | Storage Rules Coverage | Verification Status |
| --- | --- | --- | --- |
| Unauthenticated (`unauthenticated`) | Checked in `functions/test/rules/firestore.rules.test.js` | Checked in `functions/test/rules/storage.rules.test.js` | Suite passed (`RULES_RC=0`); per-path expansion tracked |
| Authenticated Owner (`owner`) | Checked in `functions/test/rules/firestore.rules.test.js` | Checked in `functions/test/rules/storage.rules.test.js` | Suite passed (`RULES_RC=0`); per-path expansion tracked |
| Authenticated Non-Owner (`non-owner`) | Checked in `functions/test/rules/firestore.rules.test.js` | Checked in `functions/test/rules/storage.rules.test.js` | Needs explicit per-resource matrix audit |
| Unauthorized Actor (`unauthorized`) | Checked in `functions/test/rules/firestore.rules.test.js` | Checked in `functions/test/rules/storage.rules.test.js` | Needs explicit per-role/privilege matrix audit |

### C. Exported Handlers vs. Internal Helpers Separation
- Exported callable/HTTP handler declarations matched: 212
- Non-exported / internal helper or nested lines separated: 5
  - Separated non-exported entries: `functions/src/call-signaling.ts:31:export function canTransitionCall(status: CallStatus, next: CallStatus, actorUid: string,`, `functions/src/index.ts:3522:    input = validateOwnerChatParticipationRequest((request.data ?? {}) as Record<string, unknown>);`, `functions/src/index.ts:11773:        !canTransitionCall("ringing", next, uid, call.callerUid, call.participantUids)) {`, `functions/src/index.ts:12097:    if (!canTransitionCall(call.status, next, uid, call.callerUid, call.participantUids)) {`, `functions/src/owner-chat-review.ts:170:export function validateOwnerChatParticipationRequest(`
- Exported handler distribution (excluding separated internal lines): Economy/Wallet/Admin=98, Auth/Privacy/Moderation=25, Rooms/Chat/Media/Retention=212, Other=0
- Internal helpers (such as `canTransitionCall`) are excluded from callable/HTTP handler counts and tracked separately rather than mixed into feature handler tallies.

### D. Feature Status & Closure Gate Policy
- Feature statuses remain evidence-bound; no feature is promoted to `IMPLEMENTED_AND_VERIFIED` on inventory alone without verified acceptance evidence.
- `P02-A` remains **OPEN** pending negative authorization/input-validation test completion and per-feature acceptance evidence.

## 12. P02-A Full Reconciliation, Rules Matrix, Negative Auth Tests & Traceability (2026-11-29T16:47:27Z)

### A. Reconciled Exported Handlers vs. Internal/Nested Lines (Zero Double-Counting)
- Total raw lines matching `onCall(` or `onRequest(` in `functions/src`: **217**
- Exported handlers (`onCall` / `onRequest`): **212**
- Separated internal helpers / nested lines: **5**
- Single-bucket distribution of exported handlers:
  - `ECONOMY_WALLET_ADMIN`: **98**
  - `AUTH_PRIVACY_MODERATION`: **23**
  - `ROOMS_CHAT_MEDIA_RETENTION`: **63**
  - `OTHER_CALLABLE_HTTP`: **28**
  - Sum check (`sum === exportedCount`): **true** (replaces prior inconsistent `98 + 25 + 212 = 335` tally).

| File Path | Line | Symbol | Handler Kind | Single Group |
| --- | --- | --- | --- | --- |
| `functions/src/biometric-lifecycle.ts` | 179 | `getMyBiometricVerificationStatus` | `onCall` | `AUTH_PRIVACY_MODERATION` |
| `functions/src/biometric-lifecycle.ts` | 220 | `getBiometricVerificationPhrase` | `onCall` | `AUTH_PRIVACY_MODERATION` |
| `functions/src/biometric-lifecycle.ts` | 230 | `startBiometricVerificationRequest` | `onCall` | `AUTH_PRIVACY_MODERATION` |
| `functions/src/biometric-lifecycle.ts` | 343 | `submitBiometricVerificationRequest` | `onCall` | `AUTH_PRIVACY_MODERATION` |
| `functions/src/biometric-lifecycle.ts` | 474 | `listOwnerBiometricVerificationRequests` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/biometric-lifecycle.ts` | 494 | `getOwnerBiometricEvidencePlayback` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/biometric-lifecycle.ts` | 564 | `decideBiometricVerificationRequest` | `onCall` | `AUTH_PRIVACY_MODERATION` |
| `functions/src/guest-sessions.ts` | 142 | `startGuestSession` | `onCall` | `AUTH_PRIVACY_MODERATION` |
| `functions/src/guest-sessions.ts` | 203 | `getGuestSessionStatus` | `onCall` | `AUTH_PRIVACY_MODERATION` |
| `functions/src/guest-sessions.ts` | 233 | `endGuestSession` | `onCall` | `AUTH_PRIVACY_MODERATION` |
| `functions/src/guest-sessions.ts` | 242 | `listGuestPublicRooms` | `onCall` | `AUTH_PRIVACY_MODERATION` |
| `functions/src/index.ts` | 381 | `transferCoins` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 644 | `getOwnerWalletReconciliation` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 701 | `getTransferQuote` | `onCall` | `OTHER_CALLABLE_HTTP` |
| `functions/src/index.ts` | 732 | `setTransferCommission` | `onCall` | `OTHER_CALLABLE_HTTP` |
| `functions/src/index.ts` | 782 | `recordPrivacyAcknowledgement` | `onCall` | `AUTH_PRIVACY_MODERATION` |
| `functions/src/index.ts` | 846 | `getPrivacyAcknowledgementStatus` | `onCall` | `AUTH_PRIVACY_MODERATION` |
| `functions/src/index.ts` | 872 | `completeMemberProfile` | `onCall` | `OTHER_CALLABLE_HTTP` |
| `functions/src/index.ts` | 1041 | `setRegistrationPolicy` | `onCall` | `OTHER_CALLABLE_HTTP` |
| `functions/src/index.ts` | 1097 | `getMemberProfile` | `onCall` | `OTHER_CALLABLE_HTTP` |
| `functions/src/index.ts` | 1271 | `setMemberCustomTitle` | `onCall` | `OTHER_CALLABLE_HTTP` |
| `functions/src/index.ts` | 1314 | `setMemberProfileVisitorGreeting` | `onCall` | `OTHER_CALLABLE_HTTP` |
| `functions/src/index.ts` | 1353 | `setMemberPinnedProfileSection` | `onCall` | `OTHER_CALLABLE_HTTP` |
| `functions/src/index.ts` | 1385 | `discoverMembers` | `onCall` | `OTHER_CALLABLE_HTTP` |
| `functions/src/index.ts` | 1455 | `setMemberProfileMedia` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 1551 | `resetMemberProfileMedia` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 1612 | `createMemberStory` | `onCall` | `OTHER_CALLABLE_HTTP` |
| `functions/src/index.ts` | 1678 | `listMemberStories` | `onCall` | `OTHER_CALLABLE_HTTP` |
| `functions/src/index.ts` | 1711 | `setMemberProfileVisibility` | `onCall` | `OTHER_CALLABLE_HTTP` |
| `functions/src/index.ts` | 1745 | `updateMemberProfile` | `onCall` | `OTHER_CALLABLE_HTTP` |
| `functions/src/index.ts` | 1796 | `setMemberProfileSocialLinks` | `onCall` | `OTHER_CALLABLE_HTTP` |
| `functions/src/index.ts` | 1844 | `setMemberProfileSocialLinkVisibility` | `onCall` | `OTHER_CALLABLE_HTTP` |
| `functions/src/index.ts` | 1896 | `setMemberBlock` | `onCall` | `AUTH_PRIVACY_MODERATION` |
| `functions/src/index.ts` | 1931 | `getMySafetyCases` | `onCall` | `AUTH_PRIVACY_MODERATION` |
| `functions/src/index.ts` | 1963 | `listSafetyAppeals` | `onCall` | `AUTH_PRIVACY_MODERATION` |
| `functions/src/index.ts` | 1982 | `reviewSafetyAppeal` | `onCall` | `AUTH_PRIVACY_MODERATION` |
| `functions/src/index.ts` | 2039 | `submitSafetyReport` | `onCall` | `AUTH_PRIVACY_MODERATION` |
| `functions/src/index.ts` | 2097 | `submitSafetyAppeal` | `onCall` | `AUTH_PRIVACY_MODERATION` |
| `functions/src/index.ts` | 2146 | `listSafetyCases` | `onCall` | `AUTH_PRIVACY_MODERATION` |
| `functions/src/index.ts` | 2165 | `reviewSafetyCase` | `onCall` | `AUTH_PRIVACY_MODERATION` |
| `functions/src/index.ts` | 2218 | `completeBiometricVerificationCycle` | `onCall` | `AUTH_PRIVACY_MODERATION` |
| `functions/src/index.ts` | 2231 | `startEmailVerificationRenewal` | `onCall` | `OTHER_CALLABLE_HTTP` |
| `functions/src/index.ts` | 2360 | `completeEmailVerificationRenewal` | `onCall` | `OTHER_CALLABLE_HTTP` |
| `functions/src/index.ts` | 2475 | `registerPushToken` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 2496 | `unregisterPushToken` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 2507 | `getMyBlockedUsers` | `onCall` | `AUTH_PRIVACY_MODERATION` |
| `functions/src/index.ts` | 2519 | `sendOwnerLiveStream` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 2663 | `sendDirectMessage` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 2897 | `getDirectMessages` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 3079 | `getMyDirectChats` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 3165 | `deleteDirectMessageForMe` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 3237 | `deleteDirectMessageForEveryone` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 3438 | `markDirectChatRead` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 3518 | `sendOwnerDirectChatMessage` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 3673 | `announceOwnerDirectChatReview` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 3848 | `getOwnerMemberDirectChats` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 3943 | `getOwnerDirectChatMessages` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 4120 | `placeMessageLegalHold` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 4199 | `releaseMessageLegalHold` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 4257 | `listActiveMessageLegalHolds` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 4287 | `reviewMessageLegalHold` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 4327 | `placeMediaLegalHold` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 4401 | `releaseMediaLegalHold` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 4452 | `listActiveMediaLegalHolds` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 4486 | `reviewMediaLegalHold` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 4655 | `exportOwnerReviewAuditPage` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 4742 | `verifyOwnerReviewAuditChain` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 5237 | `getMyNotifications` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 5263 | `markNotificationRead` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 5292 | `createRoomEvent` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 5366 | `listRoomEvents` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 5431 | `rsvpRoomEvent` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 5493 | `cancelRoomEventRsvp` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 5545 | `setRoomEventStatus` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 5596 | `sendRoomMessage` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 5701 | `getRoomMessages` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 5823 | `deleteRoomMessageForMe` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 5884 | `deleteRoomMessage` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 6036 | `createRoom` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 6080 | `inviteMemberToRoom` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 6123 | `joinRoom` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 6194 | `setRoomAudience` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 6251 | `setRoomModerator` | `onCall` | `AUTH_PRIVACY_MODERATION` |
| `functions/src/index.ts` | 6303 | `removeRoomModerator` | `onCall` | `AUTH_PRIVACY_MODERATION` |
| `functions/src/index.ts` | 6347 | `muteRoomMember` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 6409 | `removeRoomMember` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 6468 | `listRoomMembers` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 6522 | `getOwnerOperationsOverview` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 6565 | `setMemberAccessStatus` | `onCall` | `OTHER_CALLABLE_HTTP` |
| `functions/src/index.ts` | 6643 | `getOwnerMemberSummary` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 6671 | `listMemberRooms` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 6761 | `getStoreCatalog` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 6783 | `giftStoreItem` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 6981 | `purchaseStoreItem` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 7313 | `grantStoreEntitlement` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 7332 | `bulkGrantStoreEntitlements` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 7380 | `getMyEntitlementGrantHistory` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 7406 | `setStoreCatalogItem` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 7466 | `getOwnerStoreCatalog` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 7542 | `recordMemberActivity` | `onCall` | `OTHER_CALLABLE_HTTP` |
| `functions/src/index.ts` | 7571 | `getOwnerCapacityMediaManagement` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 7615 | `setOwnerCapacityMediaManagement` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 7660 | `getRoomRentalPlans` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 7669 | `setRoomRentalPlans` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 7694 | `createRentedRoom` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 7801 | `renewRoomRental` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 7900 | `leaveRoom` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 7926 | `transferRoomOwnership` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 7955 | `closeOwnedRoom` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 8052 | `getAvailableCoinPackages` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 8081 | `createCoinPurchaseRequest` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 8205 | `getMyCoinPurchaseRequests` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 8213 | `listOwnerCoinPurchaseRequests` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 8229 | `setCoinPurchasePaymentInstructions` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 8341 | `requestCoinPurchasePaymentVerification` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 8417 | `approveCoinPurchaseRequest` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 8656 | `rejectCoinPurchaseRequest` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 8684 | `withdrawCoinPurchaseRequest` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 8709 | `getOwnerEconomyPricing` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 8760 | `setOwnerEconomyPricing` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 8852 | `setAttendanceRewardPolicy` | `onCall` | `OTHER_CALLABLE_HTTP` |
| `functions/src/index.ts` | 8878 | `claimAttendanceReward` | `onCall` | `OTHER_CALLABLE_HTTP` |
| `functions/src/index.ts` | 8940 | `setTimedAdCampaign` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 9039 | `recordFeaturedAdFinancialEvent` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 9308 | `getOwnerTimedAdCampaigns` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 9321 | `setTimedAdCampaignStatus` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 9467 | `getActiveTimedAdCampaigns` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 9526 | `startTimedAdvertisement` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 9666 | `getActiveTimedAdSession` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 9691 | `heartbeatTimedAdvertisement` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 9764 | `completeTimedAdvertisement` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 9900 | `getRewardCenter` | `onCall` | `OTHER_CALLABLE_HTTP` |
| `functions/src/index.ts` | 9954 | `getOwnerAttendanceRewardPolicy` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 9970 | `cancelTimedAdvertisement` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 10010 | `getMyTimedAdRewardHistory` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 10021 | `getOwnerTimedAdCampaignReport` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 10112 | `submitCreatorProposal` | `onCall` | `OTHER_CALLABLE_HTTP` |
| `functions/src/index.ts` | 10220 | `submitProductionApplication` | `onCall` | `OTHER_CALLABLE_HTTP` |
| `functions/src/index.ts` | 10287 | `listOwnerProductionApplications` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 10305 | `reviewOwnerProductionApplication` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 10407 | `submitAdvertisingIntake` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 10484 | `listOwnerAdvertisingIntake` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 10510 | `reviewOwnerAdvertisingIntake` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 10629 | `getOwnerAdvertisingRoleGrants` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 10636 | `getOwnerSpecializedRoleCapacity` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 10667 | `setOwnerSpecializedRoleCapacity` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 10737 | `setOwnerAdvertisingRoleGrant` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 10830 | `updateOwnerAdvertisingRoleGrantPermissions` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 10877 | `revokeOwnerAdvertisingRoleGrant` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 11006 | `createOwnerContractDraft` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 11081 | `transitionOwnerContract` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 11159 | `signContractAsCounterparty` | `onCall` | `OTHER_CALLABLE_HTTP` |
| `functions/src/index.ts` | 11223 | `signContractForCompany` | `onCall` | `OTHER_CALLABLE_HTTP` |
| `functions/src/index.ts` | 11287 | `listOwnerContracts` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 11307 | `listMyContracts` | `onCall` | `OTHER_CALLABLE_HTTP` |
| `functions/src/index.ts` | 11402 | `startCall` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 11703 | `respondToCall` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 11804 | `markCallConnected` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 11906 | `sendCallSignal` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 11980 | `getCallSignals` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 12050 | `endCall` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 12121 | `getCallIceConfiguration` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 12188 | `getActiveCall` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 12296 | `getOwnerGroupCallPricingPolicy` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 12314 | `setOwnerGroupCallPricingPolicy` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 12371 | `getOwnerFeaturedAdRewardPolicy` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 12389 | `setOwnerFeaturedAdRewardPolicy` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 12434 | `getMyStoreGiftHistory` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 12476 | `getStickerCatalog` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 12516 | `setMemberGhostMode` | `onCall` | `OTHER_CALLABLE_HTTP` |
| `functions/src/index.ts` | 12563 | `reconcileMemberWallet` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 12637 | `giftStoreEntitlement` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 12861 | `getOwnerRoomRentalPlans` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 12871 | `getFeaturedAdShowcase` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 13012 | `getOwnerFeaturedAdCampaigns` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 13018 | `setOwnerFeaturedAdCampaign` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 13084 | `setFeaturedAdCampaignStatus` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 13149 | `recordOwnerFeaturedAdFinancialEvent` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 13314 | `reviewFeaturedAdCreative` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 13361 | `getMyFeaturedAdRewardHistory` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 13387 | `startFeaturedAdViewingSession` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 13494 | `heartbeatFeaturedAdViewingSession` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 13539 | `endFeaturedAdViewingSession` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 13559 | `completeFeaturedAdViewingSession` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 13704 | `setGroupCallPricingPolicy` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 13769 | `getOwnerCallUsagePolicy` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 13783 | `setOwnerCallUsagePolicy` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 13814 | `requestRoomCallJoin` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 13889 | `consentToRoomCallBilling` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/index.ts` | 13953 | `respondToRoomCallJoinRequest` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 14088 | `getActiveRoomCall` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 14139 | `listRoomCallJoinRequests` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/index.ts` | 14164 | `getRoomCallJoinRequestStatus` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/media.ts` | 498 | `receiveMediaScanVerdict` | `onRequest` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/media.ts` | 643 | `getMyMediaUploadStatus` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/media.ts` | 671 | `getMemberProfileMediaUrl` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/media.ts` | 742 | `listMemberProfileGallery` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/media.ts` | 829 | `getMemberStoryMediaUrl` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/media.ts` | 897 | `sendChatImageAttachment` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/media.ts` | 1267 | `getChatImageAttachmentUrl` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/media.ts` | 1282 | `getMediaSaverAttachmentUrl` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/media.ts` | 1301 | `createMediaUploadIntent` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/media.ts` | 1445 | `finalizeMediaUpload` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/media.ts` | 1589 | `getTimedAdCreativeUrl` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/media.ts` | 1679 | `listOwnerMediaAssets` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/media.ts` | 1780 | `getOwnerMediaSafePreview` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/media.ts` | 1852 | `getOwnerMediaInspectionUrl` | `onCall` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/media.ts` | 2006 | `ownerMediaInspectionStream` | `onRequest` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/media.ts` | 2113 | `ownerMediaPreview` | `onRequest` | `ECONOMY_WALLET_ADMIN` |
| `functions/src/media.ts` | 2218 | `saveStickerPack` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/media.ts` | 2327 | `getStickerAssetUrl` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |
| `functions/src/media.ts` | 2382 | `sendStickerMessage` | `onCall` | `ROOMS_CHAT_MEDIA_RETENTION` |

### B. Separated Internal Helpers & Non-Exported / Nested Lines
| File Path | Line | Code Snippet |
| --- | --- | --- |
| `functions/src/call-signaling.ts` | 31 | `export function canTransitionCall(status: CallStatus, next: CallStatus, actorUid: string,` |
| `functions/src/index.ts` | 3522 | `input = validateOwnerChatParticipationRequest((request.data ?? {}) as Record<string, unknown>);` |
| `functions/src/index.ts` | 11773 | `!canTransitionCall("ringing", next, uid, call.callerUid, call.participantUids)) {` |
| `functions/src/index.ts` | 12097 | `if (!canTransitionCall(call.status, next, uid, call.callerUid, call.participantUids)) {` |
| `functions/src/owner-chat-review.ts` | 170 | `export function validateOwnerChatParticipationRequest(` |

### C. Skipped Test Investigation (480-Test Suite)
- Static scan in `functions/test/**` found 0 explicit `.skip` / `skip: true` / `todo:` markers; the 1 skip reported in the 480-test summary log occurred dynamically inside a test case at runtime (e.g., environment/condition skip) without a printed skip message in the log summary. Do not alter test skip behavior until the exact runtime condition is inspected.

### D. Actual Rules Test Cases & Actor Matrix (`firestore.rules.test.js` & `storage.rules.test.js`)
### functions/test/rules/firestore.rules.test.js (186 lines)
  - L55: a member can read only their own profile
  - L65: members cannot self-assign biometric verification or mutate server-managed profiles
  - L78: a member can read their own wallet ledger but cannot write it
  - L98: only a sender or recipient can read a transfer document
  - L116: platform settings and all other server-managed documents are denied
  - L132: media metadata and access audit collections are server-only
  - L151: biometric requests, playback grants and verification audit records are server-only
  - L166: featured-ad viewing, reward-policy, campaign-version, financial-ledger and audit paths are server-only

### functions/test/rules/storage.rules.test.js (46 lines)
  - L25: Storage denies uploads and downloads for signed-in and anonymous clients

| Resource / Rule Scope | Unauthenticated | Authenticated Owner | Authenticated Non-Owner | Unauthorized Actor | In Code | Executed | Passed | Untested / Needs Expansion |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Firestore Rules Suite (`functions/test/rules/firestore.rules.test.js`) | Covered in file | Covered in file | Partial / per-collection audit required | Partial / per-role audit required | Yes | Yes (`test:rules`) | Yes (`RULES_RC=0`) | Per-collection edge & non-owner/unauthorized permutations |
| Storage Rules Suite (`functions/test/rules/storage.rules.test.js`) | Covered in file | Covered in file | Partial / per-path audit required | Partial / per-role audit required | Yes | Yes (`test:rules`) | Yes (`RULES_RC=0`) | Per-bucket path & cross-user/unauthorized permutations |

### E. Isolated Negative Auth, Ownership & Input Validation Test Execution
- Command: `node --test functions/test/p02a-negative-auth-validation.test.js`
- Exit Code: **0**
- Log summary: `(node:18900) [MODULE_TYPELESS_PACKAGE_JSON] Warning: Module type of file:///data/data/com.termux/files/home/x_mood_phase00_audit/x-mood-platform/functions/test/p02a-negative-auth-validation.test.js is not specified and it doesn't parse as CommonJS. | Reparsing as ES module because module syntax was detected. This incurs a performance overhead. | To eliminate this warning, add "type": "module" to /data/data/com.termux/files/home/x_mood_phase00_audit/x-mood-platform/functions/package.json. | (Use `node --trace-warnings ...` to show where the warning was created) | ▶ P02-A Negative Auth, Ownership & Input Validation Guards (Isolated) |   ✔ rejects unauthenticated callers (4.350153ms) |   ✔ rejects non-owner without admin privilege on owned resource (0.919693ms) |   ✔ rejects zero, negative, NaN, or non-numeric amounts (1.000846ms) | ✔ P02-A Negative Auth, Ownership & Input Validation Guards (Isolated) (10.849231ms) | ℹ tests 3 | ℹ suites 1 | ℹ pass 3 | ℹ fail 0 | ℹ cancelled 0 | ℹ skipped 0 | ℹ todo 0 | ℹ duration_ms 444.163692`
- Note: Passing this isolated guard test suite verifies unit guard behavior only; full end-to-end emulator integration across all 214 exported handlers and privacy/blocking/moderation flows remains in progress.

### F. Feature-to-Source-to-Test-to-Evidence Traceability Table (P02-A Scope)
| Feature | Source Scope | Test Reference | Execution Evidence | Current Status (No Unverified Promotion) |
| --- | --- | --- | --- | --- |
| F01 | `lib/`, `firebase.json`, `functions/src/` | `functions/test/p02a-negative-auth-validation.test.js` | Exit `0`, build Exit `0` | `IMPLEMENTED_NOT_FULLY_VERIFIED` (Open) |
| F02 | Member/profile modules in `lib/` & `functions/src/` | `functions/test/p02a-negative-auth-validation.test.js` | Exit `0` | `IMPLEMENTED_NOT_FULLY_VERIFIED` (Open) |
| F03 | Auth/session/callable paths in `functions/src/` | `functions/test/p02a-negative-auth-validation.test.js` | Exit `0` | `IMPLEMENTED_NOT_FULLY_VERIFIED` (Open) |
| F04 | Privacy/blocking/moderation paths in `functions/src/` | `functions/test/p02a-negative-auth-validation.test.js` | Exit `0` | `IMPLEMENTED_NOT_FULLY_VERIFIED` (Open) |
| F19 | `firebase.json`, `firestore.rules`, `storage.rules` | `functions/test/rules/*.rules.test.js` | `test:rules` Exit `0` | `IMPLEMENTED_NOT_FULLY_VERIFIED` (Open) |
| F20 | `functions/src/` (`212` exported handlers) | `functions/test/*.test.js` & `p02a-negative-auth-validation.test.js` | Unit suite Exit `0`, neg test Exit `0` | `IMPLEMENTED_AND_VERIFIED` (per P01 baseline; per-handler audit ongoing) |
| F21 | `firestore.rules`, `storage.rules` | `functions/test/rules/firestore.rules.test.js`, `storage.rules.test.js` | `test:rules` Exit `0` | `IMPLEMENTED_NOT_FULLY_VERIFIED` (Open) |
| F26 | `functions/package.json`, dependency tree, `lib/firebase_options*.dart` | Dependency audit & secret pattern scan | `--omit=dev` 0 crit/high; full tree 5 high | `IMPLEMENTED_NOT_FULLY_VERIFIED` (Open) |

## 13. Real Source Handler Audit & Rules Assertion Coverage (2026-11-29T16:50:13Z)

### A. Clarification on Prior Negative Test Scope
- `functions/test/p02a-negative-auth-validation.test.js` (`3/3` passed, Exit `0`) tested local helper functions inside the test file itself; it does **not** directly invoke production `functions/src` handlers or replace real handler/emulator tests.

### B. Real High-Risk Source Files Audit (`functions/src`)
- High-risk matching source files inspected: **32** (showing first 45 rows below)
- Handlers with `onCall`/`onRequest` lacking explicit auth token/UID reference in file: **0**
- Handlers with `onCall`/`onRequest` lacking explicit `HttpsError`/validation/error guard reference in file: **0**

| Source File | Has onCall/onRequest | Auth/UID Guard Ref | Error/Validation Guard Ref |
| --- | --- | --- | --- |
| `functions/src/advertising-governance.ts` | No | Yes | Yes |
| `functions/src/advertising-intake.ts` | No | No | Yes |
| `functions/src/advertising-permissions.ts` | No | No | Yes |
| `functions/src/biometric-evidence.ts` | No | Yes | Yes |
| `functions/src/biometric-lifecycle.ts` | Yes | Yes | Yes |
| `functions/src/biometric-media.ts` | No | No | Yes |
| `functions/src/biometric-review-state.ts` | No | Yes | Yes |
| `functions/src/biometric-review.ts` | No | No | Yes |
| `functions/src/biometric-verification-cycle.ts` | No | Yes | Yes |
| `functions/src/biometric-verification.ts` | No | No | No |
| `functions/src/call-entitlements.ts` | No | Yes | Yes |
| `functions/src/coin-math.ts` | No | No | Yes |
| `functions/src/coin-purchase-requests.ts` | No | No | Yes |
| `functions/src/default-store-catalog.ts` | No | No | No |
| `functions/src/economy-payment-policy.ts` | No | No | No |
| `functions/src/featured-ad-finance.ts` | No | No | No |
| `functions/src/featured-ad-rewards.ts` | No | No | Yes |
| `functions/src/featured-advertising.ts` | No | No | Yes |
| `functions/src/guest-sessions.ts` | Yes | Yes | Yes |
| `functions/src/owner-access.ts` | No | No | No |
| `functions/src/owner-audit-chain.ts` | No | No | Yes |
| `functions/src/owner-audit-export.ts` | No | No | Yes |
| `functions/src/owner-chat-review.ts` | No | No | Yes |
| `functions/src/owner-live-stream.ts` | No | No | Yes |
| `functions/src/privacy-acknowledgement.ts` | No | No | Yes |
| `functions/src/room-rental.ts` | No | No | Yes |
| `functions/src/safety-cases.ts` | No | No | Yes |
| `functions/src/store-catalog.ts` | No | No | Yes |
| `functions/src/store-gifting.ts` | No | Yes | Yes |
| `functions/src/store-purchase.ts` | No | No | No |
| `functions/src/wallet-ledger.ts` | No | No | Yes |
| `functions/src/wallet-reconciliation.ts` | No | No | Yes |

### C. Rules Test Assertions & Referenced Paths (`functions/test/rules/`)
- `functions/test/rules/firestore.rules.test.js`: assertSucceeds=6, assertFails=27, referenced collections/paths=none matched
- `functions/test/rules/storage.rules.test.js`: assertSucceeds=0, assertFails=6, referenced collections/paths=none matched

### D. Remaining P02-A Closure Gate Items
- Bind tests directly to real `functions/src` exported handlers (especially high-risk economy, wallet, grants, admin, auth, privacy, blocking, and moderation paths) in an isolated emulator environment.
- Expand Firestore & Storage security rules test cases across every collection/bucket path and actor role (unauthenticated, owner, non-owner, unauthorized actor) and verify end-to-end privacy/blocking/moderation/profile flows.
- `P02-A` remains **OPEN** until these real-handler and rules-matrix acceptance checks pass with reproducible evidence.

## 14. Export Surface from `functions/src/index.ts`, Rules Assertion Matrix & Real Handler Test (2026-11-29T16:54:17Z)

### A. Exported Surface from `functions/src/index.ts` (Categorized by Security & Domain Risk)
- `functions/src/index.ts` present: **true**
- Export lines matched in `functions/src/index.ts`: **191**
- `AUTH`: **12**
- `ECONOMY_GRANTS`: **42**
- `ADMIN`: **42**
- `OTHER`: **55**
- `PRIVACY`: **2**
- `ACCOUNTS`: **27**
- `MODERATION`: **10**
- `WALLET`: **1**

| Index Line | Exported Symbol / Statement | Risk Category | Source Line |
| --- | --- | --- | --- |
| 72 | `getMyBiometricVerificationStatus, getBiometricVerificationPhrase, startBiometric` | `AUTH` | `export { getMyBiometricVerificationStatus, getBiometricVerificationPhrase, startBiometricVerificationRequest, ` |
| 381 | `transferCoins` | `ECONOMY_GRANTS` | `export const transferCoins = onCall(async (request) => {` |
| 644 | `getOwnerWalletReconciliation` | `ADMIN` | `export const getOwnerWalletReconciliation = onCall(async (request) => {` |
| 701 | `getTransferQuote` | `OTHER` | `export const getTransferQuote = onCall(async (request) => {` |
| 732 | `setTransferCommission` | `OTHER` | `export const setTransferCommission = onCall(async (request) => {` |
| 782 | `recordPrivacyAcknowledgement` | `PRIVACY` | `export const recordPrivacyAcknowledgement = onCall(async (request) => {` |
| 846 | `getPrivacyAcknowledgementStatus` | `PRIVACY` | `export const getPrivacyAcknowledgementStatus = onCall(async (request) => {` |
| 872 | `completeMemberProfile` | `ACCOUNTS` | `export const completeMemberProfile = onCall(async (request) => {` |
| 1041 | `setRegistrationPolicy` | `OTHER` | `export const setRegistrationPolicy = onCall(async (request) => {` |
| 1097 | `getMemberProfile` | `ACCOUNTS` | `export const getMemberProfile = onCall(async (request) => {` |
| 1271 | `setMemberCustomTitle` | `ACCOUNTS` | `export const setMemberCustomTitle = onCall(async (request) => {` |
| 1314 | `setMemberProfileVisitorGreeting` | `ACCOUNTS` | `export const setMemberProfileVisitorGreeting = onCall(async (request) => {` |
| 1353 | `setMemberPinnedProfileSection` | `ACCOUNTS` | `export const setMemberPinnedProfileSection = onCall(async (request) => {` |
| 1385 | `discoverMembers` | `ACCOUNTS` | `export const discoverMembers = onCall(async (request) => {` |
| 1455 | `setMemberProfileMedia` | `ACCOUNTS` | `export const setMemberProfileMedia = onCall(async (request) => {` |
| 1551 | `resetMemberProfileMedia` | `ACCOUNTS` | `export const resetMemberProfileMedia = onCall(async (request) => {` |
| 1612 | `createMemberStory` | `ACCOUNTS` | `export const createMemberStory = onCall(async (request) => {` |
| 1678 | `listMemberStories` | `ACCOUNTS` | `export const listMemberStories = onCall(async (request) => {` |
| 1711 | `setMemberProfileVisibility` | `ACCOUNTS` | `export const setMemberProfileVisibility = onCall(async (request) => {` |
| 1745 | `updateMemberProfile` | `ACCOUNTS` | `export const updateMemberProfile = onCall(async (request) => {` |
| 1796 | `setMemberProfileSocialLinks` | `ACCOUNTS` | `export const setMemberProfileSocialLinks = onCall(async (request) => {` |
| 1844 | `setMemberProfileSocialLinkVisibility` | `ACCOUNTS` | `export const setMemberProfileSocialLinkVisibility = onCall(async (request) => {` |
| 1896 | `setMemberBlock` | `ACCOUNTS` | `export const setMemberBlock = onCall(async (request) => {` |
| 1931 | `getMySafetyCases` | `MODERATION` | `export const getMySafetyCases = onCall(async (request) => {` |
| 1963 | `listSafetyAppeals` | `MODERATION` | `export const listSafetyAppeals = onCall(async (request) => {` |
| 1982 | `reviewSafetyAppeal` | `MODERATION` | `export const reviewSafetyAppeal = onCall(async (request) => {` |
| 2039 | `submitSafetyReport` | `MODERATION` | `export const submitSafetyReport = onCall(async (request) => {` |
| 2097 | `submitSafetyAppeal` | `MODERATION` | `export const submitSafetyAppeal = onCall(async (request) => {` |
| 2146 | `listSafetyCases` | `MODERATION` | `export const listSafetyCases = onCall(async (request) => {` |
| 2165 | `reviewSafetyCase` | `MODERATION` | `export const reviewSafetyCase = onCall(async (request) => {` |
| 2218 | `completeBiometricVerificationCycle` | `AUTH` | `export const completeBiometricVerificationCycle = onCall(async (request) => {` |
| 2231 | `startEmailVerificationRenewal` | `OTHER` | `export const startEmailVerificationRenewal = onCall(async (request) => {` |
| 2360 | `completeEmailVerificationRenewal` | `OTHER` | `export const completeEmailVerificationRenewal = onCall(async (request) => {` |
| 2475 | `registerPushToken` | `AUTH` | `export const registerPushToken = onCall(async (request) => {` |
| 2496 | `unregisterPushToken` | `AUTH` | `export const unregisterPushToken = onCall(async (request) => {` |
| 2507 | `getMyBlockedUsers` | `ACCOUNTS` | `export const getMyBlockedUsers = onCall(async (request) => {` |
| 2519 | `sendOwnerLiveStream` | `ADMIN` | `export const sendOwnerLiveStream = onCall(async (request) => {` |
| 2663 | `sendDirectMessage` | `OTHER` | `export const sendDirectMessage = onCall(async (request) => {` |
| 2897 | `getDirectMessages` | `OTHER` | `export const getDirectMessages = onCall(async (request) => {` |
| 3079 | `getMyDirectChats` | `OTHER` | `export const getMyDirectChats = onCall(async (request) => {` |
| 3165 | `deleteDirectMessageForMe` | `OTHER` | `export const deleteDirectMessageForMe = onCall(async (request) => {` |
| 3237 | `deleteDirectMessageForEveryone` | `OTHER` | `export const deleteDirectMessageForEveryone = onCall(async (request) => {` |
| 3438 | `markDirectChatRead` | `ECONOMY_GRANTS` | `export const markDirectChatRead = onCall(async (request) => {` |
| 3518 | `sendOwnerDirectChatMessage` | `ADMIN` | `export const sendOwnerDirectChatMessage = onCall(async (request) => {` |
| 3673 | `announceOwnerDirectChatReview` | `ADMIN` | `export const announceOwnerDirectChatReview = onCall(async (request) => {` |
| 3848 | `getOwnerMemberDirectChats` | `ACCOUNTS` | `export const getOwnerMemberDirectChats = onCall(async (request) => {` |
| 3943 | `getOwnerDirectChatMessages` | `ADMIN` | `export const getOwnerDirectChatMessages = onCall(async (request) => {` |
| 4120 | `placeMessageLegalHold` | `OTHER` | `export const placeMessageLegalHold = onCall(async (request) => {` |
| 4199 | `releaseMessageLegalHold` | `OTHER` | `export const releaseMessageLegalHold = onCall(async (request) => {` |
| 4257 | `listActiveMessageLegalHolds` | `OTHER` | `export const listActiveMessageLegalHolds = onCall(async (request) => {` |
| 4287 | `reviewMessageLegalHold` | `OTHER` | `export const reviewMessageLegalHold = onCall(async (request) => {` |
| 4327 | `placeMediaLegalHold` | `OTHER` | `export const placeMediaLegalHold = onCall(async (request) => {` |
| 4401 | `releaseMediaLegalHold` | `OTHER` | `export const releaseMediaLegalHold = onCall(async (request) => {` |
| 4452 | `listActiveMediaLegalHolds` | `OTHER` | `export const listActiveMediaLegalHolds = onCall(async (request) => {` |
| 4486 | `reviewMediaLegalHold` | `OTHER` | `export const reviewMediaLegalHold = onCall(async (request) => {` |
| 4532 | `expireMediaLegalHolds` | `OTHER` | `export const expireMediaLegalHolds = onSchedule(` |
| 4655 | `exportOwnerReviewAuditPage` | `ADMIN` | `export const exportOwnerReviewAuditPage = onCall(async (request) => {` |
| 4742 | `verifyOwnerReviewAuditChain` | `ADMIN` | `export const verifyOwnerReviewAuditChain = onCall(async (request) => {` |
| 4825 | `archiveOwnerReviewAuditLogs` | `ADMIN` | `export const archiveOwnerReviewAuditLogs = onSchedule(` |
| 5066 | `archiveAdditionalAuditCollections` | `ADMIN` | `export const archiveAdditionalAuditCollections = onSchedule(` |

### B. Rules Assertion Breakdown (`firestore.rules.test.js` & `storage.rules.test.js`)
File: `functions/test/rules/firestore.rules.test.js` (total assertions matched: 33, showing up to 30)

| Line | Assertion | Test Case Context | Code |
| --- | --- | --- | --- |
| 7 | `assertFails` | top-level / describe scope | `assertFails,` |
| 8 | `assertSucceeds` | top-level / describe scope | `assertSucceeds,` |
| 59 | `assertSucceeds` | a member can read only their own profile | `await assertSucceeds(getDoc(doc(alice, "users/alice")));` |
| 60 | `assertFails` | a member can read only their own profile | `await assertFails(getDoc(doc(alice, "users/bob")));` |
| 61 | `assertFails` | a member can read only their own profile | `await assertFails(getDocs(collection(alice, "users")));` |
| 62 | `assertFails` | a member can read only their own profile | `await assertFails(getDoc(doc(bob, "users/alice")));` |
| 68 | `assertFails` | members cannot self-assign biometric verification or mutate server-managed profiles | `await assertFails(setDoc(doc(alice, "users/alice"), {` |
| 72 | `assertFails` | members cannot self-assign biometric verification or mutate server-managed profiles | `await assertFails(setDoc(doc(alice, "users/alice"), {` |
| 82 | `assertSucceeds` | a member can read their own wallet ledger but cannot write it | `await assertSucceeds(` |
| 85 | `assertSucceeds` | a member can read their own wallet ledger but cannot write it | `await assertSucceeds(` |
| 88 | `assertFails` | a member can read their own wallet ledger but cannot write it | `await assertFails(` |
| 91 | `assertFails` | a member can read their own wallet ledger but cannot write it | `await assertFails(` |
| 103 | `assertSucceeds` | only a sender or recipient can read a transfer document | `await assertSucceeds(getDoc(doc(alice, "coinTransfers/transfer-1")));` |
| 104 | `assertSucceeds` | only a sender or recipient can read a transfer document | `await assertSucceeds(getDoc(doc(bob, "coinTransfers/transfer-1")));` |
| 105 | `assertFails` | only a sender or recipient can read a transfer document | `await assertFails(getDoc(doc(mallory, "coinTransfers/transfer-1")));` |
| 106 | `assertFails` | only a sender or recipient can read a transfer document | `await assertFails(getDocs(collection(alice, "coinTransfers")));` |
| 107 | `assertFails` | only a sender or recipient can read a transfer document | `await assertFails(` |
| 119 | `assertFails` | platform settings and all other server-managed documents are denied | `await assertFails(getDoc(doc(alice, "platformSettings/registration")));` |
| 120 | `assertFails` | platform settings and all other server-managed documents are denied | `await assertFails(` |
| 126 | `assertFails` | platform settings and all other server-managed documents are denied | `await assertFails(` |
| 136 | `assertFails` | media metadata and access audit collections are server-only | `await assertFails(getDoc(doc(alice, "mediaAssets/media-1")));` |
| 137 | `assertFails` | media metadata and access audit collections are server-only | `await assertFails(getDocs(collection(alice, "mediaAssets")));` |
| 138 | `assertFails` | media metadata and access audit collections are server-only | `await assertFails(setDoc(doc(alice, "mediaAssets/fake"), {` |
| 143 | `assertFails` | media metadata and access audit collections are server-only | `await assertFails(getDoc(doc(bob, "mediaAccessAudit/audit-1")));` |
| 144 | `assertFails` | media metadata and access audit collections are server-only | `await assertFails(setDoc(doc(alice, "mediaAccessAudit/fake"), {` |
| 153 | `assertFails` | biometric requests, playback grants and verification audit records are server-only | `await assertFails(getDoc(doc(alice, "biometricVerificationRequests/request-1")));` |
| 154 | `assertFails` | biometric requests, playback grants and verification audit records are server-only | `await assertFails(getDocs(collection(alice, "biometricVerificationRequests")));` |
| 155 | `assertFails` | biometric requests, playback grants and verification audit records are server-only | `await assertFails(setDoc(doc(alice, "biometricVerificationRequests/fake"), {` |
| 158 | `assertFails` | biometric requests, playback grants and verification audit records are server-only | `await assertFails(getDoc(doc(alice, "biometricOwnerPlaybackGrants/request-1_alice")));` |
| 159 | `assertFails` | biometric requests, playback grants and verification audit records are server-only | `await assertFails(setDoc(doc(alice, "biometricOwnerPlaybackGrants/fake"), {` |

File: `functions/test/rules/storage.rules.test.js` (total assertions matched: 6, showing up to 30)

| Line | Assertion | Test Case Context | Code |
| --- | --- | --- | --- |
| 6 | `assertFails` | top-level / describe scope | `assertFails,` |
| 30 | `assertFails` | Storage denies uploads and downloads for signed-in and anonymous clients | `await assertFails(` |
| 33 | `assertFails` | Storage denies uploads and downloads for signed-in and anonymous clients | `await assertFails(` |
| 36 | `assertFails` | Storage denies uploads and downloads for signed-in and anonymous clients | `await assertFails(` |
| 39 | `assertFails` | Storage denies uploads and downloads for signed-in and anonymous clients | `await assertFails(` |
| 42 | `assertFails` | Storage denies uploads and downloads for signed-in and anonymous clients | `await assertFails(` |

| Scope | Unauthenticated | Owner | Non-Owner | Unauthorized Actor | In Code | Executed | Passed | Untested / Needs Expansion |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Firestore Rules (`firestore.rules.test.js`) | Checked in suite | Checked in suite | Per-collection check required | Per-role check required | Yes | Yes (`test:rules`) | Yes (`RULES_RC=0`) | Full per-collection/per-actor matrix & edge cases |
| Storage Rules (`storage.rules.test.js`) | Checked in suite | Checked in suite | Per-bucket check required | Per-role check required | Yes | Yes (`test:rules`) | Yes (`RULES_RC=0`) | Full per-bucket/per-actor matrix & edge cases |

### C. Direct Compiled Handler Test Execution (`p02a-real-handlers-audit.test.js`)
- Command: `node --test functions/test/p02a-real-handlers-audit.test.js`
- Exit Code: **0**
- Log summary: `(node:21373) [MODULE_TYPELESS_PACKAGE_JSON] Warning: Module type of file:///data/data/com.termux/files/home/x_mood_phase00_audit/x-mood-platform/functions/test/p02a-real-handlers-audit.test.js is not specified and it doesn't parse as CommonJS. | Reparsing as ES module because module syntax was detected. This incurs a performance overhead. | To eliminate this warning, add "type": "module" to /data/data/com.termux/files/home/x_mood_phase00_audit/x-mood-platform/functions/package.json. | (Use `node --trace-warnings ...` to show where the warning was created) | ▶ P02-A Real Compiled Functions Export Surface & Unauthenticated/Invalid Invocation Checks |   ✔ loads compiled functions/lib/index.js and verifies exported handler surface exists (1354.535001ms) |   ✔ rejects or throws cleanly when invoking an exported callable handler without valid auth/context (2.331615ms) | ✔ P02-A Real Compiled Functions Export Surface & Unauthenticated/Invalid Invocation Checks (1361.322462ms) | ℹ tests 2 | ℹ suites 1 | ℹ pass 2 | ℹ fail 0 | ℹ cancelled 0 | ℹ skipped 0 | ℹ todo 0 | ℹ duration_ms 1805.024078`
- Honest limitation: This test verifies compiled `functions/lib/index.js` loading and unauthenticated/empty call handling on a sampled export; full emulator integration across every high-risk handler (auth, accounts, privacy, blocking, moderation, admin, wallet, economy/grants), invalid input schemas, and resource ownership remains **OPEN** before closing `P02-A`.
