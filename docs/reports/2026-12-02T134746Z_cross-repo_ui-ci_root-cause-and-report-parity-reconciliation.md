# Cross-repository UI, CI and evidence reconciliation

- **Report ID:** XMOOD-2026-12-02T134746Z-CROSS-REPO-UI-CI-RECONCILIATION
- **UTC timestamp:** 2026-12-02T13:47:46.163Z
- **Scope:** cross-repo
- **Status:** repair-verified; engineering and owner gates remain open
- **Title:** Correct the group-call pricing UI wiring, reconcile recent CI failures, and restore dual-report index parity

## 1. Repository and authorization baseline

- **Platform:** `productionhome2022-hash/x-mood-platform`
  - Authorized branch: `main`
  - Platform HEAD immediately before this report: `f14f58757dde30ae024451f517a125f88d965488`
  - Relevant tested code SHA: `f14f58757dde30ae024451f517a125f88d965488`
- **Lab:** `productionhome2022-hash/x-mood-5000-simulation-lab`
  - Authorized branch: `main`
  - Lab HEAD immediately before this report: `29b2777b74d70b07776a99e81235be246a91c7d1`
  - Latest relevant code-validation SHAs: `df924951e592ec42a78ea63db538f79a35798fa6` (Flutter safe regression), `798cf8eab11645541f38e3233543cd0df5e9a7c9` (media/emulator regression), and `533f5a642f80b893ab878b7d664834044f5f2c26` (dependency audit).
- The 2026-12-01 owner authorization and Super Owner Lock Charter were read in both repositories. They authorize direct changes on `main` only and prohibit branch creation, PR workflows, deployment, production mutation, paid resources, and unapproved simulation execution.
- Both repositories report zero open Issues and zero open PRs. The only branch returned for each repository is `main`.
- Repository metadata reports `main` as protected. The active `X-MOOD-MAIN-ONLY` ruleset restricts non-main refs and excludes `main`. Reading detailed branch-protection settings returned HTTP 403, so required status-check configuration could not be independently enumerated. No protection setting was changed or bypassed.

## 2. Verified root-cause repair: duplicate group-call pricing screen

### Original failure

- Failed Flutter CI: [46885561406](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46885561406)
- Job: `validate`
- Failed step: `Analyze` (step 7)
- Exact analyzer finding: `unused_import` for `group_call_pricing_screen.dart`.
- The follow-up commit `df37cd7b` added `buildGroupCallPricingAction`, which referenced the imported class but was never called by the widget tree. This suppressed the unused-import diagnostic without actually wiring the separate screen. The existing `CallUsagePolicyScreen` already contained the canonical inline group-pricing form and save path; the separate screen duplicated that functionality and was unreferenced.

### Correction

- [Commit 3c43170](https://github.com/productionhome2022-hash/x-mood-platform/commit/3c43170cec80d428d0aefdc5258b3f5743ca5df1): removed the unused import and unreachable helper from `lib/screens/call_usage_policy_screen.dart`.
- [Commit f14f587](https://github.com/productionhome2022-hash/x-mood-platform/commit/f14f58757dde30ae024451f517a125f88d965488): removed the unreferenced duplicate `lib/screens/group_call_pricing_screen.dart`.
- Read-back verification confirmed that the inline group-pricing UI and `_saveGroupCallPricing` remain in `CallUsagePolicyScreen`, while the dead helper/import and duplicate screen file are absent.
- No price, commission, wallet, billing, settlement, or production configuration was changed. The existing server-side group-call policy remains `environment: test_only` with `billingEnabled: false`.

### Exact-revision validation

- [Flutter CI 46893595538](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46893595538) — success on `f14f58757dde30ae024451f517a125f88d965488`.
  - `Analyze`: success
  - `Run tests`: success
  - `Build web release`: success
  - PWA/CSS/JS contract check: success
- [CodeQL 46893594936](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46893594936) — success on the same SHA; both `actions` and `javascript-typescript` analysis jobs succeeded.
- The first Flutter run on the intermediate commit was cancelled by the workflow concurrency group when the second direct commit arrived. The final exact-SHA run completed successfully; the cancellation is not counted as a failure.

## 3. Review of the latest 50 Actions runs in each repository

### Platform — 50 runs reviewed

- 40 success
- 5 failure
- 5 cancelled

Failure-run reconciliation:

| Run | Failed job/step | Root cause | Later evidence and classification |
|---|---|---|---|
| [46885561406](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46885561406) | Flutter CI / Analyze | Unused import after the group-pricing screen was referenced only by an unused helper | Corrected by `3c43170` and `f14f587`; exact-SHA Flutter CI and CodeQL both pass |
| [46879361478](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46879361478) | Scanner regression / dependency installation | `npm ci` could not use a committed scanner lockfile; the generated tree lacked required entries including `gaxios`, `is-stream`, and `node-fetch` | The workflow was changed back to `npm install` and later completed, but the reproducibility root cause is **not closed**: `scanner/package-lock.json` is still absent and the Dockerfile still uses `npm install` |
| [46878572440](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46878572440) | Flutter CI / Analyze | Dart syntax and widget-parenthesis errors in the profile and super-admin screens | Corrected by the later Flutter source fix; [46879247869](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46879247869) passed |
| [46878431352](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46878431352) | Scanner regression / audit enforcement | Five moderate advisories in the scanner dependency tree, including `@google-cloud/storage`, `retry-request`, `teeny-request`, `gaxios`, and `uuid` | Dependency overrides and version corrections were applied; the later audit artifact reports zero vulnerabilities |
| [46878169092](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46878169092) | Scanner regression / audit enforcement | Seven advisories: six moderate and one high, including vulnerable `sharp` versions and transitive XML/Gaxios/UUID packages | Corrected by the later scanner dependency update; [46879586672](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46879586672) reports critical 0, high 0, moderate 0, low 0, total 0 |

The successful scanner artifact from run 46879586672 contains a generated `package-lock.json` and a zero-vulnerability audit report. It is evidence of a safe dependency tree, but it is not a committed lockfile. The remaining lockfile/Dockerfile reproducibility gap is still an eligible repair and must not be reported as closed.

### Lab — 50 runs reviewed

- 20 success
- 14 failure
- 16 cancelled

The 14 failures reduce to these root-cause groups; repeated runs on intermediate commits are listed together:

| Failure runs | Root cause | Later evidence and classification |
|---|---|---|
| [46876597998](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46876597998) | High-severity `tar` advisory in the lab Functions lockfile | Corrected by the later dependency/lockfile update; [46877483168](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46877483168) reports zero critical, high, moderate, low, and total advisories |
| 46830799562, 46826851344, 46826540021 | Flutter widget tests expected the obsolete iOS download label | [46830974556](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46830974556) passed Analyze and all 34 Flutter tests |
| 46830794410, 46830668561, 46829483387 | Flutter privacy notice hash and backend policy hash were temporarily out of sync | [46876936991](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46876936991) passed the focused privacy/media contract suite (23/23) |
| 46827339092 | Media-plane validation tests expected a different disabled/invalid-configuration result | Run 46876936991 passed the current media-plane contract suite (23/23), including fail-closed disabled-plane and health-evidence tests |
| 46745600633, 46745196176 | Test helper defects: temporal-dead-zone access to `candidate` and invalid Firebase Emulator demo project-ID validation | Run 46876936991 passed the current project-ID/media contract suite |
| 46744364858, 46744054025, 46743935956 | Invalid regular-expression flags and a CSS class-token parser that treated a JavaScript selector expression as a class token | Run 46830974556 passed the web DOM/CSS contract check and the 34-test Flutter suite |
| 46743066770 | Android download-policy test constructed a truncated URI for a negative-path case | Run 46830974556 passed the current Flutter unit/widget suite |

The later lab evidence is from safe, isolated checks only:
- Flutter safe regression 46830974556: Analyze clean; 34 tests passed.
- Media/emulator regression 46876936991: all 96 tests across focused media contracts, upload/import, retention, deletion, legal hold, profile media, and privacy acknowledgement passed.
- Dependency audit 46877483168: `npm ci --ignore-scripts` and audit completed with zero advisories.

The media/emulator run emitted non-fatal emulator-environment warnings for metadata lookup (`404/ENOTFOUND`); the relevant suites completed with zero failed tests. The lab dependency audit also emitted a `url.parse()` deprecation warning and a deprecated `json-ptr@3.1.1` notice. These warnings were not suppressed and remain visible for later dependency review.

**Failure counts:** 19 failed runs across the two 50-run windows (5 platform, 14 lab). Eighteen runs are superseded by later source/dependency fixes and successful evidence. One platform `npm ci` failure is no longer reproduced because the workflow uses `npm install`, but its missing-lockfile root cause remains open. The 21 cancelled runs are not classified as failures and were not manually rerun.

## 4. Gmail notification review

- Reviewed the latest 50 GitHub notification threads available in the query: 28 platform and 22 lab.
- Three separate GitHub account-security threads dated 2026-12-01 were also found: `Please set your password`, `Your password was reset`, and `Please reset your password`.
- No reset link was opened, copied, or acted on. The connector could not read the GitHub account Security Log or active-session details, so these messages do not establish who initiated the changes or whether the account was compromised.
- Owner action remains required: verify the GitHub Security Log, active sessions, passkeys and two-factor authentication; revoke any unrecognized session or credential.

## 5. Remaining work and owner gates

| Priority | Repository/area | Root cause or missing evidence | Acceptance criteria | Status |
|---|---|---|---|---|
| P1 | Platform scanner dependencies | No committed `scanner/package-lock.json`; CI and Dockerfile still resolve via `npm install` | Commit a lockfile matching `scanner/package.json`; use `npm ci` in scanner CI and Docker build; verify install, tests and audit | Open engineering repair |
| P1 | GitHub account security | Three password-reset-related notifications; Security Log/session details unavailable to the integration | Owner confirms the events and secures the account | Owner action required |
| P1 | TURN/WebRTC | `x_mood_TURN_URLS` and `x_mood_TURN_SHARED_SECRET` are not configured; current integration tests assert the STUN fallback and `turnConfigured === false` | Owner selects/provisions an approved non-production TURN service and secret reference; fresh deployment-bound TURN/TLS/health evidence and real relay tests pass | Blocked on non-production infrastructure decision; no secret requested or exposed |
| P1 | Group-call financial lifecycle | Owner pricing and consent gates exist, but atomic reservation/debit/refund, per-member settlement receipts, ledger reconciliation and exactly-once end/expiry settlement are not complete | Complete the approved financial design and emulator tests for consent, balances, concurrency, refunds and idempotent settlement before any billing enablement | Blocked; billing remains test-only and disabled |
| P2 | Android/iOS call acceptance | No physical-device WebRTC, backgrounding, Bluetooth/audio-route, network-handoff or reconnect acceptance evidence | Owner-approved device matrix passes on real devices | Open; no signing identity or App ID changed |
| P2 | Branch protection visibility | Branch-protection API returned HTTP 403 | Read-only access to required status checks and ruleset details | Permission-limited; no protection change made |
| P2 | 5,000-persona simulation | No separate run-specific approval was present | Owner approves an exact scenario, count, duration, environment, cost and acceptance criteria before execution | Not run; no simulation engine or simulation-specific suite was executed |

The current group-call source still uses HMAC-SHA256 for TURN REST credentials. The blocker is the absence of configured non-production TURN service/secret and relay acceptance, not an unresolved algorithm choice. The group-call billing audit still prohibits treating pure pricing calculations or owner policy controls as a completed debit/settlement lifecycle.

## 6. Safety and execution boundary

- No deployment, merge, production mutation, live Firebase/Firestore/Storage/Cloud Functions change, Cloud Run/GCS mutation, billing enablement, paid resource creation, signing change, secret publication, destructive retention action, or financial transaction was performed.
- No 5,000-persona simulation, simulation-specific suite, load test, or expensive test was run.
- No lab workflow was rerun in this cycle; lab validation references above are historical evidence on the exact code revisions named.
- The platform Flutter CI and CodeQL runs were triggered by the authorized platform source commits and completed successfully on the exact code SHA.

## 7. Reporting correction

The previous report `2026-12-02T131105Z_comprehensive_main_operations_report.md` described the separate `GroupCallPricingScreen` as wired into the application. Source review showed that the helper was never called and the existing inline `CallUsagePolicyScreen` already provided the pricing UI. The separate screen was removed as dead duplicate code. This report is the authoritative correction.

The prior `docs/reports/INDEX.md` files differed in one description line for that report. This work normalizes that entry and adds this report to both indexes. After both destination commits, the report copies were read back and confirmed byte-for-byte identical; both `INDEX.md` files were also read back and confirmed byte-for-byte identical.
