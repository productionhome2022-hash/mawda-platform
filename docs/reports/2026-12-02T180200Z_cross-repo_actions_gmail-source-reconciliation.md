# Cross-repository Actions, Gmail, and source-verification reconciliation

- **Report ID:** XMOOD-2026-12-02T180200Z-CROSS-REPO-ACTIONS-GMAIL-SOURCE-RECONCILIATION
- **UTC timestamp:** 2026-12-02T18:02:00Z
- **Scope:** cross-repo
- **Status:** evidence-reconciled; no active workflow failure remains on the latest verified source baselines; one stale platform audit-status statement is identified
- **Title:** Reconcile the latest 50 Actions runs per repository, 50 GitHub notification threads, and current source-validation evidence

## 1. Governing authority and repository baseline

- **Canonical platform:** `productionhome2022-hash/x-mood-platform`
  - Authorized branch: `main`
  - Current main HEAD: `98a23c4801cf5fc98f9de3249cf9098696c50c5b`
  - Latest source-code baseline before documentation-only commits: `bbf90243b00680e13c2c6ee7c3f04813a313f934`
- **Supporting lab:** `productionhome2022-hash/x-mood-5000-simulation-lab`
  - Authorized branch: `main`
  - Current main HEAD: `7e972673a16bcea13fcd14b19b5052f0dc19ade2`
  - Latest source-code baseline: `533f5a642f80b893ab878b7d664834044f5f2c26`
- The current Super Owner Lock Charter was read in both repositories; its controlling blob is `36257be6923e0d35553fe8e0719860d711062ad1`.
- The 2026-12-01 main-only owner authorization is present in both repositories at blob `9267933facc208068b129e586ec25003d96b3fd9`.
- The dual-repository reporting policy is byte-identical in both repositories at blob `604fbe164caaf366fcd39bdb5d1d9bb6f71ed68a`.
- Both repositories report `main` as protected. The branch-protection detail endpoint returned HTTP 403 (Resource not accessible by integration) for both repositories. No protection rule was bypassed or changed, and no alternate branch or PR was created.
- Both current report indexes were byte-identical before this report was added.

## 2. Review window and notification reconciliation

The latest 50 workflow-run summaries were retrieved independently for each repository (100 Actions summaries total). The latest 50 GitHub notification threads matching the two current repositories were also reviewed.

| Repository | Actions successes | Actions failures | Actions cancellations | Runs reviewed | GitHub notification threads |
|---|---:|---:|---:|---:|---:|
| x-mood-platform | 39 | 4 | 7 | 50 | 28 |
| x-mood-5000-simulation-lab | 20 | 14 | 16 | 50 | 22 |
| **Total** | **59** | **18** | **23** | **100** | **50** |

- All **50/50** notification threads were matched to exact GitHub Actions records using repository, workflow name, and commit SHA.
- **32** notifications refer to runs outside the latest 50-run window for their repository. Those older notifications were still resolved to exact Actions records by SHA lookup; they are historical notifications, not evidence of a current failure.
- The latest 50-run windows contain **18 failed runs**: four platform and fourteen lab. Each has later successful evidence on a corrected or later source SHA, detailed below.
- No failure was found on the latest verified source baselines. This is not a claim that every product journey, device, production gate, or 5,000-persona simulation is accepted.

## 3. Platform failure reconciliation

| Failed run / SHA | Workflow / Job / failed step | Root cause | Later successful evidence |
|---|---|---|---|
| [46923054987](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46923054987) — `165a3347553f73d4f562b5b58304fbf546966194` | X-MOOD Platform domain regression / Retention and room reservation emulator regression / Compile and run backend unit tests | `functions/test/client-callable-contract.test.js` attempted to read the intentionally retired `lib/screens/owner_featured_ads_screen.dart`; the failure was ENOENT at test line 121. The test contract was corrected to assert that the duplicate screen remains absent and that no active Dart source references it. | [46934094643](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46934094643) passed both domain-regression jobs on `bbf90243b00680e13c2c6ee7c3f04813a313f934`. |
| [46921616170](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46921616170) — `e82d110a7e7a2049e8012e77593fa10892db8925` | Flutter CI / validate / Analyze | The guest-session screen called undefined `AuthService.linkGuestWithEmailAndPassword`; the analyzer also reported the unused `_completeAndExit` declaration. | [46934069590](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46934069590) passed Flutter CI on `550b08e9b5cd0ad368411eec67d73dd460d3da1d`. |
| [46920769605](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46920769605) — `4e45b92415423be3af80dd1482a194593f74aa9b` | Flutter CI / validate / Analyze | Flutter analysis failed on the unused `_completeAndExit` declaration in `featured_ads_screen.dart`. | [46934069590](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46934069590) passed Flutter CI on `550b08e9b5cd0ad368411eec67d73dd460d3da1d`. |
| [46914642239](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46914642239) — `9ab9c56467279062da487d8c416b8b9e98e9cc2f` | X-MOOD media scanner regression / Build scanner dependencies and run real media processor tests / Install scanner dependencies and verify clean lockfile installation | `npm ci` rejected the scanner lockfile because transitive entries were missing: `gaxios@6.7.1`, `is-stream@2.0.1`, and `node-fetch@2.7.0`. The scanner lockfile was subsequently committed and both the workflow and Dockerfile use locked installation. | [46917618411](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46917618411) passed the scanner dependency, media-processor, and security job on `e4109d41ddcfdfaa3b3737e786c09869e925c16b`. |

Additional current platform evidence:

- [46934094643](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46934094643): domain regression passed on the latest source baseline `bbf90243b00680e13c2c6ee7c3f04813a313f934`.
- [46934094638](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46934094638): economy regression passed on the same source baseline.
- [46934069590](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46934069590): Flutter CI passed on `550b08e9b5cd0ad368411eec67d73dd460d3da1d`; the later platform source commit `bbf90243` changed the Functions contract test, not Flutter application files.
- [46934492004](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46934492004): both current-HEAD CodeQL jobs (Actions and JavaScript/TypeScript) passed on `98a23c4801cf5fc98f9de3249cf9098696c50c5b`.
- The scanner manifest and lockfile root entries match for package name, version, dependencies, and Node engine; the current Dockerfile and scanner regression workflow both use `npm ci`. A compare from the successful scanner source SHA to the current platform source baseline showed no later scanner-file changes.

## 4. Lab failure reconciliation

All fourteen failures in the latest lab Actions window were traced to their failing job and step. No simulation engine or simulation-specific suite was executed.

| Failed run / SHA | Workflow / Job / failed step | Root cause | Later successful evidence |
|---|---|---|---|
| [46876597998](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46876597998) — `363aed4f35b724bedb8fc904da36bae38f714d35` | Lab Functions dependency security audit / Audit the lab's own Functions lockfile (read-only) / Audit the lab lockfile without installing or executing package scripts | The audit found a high-severity `tar` advisory affecting versions below 8.0.0. The current lab lockfile resolves `tar@8.0.2`. | [46877483168](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46877483168) reported zero critical, high, moderate, low, and total advisories. |
| [46830799562](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46830799562) — `063b60272ae1de0f22215cf4e6ccde3f395f310f`; [46826851344](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46826851344) — `b51545c5a0aa76e9d2cf0ef4bfe54a74e1516604`; [46826540021](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46826540021) — `2bd7e406f6f6548a4f155688edeb037ae1b86617` | Lab Flutter Safe Regression / Flutter analysis and unit/widget tests (no simulation) / Run Flutter unit and widget tests | Widget assertions still expected retired iOS-download and media-workspace labels after the approved wording change. | [46830974556](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46830974556) passed Flutter analysis and all 34 Flutter tests. |
| [46830794410](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46830794410) — `ad7f13e0decc0b9335d75e6be40b57a0aacb3785`; [46830668561](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46830668561) — `0486b1fdbc24a4f2a2c0a644a4eb9676c84f08bc`; [46829483387](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46829483387) — `f5ba3d04eaa7a28c67cbfb4f7f4382820a28b227`; [46745600633](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46745600633) — `758dee3a19d0de62c8f644ce4589ea38bccf08c9`; [46745196176](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46745196176) — `16aa9e171ec433f1713dac177042681adfa25b85`; [46743935956](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46743935956) — `96e2c14faa152230abae085900f661b7441e467e` | X-MOOD Platform media and emulator regression / Compile Functions and verify renamed media-plane contract / Run focused media, privacy and emulator contract regressions | The grouped failures covered a temporary privacy-notice/backend digest mismatch, incorrect expectations for disabled or invalid media-plane configuration, a temporal-dead-zone defect in a test helper, and invalid Firebase Emulator demo project-ID validation. | [46876936991](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46876936991) passed media-callables integration (39/39), focused media/privacy contracts (23/23), and the relevant emulator suites with zero failed tests. |
| [46827339092](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46827339092) — `276864ecc3630da54f5cc5d76b1242aa42c17182` | X-MOOD Platform media and emulator regression / Compile Functions and verify renamed media-plane contract / Run focused media, privacy and emulator contract regressions | A contract test expected the wrong result for the fail-closed disabled/invalid media-plane behavior. | [46876936991](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46876936991) passed the current disabled-plane and health-evidence contract checks. |
| [46744364858](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46744364858) — `005a7e1d81af806f11d0d61a91e0a905b9d49a17`; [46744054025](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46744054025) — `5ea1cdb54f9d741956675925ad26ab6f1a7e006c` | Lab Flutter Safe Regression / Flutter analysis and unit/widget tests (no simulation) / Verify web DOM/CSS class contracts | The web contract test contained invalid regular-expression flags and parsed a JavaScript selector expression as a CSS class token. | [46830974556](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46830974556) passed the web contract checks and all 34 Flutter tests. |
| [46743066770](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46743066770) — `ae01ef0d78fd14c88fb6065ed0a4e849d14a9693` | Lab Flutter Safe Regression / Flutter analysis and unit/widget tests (no simulation) / Run Flutter unit and widget tests | The Android download-policy negative-path test constructed a truncated URI rather than a valid path-traversal input. | [46830974556](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46830974556) passed all 34 Flutter tests. |

Lab source applicability was checked by commit comparison:

- The lab source baseline is `533f5a642f80b893ab878b7d664834044f5f2c26`; the later lab HEAD `7e972673a16bcea13fcd14b19b5052f0dc19ade2` contains documentation-only changes.
- Between Flutter validation SHA `df924951e592ec42a78ea63db538f79a35798fa6` and source baseline `533f5a64`, the compared changes were dependency/workflow/governance/report files; no Flutter source, test, web, or pubspec files changed.
- Between media/emulator validation SHA `798cf8eab11645541f38e3233543cd0df5e9a7c9` and `533f5a64`, the comparison returned no changed files.
- Therefore the named lab checks remain applicable to the current lab source baseline. They do not constitute a 5,000-persona simulation or real-device acceptance.

## 5. Current documentation inconsistency

`docs/LATEST_AUDIT_MAIN.md` currently states that no workflow run or status check was returned for `bbf90243`. That statement is contradicted by the current GitHub records:

- Domain regression passed: run [46934094643](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46934094643).
- Economy regression passed: run [46934094638](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46934094638).
- The latest Flutter source change was validated by run [46934069590](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46934069590).
- Current-HEAD CodeQL passed: run [46934492004](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46934492004).

The source-validation gap described in that status file is therefore superseded. The report index is the canonical audit record; the stale status-file statement remains a documentation correction item and must not be repeated as a current CI blocker.

## 6. Execution, safety, and remaining work

- **Source repairs performed in this cycle:** 0. The failures in the current Actions window had already been corrected on later commits; no new source defect remained to repair.
- **Historical failures superseded by later evidence:** 18/18 in the latest 50-run windows.
- **Current failures on latest verified source baselines:** 0.
- **Open documentation inconsistency:** 1 stale assertion in `docs/LATEST_AUDIT_MAIN.md`.
- **Local tests:** none run in this cycle. The container has no Flutter or Dart SDK, and a GitHub clone attempt failed because the environment could not resolve `github.com`. CI evidence above was read from GitHub Actions logs and run/job records; no local test result is claimed.
- **Workflow dispatch or rerun:** none. Existing runs and logs were inspected only.
- **Simulation:** no 5,000-persona engine, simulation-specific suite, or load test was run.
- **Production safety:** no merge, deployment, production mutation, live Firebase/Firestore/Storage/Cloud Functions change, Google Cloud mutation, billing change, financial transaction, signing change, secret publication, or destructive retention action occurred.
- **Branch protection:** the details endpoint remains HTTP 403; no protection bypass or settings change was attempted.
- **Remaining acceptance gates:** real-device Android/iOS acceptance, production approval, any real GCS/TURN service acceptance, and the separately approved 5,000-persona simulation remain distinct and unclaimed.

## 7. Disposition

The current Actions and Gmail windows are reconciled. The four platform and fourteen lab failures in the latest 50-run windows are historical and superseded by later successful evidence. No current failure on the latest verified source baselines was observed. The stale platform audit-status assertion and the unreadable branch-protection detail remain explicit documentation/access limitations; no protected control was bypassed.
