# X-MOOD PLATFORM — Lab Dependency Security Baseline Alignment

- **Report ID:** XMOOD-LAB-DEPENDENCY-SECURITY-ALIGNMENT-2026-12-01-192400Z
- **Timestamp:** 2026-12-01T19:24:00Z
- **Last updated:** 2026-12-01T19:43:00Z
- **Scope:** lab
- **Status:** VERIFIED — zero-advisory dependency baseline, Functions build/unit tests, five emulator regressions, and Flutter safe regression passed
- **Platform repository:** `productionhome2022-hash/x-mood-platform`
- **Platform `main` HEAD at report preparation:** `ae1d93ee251ddd8a96c66fb87ca4ead14ee6704c`
- **Lab repository:** `productionhome2022-hash/x-mood-5000-simulation-lab`
- **Lab `main` HEAD containing this change:** `b1a3e4b4a6d9996bb1bc7e6eb4faf75d5ea55e01`

## 1. Root cause

The lab's Functions source tree was substantially shared with the canonical platform, including an identical `functions/src/index.ts`, but its dependency manifest and lockfile remained on Firebase Admin `^13.0.0` and Firebase Functions `^6.0.0`. The lab dependency audit at run `46685797849` reported 0 critical, 0 high, 20 moderate, and 0 low advisories. Its audit gate failed to block moderate advisories, so the successful audit run did not mean the dependency graph was advisory-free.

## 2. Change applied

Commit `56cf9bdd50bedc4e4342cac1e12ed6cbfc55fa41` on lab `main` aligned these five files with the already validated canonical platform security baseline:

- `functions/package.json`
- `functions/package-lock.json`
- `functions/test/dependency-security-compatibility.test.js`
- `.github/workflows/dependency-security-audit.yml`
- `.github/workflows/dependency-remediation-candidate.yml`

The resulting dependency manifest and lockfile have the same Git blob SHAs as the canonical platform:
- package manifest: `e9874c3ff1818389272972521f127116aa73fa5e`
- package lock: `202de877f220f8d053f00f645bff0f0041d42b2a`

The audit workflow now blocks any npm advisory severity. The candidate workflow validates the Firebase SDK and transitive overrides, installs the candidate, audits it, runs Functions build/unit tests and selected emulator regressions, and only commits after successful verification.

## 3. Canonical platform evidence reused

The baseline was validated on the canonical platform before aligning the lab:
- Candidate verification run [46719841843](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46719841843): success; Functions build, full unit suite, wallet/store, call signaling, retention, featured-ad finance/reward policy, store gifting, and zero-advisory gate all passed.
- Current-main dependency audit [46720400614](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46720400614): success; log output explicitly reports 0 critical, 0 high, 0 moderate, 0 low, 0 total.
- Domain regression [46720400575](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46720400575): success.
- Economy regression [46720400604](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46720400604): success.
- Current platform CodeQL push run [46720994941](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46720994941): success on platform HEAD `e6867ce28dc484ee88fb346068fbfa918c1ac3f4`.

## 4. Lab regression drift discovered and repaired

The first candidate run exposed three pre-existing verification mismatches, not dependency incompatibilities:
- The canonical administrative terminology document lacked Arabic display labels required by the lab regression test. It now includes **مشرف إنتاج عام 1–5** and **مشرف إنتاج الفريق**, plus Arabic labels for the other role families.
- The lab README did not link the canonical terminology source. The link was restored while retaining the lab repository identity. A cross-repository edit also briefly placed the lab identity and URL in the platform README; the platform heading, repository URL and mirror direction were restored on platform `main`.
- The lab Flutter privacy notice hash was stale (`3af7c404…`) while the backend policy constant and canonical platform notice used `cc15a471…`. The lab Flutter notice was synchronized to the canonical policy body and hash.

The candidate workflow path filter now runs the full regression set when the README, canonical terminology, privacy policy, backend privacy acknowledgement, Functions source, or test inputs change. Its concurrency group uses the X-MOOD identity. Active artifact uploads were upgraded to `actions/upload-artifact@v7` in the candidate and dependency-audit workflows in both repositories, plus the platform Flutter lock refresh workflow.

## 5. Final lab verification evidence

- Dependency Security Audit [run 46729143287](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46729143287): **success**; log output reports 0 critical, 0 high, 0 moderate, 0 low, 0 total.
- Functions Dependency Override Candidate [run 46729143375](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46729143375) on lab SHA `b1a3e4b4a6d9996bb1bc7e6eb4faf75d5ea55e01`: **success**. Candidate installation/audit passed; Functions build and full unit suite passed (**510 tests: 509 passed, 0 failed, 1 skipped**); wallet/store, call-signaling, retention, featured-ad finance/reward-policy, and store-gifting emulator regressions all passed; zero-advisory gate passed. The artifact was uploaded with `actions/upload-artifact@v7`; no Node 20 deprecation warning was emitted.
- Lab Flutter Safe Regression [run 46727226651](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46727226651) on SHA `e2d4b3cee36b7cd62fd61fe5f0749e8fb8f52ae9`: **success**; Flutter analysis and unit/widget tests passed. No 5,000-persona simulation ran.

## 6. Canonical platform verification evidence

- Platform candidate verification [run 46729112871](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46729112871) on current platform main SHA `ae1d93ee251ddd8a96c66fb87ca4ead14ee6704c`: **success**; Functions build and full unit suite passed (**511 tests: 510 passed, 0 failed, 1 skipped**), selected emulator regressions passed, and candidate audit reported 0 advisories. The artifact was uploaded with `actions/upload-artifact@v7`; no Node 20 deprecation warning was emitted.
- Platform Push-on-main CodeQL [run 46729112062](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46729112062) on the same SHA: **success** for JavaScript/TypeScript and Actions.
- Platform Dependency Security Audit [run 46729112886](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46729112886): **success**, 0 advisories. Flutter lockfile validation [run 46729112852](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46729112852): **success**.

## 7. Remaining independent blocker

The GitHub `main` required-status-check enforcement gap remains open. The connected integration receives HTTP 403 when reading branch-protection details, and the available GitHub actions do not expose branch-protection writes. The owner account is reported as an administrator, but the integration endpoint remains restricted. This is not a dependency or code regression and must be closed through an authorized GitHub administration path.



## 8. Scheduled cycle 11 — last 50 GitHub Actions runs (2026-12-01T19:33Z)

Gmail search returned **26 threads** in the review window: 25 GitHub notifications and one unrelated promotional message. GitHub was checked directly; the email subjects were not used as status evidence.

| Repository / last 50 runs | Success | Failure | Cancelled | In progress |
|---|---:|---:|---:|---:|
| X-MOOD PLATFORM | 46 | 3 | 1 | 0 |
| X-MOOD 5000 Simulation Lab | 35 | 10 | 5 | 0 |

### Historical platform failures — all superseded

| Run / SHA | Workflow and failing step | Root cause and closure |
|---|---|---|
| [46717208331](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46717208331) / `52b6d4b` | Functions Dependency Override Candidate — review generated candidate | Candidate manifest did not match the reviewed Firebase Admin/Functions SDK baseline. Superseded by successful candidate verification [46719841843](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46719841843) and current-main candidate [46727217998](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46727217998). |
| [46718683253](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46718683253) / `b781401` | Functions Dependency Override Candidate — enforce zero advisories | Candidate still contained 19 advisories (1 critical, 5 high, 13 moderate). Later candidate and current-main audit report zero advisories. |
| [46719389274](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46719389274) / `277c208` | Functions Dependency Override Candidate — enforce zero advisories | Candidate still contained 3 moderate advisories. Later candidate and current-main audit report zero advisories. |

### Historical lab failures — all superseded or retired

| Run / SHA | Workflow and failing step | Root cause and closure |
|---|---|---|
| [46726135336](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46726135336) / `56cf9bd` | Functions Dependency Override Candidate — Functions build/full unit suite | Three parity failures: missing Arabic canonical role labels, missing README link to the terminology source, and stale privacy body hash. The first two were corrected in `4e3728e`; the hash pair was corrected in `e2d4b3c` and `fb05db2`; final candidate [46727241630](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46727241630) passed on `1d7081d`. |
| [46726902103](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46726902103) / `4e3728e` | Functions Dependency Override Candidate — Functions build/full unit suite | Only the stale privacy hash remained: body hash `cc15a471…` versus stored `3af7c404…`. Both Flutter and backend constants now use the canonical `cc15a471…`; final candidate passed. |
| [46687545417](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46687545417) / `d3dd814` | Lab Flutter Safe Regression — Flutter unit/widget regression | Android download-host allowlist fixture expected the official host to be accepted but returned false. Superseded by Flutter Safe Regression [46688007219](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46688007219) on `33f3180`. |
| [46685585083](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46685585083) / `7ce31ec` | Dependency Security Audit — dependency compatibility test | Test regex over-escaped `npm-audit-preview-install.log`; the workflow emitted the normal filename. Corrected in a later compatibility-test revision; later audit/candidate runs passed. |
| [46648512934](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46648512934) / `be42703` | Dependency Security Audit — emulator identifier test and audit | Emulator project IDs were absent/invalid in npm scripts; audit also found 20 moderate advisories. Later configuration and dependency-baseline revisions corrected the identifiers and reached zero advisories. |
| [46637195610](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46637195610) / `0cc9df8` | Functions Dependency Override Candidate — Functions build/unit and emulator steps | Stale media-plane import caused a missing-module compile failure; emulator command argument construction also failed. The media-plane rename regression later passed and the current candidate suite passed. |
| [46637187565](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46637187565) / `b63124c` | Mawdda economy regression — Functions compilation | TypeScript could not resolve the stale `./X-MOOD PLATFORM-media-plane` import. Superseded by the media-plane rename regression [46638303475](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46638303475) and later candidate success. |
| [46637179711](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46637179711) / `42251cd` | Dependency Security Audit — advisory enforcement | Audit reported 1 critical and 21 moderate advisories. The current candidate audit reports zero across all severities. |
| [46632110496](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46632110496) / `39c947a` | Flutter lockfile validation — Analyze Flutter sources | 14 Dart analyzer errors arose from missing renamed sticker/call/download widget files and unresolved method references. Later Flutter Safe Regression passed on `33f3180` and again on `e2d4b3c`. |
| [46488981005](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46488981005) / `1715ffd` | Validate simulation lab harness — manual-only entrypoint guard | Ruby regular-expression syntax error on the obsolete `codex/mawda-full-platform-implementation` branch. That branch is no longer present; the current simulation workflow remains retired/locked. No simulation was run. |

### Cycle disposition

- **Current-main failing runs:** 0 on platform SHA `ae1d93ee251ddd8a96c66fb87ca4ead14ee6704c`; 0 on lab SHA `b1a3e4b4a6d9996bb1bc7e6eb4faf75d5ea55e01`.
- **Historical failed runs in the two last-50 windows:** 13 total. **12** were superseded by later successful main revisions; **1** was on the obsolete non-main branch and its workflow is retired. No failure was hidden or bypassed.
- **Open PRs / Issues:** 0 / 0 in each repository. The only listed branch in each repository is `main`.
- **Main protection:** the active `X-MOOD-MAIN-ONLY` rulesets exclude `refs/heads/main`; the branch object reports `protected=true` but required-status-check enforcement is `off` with no contexts. Direct branch-protection reads return HTTP 403 for this integration. No protection setting was changed; owner/admin action is still required if required checks are to be enforced on main.
- **Simulation and production boundaries:** no 5,000-persona simulation, load test, production deployment, live Firebase/Google Cloud mutation, billing action, or data deletion was performed.

## 9. Node 24 artifact runtime and residual warnings

The first artifact-action update to v5 still emitted the GitHub Node 20 deprecation warning because v5 continued to declare a Node 20 runtime. The official action release notes identify v6 as the Node 24 runtime and v7 as the current major; the active workflows now use `actions/upload-artifact@v7` (see [official releases](https://github.com/actions/upload-artifact/releases)). The latest candidate runs on both repositories and the latest dependency-audit runs completed without the Node 20 action warning.

The latest candidate logs still emit non-blocking transitive/toolchain deprecations: Node `DEP0040` (`punycode`), Node `DEP0169` (`url.parse()`), npm deprecations for `node-domexception@1.0.0` and `json-ptr@3.1.1`, and the Firebase Storage rules emulator's Java `sun.misc.Unsafe` warning. These are not npm audit advisories; the current audit result remains zero across all severities. Their exact transitive owners were not established in this cycle, so no speculative or potentially breaking dependency upgrade was made. They remain visible for a targeted dependency attribution pass.
