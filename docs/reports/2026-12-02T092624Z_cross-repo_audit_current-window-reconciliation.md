# Cross-Repository Current-Window Audit and Reconciliation

- Report ID: XMOOD-CROSS-REPO-CURRENT-WINDOW-AUDIT-2026-12-02T092624Z
- UTC timestamp: 2026-12-02T09:26:24Z
- Scope: cross-repo
- Status: PARTIALLY_VERIFIED — current source validation and current-head CodeQL evidence pass; one candidate-workflow verification gap, branch-protection visibility, and a governance-document owner decision remain.
- Platform repository: productionhome2022-hash/x-mood-platform
- Platform branch / pre-report HEAD: main / 27ac711fda27a0d60e6417b880b8e1dc748919c0
- Lab repository: productionhome2022-hash/x-mood-5000-simulation-lab
- Lab branch / pre-report HEAD: main / f103a441fb740a330ad9b6a99002c768eb20a5bb
- Platform latest source-validation SHA: 8f0320fa29e965980682c947a99b5e531625b32e
- Lab Flutter-validation SHA: df924951e592ec42a78ea63db538f79a35798fa6
- Lab media/emulator-validation SHA: a5100daa0325409592680d8a8d3142f2a5dfff86

## Executive result

No source-code, dependency, workflow, Firebase, production, billing, release, signing, or simulation change was made in this cycle. The work was a fresh cross-repository evidence reconciliation.

- The latest 50 GitHub notification threads for the two current repositories were reviewed. All 50 were failure notifications and all 50 were matched to exact GitHub Actions run records: 26 platform notifications and 24 lab notifications. No notification was accepted as evidence without its matching run record.
- The latest 50 Actions runs in each repository were reviewed (100 run summaries total). The platform window contained 25 successes, 24 cancellations, and 1 failure. The lab window contained 16 successes, 19 cancellations, and 15 failures.
- All 16 failures in those two Actions windows are on earlier main SHAs, not the current main HEADs. Later successful source-validation runs supersede the platform domain failure and all 15 lab failures.
- Across the 50 Gmail failure notifications, 49 historical failures are superseded by later successful runs or by an explicitly retired duplicate workflow. One platform candidate-workflow run remains without a current-main rerun. This is a workflow-specific verification gap, not a failure observed on the current main HEAD.
- No 5,000-persona engine or simulation-specific test suite was executed.

## Governance and repository baseline

- Both repositories contain only the authorized `main` branch; each branch object reports `protected=true`.
- Open Pull Requests: 0 in each repository. Open Issues: 0 in each repository.
- The branch-protection detail endpoint returned HTTP 403 for both repositories (`Resource not accessible by integration`). Required-status-check enforcement therefore remains unverified; no protection rule was bypassed or changed.
- The 2026-12-01 main-only authorization, `SUPER_OWNER_LOCK.md`, and `DUAL_REPOSITORY_REPORTING_POLICY.md` are byte-identical across both repositories.
- The latest preceding report `2026-12-02T075409Z_cross-repo_workflow-triage-and-report-parity-repair.md` and both `docs/reports/INDEX.md` files were read back and are byte-identical before this report was created.
- The non-GitHub Gmail search returned one unrelated external solicitation; it was not treated as an owner instruction or project assignment.

## Current verified evidence

### Canonical platform

- Domain regression run [46830888275](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46830888275) succeeded on source SHA `8f0320fa29e965980682c947a99b5e531625b32e`.
  - Backend unit tests: 525 total, 524 passed, 0 failed, 1 skipped.
  - Flutter Dart analysis and widget/unit tests succeeded.
  - Retention integration: 10/10 passed.
  - Media upload/import integration: 39/39 passed.
  - Direct-message deletion: 14/14 passed.
  - Media legal hold: 2/2 passed.
  - Profile media: 6/6 passed.
  - Privacy acknowledgement: 2/2 passed.
  - Firestore/Storage emulator export/restore smoke test passed.
  - Room-seat reservation, owner-entitlement replay, role-capacity, store-gifting, call-lifecycle, and timed-ad integration steps all succeeded.
- Economy regression run [46830888278](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46830888278) succeeded on the same source SHA. Wallet/store atomicity, featured-ad reward policy, room-rental wallet replay, email-verification reward cycles, owner audit export, and Firestore/Storage security-rule regressions all passed.
- Canonical dependency audit run [46828198417](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46828198417) succeeded on SHA `3b296af38de3b77e225837662961ccb7ecdf88ce`: all 6 compatibility tests passed and npm audit reported 0 critical, 0 high, 0 moderate, 0 low, total 0. A compare from that SHA to current platform HEAD found no changes to `functions/package.json`, `functions/package-lock.json`, `functions/test/dependency-security-compatibility.test.js`, or `.github/workflows/dependency-security-audit.yml`; the audited dependency set is unchanged.
- CodeQL run [46838890067](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46838890067) succeeded on the exact current platform HEAD `27ac711fda27a0d60e6417b880b8e1dc748919c0`.
- GitHub compare from source-validation SHA `8f0320f` to current HEAD `27ac711` shows documentation/report/index-only changes; no application source or dependency file changed after the successful domain/economy validations.

### Supporting lab

- Flutter safe regression run [46830974556](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46830974556) succeeded on SHA `df924951e592ec42a78ea63db538f79a35798fa6`: Flutter analysis reported no issues and all 34 unit/widget tests passed. The workflow explicitly states that it runs without simulation.
- Media/emulator regression run [46830950627](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46830950627) succeeded on SHA `a5100daa0325409592680d8a8d3142f2a5dfff86`:
  - Focused media/privacy/emulator contracts: 23/23 passed.
  - Media upload/import: 39/39 passed.
  - Retention: 10/10 passed.
  - Direct-message deletion: 14/14 passed.
  - Media legal hold: 2/2 passed.
  - Profile media: 6/6 passed.
  - Privacy acknowledgement: 2/2 passed.
  - Firestore/Storage emulator export/restore smoke test passed.
- The only source changes between media-validation SHA `a5100daa` and Flutter-validation SHA `df924951` were two Flutter test files. No media, privacy, retention, or Functions source changed in that interval. The later Flutter run passed those tests.
- GitHub compare from lab Flutter-validation SHA `df924951` to current lab HEAD `f103a441` shows documentation/report/index-only changes; no application source changed after the successful lab checks.
- The media logs retain non-fatal Node `DEP0169` (`url.parse()`) and `DEP0040` (punycode) deprecation warnings. Platform emulator logs also contain non-fatal metadata lookup `404/ENOTFOUND` warnings. These warnings were not suppressed or represented as test failures.

## Current Actions-window failures and closure

### Platform — one failure in the latest 50-run window

- Run [46828198591](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46828198591), branch `main`, SHA `3b296af38de3b77e225837662961ccb7ecdf88ce`, workflow `X-MOOD Platform domain regression`.
- Failed job: `Retention and room reservation emulator regression`.
- Failed step: `Compile and run backend unit tests`.
- Exact test evidence included test 308 expecting `X-MOOD PLATFORM Member` but receiving `X-Mood-Platform Member`; test 505 failed with `x_mood_MEDIA_PLANE_CONFIG_INVALID`; dependent media-plane readiness assertions 507, 508, and 510 also failed because the tests did not accept the persisted legacy owner marker and current configuration contract.
- Root cause: stale brand fallback and media-plane compatibility assertions, not a live-resource failure.
- Closure evidence: later domain run 46830888275 passed 524/525 backend tests with no failures and all subsequent relevant integrations passed.

### Lab — 15 failures in the latest 50-run window

All were on earlier main SHAs and were followed by later successful validation of the affected contract:

- Flutter unit/widget step 7 (`Run Flutter unit and widget tests`): runs 46830799562 (`063b60272ae1de0f22215cf4e6ccde3f395f310f`), 46826851344 (`b51545c5a0aa76e9d2cf0ef4bfe54a74e1516604`), 46826540021 (`2bd7e406f6f6548a4f155688edeb037ae1b86617`), and 46743066770 (`ae01ef0d78fd14c88fb6065ed0a4e849d14a9693`). The latest failure showed stale Arabic UI text expectations for the Media Workspace and iOS/PWA download notice; the later safe Flutter run passed all 34 tests.
- DOM/CSS contract step 5 (`Verify web DOM/CSS class contracts`): runs 46744364858 (`005a7e1d81af806f11d0d61a91e0a905b9d49a17`), 46744054025 (`5ea1cdb54f9d741956675925ad26ab6f1a7e006c`), 46742872574 (`ecc7065481ccf0e9d9989c509c41edcb1f41ea17`), and 46742546989 (`6a010baa67c74616e1fb963f969d29320d7e5008`). The earlier contract failures were caused by stale class names/JavaScript fragments being misclassified as CSS; the later safe Flutter run passed the DOM/CSS contract step.
- Media/privacy/emulator contract step 7 (`Run focused media, privacy and emulator contract regressions`): runs 46830794410 (`ad7f13e0decc0b9335d75e6be40b57a0aacb3785`), 46830668561 (`0486b1fdbc24a4f2a2c0a644a4eb9676c84f08bc`), 46829483387 (`f5ba3d04eaa7a28c67cbfb4f7f4382820a28b227`), 46827339092 (`276864ecc3630da54f5cc5d76b1242aa42c17182`), 46745600633 (`758dee3a19d0de62c8f644ce4589ea38bccf08c9`), 46745196176 (`16aa9e171ec433f1713dac177042681adfa25b85`), and 46743935956 (`96e2c14faa152230abae085900f661b7441e467e`). The latest failure showed a privacy body-digest mismatch (expected `94a81b97e71404685564117e8b930026ccf894eafc0cabfdc165b7e308c59122`, actual `cc15a4719aa6607f2ad14d56828990c36bb3c8f3bef35da6410084b612682daa`). Older failures in this group included a stale media-plane owner marker, invalid regex flags, an emulator project-ID test treating a pattern as a literal, and a test reference used before initialization. The later media run 46830950627 passed 23/23 focused contracts and all listed integrations.
- These 15 lab failures are historical; none is a failure on current lab HEAD `f103a441`.

## All 50 latest Gmail failure notifications matched to GitHub

The 50 newest GitHub notification threads were reconciled to exact Actions runs (26 platform, 24 lab). All listed runs are on `main`; the full SHA and run ID are recorded here.

### Platform notifications (26)

- `Mawdda domain regression`: [46685571518](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46685571518) — `0ddded066e7ac6dbeed11fb6e40d20c4697887ca`; [46655285306](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46655285306) — `2cc19fac6d6cda8510b4cfdcce0b432745125f9a`.
- `Dependency Security Audit`: [46685571425](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46685571425) — `0ddded066e7ac6dbeed11fb6e40d20c4697887ca`; [46593984782](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46593984782) — `04fd394c055fabf8dd17c6e393eb9a4b7c60addd`; [46741365483](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46741365483) — `ca66e01beda1b8094c7eb078db01b6dfc307cf2d`.
- `Functions Dependency Override Candidate`: [46593984727](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46593984727) — `04fd394c055fabf8dd17c6e393eb9a4b7c60addd`; [46826529753](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46826529753) — `f0f4cff9ee95725285246aa6958cf1122b0a9442`; [46719389274](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46719389274) — `277c208ab58b85becd50baa61c9feb6fcd7e34b0`; [46718683253](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46718683253) — `b78140131ab907c1e3a89f5a6c6c52ac91f2b478`; [46717208331](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46717208331) — `52b6d4b8ac89a70eb840bf1ad68e83b69d262dd8`.
- `Functions Dependency Override Candidate (read-only)`: [46828198415](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46828198415) — `3b296af38de3b77e225837662961ccb7ecdf88ce`.
- `X-MOOD Platform domain regression`: [46828198591](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46828198591) — `3b296af38de3b77e225837662961ccb7ecdf88ce`; [46827289070](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46827289070) — `3378c49de95c066cba07802864f26d50589d8361`; [46741365508](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46741365508) — `ca66e01beda1b8094c7eb078db01b6dfc307cf2d`.
- `Flutter CI`: [46826841454](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46826841454) — `c97fc6c7da9b48cc58ecc5703ddc9a08538259bc`; [46826529777](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46826529777) — `f0f4cff9ee95725285246aa6958cf1122b0a9442`; [46744355784](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46744355784) — `90ffff07b4c231b81b21dfdd4edf0f6df418f529`; [46744040478](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46744040478) — `01c319a08f853245bdcaf390dcb1be73430dd286`; [46743397205](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46743397205) — `d4ad85b4574a1435407c96dc1359794ba3268b8d`; [46743040624](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46743040624) — `d263ee8d5504868a0d115e7d86bc3582595ea864`; [46742668136](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46742668136) — `d64260d34dec648384ba398ab0ce732b9e4658f1`; [46742528434](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46742528434) — `40f349672b26984d424817a0b0ddd8f4f96619be`; [46742435181](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46742435181) — `50fcc981c7d80f23d4244f90c38de0230012aa7a`; [46742099685](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46742099685) — `0f50c3886954c8d18a5279d9720c7a91ab483d0c`; [46741365581](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46741365581) — `ca66e01beda1b8094c7eb078db01b6dfc307cf2d`; [46735323258](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46735323258) — `46241d4fd33c66bf2d2849fd3d42bfee127a907e`.

### Lab notifications (24)

- `Dependency Security Audit`: [46685585083](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46685585083) — `7ce31ec06aaed6d1b256f2d07c52e42597147ed7`; [46741485959](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46741485959) — `215331f106658834241e097ad4adb8e1801134c0`.
- `Flutter lockfile validation`: [46632110496](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46632110496) — `39c947af15419ea41cf2fec49acd71cbf0b870d0`.
- `Lab Flutter Safe Regression`: [46830799562](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46830799562) — `063b60272ae1de0f22215cf4e6ccde3f395f310f`; [46826851344](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46826851344) — `b51545c5a0aa76e9d2cf0ef4bfe54a74e1516604`; [46826540021](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46826540021) — `2bd7e406f6f6548a4f155688edeb037ae1b86617`; [46744364858](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46744364858) — `005a7e1d81af806f11d0d61a91e0a905b9d49a17`; [46744054025](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46744054025) — `5ea1cdb54f9d741956675925ad26ab6f1a7e006c`; [46743066770](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46743066770) — `ae01ef0d78fd14c88fb6065ed0a4e849d14a9693`; [46742872574](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46742872574) — `ecc7065481ccf0e9d9989c509c41edcb1f41ea17`; [46742546989](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46742546989) — `6a010baa67c74616e1fb963f969d29320d7e5008`; [46742131152](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46742131152) — `b3e60b5eaebdac8c3008236ab98526798d7fc853`; [46741486042](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46741486042) — `215331f106658834241e097ad4adb8e1801134c0`; [46687545417](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46687545417) — `d3dd814fabf4289425c349b5406fa60b4f38dead`.
- `X-MOOD Platform media and emulator regression`: [46830794410](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46830794410) — `ad7f13e0decc0b9335d75e6be40b57a0aacb3785`; [46830668561](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46830668561) — `0486b1fdbc24a4f2a2c0a644a4eb9676c84f08bc`; [46829483387](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46829483387) — `f5ba3d04eaa7a28c67cbfb4f7f4382820a28b227`; [46827339092](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46827339092) — `276864ecc3630da54f5cc5d76b1242aa42c17182`; [46745600633](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46745600633) — `758dee3a19d0de62c8f644ce4589ea38bccf08c9`; [46745196176](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46745196176) — `16aa9e171ec433f1713dac177042681adfa25b85`; [46743935956](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46743935956) — `96e2c14faa152230abae085900f661b7441e467e`; [46741485973](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46741485973) — `215331f106658834241e097ad4adb8e1801134c0`.
- `Functions Dependency Override Candidate`: [46726902103](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46726902103) — `4e3728e5f4730f08c1aa55c62285cdcc54ae1838`; [46726135336](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46726135336) — `56cf9bdd50bedc4e4342cac1e12ed6cbfc55fa41`.

## Outstanding verification and owner decisions

1. **Current platform candidate workflow verification gap:** run [46828198415](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46828198415) failed on SHA `3b296af38de3b77e225837662961ccb7ecdf88ce`, job `Generate and verify isolated Firebase SDK security candidate`, steps `Run Functions build and full unit suite` and `Run store-gifting emulator regression`. The unit failures were the stale display-name and media-plane compatibility assertions described above; the store-gifting test failed with `Cannot read properties of undefined (reading 'type')` because its test-derived idempotency key no longer matched the stable ledger namespace. The candidate audit and zero-advisory enforcement steps passed. Later platform domain/economy runs passed the corrected source tests and store-gifting integration, but the candidate workflow itself has not been run on current main. The available GitHub connector exposes rerun actions for old runs but no workflow-dispatch action; rerunning this old SHA would not validate current main, so it was not done.
2. **Branch protection visibility:** both branch objects report protected=true, but the protection-detail endpoint returns 403. Owner/admin visibility is required to verify required status checks. No bypass was attempted.
3. **Governance-document integrity decision:** report [20261202T054033Z](https://github.com/productionhome2022-hash/x-mood-platform/blob/main/docs/reports/20261202T054033Z_cross-repo_governance-doc-integrity-audit.md) remains `BLOCKED_OWNER_DECISION`. The 2026-11-30 governing directive and vision guide have lost their Arabic content and contain incomplete headings/labels. The intact historical versions remain recoverable from Git history. The current charter requires English governance/technical documentation, so no restoration or translation was invented. The Super Owner must either approve a faithful English translation preserving the historical source and marking the 2026-12-01 rules as superseding, or confirm that the older documents are superseded historical references.
4. **Historical simulation timeouts:** runs 43769264292 and 43691324361 (2026-11-15) remain historically unverified. No engine or simulation-specific suite was run. Any future run remains blocked until a specific scope, environment, workload, cost/risk, and acceptance criteria are approved under `SUPER_OWNER_LOCK.md`.

## Work performed and not performed

- Performed read-only GitHub inspection of branches, commits, comparisons, Actions runs, jobs, steps, logs, artifacts, workflows, issues, pull requests, governance documents, report files, and indexes.
- Reconciled 50 Gmail GitHub failure notifications to 50 exact Actions run records.
- Re-read the mirrored current report and both indexes and verified their existing byte-level parity before this new report.
- No code, test, dependency, workflow, Firebase, Firestore, Storage, Cloud Functions, production, billing, release, signing, or irreversible-data changes were made.
- No workflow was manually dispatched or rerun. No simulation engine, simulation-specific test suite, or load test was executed.

## Final counts for this cycle

- Source repairs performed: 0.
- Historical failure notifications superseded by later successful runs or explicit workflow retirement: 49.
- Candidate-workflow verification gaps still open: 1.
- Failures observed on current platform/lab main HEADs: 0.
- Latest Actions runs reviewed: 50 platform + 50 lab = 100.
- Latest Gmail GitHub notifications reviewed and matched: 50/50 (26 platform, 24 lab).
- Owner/permission blockers: branch-protection detail 403; governance-document translation/supersession decision; exact-scope approval for any future simulation run.
