# Cross-repository privacy, Android download, media and emulator repair

- **Report ID:** 2026-12-01T212131Z
- **Timestamp (UTC):** 2026-12-01 21:21:31Z
- **Scope:** cross-repo
- **Status:** TARGETED_REPAIRS_VERIFIED
- **Branch:** `main`
- **Platform HEAD:** `19034e6a13aa56038a00e044fdc5819b1c479382`
- **Lab HEAD:** `6565a3a9885bae9119d477436cb8f044976e9604`

## 1. Objectives and root causes

The Owner directed immediate code-level repair of the Flutter/Firestore privacy acknowledgement contract, Android APK download URL policy, media service import and Firebase Emulator setup, and whitespace-bearing CSS/JavaScript class identifiers across both repositories.

The focused review and regression work established these root causes:

1. The privacy acknowledgement path needed an explicit regression contract tying the Flutter policy hash, callable persistence/status fields, and Firestore acknowledgement record together. The current policy body/hash and backend constant were consistent; the repair added a test that prevents future drift across the write/read/gate contract. No production Firestore records were read or modified.
2. The Android download validator needed stricter fail-closed handling for path traversal, encoded separators/backslashes, malformed escapes, raw/encoded whitespace, non-APK paths, fragments, credentials, non-default ports, and malformed allow-list hostnames.
3. Media emulator tests had inconsistent/invalid demo project identifiers, and several Storage-backed integration tests configured emulator targets after importing Firebase Admin/media modules. The scanner callback also used an HTTP header name containing spaces, which is not a valid HTTP header token and caused authenticated scanner callbacks to be rejected.
4. The emulator backup/restore script spawned a bare `firebase` executable, relying on PATH behavior that is not guaranteed when the script is launched directly with Node.
5. The lab PWA retained whitespace-bearing `X-MOOD PLATFORM-install-*` class identifiers and stale icon references/assets, while the platform already had the canonical hyphenated identifiers and icon assets.

## 2. Repairs committed

### Privacy acknowledgement

- Kept the single canonical policy version/hash contract.
- Added backend regression assertions that the callable writes and returns `policyHash`, and that the Flutter gate submits and compares the same `x_moodPrivacyPolicyHash`.
- Ran the Firestore privacy acknowledgement integration test successfully in both repositories.
- The policy hash constant itself was not changed because the current Flutter body/hash and backend value were already aligned in source and the executed tests passed.

### Android APK download policy

- Restricted accepted URLs to HTTPS and exact, syntactically valid, owner-allow-listed DNS hostnames.
- Rejected user-info, fragments, non-default ports, whitespace, malformed hostnames, non-APK paths, raw and encoded traversal, encoded slash/backslash separators, malformed percent escapes, and query-only pseudo-paths.
- Preserved signed-download query parameters where the actual URL path is a valid APK path.
- Expanded the Dart unit tests for these cases and mirrored the exact policy/test sources to the lab.

### Media service and Firebase Emulator

- Normalized the scanner signature header to `x-x-mood-platform-scanner-signature` across the Functions handler, scanner gateway, integration fixture, and live probe.
- Standardized the media emulator test project ID to `demo-x-mood-platform-media`.
- Configured `STORAGE_EMULATOR_HOST`, `GCLOUD_PROJECT`, and `FIREBASE_CONFIG` before Firebase Admin/media imports in the affected Storage-backed integration suites.
- Kept the valid compiled media import path and added regression guards for import order and lazy Firebase Admin/Storage access.
- Standardized package emulator invocations on the repository-pinned Firebase CLI with `npx --no-install`.
- Changed the backup/restore smoke script to invoke the locally installed `firebase-tools` entrypoint through the active Node executable instead of assuming a global `firebase` command exists on PATH.
- Added a repository-wide test guard for malformed demo project IDs and emulator command configuration.

### CSS/JavaScript and PWA

- Replaced lab PWA install class identifiers containing spaces with canonical `x-mood-install-*` identifiers and aligned JavaScript references with the CSS selectors.
- Synchronized the manifest and service-worker icon references with `web/icons/x-mood-192.svg` and `web/icons/x-mood-512.svg`.
- Added the canonical icon assets and removed three unreferenced legacy icon assets from the lab.
- Added a cross-file DOM/CSS class contract test and wired it into the platform and lab Flutter regression workflows.

### Dependency security

- The platform dependency audit passed with zero dependency advisories after the validated Firebase SDK/transitive dependency remediation.
- The lab dependency candidate workflow installed and audited the candidate, ran its build/unit/emulator suites, and enforced zero candidate dependency advisories before committing the candidate to `main`.

## 3. Executed verification evidence

- **Platform domain regression:** [Actions run 46747156727](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46747156727) — SUCCESS on platform SHA `19034e6a13aa56038a00e044fdc5819b1c479382`. Backend unit tests, Flutter Analyze/tests, retention, emulator export/restore, media upload/import, direct-message deletion, media legal hold, member-profile media, privacy acknowledgement, room events, entitlement grants, specialized role capacity, store gifting, call lifecycle, and timed advertising/reward integration steps passed.
- **Lab media and emulator regression:** [Actions run 46747190592](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46747190592) — SUCCESS on lab SHA `6565a3a9885bae9119d477436cb8f044976e9604`. Functions compile, media/privacy/emulator contracts, media upload/import, retention, emulator export/restore, direct-message deletion, media legal hold, member-profile media, and privacy acknowledgement steps passed.
- **Platform Flutter CI:** [Actions run 46746261028](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46746261028) — SUCCESS; Analyze and Flutter widget/unit tests passed on the strict Android URL policy revision.
- **Platform PWA/CSS-JS contract:** [Actions run 46744733947](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46744733947) — SUCCESS; PWA install/icon contract and cross-file DOM/CSS class contract passed with Analyze, Flutter tests, and Web release build.
- **Lab Flutter safe regression:** [Actions run 46744882185](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46744882185) — SUCCESS; lab Flutter regression and PWA/CSS-JS contract passed.
- **Platform dependency audit:** [Actions run 46746575784](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46746575784) — SUCCESS; zero dependency advisories enforced.
- **Lab dependency security candidate:** [Actions run 46744216585](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46744216585) — SUCCESS; candidate audit, build, unit and emulator suites passed with zero candidate dependency advisories.

## 4. Remaining boundaries and unverified items

- No live Firestore acknowledgement documents were inspected or migrated. If pre-existing production records contain an older policy hash, their data migration remains unverified and was deliberately not attempted.
- No owner-approved production APK host or signed APK URL was invented or configured. URL tests use synthetic `.example` allow-list hosts.
- Physical-device Android download acceptance and real-device PWA installation/offline/browser acceptance remain outside these CI results.
- No production Firebase/Firestore/Storage/Functions resource was changed; no deployment, billing activation, signing identity change, or destructive operation occurred.
- The 5,000-persona simulation engine was not run.

## 5. Final disposition

The requested code-level privacy contract, Android URL validation, media scanner/import and Firebase Emulator corrections, and PWA CSS/JavaScript identifier repairs are committed on the authorized `main` branches and passed the cited focused regression suites. The remaining items above are explicitly unverified rather than represented as completed.
