# Stage 02 Governance & Dependency Audit Report — Core Platform (`productionhome2022-hash/x-mood-platform`)
- **Repository:** `productionhome2022-hash/x-mood-platform`
- **Branch:** `main` | **Pre-Report HEAD:** `e8260fdb33dacdfce0f787564ca55b58f06d8f4d`
- **Generated (UTC):** `2026-12-02 05:40:49 UTC`
- **Governance Compliance:** `SUPER_OWNER_LOCK.md`, `DEPLOYMENT_APPROVAL_POLICY.md`, `DUAL_REPOSITORY_REPORTING_POLICY.md`, `OWNER_EXECUTION_AUTHORIZATION_2026-11-30.md`, and `MAWDDA_UNIFIED_PLATFORM_INTEGRATION_AND_PILOT_GOVERNING_DIRECTIVE_2026-11-30.md` enforced (`main` only, zero unapproved major breaking upgrades, zero live production changes, 5,000-persona simulation held pending explicit per-run authorization).

## 1. Stage 02 Baseline & Feature Matrix Verification
- **Feature Directories (`F01..F33`):** `33`
- **Manifests Verified:** `pubspec.yaml`, `functions/package.json`, `firebase.json` present (`package.json` at repo root absent as expected for Flutter/Firebase layout).

### 1.1 Workflows Inventory (`.github/workflows`)
```text
android-signed-release.yml.locked-super-owner-only
biometric-platform-smoke.yml.locked-super-owner-only
bootstrap-native-platforms.yml.locked-super-owner-only
dependency-remediation-candidate.yml
dependency-security-audit.yml
deploy-nonproduction-media-scanner.yml.locked-super-owner-only
economic-phase-verification.yml.locked-super-owner-only
economy-regression.yml
firebase-hosting-merge.yml.locked-super-owner-only
flutter-ci.yml
live-nonproduction-validation.yml.locked-super-owner-only
mawdda-domain-regression.yml
mawdda-test-center.yml.locked-super-owner-only
nonproduction-media-verification.yml.locked-super-owner-only
refresh-flutter-lock.yml
resolve-flutter-lock.yml
validate.yml.locked-super-owner-only
```

## 2. Functions Dependency Audit Findings & Non-Breaking Policy
- Direct `npm audit --omit=dev` inspection across `functions` identified `1` critical (`websocket-driver` transitive) and `10` moderate (`fast-xml-parser`, `gaxios` via `uuid` chain, and `firebase-admin`/`firebase-functions` transitive tree) advisories.
- Direct packages (`firebase-admin@13.10.0`, `firebase-functions@6.6.0`, `firebase@11.10.0`, `@firebase/rules-unit-testing@4.0.1`, `typescript@5.9.3`) are already at their `Wanted` versions within current semver ranges; forcing major semver jumps (`firebase-admin@14.5.1`, `firebase-functions@7.4.0`, `typescript@7.0.2`) without full compatibility validation risks breaking existing runtime/emulator contracts.

### 2.1 `npm outdated` Snapshot (`functions`)
```text
Package                       Current   Wanted  Latest  Location                                   Depended by
@firebase/rules-unit-testing    4.0.1    4.0.1   6.0.0  node_modules/@firebase/rules-unit-testing  functions
firebase                      11.10.0  11.10.0  13.4.0  node_modules/firebase                      functions
firebase-admin                13.10.0  13.10.0  14.5.1  node_modules/firebase-admin                functions
firebase-functions              6.6.0    6.6.0   7.4.0  node_modules/firebase-functions            functions
typescript                      5.9.3    5.9.3   7.0.2  node_modules/typescript                    functions
```

## 3. Next Stage Action (Stage 03)
- Run non-destructive build/type-check verification (`npm run build` / `tsc --noEmit`) and documentation/policy consistency checks on `main`, followed by dual-repository Stage 03 closeout reporting.
