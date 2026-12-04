# Current-window Actions and Gmail reconciliation

- **Report ID:** XMOOD-2026-12-02T135203Z-CURRENT-WINDOW-RECONCILIATION
- **UTC timestamp:** 2026-12-02T13:52:03Z
- **Scope:** cross-repo
- **Status:** audit-reconciled; one scanner reproducibility defect remains open; no source-code change made in this cycle
- **Title:** Reconcile the latest 50 Actions runs per repository, recent GitHub notifications, historical failures, and reporting-count discrepancy

## 1. Governance and repository baseline

- **Platform repository:** productionhome2022-hash/x-mood-platform
  - Authorized branch: main
  - HEAD at review start: 5797128420e7b2cc7f39d5d1273d13c0ef53c167
  - Latest source-code validation remains on f14f58757dde30ae024451f517a125f88d965488; later commits in this window are documentation/report-index changes.
- **Lab repository:** productionhome2022-hash/x-mood-5000-simulation-lab
  - Authorized branch: main
  - HEAD at review start: f923878e2cd22150e61d304e49c57ec7b38de9a9
  - Latest relevant source/test evidence remains on df924951e592ec42a78ea63db538f79a35798fa6, 798cf8eab11645541f38e3233543cd0df5e9a7c9, and 533f5a642f80b893ab878b7d664834044f5f2c26. Later commits in this window are documentation/report-index changes.
- The current Super Owner Lock Charter and 2026-12-01 main-only authorization were re-read in the lab; their controlling blob SHAs are 36257be6923e0d35553fe8e0719860d711062ad1 and 9267933facc208068b129e586ec25003d96b3fd9. The dual-report policy is byte-identical in both repositories at blob SHA 604fbe164caaf366fcd39bdb5d1d9bb6f71ed68a.
- Both repositories return main as protected. The branch-protection detail endpoint remains unavailable to this connection with HTTP 403. No protection settings were changed, bypassed, or inferred.
- Both repositories have zero open Issues and zero open PRs. No branch was created.

## 2. Exact Actions review window

The latest 50 workflow-run summaries on main were retrieved separately from each repository: 100 run summaries total.

| Repository | Successful | Failed | Cancelled | Reviewed |
|---|---:|---:|---:|---:|
| x-mood-platform | 43 | 5 | 2 | 50 |
| x-mood-5000-simulation-lab | 20 | 14 | 16 | 50 |
| **Total** | **63** | **19** | **18** | **100** |

The previous 13:47 report stated 21 cancellations. Re-reading the exact current 50-run windows gives 18 cancellations (2 platform and 16 lab); this report is the correction for that count.

All 19 failed runs have a later successful run for the same workflow on a later SHA. Eighteen failures are superseded by a root-cause correction and later passing evidence. One scanner install failure is no longer reproduced after the workflow changed from npm ci to npm install, but the underlying missing-lockfile reproducibility defect remains open and is not classified as repaired.

### Platform failure reconciliation

| Failed run | Failed job/step | Root cause | Later evidence and classification |
|---|---|---|---|
| [46885561406](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46885561406) | Flutter CI / validate / Analyze | Unused import of the separate group-call pricing screen; the helper referencing it was not connected to the widget tree. | Commits 3c43170 and f14f587 removed the dead duplicate path. [46893595538](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46893595538) passed on f14f587. |
| [46878572440](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46878572440) | Flutter CI / validate / Analyze | Dart syntax and widget-parenthesis errors in the profile and super-admin screens. | Corrected by subsequent source commits; [46879247869](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46879247869) and the final [46893595538](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46893595538) passed. |
| [46878169092](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46878169092) | Scanner regression / dependency audit enforcement | Seven advisories in the old scanner tree: one high and six moderate, including sharp and transitive XML, Gaxios, and UUID packages. | Dependency versions and overrides were corrected. [46879586672](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46879586672) reports zero advisories and 22 passing tests. |
| [46878431352](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46878431352) | Scanner regression / dependency audit enforcement | Five moderate advisories in the old scanner tree: @google-cloud/storage, retry-request, teeny-request, gaxios, and uuid. | Corrected by the later scanner dependency update; [46879586672](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46879586672) reports zero advisories. |
| [46879361478](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46879361478) | Scanner regression / dependency installation and audit enforcement | npm ci rejected the generated dependency tree because required transitive entries were absent from the lock tree, including gaxios@6.7.1, is-stream@2.0.1, and node-fetch@2.7.0. The workflow was subsequently changed to npm install. | [46879586672](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46879586672) passed with 22 tests and zero advisories. This does not close reproducibility: scanner/package-lock.json is still absent from the repository and scanner/Dockerfile still uses npm install. |

The scanner evidence artifacts were downloaded and inspected. The old scanner audit artifacts contained five moderate advisories and seven advisories (six moderate, one high). The later successful artifact contains a generated package-lock.json and an audit result of critical 0, high 0, moderate 0, low 0, total 0. The generated lockfile remains an Actions artifact, not a committed repository file.

A local npm verification was attempted with npm ci --dry-run, but the registry request timed out. Offline mode returned ENOTCACHED because the package tarballs are not cached locally. No lockfile was committed and no Dockerfile change was made without a completed install/build verification. The exact lockfile promotion and reproducibility repair remains open.

### Lab failure reconciliation

| Failed run group | Failed job/step | Root cause | Later evidence and classification |
|---|---|---|---|
| [46876597998](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46876597998) | Lab Functions dependency security audit / audit enforcement | One high-severity tar advisory affecting versions below 8.0.0. | The current lab lockfile resolves tar 8.0.2. [46877483168](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46877483168) reports zero critical, high, moderate, low, and total advisories. |
| 46830799562, 46826851344, 46826540021 | Lab Flutter Safe Regression / widget tests | Tests expected obsolete iOS download and media-workspace labels after the approved wording change. | [46830974556](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46830974556) passed analysis and all 34 Flutter tests. |
| 46830794410, 46830668561, 46829483387, 46745600633, 46745196176, 46743935956 | Media/emulator regression / contract and helper tests | Temporary privacy-notice/backend hash mismatch; media-plane disabled/invalid-configuration expectation mismatch; temporal-dead-zone test helper defect; and invalid Firebase Emulator demo project-ID validation. | [46876936991](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46876936991) passed the current focused media/privacy contract suite (23/23); the relevant emulator suites completed with zero failed tests. |
| 46827339092 | Media/emulator regression / media-plane contract | Test expectation did not match the fail-closed disabled/invalid media-plane behavior. | [46876936991](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46876936991) passed the current disabled-plane and health-evidence contract checks. |
| 46744364858, 46744054025 | Lab Flutter Safe Regression / web and widget tests | Invalid regular-expression flags and CSS class-token parsing treated a JavaScript selector expression as a class token. | [46830974556](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46830974556) passed the current web contract check and 34 Flutter tests. |
| 46743066770 | Lab Flutter Safe Regression / Android download-policy test | Negative-path test constructed a truncated URI. | [46830974556](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46830974556) passed the current Flutter suite. |

The media/emulator run emitted non-fatal MetadataLookupWarning messages (404/ENOTFOUND). These warnings were not suppressed. The relevant test suites completed with zero failed tests.

## 3. Gmail notification review

- Reviewed the latest 50 threads from notifications@github.com.
- Distribution: 26 platform notifications, 22 lab notifications, and 2 notifications for the legacy mawda-platform repository. The two legacy notifications refer to the old codex/mawda-full-platform-implementation branch and are outside the two current repository scopes.
- Separately reviewed three GitHub account-security messages dated 2026-12-01 between 04:54 and 04:58 UTC: one password-setup message, one password-reset request, and password-reset notifications. No reset links were opened and no account credentials or settings were changed.
- A separate search found no additional new-sign-in, two-factor, or security-key notices in the queried seven-day window.
- The connected GitHub interface does not expose the account Security Log or active-session inventory. The account-security events therefore remain unverified and require the owner to inspect GitHub Security Log, active sessions, passkeys, and two-factor authentication directly.

### Exact notification-to-run matching: 29 older notifications

All 48 workflow-failure notifications for the two current repositories were matched to exact GitHub Actions run records by repository, workflow name, main branch, and commit SHA. Nineteen are within the latest 50-run windows above; the remaining 29 notifications refer to older runs outside those windows. All 29 older runs have later successful evidence on a corrected SHA or a successor workflow. The two legacy mawda-platform notifications remain outside scope.

**Older platform notifications**

- Compatibility and audit-workflow assertions: [46685571518](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46685571518), [46685571425](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46685571425), [46655285306](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46655285306), and [46655285205](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46655285205). The failures included stale emulator project-ID assertions and checks tied to the previous audit workflow step/log shape. The later [46828198417](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46828198417) passed all six dependency-audit contract tests and reported zero advisories; later domain/retention successor runs [46830888275](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46830888275) and [46871918167](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46871918167) passed.
- Candidate and media-plane failures: [46593984727](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46593984727), [46826529753](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46826529753), [46828198415](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46828198415), [46828198591](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46828198591), and [46827289070](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46827289070). Root causes included an older candidate tree with 22 advisories (one critical, 21 moderate), a stale candidate-worktree import for the renamed media-plane module, stale member/profile and store-gifting idempotency assertions, and media-plane tests expecting old configuration/health reason fields. The later [46865592238](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46865592238) candidate job passed; its summary reported zero advisories, gRPC JS 1.14.7, and tar 8.0.2. Later domain/retention regression runs 46830888275 and 46871918167 passed.
- Flutter, PWA, and Android policy failures: [46826841454](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46826841454), [46826529777](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46826529777), [46744355784](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46744355784), [46744040478](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46744040478), [46743397205](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46743397205), [46743040624](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46743040624), [46742668136](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46742668136), [46742528434](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46742528434), [46742435181](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46742435181), [46742099685](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46742099685), and [46741365581](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46741365581). Root causes were stale brand strings in widget assertions, invalid regular-expression flags, a CSS class-token parser treating a querySelector expression as a class, and Android download negative-path tests that expected false but received true for raw/encoded traversal cases; one Analyze run also found syntax errors in the test file. The PWA scanner correction and Android path-normalization hardening landed in the subsequent commits (including 90ffff0, d263ee8, 0f50c38, 40f3496, and d64260d). The final [46893595538](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46893595538) Flutter CI run passed.

**Older lab notifications**

- [46685585083](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46685585083) failed stale cross-spawn/emulator-project-ID compatibility assertions, not a new high-severity advisory. The later [46729143287](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46729143287) passed all six audit contract tests and reported zero advisories.
- [46632110496](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46632110496) failed Flutter lockfile validation because an old downloads widget test contained an invalid constant. The later [46830974556](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46830974556) passed lockfile installation, analysis, web contracts, and all 34 Flutter tests.
- [46742872574](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46742872574), [46742546989](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46742546989), [46742131152](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46742131152), and [46741486042](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46741486042) failed the Android download path-traversal negative-path test (expected false, actual true). The later [46830974556](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46830974556) passed all 34 tests.
- [46741485959](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46741485959) reported a critical websocket-driver advisory for versions at or below 0.8.0. The current lab lockfile resolves websocket-driver 0.8.3; [46877483168](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46877483168) later reported zero advisories.
- [46741485973](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46741485973) failed two media upload/import integration cases because the callback returned 401 rather than the expected 200 and 503. The later [46876936991](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46876936991) passed the same media-callables integration file (39/39) and the focused media/privacy contract suite (23/23).

The older notification failures are therefore historical and superseded by later successful evidence. They are not added to the 19 failed runs counted in the latest 50-run Actions windows.


## 4. Current verification and remaining gates

- Platform Flutter CI: [46893595538](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46893595538) passed on the latest relevant source SHA f14f587.
- Platform CodeQL: [46893594936](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46893594936) passed both analysis jobs on that source SHA.
- Platform scanner regression: [46879586672](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46879586672) passed 22 tests and reported zero advisories; lockfile reproducibility remains open as described above.
- Lab Flutter safe regression: [46830974556](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46830974556) passed 34 tests.
- Lab media/emulator regression: [46876936991](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46876936991) passed the media-callables integration suite (39/39), the focused media/privacy contract checks (23/23), and the relevant emulator suites.
- Lab Functions dependency audit: [46877483168](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46877483168) reported zero advisories.
- These checks ran on the named code SHAs, not on the later documentation-only HEAD commits. No lab workflow was rerun in this cycle.

Open gates:
1. Commit and verify the scanner lockfile, then align CI and Docker dependency installation with the committed tree. Do not call this closed until install, audit, scanner tests, and a non-production image build pass.
2. Owner verification of the GitHub account-security events through the account Security Log and session controls.
3. Branch-protection details remain unreadable to this connection (HTTP 403); required checks cannot be independently enumerated.
4. A non-production TURN service and relay acceptance remain unverified.
5. Group-call debit, refund, idempotency, ledger, and receiver-balance settlement remain incomplete; billing stays disabled.
6. Android/iOS real-device acceptance remains unproven.
7. No 5,000-persona simulation, simulation-specific suite, load test, or expensive test was run. A separate, exact owner authorization remains required before any such execution.

## 5. Safety boundary and disposition

- No source-code changes were made in this cycle.
- No workflow was manually dispatched or rerun in this cycle. Mirrored documentation commits automatically triggered dynamic CodeQL analysis on the platform; inspected jobs contained only JavaScript/TypeScript and Actions analysis, with no deployment step. No lab workflow was triggered.
- No merge, deployment, production mutation, live Firebase/Firestore/Storage/Cloud Functions change, Cloud Run/GCS mutation, billing enablement, paid-resource creation, financial transaction, signing change, secret publication, or destructive retention action was performed.
- No 5,000-persona simulation or load test was run.
- **Counts for this cycle:** 0 source defects repaired; the latest 50-run windows contain 19 failed runs (18 superseded, 1 scanner lockfile root cause still open) and 18 cancellations; 48/48 current-repository workflow notifications were matched to exact Actions runs, including 29 older notifications, of which 29 have later successful evidence; 0 failed runs on the latest observed code revisions; 1 open engineering reproducibility defect; 3 account-security messages requiring owner verification; branch-protection detail remains inaccessible.
- No new owner decision is required for routine read-only reconciliation. The owner action needed is direct account-security verification; the simulation approval gate remains separate and unchanged.
