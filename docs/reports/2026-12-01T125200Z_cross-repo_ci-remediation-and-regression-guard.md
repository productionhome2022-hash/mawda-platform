# X Mood Platform and X Mood 5000 Simulation Lab — CI Remediation and Regression Guard

- Report ID: XMOOD-CROSS-REPO-CI-REMEDIATION-2026-12-01T125200Z
- UTC timestamp: 2026-12-01 12:52:00 UTC
- Scope: cross-repo
- Status: VERIFIED_WITH_LIMITATIONS
- Authorized branch: main in both repositories
- Platform HEAD at audit close: 9367f376dadb84cd73e0c014be9b8df17a96e35f
- Lab HEAD at audit close: ca96b63e44e6c1fa471d48fb4d5b8879cb6fa9b8
- Platform application-code baseline: 629c3704bbe57bc1368cad81b1cac98c37e42799
- Lab media-plane source baseline: 88505a48237d1b7ea328ab55f712eaf9516e85ac
- Lab emulator-project-ID correction: d25b6d8c931801df31deddb875d2f2582b8d3af2
- Main-only owner authorization SHA (both repositories): faf81c76ad5127adc30cd52ddd2efd4e54a844de
- Platform Super Owner Lock SHA: 8b9113773052525d14cec903594e6b71bf39be95
- Lab Super Owner Lock SHA: 8b74f2f1b2f7204bf70d125ff2d40c4e3fbc9c49
- Dual-repository reporting policy SHA (both repositories): 604fbe164caaf366fcd39bdb5d1d9bb6f71ed68a

## Executive summary

This cycle closed a real CI regression-prevention gap in both repositories. The same focused test now verifies that every Firebase Emulator project identifier embedded in the Functions npm scripts is lowercase and contains no whitespace. The test is executed by each repository's dependency-security audit workflow. Both workflows now trigger when the guard test changes, only enforce the advisory threshold after a successful audit-output step, and use the current v5 checkout/setup-node/artifact action references.

The lab audit initially failed because the first version of the new regular expression over-escaped the whitespace matcher. That failure was not concealed: the test was corrected, the audit guard was made conditional on successful audit output, and subsequent runs passed. A later action-version alignment also passed.

The platform's latest economy, domain, dependency-audit, and CodeQL checks passed. The lab's current dependency audit and the earlier focused media-plane contract regression passed. Historical lab workflows that duplicated canonical platform validation or analyzed the intentionally incomplete UI mirror are now read-only retirement guards; they were not re-run.

No 5,000-persona simulation, load test, production deployment, live Firebase/Google Cloud mutation, billing action, or destructive retention operation was performed.

## Repository and governance state

Both repositories currently expose only the main branch. GitHub reports main as protected in both repositories.

- Platform main-only ruleset: ID 28470721, active, rules creation/update/deletion on all refs except refs/heads/main.
- Lab main-only ruleset: ID 28472976, active, rules creation/update/deletion on all refs except refs/heads/main.
- No open Issues or Pull Requests were returned for either repository.
- The accessible branch objects report required_status_checks.enforcement_level as off, with empty contexts and checks arrays in both repositories. The active rulesets restrict non-main refs; they do not require CI success before main can be updated.
- No protection setting was changed in this cycle. Enabling required status checks is a governance decision reserved to the Super Owner.

The latest owner authorization and both Super Owner Lock charters were read before repository changes. All writes were made directly to main, consistent with the current main-only authorization.

## Root-cause analysis of observed failures

### Platform historical failures

The earlier runs on SHAs 04fd394 and 2721374 exposed a combination of issues:

1. Functions compilation and tests could not resolve the renamed media-plane module. The exact compiler message included: src/index.ts(8,40): error TS2307: Cannot find module './X-MOOD PLATFORM-media-plane' or its corresponding type declarations.
2. Firebase Emulator project identifiers containing uppercase text and spaces were passed as multiple CLI arguments. Emulator runs reported “Too many arguments”; the Storage Emulator also logged “Path segment cannot be empty” and storage/retry-limit-exceeded errors for the invalid demo bucket identifier.
3. Some tests still asserted obsolete administrative terminology after the approved rename.

These were superseded by the corrected media-plane source/test references and valid lowercase demo project identifiers. The platform's later full Flutter, economy, domain, and security-rule runs passed. The application source has not changed since code baseline 629c370; subsequent changes through current HEAD are governance, workflow, report, and focused regression-test changes.

Evidence:
- Failed Flutter CI: https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46595044076
- Failed economy regression: https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46595044052
- Failed domain regression: https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46595044066
- Later successful Flutter CI: https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46598767404
- Later successful economy regression: https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46598767541
- Later successful domain regression: https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46598767495

### Lab historical failures

The lab failures were investigated against their exact run SHA and job steps:

- Run 46632110496, Flutter lockfile validation on 39c947a: the committed lockfile verification step passed. Flutter analysis then failed because the supporting repository does not contain several mirrored application UI files, including x_mood_sticker_widgets.dart, x_mood_call_screen.dart, and x_mood_app_downloads.dart. The failure was an inappropriate full-app analysis in a supporting verification repository, not a lockfile failure. The duplicate lockfile validator is now a read-only retirement guard. The lab Flutter CI remains manual-only and was not run.
- Run 46637187565, economy regression on b63124c: Functions compilation failed on the stale media-plane import, and Firebase Emulator commands rejected project identifiers containing spaces.
- Run 46637195610, dependency override candidate on 0cc9df8: the same media-plane import failure recurred; the isolated candidate also retained one critical advisory and correctly failed its no-critical/no-high gate.
- Run 46637179711, dependency audit on 42251cd: npm audit found one critical and 21 moderate advisories. The cross-spawn 7.1.2 patch was subsequently committed and verified by later audits.
- The duplicate lab economy and dependency-candidate workflows are now read-only retirement guards because canonical economy/dependency validation belongs in the platform repository. The lab's active media-plane workflow is a focused Functions build/contract test and does not invoke the 5,000-persona engine.

The underlying source/configuration corrections already present on current main are:
- Media-plane source and test rename to x_mood_media_plane, with the Functions entrypoint updated.
- Firebase Emulator demo project IDs changed to valid lowercase hyphenated identifiers.

Evidence:
- Failed lab Flutter validator: https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46632110496
- Failed lab economy regression: https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46637187565
- Failed lab dependency candidate: https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46637195610
- Failed lab dependency audit: https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46637179711
- Focused media-plane regression, 6/6 tests: https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46638303475

## Changes made in this cycle

The following test and workflow files were changed in both repositories:

1. functions/test/dependency-security-compatibility.test.js
   - Preserves the existing assertion that cross-spawn is locked to 7.1.2.
   - Adds a static regression test that extracts every --project argument from Functions npm scripts and rejects uppercase characters, whitespace, and invalid identifier characters.
   - The exact same file content is present in both repositories; blob SHA: d21a27c5ee713d521f50b9258de3b360f00ef4c6.

2. .github/workflows/dependency-security-audit.yml
   - Adds the regression-test path to the push filter.
   - Executes the cross-spawn and emulator-project-ID assertions before npm audit.
   - Runs the no-critical/no-high enforcement step only when the audit-output step completed successfully, avoiding a secondary missing-file error when an earlier test fails.
   - Aligns checkout, setup-node, and upload-artifact actions to v5.
   - The exact same workflow content is present in both repositories; blob SHA: 0643121989170a8665a850608893c3bc305c1cd9.

Platform commits:
- Test guard: 67272a32de7ee636e8f87646c42563a396551419
- Audit workflow wiring and action alignment: b00a41d1312da4e5261509f27042e264e4570b94
- Final artifact-action alignment: 9367f376dadb84cd73e0c014be9b8df17a96e35f

Lab commits:
- Initial test guard: ba20064e3ad9f3570340176e607d1fda4c873196
- Workflow path and test wiring: be427037d2b37ba37ef3095f0eed8a2389ffb579
- Corrected whitespace matcher: 6735c1c67f49fe932e03b2d7d0d09a25a5e5d73d
- Audit guard condition: 4ad16f09f3f34db9390aca6d14befe9273baac71
- Action-version alignment: ca96b63e44e6c1fa471d48fb4d5b8879cb6fa9b8

No production runtime code was changed in the platform repository in this cycle. The lab's 5,000-persona engine, its tests, and its workflows were not modified.

## Validation actually executed

### Platform

- https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46649859740 — economy regression passed. Backend unit suite: 507 tests, 506 passed, zero failed, one skipped. Firestore/Storage security-rule regression: 9/9 passed.
- https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46649859781 — domain regression passed. Flutter analysis and 32 widget/unit tests passed; backend emulator regression jobs completed successfully.
- https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46650039988 — current-HEAD dependency audit passed; both new static subtests passed; zero critical and zero high advisories, 20 moderate advisories.
- https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46650039245 — current-HEAD CodeQL JavaScript/TypeScript and GitHub Actions analyses passed.
- https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46598767404 — Flutter analyze, 32 tests, and Web release build passed on unchanged application-code baseline 629c370.

### Lab

- https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46649138960 — current-HEAD dependency audit passed. Both static subtests passed; zero critical and zero high advisories, 21 moderate advisories. Audit and remediation-preview artifacts were uploaded.
- https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46648720092 — both static subtests and the audit gate passed before the final action-version alignment.
- https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46638303475 — focused media-plane Functions build and 6/6 contract tests passed on the source revision preceding the package-script-only emulator-ID correction.

The first newly added lab test run, https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46648512934, failed because the initial JavaScript regular expression was over-escaped and therefore found no project IDs. The audit-enforcement step also ran with always() after the test failure and then reported a missing npm-audit.json file. The matcher was corrected, the enforcement condition was changed to require a successful audit-output step, and subsequent runs 46648684128, 46648720092, and 46649138960 passed. This transient failure was caused by the initial guard implementation in this cycle and is recorded here rather than omitted.

## Dependency and artifact findings

The current package.json and package-lock.json blobs are identical between the two repositories:
- package.json blob SHA: cec24d78fc85af36ba29d46fc27adf3dbbbda471
- package-lock.json blob SHA: 2e250ace73f2ab781e67d3a4298122c3aa3e848d

Separate npm audit invocations returned 20 moderate findings on the latest platform run and 21 moderate findings on the latest lab run. Both returned zero critical and zero high. Because the manifests and lockfiles are identical, the one-finding difference between audit snapshots remains unexplained and should be reconciled with a synchronized audit run.

The lab remediation-preview artifact records packageJsonChanged=false, packageLockChanged=true, forceUsed=false, and previewAuditExit=1; the preview still retained 20 moderate advisories. It was not applied to the repository because its exact lockfile delta was not accepted as a complete remediation and still requires compatibility validation. No major Firebase dependency upgrade or force fix was applied.

The latest audit logs still show dependency/runtime deprecation warnings, including punycode, url.parse, uuid 9, glob 10, and the Node 20 runtime deprecation warning emitted by upload-artifact v5. These warnings were not suppressed. Checkout and setup-node were aligned to v5; the upload-artifact runtime warning remains.

Artifacts:
- Platform npm audit: artifact 15489102729; digest sha256:c6f61d52c928911f2e67e1a0259e015287878ec7960830379e3894cb45e5cf36
- Platform remediation preview: artifact 15489162512; digest sha256:83c5da70818a53ede8b179e14d4f9896b97a66d1c25c1408e712f7801858b17d
- Lab npm audit: artifact 15488897080; digest sha256:691142062c018e31f3c0856c6fd28ff64379489d138f4303fec6a0c76763a686
- Lab remediation preview: artifact 15489166592; digest sha256:18de29a92fc5d3ba9186bb15a0cf64eb8cc3ed2b4b8bae6ae5212b14671ae5bb

## Remaining work and Super Owner decisions

1. Main has no required CI status checks in either repository. Both main branch objects are protected, but required_status_checks is off and the active rulesets only block non-main refs. Decision required: whether to add the platform Flutter CI, economy regression, domain regression, dependency audit, and CodeQL checks as required checks for main in both repositories.
2. Moderate dependency advisories remain. Several proposed fixes require major Firebase Admin, Firebase Functions, or Firebase CLI changes. A compatibility plan and owner approval are needed before any major dependency change.
3. The npm audit count discrepancy (20 versus 21 moderate) should be reconciled with synchronized audit snapshots.
4. The lab Flutter CI and full domain workflow remain manual-only. They were not run because the lab is a supporting verification repository with an intentionally incomplete UI mirror. The focused media-plane and dependency-security checks are the current automatic lab validations.
5. The upload-artifact v5 Node 20 runtime deprecation warning and remaining npm package deprecation warnings need a compatible upstream action/dependency update.
6. Gmail contains GitHub password-reset confirmations at 2026-12-01 04:56:01 UTC and 04:58:34 UTC. No later GitHub mail was returned by the last-hour search. Gmail cannot establish who initiated those resets; the account owner must verify the GitHub Security Log if the events were not authorized.

## Safety and scope confirmation

- No 5,000-persona simulation engine, simulation test, or load test was run or modified.
- No production deployment or release was started.
- No production Firebase, Firestore, Storage, Cloud Functions, Google Cloud, billing, or live member data was changed.
- No destructive retention/deletion worker or live retention policy was changed.
- No iOS identity, Bundle ID, signing identity, key, secret, or access token was changed or uploaded.
- No branch was created, no pull request was opened, and no merge was performed.
- All report content is intended to be mirrored byte-for-byte in docs/reports in both repositories; repository documentation is complete only after both copies and both indexes are read back and compared.
