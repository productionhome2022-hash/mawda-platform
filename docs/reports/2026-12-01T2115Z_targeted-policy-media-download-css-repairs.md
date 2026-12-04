# Targeted cross-repository policy, media, Android download and DOM/CSS repair

- **Date:** 2026-12-01
- **Status:** TARGETED REPAIRS IMPLEMENTED; REQUIRED SAFE REGRESSIONS PASSED
- **Platform main SHA at evidence cut:** `f1ec61c395feb52700de819b29e76b8cae869590`
- **Lab main SHA at evidence cut:** `93720e09e5a9d076abf2181130d6f9ec3e69607c`
- **Scope:** Privacy-policy fingerprint contract, Android APK URL validation, Firebase Emulator and media import ordering, PWA/DOM/CSS class consistency, and superseded workflow-run handling.

## 1. Root causes and corrective actions

### 1.1 Android APK download URL validation

The URL validator and regression set had gaps around malformed percent escapes, encoded path separators/backslashes, dot-segment traversal, and whitespace/control characters. Malformed decoding could throw instead of failing closed.

The validator now inspects the original URL path before URI normalization, rejects raw and encoded whitespace/control characters, rejects dot segments and encoded slash/backslash separators, rejects residual percent-encoding that could be decoded again downstream, and handles both `FormatException` and `ArgumentError` as a rejected URL. Exact-host allow-listing, HTTPS, no credentials, default-port-only, and APK-suffix requirements remain enforced.

Regression cases cover raw traversal, encoded and double-encoded slash/backslash/dot segments, malformed percent escapes, control characters, raw/encoded whitespace, disallowed hosts, and an allowed signed query containing slashes.

### 1.2 Privacy policy fingerprint

No live mismatch remained in the inspected source at the evidence cut. The Flutter privacy notice version and body SHA-256 match the backend constants. The Firestore persistence field, status response and Flutter acknowledgement gate use the same policy-hash contract.

No policy text or fingerprint was changed unnecessarily. The contract is protected by explicit tests and a Firestore Emulator integration test.

### 1.3 Media import and Firebase Emulator initialization

The media import contract is guarded so media helpers defer Firebase Admin Storage/Firestore access until use. Storage-backed integration tests configure `STORAGE_EMULATOR_HOST`, `FIREBASE_CONFIG`, and the isolated demo project before importing Firebase Admin or media services.

The media-plane module path is normalized to `x_mood_media_plane`. Emulator package scripts are checked for a single valid isolated demo project ID, explicit emulator service selection, the repository Firebase configuration, and absence of unsupported CLI directory flags. Repository-wide Functions test/script scans reject legacy or malformed demo project IDs.

### 1.4 DOM/CSS class names

The PWA install prompt, DOM class references and CSS selectors use matching single-token class names. The old whitespace-split identifiers were removed from the active web implementation. Platform and lab copies of the PWA source, Android URL policy and DOM/CSS contract scanner were synchronized.

A runtime-source contract test scans web, Functions source, scanner source and Android web assets where present. It validates class tokens and ensures DOM references resolve to declared CSS selectors. The scanner itself was corrected to avoid scanning its own test expressions and producing false positives.

### 1.5 Superseded workflow runs and duplicate notifications

The Flutter CI, platform domain regression and lab media/Emulator regression workflows now cancel superseded runs for the same main-branch concurrency group. Dependency-audit and Flutter lockfile validation runs also cancel superseded revisions. Duplicate path-filter entries were removed from the Flutter workflows.

Retired lab workflows remain manual-only read-only guards; they are not active push-triggered product workflows. Current focused regression workflows remain enabled.

## 2. Verification evidence

| Repository | Workflow run | Verified result |
|---|---:|---|
| Platform | [Flutter CI 46746261028](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46746261028) | Success: DOM/CSS contract, PWA install/icon contract, Flutter Analyze, Flutter tests including Android URL policy, and Flutter Web release build |
| Lab | [Lab Flutter Safe Regression 46746298170](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46746298170) | Success: DOM/CSS and PWA contracts, Flutter Analyze, Flutter unit/widget tests including the synchronized Android URL policy |
| Platform | [Domain regression 46745728728](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46745728728) | Success: 521 backend tests, privacy fingerprint/Firestore contract, media Emulator integration (39 tests), guest privacy integration (2 tests), retention and room regression |
| Platform | [Economy regression 46745728743](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46745728743) | Success: wallet, entitlement, featured-ad and store Emulator regression |
| Lab | [Media and Emulator regression 46746457949](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46746457949) | Success: 21 focused contract tests; media upload/import 39; direct-message deletion 14; media legal-hold 2; member-profile media 6; guest privacy Firestore 2; all passed |
| Platform | [Dependency Security Audit 46746575784](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46746575784) | Success |
| Platform | [Flutter lockfile validation 46746575766](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46746575766) | Success |

The platform domain run `46745728728` recorded the Flutter privacy body-hash test and Firestore policy-hash contract test as passing, with 521 tests passing and zero failures. The lab media run `46746457949` independently passed the matching Firestore contract and guest privacy Emulator integration.

## 3. Workflow failure reconciliation

Historical failures were traced to concrete test/contract defects, including malformed URL decoding, invalid test-scanner regular expressions, self-matching project-ID patterns, and a test variable self-reference. Those causes were corrected in source/tests; later runs above passed on newer main revisions. Earlier cancelled runs are superseded by newer main revisions and are not represented as test failures.

## 4. Safety boundaries

- No production deployment or live Firebase/Google Cloud resource mutation was performed.
- No billing or paid service was enabled.
- No production data or retention policy was changed.
- No iOS registration, Bundle ID or signing identity was changed.
- No 5,000-persona simulation or simulation-specific test suite was executed.
- Emulator integration tests used isolated `demo-` project IDs only.

## 5. Remaining scope

This report closes only the targeted contracts and regression paths listed above. It does not declare overall platform acceptance, device acceptance, release signing, production readiness, or completion of unrelated feature work. The exact current main SHAs are recorded at the top; all evidence is tied to the workflow-run SHAs shown in GitHub.
