# X Mood Platform and X Mood 5000 Simulation Lab — Deterministic Dependency Audit Repair

- Report ID: XMOOD-CROSS-REPO-DEPENDENCY-AUDIT-DETERMINISM-2026-12-01T132300Z
- UTC timestamp: 2026-12-01 13:23:00 UTC
- Scope: cross-repo
- Status: VERIFIED_WITH_LIMITATIONS
- Authorized branch: main in both repositories
- Platform HEAD at audit close, before report commits: 093667b60691dfc49e7c425e6ec199930ed43c7d
- Lab HEAD at audit close, before report commits: 75c7713dc0677c03e34940283791897d010c6e2e
- Main-only owner authorization SHA (both repositories): faf81c76ad5127adc30cd52ddd2efd4e54a844de
- Platform Super Owner Lock SHA: 8b9113773052525d14cec903594e6b71bf39be95
- Lab Super Owner Lock SHA: 8b74f2f1b2f7204bf70d125ff2d40c4e3fbc9c49
- Dual-repository reporting policy SHA (both repositories): 604fbe164caaf366fcd39bdb5d1d9bb6f71ed68a
- Dependency audit workflow blob SHA (both repositories): 8b57a2e562d4b53f3aca3a753fb62f506f98bca2
- Dependency compatibility test blob SHA (both repositories): 29cb080d32e5077d10f16ae4620b52dcd0054ad5

## Executive summary

A duplicate audit execution path made the dependency count evidence ambiguous. The audit workflow ran `npm ci` with npm's default install-time audit and then ran a separate explicit `npm audit --json`. The human-readable install-time summary and the machine-readable JSON artifact did not always report the same snapshot. The 12:52 report's platform count was taken from the install-time console summary, while the archived `npm-audit.json` for that same run contained 21 moderate findings. The corresponding lab JSON artifact also contained 21. This was an evidence-selection/reporting discrepancy, not proof that the two repository lockfiles differed.

The safe correction is now committed in both repositories: `npm ci --no-audit` suppresses only the redundant install-time audit, while the explicit JSON audit and the existing zero-critical/zero-high enforcement remain unchanged. A regression test now verifies both the no-audit install command and the explicit machine-readable audit command.

The first platform test-file commit contained over-escaped regular expressions. That transient error caused the existing emulator-project-ID test and the new audit-workflow test to fail on the first attempt. The exact failed runs are retained below; the test source was corrected in the next platform commit. The corrected platform and lab revisions now pass their dependency audit workflows, and the platform economy, domain, Flutter, and CodeQL checks also pass.

The latest synchronized machine-readable audit artifacts now show 20 moderate, zero high, and zero critical findings in each repository. No dependency manifest or committed lockfile was changed. The non-breaking remediation previews still report 20 moderate findings and were not applied.

## Root-cause analysis

### Duplicate audit snapshot

Before this repair, the audit workflow performed:

1. `npm ci`, which implicitly performs an npm audit unless disabled.
2. `npm audit --json > npm-audit.json`, which is the authoritative machine-readable audit used by the explicit severity gate.
3. A separate non-breaking lockfile-only remediation preview and preview audit.

The install-time human-readable summary could differ from the later JSON artifact because these are separate registry advisory snapshots. The previous report mixed those outputs when comparing the repositories. Re-reading the original machine-readable artifacts from runs 46650039988 (platform) and 46649138960 (lab) showed 21 moderate findings in each, not 20 versus 21.

The current synchronized explicit audit artifacts from runs 46655389952 and 46655444815 both show 20 moderate findings. The manifests and committed lockfiles were not changed by this repair, so the observed one-count reduction is attributed to the current npm advisory snapshot, not to an applied dependency remediation.

### Transient test-authoring error

Platform commit 2cc19fac6d6cda8510b4cfdcce0b432745125f9a initially wrote the new static regression with double-escaped regular-expression tokens. That caused:
- Run 46655285205, Dependency Security Audit: the existing emulator project-ID assertion and the new audit-workflow assertion failed.
- Run 46655285306, Mawdda domain regression: the same two static tests failed in the backend unit suite; the Flutter job itself passed.

The exact assertion was `Expected emulator project IDs in npm scripts`. The regular expressions were corrected to use single regex escapes in commit 093667b60691dfc49e7c425e6ec199930ed43c7d. The lab received the corrected identical test in commit 75c7713dc0677c03e34940283791897d010c6e2e. No retry was made against the obsolete failed SHA; validation was performed on the corrected commits.

## Changes made

Both repositories received identical changes:

1. `.github/workflows/dependency-security-audit.yml`
   - Changed the locked dependency installation from `npm ci` to `npm ci --no-audit`.
   - Preserved the explicit `npm audit --json` step.
   - Preserved the existing zero-critical/zero-high enforcement.
   - Preserved the non-breaking preview as a separate, non-committing artifact-generation step.
   - No permissions were expanded.

2. `functions/test/dependency-security-compatibility.test.js`
   - Preserved the cross-spawn 7.1.2 lockfile assertion.
   - Preserved the Firebase Emulator project-ID validation.
   - Added a regression test requiring `npm ci --no-audit` and the explicit `npm audit --json > npm-audit.json` command.

Final platform commit:
- Corrected audit workflow and regression test: 093667b60691dfc49e7c425e6ec199930ed43c7d

Final lab commit:
- Mirrored audit workflow and regression test: 75c7713dc0677c03e34940283791897d010c6e2e

The initial platform attempt is retained as historical evidence:
- 2cc19fac6d6cda8510b4cfdcce0b432745125f9a — transient test-regex failure, superseded by the corrected commit above.

The workflow and test blobs are byte-identical across the two repositories. No `package.json`, `package-lock.json`, Cloud Functions runtime source, Flutter source, production configuration, or live resource was changed.

## Validation actually executed

### X Mood Platform

- Dependency audit: https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46655389952
  - SHA: 093667b60691dfc49e7c425e6ec199930ed43c7d
  - All three static compatibility tests passed.
  - Explicit audit: 0 critical, 0 high, 20 moderate.
  - The `npm ci --no-audit` step completed successfully; the explicit JSON audit and severity gate completed successfully.
  - Audit artifact 15491678631; digest sha256:defc6d5653fbf22af52b3eb0ae4e321342eccffe5bd2255d7d751fa567d6b084.

- Economy regression: https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46655389868
  - SHA: 093667b60691dfc49e7c425e6ec199930ed43c7d
  - Backend unit suite: 508 tests, 507 passed, 0 failed, 1 skipped.
  - Wallet, entitlement, featured-ad, store, and emulator regression jobs completed successfully.
  - Firestore and Storage security-rule tests: 9/9 passed.

- Domain regression: https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46655389940
  - SHA: 093667b60691dfc49e7c425e6ec199930ed43c7d
  - Backend domain regression jobs completed successfully.
  - Flutter analysis: no issues found.
  - Flutter widget/unit tests: 32 passed.

- CodeQL: https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46655388633
  - SHA: 093667b60691dfc49e7c425e6ec199930ed43c7d
  - JavaScript/TypeScript analysis passed.
  - GitHub Actions analysis passed.

- Full Flutter/Web baseline: https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46598767404
  - Flutter analysis, tests, and Web release build passed on the previously established unchanged application-code baseline.
  - This build was not repeated in this cycle because no Flutter application source, Flutter dependency manifest, or Flutter lockfile changed.

- Preview artifact 15491988398; digest sha256:35b4e85cabe4705941647c1b804a5fa825e5b6f7b73b28e893d10df6aaa33845.
  - packageJsonChanged=false
  - packageLockChanged=true in the isolated preview only
  - forceUsed=false
  - npmAuditFixExit=1 and previewAuditExit=1
  - Preview audit: 20 moderate findings.

### X Mood 5000 Simulation Lab

- Dependency audit: https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46655444815
  - SHA: 75c7713dc0677c03e34940283791897d010c6e2e
  - All three static compatibility tests passed.
  - Explicit audit: 0 critical, 0 high, 20 moderate.
  - The `npm ci --no-audit` step completed successfully; the explicit JSON audit and severity gate completed successfully.
  - Audit artifact 15491873284; digest sha256:0bdaafc0fc82159180c29ce254ef71fe80084bdfcd3a138f34f9473161e543da.

- Preview artifact 15490882834; digest sha256:f60058e756dc69f0fb583b73e6b1ac9fbe415fcdb9e5ca1bf66326c0d84361cc.
  - packageJsonChanged=false
  - packageLockChanged=true in the isolated preview only
  - forceUsed=false
  - npmAuditFixExit=1 and previewAuditExit=1
  - Preview audit: 20 moderate findings.

The lab change is limited to its permitted supporting dependency-audit tooling. The 5,000-persona engine, its tests, and its workflows were not run or modified. The lab Flutter/domain workflows remain manual-only; no incomplete UI mirror was analyzed.

## Dependency and security disposition

- Current synchronized audit result: 20 moderate, 0 high, 0 critical in each repository.
- The preview still reports 20 moderate findings in each repository.
- The preview changed only its isolated copy of package-lock.json; it did not change package.json, and it was not committed.
- No `npm audit fix --force`, major Firebase upgrade, dependency downgrade, or security-threshold relaxation was used.
- Existing npm/runtime deprecation warnings remain visible; they were not suppressed.

The moderate findings remain unresolved. Some suggested remediation paths require major Firebase Admin, Firebase Functions, or Firebase CLI upgrades. Those require a separate compatibility plan and owner approval before changing the committed dependency tree.

## Repository and governance state

- Both repositories expose only the authorized `main` branch.
- GitHub reports `protected=true` for both main branches.
- The accessible branch protection objects still report required status-check enforcement as off, with empty contexts and checks arrays.
- No open Pull Requests or Issues were returned.
- The latest `DEPLOYMENT_APPROVAL_POLICY.md` in both repositories still states `protected=false`, which conflicts with the current GitHub API evidence. This is the previously recorded governance discrepancy in report 2026-12-01T130020Z; it was not changed because governance-policy amendments are reserved to the Super Owner.
- The existing Super Owner decision remains open: correct the stale protection statement and decide whether Flutter CI, economy regression, domain regression, dependency audit, and CodeQL must be required checks for main.

## Remaining work and decisions

1. Twenty moderate npm advisories remain. The current non-breaking preview does not reduce the count. A tested dependency compatibility plan is required; do not force major upgrades.
2. The branch-protection policy discrepancy and required-check decision remain reserved to the Super Owner.
3. The full Flutter/Web release build was not repeated on the audit-repair commits because no Flutter application files or dependencies changed; the latest previously recorded full Web build passed.
4. No 5,000-persona simulation, simulation test, or load test was run.
5. No production deployment, production Firebase/Google Cloud mutation, billing action, destructive retention operation, iOS identity/signing change, or secret operation was performed.

No new owner decision is required to close this CI repair. The previously recorded governance and dependency-upgrade decisions remain open.

## Safety confirmation

- No branch was created.
- No pull request was opened and no merge was performed.
- No deployment or production publication was started.
- No production Firebase, Firestore, Storage, Cloud Functions, Google Cloud, billing, or live member data was changed.
- No simulation engine, simulation test, or simulation workflow was run or modified.
- No secret, signing key, iOS identity, Bundle ID, or access token was changed or uploaded.
