# X-MOOD PLATFORM — Cross-Repository Workflow Failure Triage and Governance Revalidation

- **Report ID:** XMOOD-CROSS-REPO-WORKFLOW-TRIAGE-2026-12-01-175500Z
- **Timestamp:** 2026-12-01T17:55:00Z
- **Scope:** cross-repo
- **Status:** PARTIAL-TRIAGE-COMPLETED — latest active-main root causes reviewed; verified later fixes recorded; historical backlog remains
- **Platform repository:** `productionhome2022-hash/x-mood-platform`
- **Platform main SHA at review close:** `db2bc68105e59ee2da41892a81450ae8d0bde892`
- **Lab repository:** `productionhome2022-hash/x-mood-5000-simulation-lab`
- **Lab main SHA at review close:** `3fefe2b54e80de4a0c8bb7f0fc6035e5c65614d2`

## 1. Governing authority and safety

Re-read on both repositories:
- `docs/governance/X_MOOD_UNIFIED_GOVERNANCE_DOCUMENTATION_AND_WORKFLOW_RELIABILITY_POLICY.md` — blob SHA `c6d9dfe89d63843bc6703ca31487d0726492f113`, version 1.2, Owner-approved/effective.
- `docs/governance/DUAL_REPOSITORY_REPORTING_POLICY.md` — identical current copies.
- `docs/governance/OWNER_MAIN_ONLY_EXECUTION_AUTHORIZATION_2026-12-01.md` — blob SHA `00af9034f10f8369e0864a3a92bf0413c867bb0b`.
- `docs/governance/SUPER_OWNER_LOCK.md` in the lab — blob SHA `36257be6923e0d35553fe8e0719860d711062ad1`.

Only `main` is authorized. The lab is supporting verification/evidence infrastructure, not a second canonical application. Ordinary root-cause repairs are authorized on `main`. Running the 5,000-persona engine or simulation-specific suites still requires prior, exact-scope Owner approval. No such engine or suite was run in this review.

No deployment, production mutation, Firebase/Firestore/Storage/Functions live change, billing, data deletion, iOS identity/signing change, or secret operation was performed.

## 2. Scope of Actions and failure inventory

- Retrieved the latest 50 workflow runs for each repository.
- Retrieved the latest 50 failed workflow-run records for each repository (50 of 1,280 platform failures; 50 of 87 lab failures were returned by the API).
- Reviewed the current branch inventory, open PRs, open Issues, relevant current governance, selected failure Jobs/Steps/logs, artifacts, and later successful runs.
- Open PRs: none returned for either repository.
- Open Issues: none returned for either repository.
- Current branch inventory: only `main` in each repository.
- Latest 50 overall runs: platform 49 success / 1 cancelled; lab 36 success / 8 failure / 6 cancelled.
- The 50 failure records were grouped by SHA and workflow. Detailed log inspection in this batch focused on the latest active-main failures listed below. This is not a claim that every one of the 100 returned failure logs has been individually inspected; the older historical branch backlog remains open for subsequent batches.

## 3. Platform failure findings

### 3.1 Dependency Security Audit and Domain Regression — run 46685571425 / 46685571518

- **Branch/SHA:** `main` / `0ddded066e7ac6dbeed11fb6e40d20c4697887ca`
- **Job/Step:** `Functions dependency audit (Node 22)` and `Retention and room reservation emulator regression`; the failed step was the compatibility/unit-test stage.
- **Root cause:** the dependency-remediation compatibility test used an over-escaped regular expression for `npm-audit-preview-install.log`. The workflow contained the correct artifact/log path, but the test regex did not match it.
- **Current source check:** the current mirrored test in both repositories uses the corrected single-escape expression. Later platform audit run [46685787727](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46685787727) passed every step, including compatibility test, npm audit, critical/high gate, preview, and artifact upload. Later platform domain run [46703601476](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46703601476) passed backend unit tests and all seven retention/room/entitlement emulator integration steps.
- **Disposition:** `CLOSED_SUPERSEDED_BY_VERIFIED_FIX` for the observed failure on the old SHA. Current-head CI still needs its own fresh dedicated run to establish current-HEAD validation; no claim of current-HEAD execution is made here.

### 3.2 Flutter CI — run 46595044076

- **Branch/SHA:** `main` / `27213743014efcc6da5e3998158fa4b7add7b51b`
- **Job/Step:** `validate` / `Run tests`.
- **Root cause:** the Android download-policy test fixtures used host strings containing spaces (for example, `X-MOOD PLATFORM.example`). The implementation correctly rejects whitespace in host entries; the fixture contradicted the policy.
- **Current source check:** the current platform test uses normalized hyphenated hostnames and retains negative tests for malformed hosts, wildcard entries, credentials, and non-HTTPS URLs.
- **Verification:** the Flutter analysis and unit/widget-test job passed in later domain run [46703601476](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46703601476).
- **Disposition:** `CLOSED_SUPERSEDED_BY_VERIFIED_FIX` for the old SHA.

### 3.3 Economy regression — run 46595044052

- **Branch/SHA:** `main` / `27213743014efcc6da5e3998158fa4b7add7b51b`
- **Jobs:** wallet/store emulator regression and backend unit regression.
- **Root causes observed:** the Firestore rules emulator emitted `Path segment cannot be empty`, causing rules setup hooks to return HTTP 500; the backend unit suite also contained stale module/terminology expectations from before the X-MOOD rename.
- **Verification:** later economy run [46703697160](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46703697160) passed compilation, wallet/store atomicity, featured-ad reward policy, room-rental replay, email reward-cycle, owner audit-chain, and Firestore/Storage security-rules regression steps. The later domain run [46703601476](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46703601476) passed the backend unit suite and retention/room integration tests.
- **Disposition:** `CLOSED_SUPERSEDED_BY_VERIFIED_FIX` for the observed failing SHA.

### 3.4 Functions Dependency Override Candidate — run 46595165609

- **Branch/SHA:** `main` / `36a8f3c6b06f12aa7bddd02fc1931cd83a769a24`
- **Job/Step:** candidate job / `Run Functions build and full unit suite`.
- **Root causes observed:** a stale import referenced `../lib/X-MOOD PLATFORM-media-plane` instead of the canonical normalized module; terminology tests still expected the old documentation path and wording.
- **Current source check:** the current canonical source imports `./x_mood_media_plane`, the module exists, and the current test inventory contains `x_mood_media_plane.test.js` and `platform-terminology-docs.test.js`. Later platform domain run 46703601476 passed the complete backend unit-test step.
- **Disposition:** source/test regressions are superseded by later current-tree corrections and successful domain verification. The dedicated dependency-candidate workflow itself has not been rerun on the current HEAD; its candidate-only path remains not independently verified.

## 4. Lab failure findings

### 4.1 Lab Flutter Safe Regression — run 46687545417

- **Branch/SHA:** `main` / `d3dd814fabf4289425c349b5406fa60b4f38dead`
- **Job/Step:** Flutter analysis and unit/widget tests / `Run Flutter unit and widget tests`.
- **Root cause:** two test fixtures used hostnames with spaces; the allow-list implementation intentionally rejects whitespace.
- **Current source check:** current fixtures use valid normalized hostnames and retain rejection tests for malformed inputs.
- **Verification:** later lab safe regression [46688007219](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46688007219) passed Dart analysis and all Flutter unit/widget tests on SHA `33f3180fe05e02aaa7a33bc9fde8ea59d69f6377`. The current `main` test file has the same blob SHA as that successful revision.
- **Disposition:** `CLOSED_SUPERSEDED_BY_VERIFIED_FIX`.

### 4.2 Lab Dependency Security Audit — run 46685585083

- **Branch/SHA:** `main` / `7ce31ec06aaed6d1b256f2d07c52e42597147ed7`
- **Job/Step:** Functions dependency audit / compatibility verification.
- **Root cause:** the same over-escaped dependency-preview log-path assertion identified in the platform.
- **Verification:** later lab audit [46685797849](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46685797849) passed compatibility verification, npm audit, critical/high advisory enforcement, preview generation, and artifact upload. Current lab test blob matches the corrected platform test blob.
- **Disposition:** `CLOSED_SUPERSEDED_BY_VERIFIED_FIX`.

### 4.3 Lab candidate/economy failures — runs 46637195610 / 46637187565

- **Branch/SHA:** `main` / `0cc9df885fbd6f7bf7bd198960bd40447e6b222f` and `b63124c1cc51508920d089d2a46e6ee967293b2b`.
- **Root causes observed:** stale media-plane module path (`./X-MOOD PLATFORM-media-plane`); Firebase Emulator CLI reported `Too many arguments` for several integration invocations; the candidate audit gate also reported unresolved critical/high candidate advisories at that historical revision.
- **Current governance and workflow state:** the lab is not the canonical product source. Its `economy-regression.yml` and `dependency-remediation-candidate.yml` are now retired read-only guards explaining that canonical backend/economy validation belongs to the platform. Current lab source uses the normalized `./x_mood_media_plane` module path and the module exists.
- **Disposition:** duplicate lab product-validation workflows are `RETIRED_BY_CURRENT_REPOSITORY_ROLE`, not represented as a successful lab economy test. Canonical platform economy and backend verification is evidenced separately by runs 46703697160 and 46703601476. A fresh lab backend/economy run is neither required for the lab's supporting role nor authorized as a substitute product suite.

### 4.4 Lab Flutter lockfile validation — run 46632110496

- **Branch/SHA:** `main` / `39c947af15419ea41cf2fec49acd71cbf0b870d0`.
- **Failure:** analyzer reported 14 issues in the incomplete mirrored application UI.
- **Current governance and workflow state:** the lab's duplicate Flutter CI and lockfile-validator workflows are now read-only retirement guards. The separate `Lab Flutter Safe Regression` remains active and passed run 46688007219.
- **Disposition:** the obsolete duplicate app validator is `RETIRED_BY_CURRENT_REPOSITORY_ROLE`; the separate safe lab test suite is verified successful. This is not a claim that the lab is a complete second Flutter application.

## 5. Historical branch failures and simulation boundary

The failure lists also contain many runs from the former `codex/mawda-full-platform-implementation` branch. The current Owner authorization and charter designate `main` as the sole permitted branch. No old branch was modified or rerun. Those records remain historical evidence and require separate classification against the corresponding mainline fixes; they must not be reactivated as current work.

A historical 5,000-persona simulation workflow run exists in the lab failure history on the former branch (run `45991096669`). It was not rerun. The current charter requires a new, exact-scope Owner approval before any future engine or simulation-specific test execution.

## 6. Governance inconsistency corrected

The previous `DEPLOYMENT_APPROVAL_POLICY.md` stated that GitHub reported `protected=false` for both main branches. Current direct evidence differs:
- Branch inventory reports `protected=true` for the only branch, `main`, in both repositories.
- Both repositories have an active `X-MOOD-MAIN-ONLY` ruleset. It excludes `refs/heads/main` and restricts branch creation, update, and deletion for other refs.
- Direct reads of `branches/main/protection` return HTTP 403 `Resource not accessible by integration`.

The policy was corrected in both repositories to reflect these facts without overstating main's required-check protection. The active ruleset supports single-main enforcement but does not itself protect main because main is excluded. Exact main branch-protection settings and required checks remain not independently verifiable through the connected integration.

- Updated policy blob SHA in both repositories: `73635f1f32eed7d0b6c564185b88c03bf9af7164`.
- Platform policy commit: `db2bc68105e59ee2da41892a81450ae8d0bde892`.
- Lab policy commit: `3fefe2b54e80de4a0c8bb7f0fc6035e5c65614d2`.

## 7. Files changed and tests

Only the governance file below was changed in this review:
- `docs/governance/DEPLOYMENT_APPROVAL_POLICY.md` — corrected stale branch-protection evidence in both repositories; no application code, workflow definition, production configuration, or simulation engine was changed.

Tests were not executed directly in this session. The following actual GitHub Actions results were inspected:
- Platform Domain Regression [46703601476](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46703601476): Flutter analysis/widget tests passed; backend unit tests passed; all seven retention, room, entitlement, store, call, and reward emulator integration steps passed.
- Platform Economy Regression [46703697160](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46703697160): compilation and all listed wallet/store, reward, room-rental, email reward, owner audit, and Firestore/Storage rules steps passed.
- Platform Dependency Security Audit [46685787727](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46685787727): all steps passed, including compatibility verification, npm audit, critical/high gate, and evidence upload.
- Lab Flutter Safe Regression [46688007219](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46688007219): Dart analysis and Flutter unit/widget tests passed.
- Lab Dependency Security Audit [46685797849](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46685797849): all steps passed, including compatibility verification, npm audit, critical/high gate, preview, and artifact upload.

These are observed historical run results on the listed SHAs, not newly executed tests on the final documentation SHAs in Section 1.

## 8. Remaining work and blockers

1. Inspect the remaining historical failure records and old-branch runs in SHA groups, distinguishing superseded historical failures from any defect that persists on current `main`.
2. Re-run or otherwise obtain a dedicated current-main result for the platform dependency-candidate workflow before calling that workflow path independently verified. Do not use an old-SHA rerun as proof of current-head correctness.
3. Revalidate exact `main` branch-protection settings and required status checks through an authorized GitHub settings view; the connected integration receives HTTP 403 for the branch-protection details endpoint.
4. Continue document inventory, pre-cutoff semantic classification, duplicate/reference reconciliation, and code/document/test traceability under the unified policy.
5. Keep the 5,000-persona engine and simulation-specific suites approval-gated. No simulation run is requested or implied by this report.

No production, billing, live Firebase/Google Cloud, data deletion, iOS identity, signing, or secret changes were made.
