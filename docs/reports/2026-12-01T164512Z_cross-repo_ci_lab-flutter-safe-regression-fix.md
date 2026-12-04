# X-MOOD PLATFORM — Cross-Repository CI Failure Closure and Evidence Report

- Report ID: 2026-12-01T164512Z-cross-repo-ci-lab-flutter-safe-regression-fix
- UTC timestamp: 2026-12-01T16:45:12Z
- Scope: cross-repo
- Status: VERIFIED WITH OPEN SECURITY AND GOVERNANCE GAPS
- Authorized branch: main only
- Platform HEAD at audit start: d26f7743d9617dabd7b8352659a1f3b5a3fd0e98
- Lab HEAD at audit start: 33f3180fe05e02aaa7a33bc9fde8ea59d69f6377
- Platform tested code SHA: 97eed2146143ac4a08caa56ccce46eeb258f7427
- Lab tested code SHAs: 6ef53e91f373297e224f77afc06ea2e16d42d65c (Functions audit), 33f3180fe05e02aaa7a33bc9fde8ea59d69f6377 (Flutter safe regression)
- Simulation engine and simulation-specific suites: NOT RUN
- Production, live Firebase/Google Cloud, billing, signing, and live retention/deletion mutations: NONE
- New product-source edits in this audit cycle: NONE; prior fixes were already present on newer main SHAs and were not repeated.

## 1. Review coverage

- Gmail: 20 repository-scoped GitHub failure notifications in the last three days were reviewed and matched to their GitHub run records: 13 for x-mood-platform and 7 for x-mood-5000-simulation-lab.
- GitHub Actions: the latest 50 runs in each repository were reviewed (100 run records total), including run metadata, jobs, failed steps, relevant job logs, and audit artifacts.
- Current branch inventory: main only in both repositories. Open pull requests: 0 in each repository. Open non-PR issues: 0 in each repository.
- Latest 50-run result counts: platform 44 success, 4 failure, 2 cancelled; lab 36 success, 8 failure, 6 cancelled.
- The 4 platform failures and 6 lab main-branch failures in those samples have newer successful evidence or a documented workflow retirement. One additional lab failure in the sample belongs to an old non-main branch and is not eligible for rerun under the current main-only authorization.
- Current relevant main code paths have successful regression evidence. The platform's latest code regression runs are on 97eed214; later platform commits ab63859 and d26f774 changed only the mirrored report and index. The lab's latest safe Flutter run is on 33f3180; the Functions dependency audit is on 6ef53e9, and the subsequent lab commit 33f3180 changed only the Flutter policy test fixture.

## 2. Platform failure analysis and closure

| Failed run / SHA | Exact failed job and step | Root cause and current evidence |
|---|---|---|
| [46655285306](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46655285306), 2cc19fa | Job 142669950170, step 6, Compile and run backend unit tests | Test 151 rejected the then-current emulator project-ID scripts; test 152 used an over-escaped workflow assertion. Current functions/package.json uses explicit lowercase demo-x-mood-platform-* project IDs, and the current compatibility guard passes. |
| [46655285205](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46655285205), 2cc19fa | Job 142669948801, step 5, Verify patched cross-spawn lockfile and emulator project identifiers | Same stale project-ID/workflow assertion family. Superseded by successful current audit and regression evidence. |
| [46685571518](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46685571518), 0ddded0 | Job 142778486493, step 6, Compile and run backend unit tests | Test 153 expected npm-audit-preview-install.log with an incorrectly double-escaped dot. Corrected in commit 97eed214. |
| [46685571425](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46685571425), 0ddded0 | Job 142778486105, step 5, Verify patched cross-spawn lockfile and emulator project identifiers | Same over-escaped preview-log assertion. Corrected in commit 97eed214. |
| [46593984727](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46593984727), 04fd394 | Job 142458443099, steps 9, 10, 11, 13, 14 and 15 | The candidate build/unit and emulator jobs encountered the stale ./X-MOOD PLATFORM-media-plane import; the candidate audit reported 1 critical and 21 moderate. Current source uses the canonical x_mood_media_plane module, but this candidate workflow has not been rerun on current main. |
| [46593984782](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46593984782), 04fd394 | Job 142458443044, step 6, Enforce no critical or high advisories | Historical audit result: 1 critical, 0 high, 21 moderate. Later cross-spawn remediation and current audit artifacts show 0 critical, 0 high, 20 moderate. |
| [46593984883](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46593984883), 04fd394 | Job 142458443730, step 5, Analyze Dart; job 142458444144, step 6, Compile and run backend unit tests | Flutter analysis found 14 stale import references; backend compilation also hit the old media-plane module path. Current platform widget/screen files and package tests use the existing x_mood_* paths, and the later domain regression passed. |
| [46593984755](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46593984755), 04fd394 | Job 142458442805, step 6, Analyze | Same historical 14 Dart import issues; superseded by successful Flutter analysis/widget tests in the later domain regression. |
| [46593984821](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46593984821), 04fd394 | Job 142458443055, step 6, Compile Functions before emulator tests; job 142458443386, step 5, Compile and run complete backend unit suite | TS2307: Cannot find module './X-MOOD PLATFORM-media-plane'. The current module reference is x_mood_media_plane and later economy/domain runs passed. |
| [46595044052](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46595044052), 2721374 | Job 142461930603, step 16, Run Firestore and Storage security rules regressions; job 142461930916, step 5, Compile and run complete backend unit suite | Storage Emulator rules runtime was unavailable; logs show a bucket/project identifier containing uppercase and a space (demo-X-MOOD PLATFORM-rules), followed by storage/retry-limit-exceeded. The unit suite also referenced the old media-plane module path. Current scripts use lowercase whitespace-free demo project IDs; the later economy regression passed. |
| [46595044076](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46595044076), 2721374 | Job 142461930590, step 7, Run tests | Two Android download allow-list tests failed because the host fixture was invalid. Current fixtures use valid explicit allow-listed hosts and preserve HTTPS, credential, port, and wildcard rejection. |
| [46595044066](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46595044066), 2721374 | Job 142461930749, step 6, Flutter tests; job 142461931284, step 6, Compile and run backend unit tests | The backend log showed an old media-plane import and stale test expectations for administrative terminology, the canonical README link, and the privacy-policy body hash. These assertions were aligned with the owner's approved current identity and policy; the approved rebrand itself is not an error. Later domain/economy regressions passed. |
| [46595165609](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46595165609), 36a8f3c | Job 142462346927, step 9, Run Functions build and full unit suite | Candidate-only tests still expected prior administrative terminology, the old README path, and an older privacy hash. The candidate audit reported 0 critical, 0 high, 21 moderate, so the candidate did not improve the current 20-moderate baseline. The active platform candidate workflow has no current-main run; no old-SHA rerun was performed. |

Successful platform evidence on tested code SHA 97eed214:
- [Mawdda domain regression 46685787984](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46685787984): all jobs succeeded, including backend and Flutter UI analysis/widget tests.
- [Dependency Security Audit 46685787727](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46685787727): succeeded.
- [Economy regression 46685787671](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46685787671): succeeded.
- [Push/CodeQL-associated run 46685785980](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46685785980): succeeded.
- Later documentation-only pushes [46686771100](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46686771100) and [46686793244](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46686793244) succeeded on the current documentation HEAD.

## 3. Simulation-lab failure analysis and closure

| Failed run / SHA | Exact failed job and step | Root cause and current evidence |
|---|---|---|
| [46687545417](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46687545417), d3dd814 | Job 142785569258, step 6, Run Flutter unit and widget tests | Two tests expected valid allow-listed hosts but used whitespace-containing invalid host fixtures. Commit 33f3180 changed only test/policies/android_download_policy_test.dart to valid hosts and added an explicit whitespace-host rejection test. |
| [46685585083](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46685585083), 7ce31ec | Job 142778535486, step 5, Verify patched cross-spawn lockfile and emulator project identifiers | Over-escaped npm-audit-preview-install.log assertion. Corrected in commit 6ef53e9. |
| [46648512934](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46648512934), be42703 | Job 142646062602, step 5, Verify patched cross-spawn lockfile and emulator project identifiers; step 7, Enforce no critical or high advisories | The project-ID guard failed, so npm-audit.json was not produced; step 7 then failed downstream when it tried to read the missing file. Current package scripts contain explicit valid demo project IDs and the later audit succeeds. |
| [46637179711](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46637179711), 42251cd | Job 142606637076, step 6, Enforce no critical or high advisories | Historical audit result: 1 critical and 21 moderate. cross-spawn is now pinned to patched 7.1.2; current audit artifacts show 0 critical and 0 high. |
| [46637187565](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46637187565), b63124c | Job 142606664916, step 6, Compile Functions before emulator tests; job 142606665369, step 5, Compile and run complete backend unit suite | TS2307: Cannot find module './X-MOOD PLATFORM-media-plane'. Current lab source imports x_mood_media_plane and the focused [media-plane rename regression 46638303475](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46638303475) passed. The duplicate lab economy workflow is now a read-only retirement guard. |
| [46637195610](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46637195610), 0cc9df8 | Job 142606693382, steps 9–15, candidate build/unit, emulator regressions, and candidate advisory gate | The candidate run had the same stale media-plane import, Firebase Emulator “Too many arguments” failures in the old candidate test path, and 1 critical/21 moderate candidate advisories. The lab candidate workflow is now a read-only retirement guard; it was not rerun. |
| [46632110496](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46632110496), 39c947a | Job 142589087494, step 5, Analyze Flutter sources | Four stale Flutter import/package references produced 14 Dart issues. The affected chat, direct-chat, login, and widget-test references were corrected in the earlier main commits recorded in the preceding root-cause report. |

One additional failure exists in the 50-run lab sample but was not among the 20 recent repository-scoped Gmail notifications: [run 46488981005](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46488981005), on a historical non-main branch, failed job 142096090993 step 8, Enforce manual-only simulation entrypoints, with a compile SyntaxError. That branch is no longer authorized and the simulation harness remains gated; it was not rerun.

Successful lab evidence:
- [Dependency Security Audit 46685797849](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46685797849) passed on 6ef53e9.
- [Lab Flutter Safe Regression 46688007219](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46688007219) passed on 33f3180. Flutter analysis reported “No issues found”; Flutter unit/widget tests reported 33 tests passed.
- The safe Flutter workflow runs only Flutter analysis and unit/widget tests. It does not execute the 5,000-persona engine or simulation-specific suites.
- The lab's duplicate economy, domain, Flutter CI, dependency-candidate, and lockfile workflows are read-only retirement guards; canonical product validation remains in the platform repository.

## 4. Dependency audit artifacts and remaining vulnerabilities

The downloaded platform and lab npm-audit.json artifacts are byte-identical:
- Platform artifact ID: 15507273716
- Lab artifact ID: 15509815087
- ZIP SHA-256: c738e74b29b131c5160a7d69eadbef2b49d7131ac157bdab3359e68355daea02
- Embedded npm-audit.json SHA-256: 59b38952e99217deac61a1537d883dc014cebc5684e1ca2b85be080a86576748
- Actual counts in both files: 0 critical, 0 high, 20 moderate, 0 low.

The remediation preview artifacts (platform 15509850131; lab 15509670097) were also downloaded and inspected. Their metadata is identical: preview install exit 0, npm audit fix exit 1, preview audit exit 1, package.json unchanged, package-lock changed in the temporary preview only, and forceUsed=false. The preview still reported 20 moderate advisories. Its proposed paths include major Firebase tooling/admin changes (including firebase-tools 13.11.2 and firebase-admin 14.5.1); no forced downgrade or major upgrade was applied. The separate gRPC candidate run on 36a8f3c reported 21 moderate advisories, so that candidate was not adopted.

The audit workflow's success means the critical/high gate passed; it does not mean the dependency tree is vulnerability-free. The 20 moderate findings remain open for a compatibility-led remediation plan.

## 5. Governance, repository state, and access limitations

- The current Super Owner Lock Charter blob is 36257be6923e0d35553fe8e0719860d711062ad1 in both repositories.
- The current main-only authorization blob is 00af9034f10f8369e0864a3a92bf0413c867bb0b in both repositories.
- The dual-reporting policy blob is 604fbe164caaf366fcd39bdb5d1d9bb6f71ed68a in both repositories.
- Both repositories contain only main. The main branch objects report protected=true. The active X-MOOD-MAIN-ONLY ruleset excludes refs/heads/main; the branch-protection detail endpoint returned HTTP 403 because the connected GitHub integration lacks the required administration permission. Exact classic protection settings and required status checks therefore remain unverified; no protection setting was changed.
- Code-scanning, Dependabot, and secret-scanning alert endpoints are not supported by the connected GitHub fetch interface and were rejected with HTTP 400. Open security-alert counts cannot be claimed.
- No open PRs or open issues were found in either repository.

## 6. Remaining work and decisions

1. Prepare a non-breaking dependency remediation plan for the 20 moderate findings. Do not apply the current major/downgrade suggestions without compatibility evidence.
2. The platform dependency-remediation-candidate workflow remains active, but its latest candidate runs are on old SHAs and it has not been validated on current main. The connected GitHub actions do not expose a workflow-dispatch operation; old-SHA reruns were deliberately avoided.
3. Obtain administration-level read access or owner-provided evidence for main branch protection and required status checks. Do not change branch protection without the Super Owner decision.
4. Obtain a supported way to inspect Code Scanning, Dependabot, and Secret Scanning alerts before claiming a complete security-alert inventory.
5. Keep the historical non-main simulation harness failure archived; do not rerun it. Any 5,000-persona engine or simulation-specific test still requires the exact per-run Super Owner approval described by the current charter.

No merge, PR creation, branch creation, deployment, production mutation, live Firebase/Google Cloud operation, billing action, secret/signing change, live retention/deletion action, destructive action, or simulation execution occurred in this cycle.
