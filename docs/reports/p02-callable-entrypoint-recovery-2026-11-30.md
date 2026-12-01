# X-MOOD PLATFORM 2026 — P02 Callable Entrypoint Recovery Report

- **Date:** 2026-11-30
- **Primary repository:** `productionhome2022-hash/x-mood-platform`
- **Authorized branch:** `codex/X-MOOD PLATFORM-full-platform-implementation`
- **Baseline head before recovery:** `29a931cfd89868ee4adfd3ee829d99bee98db31c`
- **Recovery commits:** `902251673581ff42596472087d68a2984fa4f7a2`, `a7f2b38b484bf24e8d6740228a354bfca357e8b1`
- **Status:** Source recovery committed; full validation remains **NOT VERIFIED**.

## 1. Root-cause evidence

The current Functions entrypoint had been reduced from a 14,212-line implementation to a short export-only file. The destructive reduction is present in commit `cbf05c8d0e5453a0887ce72044eef30765abc74a`; comparison against the last inspected full entrypoint snapshot showed approximately 14,123 deleted lines.

The resulting missing callable surface matched the observed emulator failures:

- `Validate X-MOOD PLATFORM`, run `46401943741`: media integration failures included unavailable `createMemberStory`, `listMemberStories`, `getDirectMessages`, `placeMediaLegalHold`, and `getRoomMessages`.
- `X-MOOD PLATFORM economy regression`, run `46398087321`: the Functions build and unit suite succeeded, while the wallet/store emulator job failed because callable exports such as `transferCoins` and store/wallet operations were undefined.
- `Economic phase verification`, run `46401943743`: Functions build and unit tests succeeded; the call-signaling emulator failed because Firebase Admin's default app was not initialized before the test imported the handler. A test initialization change exists in commit `29a931cfd89868ee4adfd3ee829d99bee98db31c`.

These are distinct integration failures; they must not be collapsed into a generic CI configuration problem.

## 2. Changes committed

### Commit `902251673581ff42596472087d68a2984fa4f7a2`

- Recovered the full callable implementation from the last inspected complete entrypoint snapshot.
- Reconciled the entrypoint with the current biometric, media, guest-session, retention, and shared-guard exports.
- Removed duplicate export blocks and the superseded inline biometric-cycle implementation.
- Confirmed by static symbol inspection that 251 exported symbols are present without duplicate export names, and that the 14 targeted wallet, store, messaging, room, story, media-hold, and Media Saver callable names are present.

### Commit `a7f2b38b484bf24e8d6740228a354bfca357e8b1`

- Added a compatibility adapter so the legacy entrypoint's UID-string call sites delegate to the shared authentication guard's auth-object contract.
- Static inspection found 107 call sites passing `request.auth?.uid`; the adapter preserves that contract while using the shared guard.

## 3. Validation status

The static checks above are source inspections only. They are **not** a TypeScript build, unit-test result, emulator acceptance, or deployment proof.

Post-change combined GitHub commit status returned no status checks for the recovery commits through the available GitHub interface. Therefore the following remain **NOT VERIFIED** on the recovery SHA:

1. Cloud Functions TypeScript build and complete unit suite.
2. Media callable authorization/audit integration.
3. Wallet/store atomicity and idempotency integration.
4. Call-signaling Firestore Emulator integration.
5. The remaining P02-A/B/C/D and F01–F33 cross-feature acceptance matrix.

The historical failures above remain historical evidence until the same tests are rerun against the recovery SHA. No test has been marked successful by this report.

## 4. Governance boundaries

- No merge to `main`.
- No deployment or production Firebase mutation.
- No Blaze/billing activation.
- No production data deletion or retention-policy activation.
- No iOS identity or Firebase registration changes.
- No 5,000-persona simulation, simulation-lab code, tests, or workflows were run or modified.
- Issue `#99` was closed as `not_planned` because it was an obsolete tracking record; closing it is not evidence that the underlying failures passed validation.

## 5. Remaining engineering work

1. Complete dependency and policy review of the recovered callable implementation against current domain modules and F01–F33 dossiers; do not treat historical source restoration alone as acceptance.
2. Run the permitted isolated build, unit, and emulator checks against one exact recovery SHA when an authorized execution path is available.
3. Fix any compile, contract, authorization, transaction, retention, or integration regressions revealed by those checks.
4. Update the feature matrix and acceptance evidence only from verified results.
5. Keep the phase open until the required end-to-end feature links and acceptance gates are evidenced.

## 6. Workflow failure review and CI dependency correction — 2026-11-30

### Historical job evidence reviewed

The three failed jobs were read from their GitHub Actions logs, not inferred from notification titles:

- Run `46401943741`, media integration job `141790671816`: 39 tests, 34 passed, 5 failed. All five failures were `Cannot read properties of undefined (reading 'run')` on callable handlers used by story publication, retention, legal-hold race, and room-message authorization tests. The parent Functions build/unit job succeeded; later focused integration steps and dependent jobs were skipped after this first failing step.
- Run `46398087321`, wallet/store emulator job `141777141387`: 14 tests, 0 passed, 14 failed. Each failed at the same missing-callable surface with the same undefined `.run` access. Its parent Functions build/unit job succeeded.
- Run `46401943743`, call-signaling job `141790483227`: the test process failed during module initialization because Firestore was requested before a default Firebase Admin app existed. The current test file now initializes Admin before importing/using Firestore; that change is present in commit `29a931cfd89868ee4adfd3ee829d99bee98db31c`.

These run IDs are historical and predate the entrypoint recovery commits. They are not proof that the recovered source still fails.

### Current source-level reconciliation

On the current canonical branch, static source inspection confirms the entrypoint is again approximately 14,237 lines and exposes the previously missing callable names, including story, direct/room message, legal-hold, wallet, store, owner reconciliation, and owner live-stream handlers. The current call-signaling test initializes Firebase Admin before Firestore access. All `npm run` script names referenced by the current `validate.yml` were found in `functions/package.json`.

These are source and workflow inspections only; no build, emulator test, or successful post-fix CI run is claimed.

### Workflow dependency defect and correction

In `.github/workflows/validate.yml`, the Flutter job previously depended on `server-focused-integration`. That made an unrelated media integration failure skip Flutter analysis/tests/web build, while the emulator job then skipped because it depended on Flutter. This hid independent validation evidence and amplified one failure into several skipped jobs.

Commit `f566eb1d5d8210260684f8a969e43eaea12a7eb7` makes the minimum CI graph correction on the canonical branch:

1. Flutter now depends on the Functions build/unit job, not on the independent server-focused integration job.
2. The eight server-focused integration test steps now continue after an earlier test failure, provided dependency installation succeeded, so one failing suite does not suppress the remaining diagnostic suites.
3. The comprehensive emulator job still depends on successful Functions and Flutter prerequisites; scanner validation remains gated behind the emulator matrix.

### Verification and remaining state

- Confirmed only one repository branch remains: `codex/X-MOOD PLATFORM-full-platform-implementation`.
- Confirmed the edited workflow has the expected dependency declarations and all eight server test steps have the continue-after-failure guard.
- The available GitHub connector exposes historical run jobs/logs and PR-triggered runs, but not a list of current push-triggered runs or a workflow-dispatch action. Therefore a fresh run on `f566eb1d5d8210260684f8a969e43eaea12a7eb7` could not be inspected from this session.
- YAML/Actions execution, the recovery build, the media/wallet/call emulators, Flutter, and scanner jobs remain **NOT VERIFIED** on the new SHA.
- No old failed run was rerun against its historical commit; doing so would not validate the recovered code.
- No production, Firebase production, billing, iOS identity, or 5,000-persona lab operation was performed.

## 7. Latest CI failures — 2026-11-30 11:38 UTC — root cause and correction

### Validate X-MOOD PLATFORM run `46409769363`

The run completed with:
- Cloud Functions compile/unit: **success**.
- Server-focused integration: **success**.
- Flutter analysis/tests/web build: **success**.
- Comprehensive backend emulator integration: **failure**.
- Scanner: skipped because its emulator prerequisite failed.

The two failed steps were:
1. `test:wallet-store-integration` — Node failed while importing `functions/lib/index.js`.
2. `test:call-signaling-integration` — the same failure while importing `functions/lib/index.js`.

Both logs show:
`FirebaseAppError: A Firebase app named "[DEFAULT]" already exists with a different configuration.`

Root cause: the integration tests initialize the Firebase Admin default app with the emulator's `GCLOUD_PROJECT` before importing the Functions entrypoint. The entrypoint then unconditionally called `initializeApp()` again, which attempted to create a second default app with different options. This is a shared process/module lifecycle defect affecting wallet/store and call-signaling tests, not two independent domain defects.

### Economic phase verification run `46409769405`

The single job passed `npm ci` and `npm test`, then failed only at the call-signaling emulator step with the same duplicate-default-app error. This confirms the same shared root cause across both workflows.

### Source correction committed

Commit `c3897aec8cd53cfdec205e6029072cd08ad1177a` changes `functions/src/index.ts` to import `getApps` and call `initializeApp()` only when no Admin app exists:

```ts
if (getApps().length === 0) {
  initializeApp();
}
```

This preserves normal Cloud Functions initialization when no app exists and reuses the emulator/test app when one has already been initialized. The existing wallet/store and call-signaling integration tests are the direct regression coverage for this contract.

**Post-fix build and emulator result:** NOT VERIFIED yet. The commit is on the canonical branch, but no completed workflow result for this exact SHA was visible through the available GitHub run/status interface at report time. Do not treat the fix as accepted until both failing integration steps pass on the same new SHA.

## 8. Dependency Security Audit — outstanding security gate

The latest available Dependency Security Audit evidence is run `46269352561` on commit `5730d35d704376b763c87116bc42b26050cea9a3`. Its uploaded `npm-audit.json` reports:

- Critical: 0
- High: 5
- Moderate: 21
- Low: 0

The high findings share the vulnerable `@grpc/grpc-js` 1.9.16 dependency (the report lists the related `@firebase/firestore`, `@firebase/firestore-compat`, `firebase`, and `@firebase/rules-unit-testing` dependency paths). The two directly named gRPC advisories are GHSA-m9gg-hp2v-232j and GHSA-f596-whhp-79r4; the first is high severity and the second low severity. The audit report's automatic fix suggestions for the Firebase packages include semver-major or downgrade recommendations, so blindly applying `npm audit fix --force` or copying those suggestions would risk breaking the current Firebase SDK/test matrix.

Current committed dependency versions were inspected: `firebase-admin 13.10.0`, `firebase-functions 6.6.0`, `firebase 11.10.0`, `@firebase/rules-unit-testing 4.0.1`, `firebase-tools 15.37.0`, and `@grpc/grpc-js 1.9.16`.

The audit gate remains **OPEN / BLOCKED pending a controlled dependency remediation**. It must be resolved by a verified lockfile update and the full Functions, emulator, rules, and platform test matrix—not by weakening the audit threshold, suppressing findings, or marking the workflow successful artificially.

## 9. Current exact state

- Latest source fix: `c3897aec8cd53cfdec205e6029072cd08ad1177a`.
- Canonical branch only: `codex/X-MOOD PLATFORM-full-platform-implementation`.
- Firebase Admin duplicate initialization: corrected in source, awaiting post-fix CI evidence.
- Dependency security audit: still blocked by 5 high and 21 moderate findings in the available audit evidence.
- No production Firebase, billing, deployment, main-branch merge, iOS identity, or 5,000-persona lab action was performed.

## 10. Consolidated latest-operations review — 2026-11-30 15:14 +03:00

### Current branch and revision

- The only branch returned by GitHub is `codex/X-MOOD PLATFORM-full-platform-implementation`.
- Current branch head at review time: `0aa3aebe9ab28620951e87d167cbed3953fca564` (documentation-only commit after source fix `c3897aec8cd53cfdec205e6029072cd08ad1177a`).
- Combined commit status query for the current head returned no status entries. This is not a successful CI result.
- The GitHub connector's workflow-run listing is limited to PR-triggered runs; it does not expose the latest push-triggered run list or workflow-dispatch. Gmail notifications were searched after 11:38 UTC; no newer workflow notification was returned. Thus no post-`c3897ae` CI run could be verified in this review.

### Latest completed Validate X-MOOD PLATFORM evidence available

Run `46409769363` (head `ecfb8bb`, completed 2026-11-30 11:38:31 UTC):

- Cloud Functions compile/unit: success.
- Server evidence/authorization/biometric integration: success.
- Flutter analysis/tests/web build: success.
- Comprehensive backend emulator integration: failure.
- ClamAV scanner job: skipped due to emulator prerequisite failure.

The emulator log confirms two failing steps:
- `test:wallet-store-integration`
- `test:call-signaling-integration`

Both failed during module load with `FirebaseAppError: A Firebase app named "[DEFAULT]" already exists with a different configuration`, at compiled `functions/lib/index.js:78`. The run predates source commit `c3897aec8cd53cfdec205e6029072cd08ad1177a`; it therefore does not test the idempotent `getApps()` guard now present on the branch. The fix is source-committed but remains unverified by a post-fix workflow.

### Older failed Functions unit run

Run `46396076621` (notification short SHA `8615169`, completed 2026-11-30 10:02:08 UTC):

- 501 tests: 499 passed, 1 failed, 1 skipped.
- The failure was in `p02-real-callable-handlers.test.js`: `cleanupDecidedBiometricEvidence` returned `app/no-app` instead of the expected explicit authentication/permission/validation error.
- This is historical evidence from an earlier source revision, before the later shared-auth guard and entrypoint recovery commits. It must not be represented as a current failure or as a post-fix pass. The current source still requires a fresh unit run to prove the regression is closed.

### Economic phase verification

Run `46409769405` (head `ecfb8bb`, completed 2026-11-30 11:30:04 UTC) passed `npm ci` and `npm test`, then failed the call-signaling emulator test with the same duplicate default-app configuration error. It also predates `c3897ae` and is not post-fix evidence.

### Dependency Security Audit

The only audit artifact available in this review is from run `46269352561` on SHA `5730d35` (2026-11-29 13:48 UTC). It reported 0 critical, 5 high, 21 moderate, 0 low. The enforcing step failed because high advisories remained. This evidence is stale relative to the current branch's lockfile; no audit run on the current lockfile was visible. Do not claim the current dependency tree is clean, and do not close this security gate.

### CI graph and scanner

The current `.github/workflows/validate.yml` separates Flutter from server-focused integration and makes the server-focused suites continue after earlier suite failures when dependency installation succeeds. However, the comprehensive emulator job still failed on the last observed run, so the scanner was skipped. The CI graph correction has not yet been validated by a successful complete run.

### Closure decision

The latest available evidence does **not** establish that all recent operations pass. The following remain open:
1. Post-`c3897ae` Functions build/unit and wallet/store + call-signaling emulator regression verification.
2. Full comprehensive backend emulator matrix.
3. ClamAV scanner job after its emulator prerequisite passes.
4. Current-lockfile dependency audit with zero critical/high findings.
5. A single-SHA green result for the required CI gates.

No historical failed run was retried as a substitute for testing the corrected source. No test was disabled, no audit threshold was weakened, and no production/Firebase/billing/main-branch/5,000-persona action was performed.


## 11. Post-recovery CI verification update — 2026-11-30

### Exact canonical revision

The branch head reviewed for this update is `9e5803cb3cf62c74107f0d89fddb2016aa5710c7` on `codex/X-MOOD PLATFORM-full-platform-implementation`.

### Completed workflow evidence on the same SHA

All three relevant workflow runs completed successfully on this exact SHA:

| Workflow | Run ID | Conclusion |
|---|---:|---|
| Validate X-MOOD PLATFORM | 46417030008 | success |
| Economic phase verification | 46417030012 | success |
| Push on canonical development branch | 46417030924 | success |

The Validate X-MOOD PLATFORM run contains five completed successful jobs:

- Cloud Functions compile and unit tests — success.
- Flutter analysis, tests and web build — success.
- Server evidence, authorization and biometric reward integration — success.
- Comprehensive backend emulator integration — success.
- Isolated ClamAV scanner gateway tests and image build — success.

This closes the specific post-`c3897ae` CI verification gap recorded above for this SHA, including the comprehensive emulator and scanner jobs. It is CI evidence only; it does not establish production deployment, live Firebase acceptance, physical-device acceptance, or launch authorization.

### Dependency audit remains open

The repository contains `.github/workflows/dependency-security-audit.yml`, configured to run on changes to the Functions package manifest/lockfile and by manual dispatch. The available audit evidence recorded in this report remains from the older SHA `5730d35d704376b763c87116bc42b26050cea9a3` and reported 5 high and 21 moderate findings. No current-lockfile audit result was verified during this update.

Therefore:
- Do not describe the current dependency tree as clean.
- Do not close the dependency-security gate.
- Do not use `npm audit fix --force`, suppress advisories, or weaken the workflow threshold.
- Obtain a fresh audit against the current lockfile, then remediate with compatible dependency updates and rerun the relevant Firebase/Functions test matrix.

### Release-readiness boundary

Green CI on `9e5803cb3cf62c74107f0d89fddb2016aa5710c7` is a verified engineering milestone, not approval for a user pilot. The current platform gap register and release checklist still contain non-CI gates, including independent Firebase Console configuration review, owner identity/MFA/bootstrap verification, real non-production account and device journey acceptance, complete UI/UX owner review, and other explicitly listed feature and operational acceptance items. These must be closed with evidence before a pilot decision.

No merge to `main`, production deployment, production Firebase mutation, billing activation, production data deletion, iOS identity change, or 5,000-persona simulation/lab operation was performed as part of this update.


## 12. Current-head verification update — 2026-11-30 13:06 UTC

### Exact branch head

- Branch: `codex/X-MOOD PLATFORM-full-platform-implementation`
- Exact SHA: `8a635e8ded012362a24aee6322938651b92f3072`
- Parent: `44998165d99d6d3d83c3dab92faa56c48a4953d0`

### Current-head workflow evidence

The following runs were fetched directly from GitHub Actions and all reference the exact SHA above:

| Workflow | Run ID | Result |
|---|---:|---|
| Validate X-MOOD PLATFORM | 46424310283 | success |
| Economic phase verification | 46424310361 | success |
| Push / CodeQL | 46424311110 | success |
| Dependency Security Audit | 46424310296 | failure |

The Validate X-MOOD PLATFORM run contains six successful jobs, including Functions compile/unit tests, Flutter analysis/tests/web build, server authorization/retention/economy integration, comprehensive backend emulator integration, and isolated scanner gateway tests/image build. The Economic phase verification Functions build/unit and call-signaling emulator job also succeeded.

These results close the previously documented post-recovery CI uncertainty for this exact SHA. They do not establish live Firebase Console configuration, production acceptance, physical-device acceptance, or release approval.

### Fresh dependency audit — current lockfile

Unlike the older audit evidence in sections 8–11, run `46424310296` audited the committed dependency tree at exact SHA `8a635e8ded012362a24aee6322938651b92f3072`. Its artifact `15379274412` was downloaded and the machine-readable `npm-audit.json` inspected.

| Severity | Findings |
|---|---:|
| Critical | 0 |
| High | 5 |
| Moderate | 21 |
| Low | 0 |
| Total | 26 |

The audit enforcement step failed, as intended, because five high-severity findings remain. The report identifies vulnerable `@grpc/grpc-js` (affected range through 1.13.5; advisories GHSA-m9gg-hp2v-232j and GHSA-f596-whhp-79r4) and transitive Firebase Firestore/compatibility paths. It also reports moderate findings in Firebase Admin/Functions/CLI dependency trees and related packages including OpenTelemetry, glob, minimatch, re2, uuid, and Google Cloud libraries.

The automated fix suggestions for core Firebase packages include major-version changes and/or downgrade recommendations. No blind `npm audit fix --force`, downgrade, advisory suppression, or audit-threshold weakening is authorized. The current dependency-security gate is therefore **OPEN**.

### Remediation constraint and next required proof

The available execution path in this session can inspect GitHub source, Actions logs and artifacts and commit reviewed text changes, but it does not provide a repository checkout or an npm environment in which to regenerate and validate `functions/package-lock.json`. A hand-edited lockfile would not be a safe dependency remediation. Do not modify the manifest/lockfile until a controlled npm resolution can be run and the resulting exact lockfile is tested.

Required next steps:
1. Resolve the vulnerable gRPC transitive dependency using a compatible, supported Firebase dependency matrix; inspect every proposed direct and transitive version change.
2. Regenerate the lockfile with npm 10 / Node 22 from the committed manifest; do not hand-edit lock metadata.
3. Run `npm ci`, `npm audit`, Functions build/unit tests, Firestore/Storage/Auth emulator suites, Flutter analysis/tests/build, and the full validation matrix on one exact SHA.
4. Require zero Critical and High findings before closing the security gate; record any remaining Moderate findings with explicit disposition rather than suppressing them.
5. Keep live Firebase, billing, deployment, `main`, iOS identity, and the 5,000-persona simulation lab outside this remediation.

### Current disposition

- Callable entrypoint recovery and the CI/emulator regression matrix: verified green on SHA `8a635e8`.
- Current dependency security audit: **failed; 5 High / 21 Moderate**.
- Production Firebase and owner/MFA/real-device/UI acceptance gates: not established by CI and remain subject to their separate evidence and authorization requirements.


## 12. Latest canonical-branch verification and dependency-security blocker — 2026-11-30 13:02 UTC

### Exact source revision

- Branch: `codex/X-MOOD PLATFORM-full-platform-implementation`
- SHA: `8a635e8ded012362a24aee6322938651b92f3072`
- Latest commit: `ci: expose npm audit exit code in security evidence summary`
- The audit and validation artifacts below both identify this exact SHA.

### Current CI evidence

- Validate X-MOOD PLATFORM run `46424310283`: **success**.
  - Cloud Functions compile and unit tests: success.
  - Server evidence, authorization and biometric reward integration: success.
  - Flutter analysis, tests and web build: success.
  - Comprehensive backend emulator integration: success.
  - Isolated ClamAV scanner gateway tests and image build: success.
- Economic phase verification run `46424310361`: **success**.
- Push/canonical-branch checks run `46424311110`: both analysis jobs succeeded.
- These results verify the listed CI jobs only. They do not close the F01–F33 product acceptance matrix, live provider configuration, physical-device acceptance, owner setup, or release gates.

### Fresh dependency audit on the current lockfile

Dependency Security Audit run `46424310296` checked SHA `8a635e8ded012362a24aee6322938651b92f3072` and completed with **failure** at the unchanged policy gate.

The uploaded artifact `functions-npm-audit-8a635e8ded012362a24aee6322938651b92f3072` reports:
- Critical: 0
- High: 5
- Moderate: 21
- Low: 0
- Total: 26

The five high-severity entries are the `@grpc/grpc-js` advisory chain and its affected Firebase SDK dependency paths, including `@firebase/firestore`, `@firebase/firestore-compat`, `@firebase/rules-unit-testing`, and `firebase`. The gRPC package is at or below the vulnerable `1.13.5` range; the two recorded advisories are GHSA-m9gg-hp2v-232j and GHSA-f596-whhp-79r4.

The moderate findings include affected transitive paths involving Google Cloud Firestore/Storage/PubSub, OpenTelemetry, archiver/zip-stream, glob/minimatch, RE2, gaxios/google-gax, retry-request, rimraf, teeny-request, and uuid. The audit's suggested direct-package fixes include major-version changes or downgrade suggestions (including Firebase SDK/tooling), so those suggestions are not safe to apply mechanically.

### Required remediation and verification

1. Inspect the full dependency paths and supported version constraints for the current Node 22 / Firebase Admin / Functions / client SDK / Emulator test matrix.
2. Select compatible patched versions or narrowly scoped overrides only where the parent package's declared ranges and runtime compatibility support them.
3. Regenerate `functions/package-lock.json` with npm against the reviewed manifest; never hand-edit lockfile resolution data.
4. Run `npm ci`, the Functions TypeScript build and unit suite, all affected Firestore/Storage/Auth emulator suites, and the full Validate X-MOOD PLATFORM workflow on one exact resulting SHA.
5. Require a fresh dependency audit with zero critical and zero high findings. Do not suppress advisories, lower the workflow threshold, or use `npm audit fix --force`.

**Current decision:** dependency-security gate remains **OPEN**. No dependency manifest or lockfile change is claimed in this update because this session has no local npm execution/regeneration path and the available GitHub integration cannot dispatch a controlled dependency-regeneration workflow. A speculative lockfile edit would be unsafe.

### Cross-phase status and protected boundaries

- The F01–F33 integration matrix remains **OPEN / NOT PILOT-READY**; its feature rows still require feature-specific UI/service/rules/end-to-end acceptance evidence. The green CI above is not a substitute for that matrix.
- Firebase Console/provider configuration, Storage bucket/IAM reconciliation, owner identity/MFA/bootstrap, and real non-production account/device journeys remain owner/operator acceptance gates.
- No production Firebase or Google Cloud resource was read or changed in this run; no production data, billing, signing identity, or retention worker was touched.
- No merge to `main`, deployment, or 5,000-persona simulation/lab operation was performed.


## 13. Experimental-launch blocker register — 2026-11-30 (follow-up review)

This section is a current release-gate register, not a declaration that the blockers have been fixed.

### P0 — Dependency security gate

- Current committed Functions manifest: Node 22; runtime `firebase-admin ^13.0.0`, `firebase-functions ^6.0.0`; tooling includes `firebase ^11.0.0`, `@firebase/rules-unit-testing ^4.0.1`, and `firebase-tools ^15.37.0`.
- The inspected lockfile/audit evidence identifies `@grpc/grpc-js 1.9.16` in the vulnerable Firebase Firestore dependency chain. The direct package ranges do not themselves pin a safe compatible transitive version.
- Current audit gate remains 5 High / 21 Moderate. The findings are in development/test/tooling/transitive dependency paths according to the committed audit reports, but they remain real dependency vulnerabilities and must not be described as zero-risk merely because production-only dependencies were previously clean.
- Required: controlled npm 10 / Node 22 resolution, reviewed Firebase/Emulator compatibility, regenerated lockfile, full relevant emulator matrix, and exact-SHA clean High/Critical audit. No speculative lockfile or package override was committed.

### P0 — Retention and deletion acceptance

The controlling source is `docs/policies/RETENTION_AND_DELETION_GOVERNING_POLICY_2026-11-28.md` (Policy ID `X-MOOD PLATFORM-RETENTION-DELETION-GOVERNING-POLICY-2026-11-28`, approved 2026-11-28), not older conflicting summaries.

- Temporary direct chat: first successful server-recorded message fixes the deadline at +4 hours; later messages never reset it. First sender chooses immutable mode; bilateral consent and separate policy notice are not required.
- Normal text: 7 days; important text: 30 days; chat/room media: 4 hours from server-recorded `mediaSentAt`.
- The current development branch contains temporary-chat worker/backfill and media lifecycle changes, but the operations document still requires exact-head CI/emulator proof, non-production bucket behavior, backup/PITR and soft-delete verification, legal-hold/retry/reconciliation tests, and monitoring/backlog recovery evidence.
- Keep all destructive production workers disabled. Do not change the approved policy or activate deletion in production under this task.

### P1 — Feature integration and user journeys

- F01–F33 remains OPEN. The current matrix marks F11–F33 as requiring feature-specific UI/service/rules/E2E/client acceptance; F01–F10 also have remaining full E2E, parity or full role/path matrix work.
- A green aggregate workflow does not demonstrate every feature's UI-to-callable-to-rules-to-data contract, nor prove that every visible control works.
- Required: map each feature to its concrete screens, callable/service, Firestore/Storage paths, authorization rule, failure states and automated E2E test; close each row only with exact-SHA evidence.

### P1 — Firebase, identity and operational setup

The release checklist still requires independent verification of production project/app identities, Auth providers/domains, Firestore/Storage/Functions configuration, bucket reconciliation and IAM, Hosting target, owner identity/MFA/recovery, App Check and abuse resistance. The connected GitHub interface does not expose Firebase Console or live cloud state. These cannot be certified from repository files alone; any production mutation remains prohibited without separate approval.

### P1 — Platform and product acceptance

- Physical Android device acceptance, signed release APK/AAB continuity and owner-keystore verification remain open. Debug build evidence is not release signing evidence.
- Web/PWA privacy, service-worker cache isolation, browser install/update/deep-link behavior, accessibility, responsive UI and full control inventory remain open.
- Registration policy, moderation/safety, age assurance, privacy/legal review, observability, backup and recovery drills remain open.
- Native iOS and full 5,000-persona load simulation are explicitly deferred by the current scope and are not to be silently reintroduced as pre-launch gates. Do not claim either has passed.

### Execution boundary and next safe action

This session can inspect and commit reviewed source/document changes on the authorized development branch. It does not provide a checked-out runtime with npm/Flutter/Firebase Emulator execution, nor live Firebase Console/GCS/IAM access. Therefore it cannot safely regenerate `functions/package-lock.json`, prove a dependency upgrade, execute exact-head emulator suites, certify live cloud configuration, or perform physical-device/signing acceptance. A guessed source or lockfile edit would risk damaging the integrated platform and would violate the required verify-before-change process.

No application code, dependency manifest, lockfile, Firebase resource, production setting, signing identity, or simulation-lab resource was changed in this follow-up. The documentation commits in this session record evidence and blockers only. The release candidate remains **NOT PILOT-READY** until the above applicable gates are evidenced and the owner separately authorizes any sovereign action.
