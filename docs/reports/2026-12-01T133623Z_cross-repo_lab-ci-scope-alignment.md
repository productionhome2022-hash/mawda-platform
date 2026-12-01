# X Mood Platform and X Mood 5000 Simulation Lab — Lab CI Scope Alignment and Failure Closure

- **Report ID:** XMOOD-CROSS-REPO-LAB-CI-SCOPE-2026-12-01T133623Z
- **UTC timestamp:** 2026-12-01T13:36:23Z
- **Scope:** cross-repo
- **Status:** VERIFIED_WITH_LIMITATIONS
- **Authorized branch:** `main` in both repositories
- **Platform HEAD at audit close, before report commits:** `714f8619b5b012cb1324bc75ce8894ee1ef8c472`
- **Lab HEAD at audit close, before report commits:** `3264af64198c5091e60f7e0c812920ce5880fed1`
- **Main-only owner authorization SHA (both repositories):** `faf81c76ad5127adc30cd52ddd2efd4e54a844de`
- **Platform Super Owner Lock SHA:** `8b9113773052525d14cec903594e6b71bf39be95`
- **Lab Super Owner Lock SHA:** `8b74f2f1b2f7204bf70d125ff2d40c4e3fbc9c49`
- **Dual-repository reporting policy SHA (both repositories):** `604fbe164caaf366fcd39bdb5d1d9bb6f71ed68a`

## 1. Governance and repository baseline

The current owner authorization and both Super Owner Locks were read before changes. They authorize `main` only, identify `x-mood-platform` as the canonical product source and the lab as supporting verification/evidence, and continue to prohibit running or modifying the 5,000-persona engine, its tests, or its workflows.

GitHub branch inventory returned only `main` in each repository. Both branch objects reported `protected: true`; rulesets `28470721` and `28472976` were returned as active. The identical `DEPLOYMENT_APPROVAL_POLICY.md` in both repositories still states `protected=false`. This documentation mismatch remains tracked by the prior report [2026-12-01T130020Z branch-protection evidence gap](https://github.com/productionhome2022-hash/x-mood-platform/blob/main/docs/reports/2026-12-01T130020Z_cross-repo_governance-branch-protection-evidence-gap.md). No sovereign governance policy was edited.

Both repositories returned zero open pull requests and zero open issues. No branch was created, no merge was performed, and no protected or historical ref was rewritten.

## 2. Gmail and GitHub failure correlation

Gmail contained a new GitHub failure notification for the lab's `Flutter lockfile validation` run. The repository Actions API and job logs were then inspected directly; the email was not treated as the source of truth.

### Lab: Flutter lockfile validation

- Run: [46632110496](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46632110496)
- Branch / SHA: `main` / `39c947af15419ea41cf2fec49acd71cbf0b870d0`
- Job: `validate`, job ID `142589087494`
- Failed step: `Analyze Flutter sources` (step 5)
- Exact outcome: `flutter analyze` reported 14 issues and exited with code 1.

The analyzer log identifies missing mirrored application files, including:

- `lib/widgets/x_mood_sticker_widgets.dart`
- `lib/screens/x_mood_call_screen.dart`
- `lib/widgets/x_mood_app_downloads.dart`

It also reports unresolved methods/classes that depend on those files. Direct current-main content reads still return 404 for the three missing files. This is a repository-role/source-parity mismatch: the lab is not the canonical Flutter application tree, but two manual lab workflows still attempted full application analysis and tests.

### Lab: duplicate Functions validation failures

- [Dependency remediation candidate run 46637195610](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46637195610), SHA `0cc9df885fbd6f7bf7bd198960bd40447e6b222f`: TypeScript reported `TS2307` for the stale module path `./X-MOOD PLATFORM-media-plane`; subsequent emulator commands also returned `Too many arguments`.
- [Economy regression run 46637187565](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46637187565), SHA `b63124c1cc51508920d089d2a46e6ee967293b2b`: compilation failed on the same stale media-plane module import.

The lab's dependency-remediation candidate and economy workflows are already read-only retirement guards on current `main`; no lab Functions source or simulation code was changed.

### Platform: historical failures and current verification

- [Flutter CI run 46595044076](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46595044076), SHA `27213743014efcc6da5e3998158fa4b7add7b51b`, failed two Android download policy tests. Both tests expected host acceptance for invalid host strings containing spaces. Current `android_download_policy_test.dart` and `android_download_policy.dart` use DNS-safe exact hosts `x-mood-platform.example` and `downloads.x-mood-platform.example`.
- [Dependency audit run 46655285205](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46655285205) and [domain regression run 46655285306](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46655285306), both on `2cc19fac6d6cda8510b4cfdcce0b432745125f9a`, failed because the dependency compatibility test contained over-escaped regular expressions. The correction is present in commit `093667b60691dfc49e7c425e6ec199930ed43c7d`.
- [Dependency override candidate run 46595165609](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46595165609), SHA `36a8f3c6b06f12aa7bddd02fc1931cd83a769a24`, failed four unit tests: a stale media-plane test import, canonical terminology assertions, a README canonical-document link assertion, and the Flutter/backend privacy hash consistency assertion. The current platform backend test suite passes on the later verified revision. The candidate-specific gRPC override workflow itself has not been rerun on the latest main revision; that remains explicitly unverified.

## 3. Corrective changes made

Only the two redundant manual lab application-validation workflows were changed. Both now remain available as `workflow_dispatch` read-only guards and explain that canonical Flutter and backend/domain validation belongs to `x-mood-platform`.

| File | Change | Commit |
|---|---|---|
| `.github/workflows/flutter-ci.yml` in the lab | Replaced duplicate Flutter analysis, widget tests, and web build with a read-only retirement guard | [`fc822b5fc8ec509822307bdad4a39ed8398ce4d0`](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/commit/fc822b5fc8ec509822307bdad4a39ed8398ce4d0) |
| `.github/workflows/mawdda-domain-regression.yml` in the lab | Replaced duplicate backend/emulator and Flutter regression jobs with a read-only retirement guard | [`3264af64198c5091e60f7e0c812920ce5880fed1`](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/commit/3264af64198c5091e60f7e0c812920ce5880fed1) |

The changes preserve the workflow paths and do not delete files. They do not modify the 5,000-persona engine, any simulation test, or any simulation-specific workflow. The focused lab media-plane rename regression and dependency security audit remain the substantive lab verification workflows.

## 4. Current successful GitHub verification

All results below are observed GitHub Actions results, not locally claimed test executions.

| Repository | Workflow / run | SHA under test | Result |
|---|---|---|---|
| Platform | [Mawdda domain regression 46655389940](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46655389940) | `093667b60691dfc49e7c425e6ec199930ed43c7d` | Both backend emulator/unit and Flutter analysis/widget-test jobs passed; all listed steps passed |
| Platform | [Mawdda economy regression 46655389868](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46655389868) | `093667b60691dfc49e7c425e6ec199930ed43c7d` | Both complete backend unit and wallet/store/rules emulator jobs passed; all listed steps passed |
| Platform | [Dependency Security Audit 46655389952](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46655389952) | `093667b60691dfc49e7c425e6ec199930ed43c7d` | All audit, compatibility, gate, and artifact-upload steps passed |
| Lab | [Dependency Security Audit 46655444815](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46655444815) | `75c7713dc0677c03e34940283791897d010c6e2e` | All audit, compatibility, gate, and artifact-upload steps passed |

The platform HEAD after its documentation-only commits remains `714f8619b5b012cb1324bc75ce8894ee1ef8c472`. The lab HEAD after the two workflow commits is `3264af64198c5091e60f7e0c812920ce5880fed1`.

Post-change verification of the two lab guards consisted of reading both files back from GitHub and checking their blob SHAs and contents. No dispatch was made: both are manual-only guards, and no test execution is needed or appropriate for a retirement-only workflow change. No 5,000-persona or load test was run.

## 5. Artifact inspection and dependency security status

The latest platform and lab audit JSON artifacts were downloaded and inspected:

- Platform artifact ID `15491678631`, from run `46655389952`.
- Lab artifact ID `15491873284`, from run `46655444815`.

Both `npm-audit.json` files are byte-for-byte identical (SHA-256 `59b38952e99217deac61a1537d883dc014cebc5684e1ca2b85be080a86576748`) and report:

- Critical: 0
- High: 0
- Moderate: 20
- Low: 0

The corresponding non-breaking remediation preview artifacts were also inspected:

- Platform artifact ID `15491988398`.
- Lab artifact ID `15490882834`.

Both preview metadata files report `packageJsonChanged=false`, `packageLockChanged=true`, `npmAuditFixExit=1`, `previewAuditExit=1`, and `forceUsed=false`. The preview lockfiles are byte-for-byte identical (SHA-256 `0be52537a94dfe5298024a85be2a99786a875c95b998397a451d2af4fc45d162`). The preview still reports 20 moderate advisories. These are workflow-local preview artifacts only; no lockfile or manifest change from the preview was committed. No `--force` upgrade was used.

## 6. Workflow and safety review

The current workflow files were enumerated and read. Neither repository has an active `pull_request` trigger, a `contents: write` permission, or a production deploy command in the reviewed active workflows. The lab's remaining substantive automatic checks are the dependency security audit and focused media-plane rename regression; duplicate product validation workflows are now guards.

No deployment, merge, production Firebase/Firestore/Storage/Functions change, Google Cloud mutation, billing activation, live data deletion, retention-policy mutation, iOS identity/signing change, or secrets operation was performed. No 5,000-persona engine, simulation test, or simulation workflow was run or modified.

## 7. Remaining work and limitations

1. **Moderate dependency advisories:** 20 remain in both repositories. The non-breaking preview did not clear them; a forced or breaking dependency upgrade was not attempted. A package-by-package compatible remediation review remains open.
2. **Platform candidate override:** the historical candidate workflow failure is superseded by passing current baseline unit/emulator regressions, but the candidate-specific gRPC override workflow has not been rerun on the latest main SHA.
3. **Branch-protection documentation mismatch:** both current branch objects report `protected=true` and both main-only rulesets are active, while the mirrored deployment-approval policy still states `protected=false`. This remains tracked in the 13:00Z report and requires a Super Owner policy decision; this report does not amend sovereign governance.
4. **Lab source parity:** the lab remains intentionally incomplete as a product Flutter/Functions source mirror. Canonical product validation must continue on `x-mood-platform`; the lab should retain only isolated verification/evidence tooling.

No further owner decision is required for the two workflow retirements. The existing branch-protection policy reconciliation remains the outstanding governance decision.
