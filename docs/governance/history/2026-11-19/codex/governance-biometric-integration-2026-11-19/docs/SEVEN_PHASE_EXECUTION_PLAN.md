# X-MOOD PLATFORM —
: 2026-11-13
: `codex/X-MOOD PLATFORM-full-platform-implementation`

. « » . X-MOOD PLATFORM `docs/x_mood_PRODUCT_CONSTITUTION.md` `docs/IMPLEMENTATION_TRACEABILITY.md`.

1. .
2. : ← ← ← ← / ← ← ← .
3. `main` .
4. .
5. Cloud Bucket .
6. CI .

## 1 — Firebase
** :** Firebase Auth Firestore/Storage CI .

- `.firebaserc` FlutterFire options placeholder.
- Flutter Node .
- App Check IAM/WIF Secret Manager MFA .

** :** CI CI Firebase Cloud Run/GCS MFA / . .

## 2 —

- : 90 500 .

## 3 —

- idempotency .
- FCM / .
- GIF .
- PDF . Super Owner/Super Owner MFA .
- DRM .

** :** direct/room callables ClamAV/ CI/ Cloud Run/GCS .

## 4 —

- / snapshot .
- Super Owner .

** :** Super Owner .

## 5 — Super Owner ( )
** :** Super Owner .

- MFA .

** :** Super Owner/MFA MFA checkpoint/archive/restore 24 .

## 6 —

- Android: Android BiometricPrompt.
- iOS/iPadOS: Apple LocalAuthentication.
- X-MOOD PLATFORM . .

- 30 .
- Android BiometricPrompt Apple LocalAuthentication liveness. 1,500 fail-closed nonce UID replay / . .

** :** / local_auth . 1,500 . UI . .

## 7 —

- CI commit .
- Android iOS / RTL/LTR.
- replicas CDN/ .
- main .

- PR #2 Draft main .
- PR #3 . .
- CI 13 2026: run `43479022374` jobs (Flutter Cloud Functions ClamAV scanner). SHA .
- commit : `cbfeaf0b2578f150fca7353da4324c5ad3845868`; `docs/PHASES_1_2_CLOSEOUT_STATUS.md`.
- CI . 1 2 .

`docs/IMPLEMENTATION_TRACEABILITY.md` `docs/PHASES_1_2_CLOSEOUT_STATUS.md` commit workflow run . « » .

## Owner-approved consolidated amendments — 15 November 2026

The [Master Development Charter](x_mood_MASTER_DEVELOPMENT_CHARTER_2026.md) is mandatory for all seven phases. Add the following work to the existing phase scopes without dropping any earlier approved scope:

- **Phase 1 — foundation/security:** establish the central configurable catalog/reward/grant data contracts and server authorization boundaries before building dependent UI. Keep all financial and privilege-changing operations server-side and idempotent.
- **Phase 2 — identity/profile/guest:** preserve the existing verified email, privacy acknowledgement, profile and guest restrictions. Do not let the new rewards system bypass age, privacy, identity or guest capability rules.
- **Phase 3 — messaging/rooms/media:** implement the three chat-retention modes (temporary 4h inactivity, normal media 4h/text 7d, important media 4h/text 30d), participant notices, server activity timestamps and complete deletion. Implement the paid Media Saver entitlement check and local-save UX without extending server retention. Preserve the member/guest/owner media allowlists.
- **Phase 4 — wallet/store/rewards:** extend the shared commercial engine to 24h/7d/30d owner-priced durations, separate prices, quantities, limits and permanent items; implement daily/hourly/weekly attendance rewards and ad completion verification; connect grants and room prizes to the wallet ledger and entitlement service. Do not activate any SKU before fulfillment and tests pass.
- **Phase 5 — owner operations:** add Super Owner controls for duration prices, quantities, limits, reward schedules, campaigns, free grants, selected UID/group/public-room recipients, room collective rewards, preview/confirmation, audit and reports.
- **Phase 6 — advanced verification/AI:** retain fail-closed biometric reward rules and AI safety/age/privacy/budget boundaries. New rewards cannot use client-reported verification as trusted evidence.
- **Phase 7 — release:** add exact-head end-to-end tests for purchase, grant, expiry, deletion, attendance, ad completion, room presence snapshots, concurrency, retry and reconciliation; complete security/legal/device/non-production acceptance before release approval.

The phase status remains evidence-based. This amendment does not mark any new feature implemented or release-ready.

## — 48 ( Super Owner 2026-11-16)

Simulation Lab 48 . : Super Owner ( ) Android/Web/iOS/ .

. 48 . " " .

** 48 :**
- `main` / .
- Firebase/Google Cloud / / .
- Billing IAM/Storage/Cloud Run .
- Super Owner/ CI.

- T0 Super Owner T+48 . GitHub .
- `codex/X-MOOD PLATFORM-full-platform-implementation` . diff .
- SHA CI . .
- : P0 / / P1 P2 P3 . .

### T0

|---|---|---|
| T0–T+2h | | HEAD / / PRs workflows |
| T+2–T+8h | P0 | / / lockfiles demo/emulator |
| T+8–T+18h | P0/P1 | / unit + integration/rules tests |
| T+18–T+28h | | Flutter/Web / / / / / RTL/LTR UI |
| T+28–T+34h | | Cloud Functions compile/unit Firestore/Storage Emulator rules Flutter analyze/test Web build regressions |
| T+34–T+42h | 5000 | 500 1000 2500 5000 SHA retries p50/p95 |
| T+42–T+46h | | Web release Android Debug/Release Super Owner iOS unsigned build runner PWA privacy Cache |
| T+46–T+48h | | CI SHA diff traceability closeout release checklist : / / / |

1. ** :** Auth Firestore/Storage App Check contracts audit MFA .
2. ** :** RSVP .
3. ** :** allowlists scanner/derivatives 60 Media Saver .
4. ** :** wallet/ledger Super Owner replay .
5. **Super Owner :** MFA audit trust/safety AI support/characters fail-closed .
6. ** :** Web/Android/iOS targets .

### 5000
- SHA SHA branch workflow run ID .
- `lifecycleCompletedPersonaCount=5000` lifecycle 5000 .
- / / /RSVP/ / .
- : GCS/Cloud Run FCM / .

- traceability / TURN/signaling/metring .
- Firebase/Storage/Cloud Run/IAM/App Check non-production Emulator.
- Android PWA . iOS native Super Owner .
- 5000 5000 GCP.

### 48
** **: SHA . 48 .

** `main` .**

## Super Owner — 48 (2026-11-16)

### 1.
48 . :
- Super Owner .

### 2.
- : X-MOOD PLATFORM .
- RTL / LTR .
- : focus/disabled .
- Super Owner .

### 3. UI/UX
1. .
2. / / / / .
3. RTL/LTR .
4. .
5. placeholder .
6. Widget/Unit tests .

### 4. 48
48 :
- Flutter Cloud Functions Firestore Storage.
- development/staging/production .
- Firebase project ID app IDs bundle ID Android application ID Storage bucket .
- Firestore/Storage App Check offline/reconnect/conflict/retry/idempotency .
- Emulator Firebase/Google Cloud .
- Google Cloud : IAM least privilege Cloud Run scanner Secret Manager logging/monitoring backup/restore Firebase. .

** :** 48 . / / Firebase/Google Cloud IAM/Storage/Cloud Run Billing/Blaze / . iOS `com.X-MOOD PLATFORM.platform.app` . iOS .

### 5. 48
- UI .
- / Flutter Functions Firestore/Storage.
- Emulator SHA workflow run.
- Firebase/Google Cloud / .

## Super Owner — (2026-11-16)

** 5000 .** .

** :** 48 .

- Super Owner .
- Super Owner Super Owner Super Owner .
- RTL/LTR .
- Flutter/Functions/Firestore/Storage / .

### — 5000

** SHA .** `productionhome2022-hash/X-MOOD PLATFORM-5000-simulation-lab` .

- 5000 harness .
- SHA SHA .
- 5000 .
- replay.

Super Owner . :
- / Firebase Google Cloud .
- non-production Auth/App Check/IAM/Firestore/Storage/Cloud Run/Secrets/Monitoring/Backup/Restore .
- main / .

** :** main Firebase/Google Cloud Billing/Blaze iOS `com.X-MOOD PLATFORM.platform.app` Super Owner . .

- 48 : 5000 .
- . commit SHA CI .

## — (17 2026)

[x_mood_PHASED_LAUNCH_AND_DISTRIBUTION_PLAN_2026.md](x_mood_PHASED_LAUNCH_AND_DISTRIBUTION_PLAN_2026.md) ( ) :

1. ** :** PWA Android Safari iOS APK X-MOOD PLATFORM . Super Owner . Play Console Apple Developer .
2. ** :** Super Owner (Android AAB Google Play iOS App Store) . .

CI APK . SHA Super Owner.

### — Android

- Universal APK ABI AAB X-MOOD PLATFORM SHA-256.
- APK AAB Google Play . AAB APK.
- X-MOOD PLATFORM Play App Signing Google Play .
- workflow . Super Owner .
- : [ Android Google Play](ANDROID_RELEASE_AND_GOOGLE_PLAY_SIGNING_2026.md).

### Firebase Android

- Firebase Debug .
- APK AAB `x_mood_FIREBASE_ENV=production` `google-services.json` Super Owner FlutterFire options .
- Android Android .

- **Super Owner**: . : ** **. .
- **Admin 1, Admin 2, Admin 3, ...**: .
- **Admin Media 1–5**: / Media Workspace.
- ** 1–5**: .
- ** ** / **Team Production Supervisor**: / .

README GitHub . Android iOS PWA Workspace .

legacy/internal-only . claims callable .

: . Flutter . Draft SHA .
