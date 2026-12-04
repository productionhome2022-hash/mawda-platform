# X-MOOD PLATFORM — Workflow Reliability Review and Duplicate-Execution Reduction — 2026-12-01

- **Report ID:** XMOOD-WORKFLOW-RELIABILITY-REVIEW-2026-12-01-01
- **Status:** IMPLEMENTED_AND_VERIFIED_FOR_CHANGED_WORKFLOWS
- **Scope:** active GitHub Actions definitions in the platform repository and supporting lab
- **Branch:** main

## 1. Platform workflow overlap identified

Static inspection of the active platform workflows identified overlapping push triggers and repeated Flutter/backend checks:

- `flutter-ci.yml` runs Flutter dependency validation, analysis, unit/widget tests, and Web release build for Flutter source, test, asset, web, and pubspec changes.
- `mawdda-domain-regression.yml` also ran Flutter analysis/tests and backend domain tests for overlapping `lib/**`, `test/**`, and `pubspec*` changes.
- `refresh-flutter-lock.yml` repeated Flutter analysis, tests, and Web build on pubspec/lock changes even though `flutter-ci.yml` already covered those same changes.
- `economy-regression.yml` repeated the full backend unit suite and several integration suites already run by `mawdda-domain-regression.yml`.

This caused unnecessary duplicate work and increased the number of Actions notifications without adding equivalent new coverage.

## 2. Changes implemented

### A. Separate Flutter-only changes from backend domain regression

File: `.github/workflows/mawdda-domain-regression.yml`

- Removed `lib/**`, `test/**`, `pubspec.yaml`, and `pubspec.lock` from its push path filter.
- Kept `functions/**` and the Workflow file itself.
- Kept the Flutter regression job for backend-domain changes, preserving cross-layer verification.
- Flutter-only changes continue to trigger `flutter-ci.yml`, which retains analysis, tests, and Web release build.

Commit: `fbadc5e6f94e9d47802de69578de684d1cf4ca8a`

### B. Remove duplicated economy checks while preserving unique coverage

File: `.github/workflows/economy-regression.yml`

- Removed the duplicate `economy-unit` job because the domain regression workflow runs the full backend unit suite for Functions changes.
- Removed overlapping owner-entitlement, store-gifting, engagement-reward, and call-lifecycle integration steps because the domain regression workflow already runs those suites.
- Removed the economy UI screen from this backend workflow's path filter; Flutter CI covers UI changes.
- Preserved economy-specific wallet/store atomicity, featured-ad finance, room-rental, email renewal, owner audit export, and Firestore/Storage rules tests.

Commits:
- Initial duplicate-job removal: `9b6b5e1e9d567cf6155203a219188d826fed689b`
- Final overlap/path cleanup: `10a463ed3b8a566f7f33183ecf777bdd57846849`

### C. Keep Flutter lockfile validation focused

File: `.github/workflows/refresh-flutter-lock.yml`

- Kept the main-only lockfile validation and artifact upload.
- Removed duplicate Flutter analysis, unit/widget tests, and Web release build.
- Those full checks remain in `flutter-ci.yml`, which triggers for the same pubspec/lock changes.

Commit: `faa2b5c464bb005df588bab63829b6382b28622e`

## 3. Verification evidence

| Workflow | Run | SHA | Result |
|---|---:|---|---|
| Mawdda domain regression | [46703601476](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46703601476) | `fbadc5e6f94e9d47802de69578de684d1cf4ca8a` | SUCCESS |
| Flutter lockfile validation | [46703624705](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46703624705) | `faa2b5c464bb005df588bab63829b6382b28622e` | SUCCESS |
| Mawdda economy regression | [46703697160](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46703697160) | `10a463ed3b8a566f7f33183ecf777bdd57846849` | SUCCESS |

The domain regression success included:
- Backend dependency installation and full unit suite.
- Retention, room-event reservation/cancellation, owner entitlement/replay, specialized-role capacity, store gifting, call lifecycle, and engagement/reward integration suites.
- Flutter dependency installation, Dart analysis, and Flutter widget/unit tests.

The lockfile validation success included Flutter installation, `flutter pub get --enforce-lockfile`, and lockfile artifact upload. The removed full Flutter checks remain covered by Flutter CI.

The final economy regression success included dependency installation, Functions build, wallet/store atomicity, featured-ad finance, room rental, email renewal, owner audit export, and Firestore/Storage rules regressions. All steps completed successfully.

An intermediate economy run on SHA `9b6b5e1e9d567cf6155203a219188d826fed689b` was cancelled when the next workflow edit arrived; it was superseded by the successful run on `10a463ed3b8a566f7f33183ecf777bdd57846849`. The cancellation is not classified as a test failure.

## 4. Lab workflow state reviewed

The lab currently has three active safe workflows:
- `dependency-security-audit.yml`
- `lab-flutter-safe-regression.yml` (explicitly no simulation)
- `lab-media-plane-rename-regression.yml`

The remaining lab workflow files reviewed are manual-only read-only retirement guards. They do not execute or modify the 5,000-persona engine, simulation-specific tests, repository refs, or live resources.

No lab Workflow or simulation code was changed in this review. No 5,000-persona simulation or simulation-specific test suite was run.

## 5. Boundaries and remaining checks

- The changes reduce duplicate execution; they do not weaken the remaining test suites or acceptance gates.
- The active platform Workflows were statically reviewed for triggers, least-privilege read permissions, jobs, conditions, and test scope.
- GitHub executed the three changed workflows successfully, which also confirms those changed YAML definitions were accepted by Actions.
- This is not a full actionlint validation of every locked or inactive workflow file.
- No production deployment, live Firebase mutation, billing change, live retention/deletion operation, or iOS identity/signing change was performed.
