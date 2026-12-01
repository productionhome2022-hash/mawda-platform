# X-MOOD PLATFORM — Cross-Repository Legacy Report-Path Governance Conflict

- **Report ID:** XMOOD-CROSS-REPO-LEGACY-REPORT-PATH-CONFLICT-2026-12-01-180918Z
- **Timestamp:** 2026-12-01T18:09:18Z
- **Scope:** cross-repo
- **Status:** BLOCKED_OWNER_DECISION_REQUIRED
- **Platform repository:** `productionhome2022-hash/x-mood-platform`
- **Platform `main` HEAD at review start:** `d70f48360c0f09bda9464ba3c7557c57caa349f2`
- **Lab repository:** `productionhome2022-hash/x-mood-5000-simulation-lab`
- **Lab `main` HEAD at review start:** `4c9287ba8c01edea4cdf9063446e8e6f950d332a`

## 1. Governing authority

The following current files were read from `main` in both repositories:

- `docs/governance/OWNER_MAIN_ONLY_EXECUTION_AUTHORIZATION_2026-12-01.md` — blob SHA `00af9034f10f8369e0864a3a92bf0413c867bb0b`; `main` is the sole authorized branch and archived evidence must not be rewritten or deleted under this authorization.
- `docs/governance/DUAL_REPOSITORY_REPORTING_POLICY.md` — blob SHA `604fbe164caaf366fcd39bdb5d1d9bb6f71ed68a`; operational, audit, repair, validation and completion reports are restricted to `docs/reports/` and must be mirrored byte-for-byte.
- `docs/governance/SUPER_OWNER_LOCK.md` — blob SHA `36257be6923e0d35553fe8e0719860d711062ad1`; the charter preserves historical evidence and requires explicit owner approval before any 5,000-persona engine or simulation-specific test execution.
- The historical `audit-reports/independent-index-reconciliation-20261121.md` explicitly says to preserve original evidence paths and that future archival or deletion requires separate owner approval.

## 2. Verified report-path conflict

A recursive, non-truncated Git tree scan of each repository found **29 report-like Markdown/text files outside `docs/reports/`**: 26 under `audits/`, 2 under `audit-reports/`, and 1 under root `reports/`. The path and blob-SHA inventory is identical in both repositories. The tree also contains raw JSON/TSV evidence artifacts; those are not counted as report-like text files here.

Key records include:

- `reports/mawda-5000-run-46055971553-detailed-report.md` — historical run `46055971553` on the former `codex/X-MOOD PLATFORM-full-platform-implementation` branch, with historical lab SHA `896dd5ba40796b3ded04eac9c5d83de5938d6707` and platform SHA `fefd4cd6264f447ab1affa45a46b617f2ef9077b`. Its claimed success is **historical only** and is not accepted as current simulation verification.
- `audit-reports/independent-index-reconciliation-20261121.md` — historical audit report that explicitly requires preserving original evidence paths unless separate owner approval authorizes archival or deletion.
- `audit-reports/merged-pr-audit-20261126T173723Z/README.txt` — an audit manifest for the associated raw JSON/TSV evidence; its status as a report versus a raw-evidence manifest requires owner classification.
- The `audits/` paths include comprehensive verification reports, verification summaries, execution/test ledgers, four load-5000 report files, a 5000-persona lifecycle report, mandate-verification reports, and practical-verification reports. They are historical evidence and were not treated as current acceptance.

### Full report-like path/blob inventory (identical in both repositories)

| Path | Git blob SHA |
|---|---|
| `audit-reports/independent-index-reconciliation-20261121.md` | `ec2e1009d88fd5e38e59f60d9edfa297fb22c655` |
| `audit-reports/merged-pr-audit-20261126T173723Z/README.txt` | `2c0ba28de913084d3c8ac2fdd3b3f1e400cb7a44` |
| `audits/comprehensive-verification/full_exec_20261127T213518Z/EXECUTION_EVIDENCE_AND_WORKFLOW_LEDGER_full_exec_20261127T213518Z.md` | `3b49622c43f71b8b7c65849215750de56fa03f5e` |
| `audits/comprehensive-verification/full_exec_20261127T213518Z/INSPECTED_AND_MODIFIED_FILES_LEDGER_full_exec_20261127T213518Z.md` | `8aa4b3f5defab7ab38dd2193c8b4d59422a40523` |
| `audits/comprehensive-verification/full_exec_20261127T213518Z/MAWDA_PLATFORM_COMPREHENSIVE_VERIFICATION_REPORT_full_exec_20261127T213518Z.md` | `8b59ab2c2f9e5ff4895652e9ff849d6c48487712` |
| `audits/comprehensive-verification/full_exec_20261127T213518Z/MAWDDA_5000_LAB_COMPREHENSIVE_VERIFICATION_REPORT_full_exec_20261127T213518Z.md` | `476920c3e1851cd58b1d601444bd728608f5c78e` |
| `audits/comprehensive-verification/full_exec_20261127T213518Z/TEST_AND_SCENARIO_VERIFICATION_LEDGER_full_exec_20261127T213518Z.md` | `3b349e0b70ae1066efbc05416d22c9bc1d258931` |
| `audits/comprehensive-verification/full_exec_20261127T213518Z/VERIFICATION_RESULTS_SUMMARY_full_exec_20261127T213518Z.md` | `937eaa2bf7d2bf06de8e5363d5b1709c057d9f48` |
| `audits/full-verification/verify_suite_20261127T212550Z/CHANGE_AND_GUARDRAIL_LEDGER_verify_suite_20261127T212550Z.md` | `308241dada65e4f6c9af2a9ae8a297505d081ccb` |
| `audits/full-verification/verify_suite_20261127T212550Z/EXECUTION_EVIDENCE_verify_suite_20261127T212550Z.md` | `8f4372c505eea0fe4154a530d1d60b975e9051ae` |
| `audits/full-verification/verify_suite_20261127T212550Z/MAWDA_PLATFORM_VERIFICATION_REPORT_verify_suite_20261127T212550Z.md` | `7b1eccad125b652301dcc28e76937580643562b8` |
| `audits/full-verification/verify_suite_20261127T212550Z/MAWDDA_5000_LAB_VERIFICATION_REPORT_verify_suite_20261127T212550Z.md` | `251445910a905d6ee70ff3ad2d82d077f43483ec` |
| `audits/full-verification/verify_suite_20261127T212550Z/TEST_AND_SCENARIO_LEDGER_verify_suite_20261127T212550Z.md` | `bac25db17af6fafbef2d5cc49de32f55f013403e` |
| `audits/full-verification/verify_suite_20261127T212550Z/VERIFICATION_SUMMARY_verify_suite_20261127T212550Z.md` | `153bea95bc106f9a142ce01c9d175c047b1e9d15` |
| `audits/load-5000/load_5000_20261127T215414Z/LOAD_5000_STRESS_REPORT_load_5000_20261127T215414Z.md` | `a0234a2192aa77fbb9576340e175638c3882d09e` |
| `audits/load-5000/load_5000_cwd_20261127T215730Z/LOAD_5000_CWD_REPORT_load_5000_cwd_20261127T215730Z.md` | `ee4a6ef29089efadf8d4019d4d2296e100736ae3` |
| `audits/load-5000/load_5000_direct_20261127T215947Z/LOAD_5000_DIRECT_REPORT_load_5000_direct_20261127T215947Z.md` | `d7c569fc200c626635973f7e1a9143ded85fcbb5` |
| `audits/load-5000/load_5000_emu_diag_20261127T22:04:58Z/LOAD_5000_EMU_DIAG_load_5000_emu_diag_20261127T22:04:58Z.md` | `3c3fc05db1e0504dbc1a7bb8301ff8ebedd12097` |
| `audits/mandate-verification/mandate_verify_20261127T214059Z/CHANGES_AND_GUARDRAILS_LEDGER_mandate_verify_20261127T214059Z.md` | `cfd4d938ee3cfe11c8172e64c3f329f72147f132` |
| `audits/mandate-verification/mandate_verify_20261127T214059Z/EXECUTION_EVIDENCE_mandate_verify_20261127T214059Z.md` | `d4b684de8f42bf9d7d32b2b27bdcc8f581c15c50` |
| `audits/mandate-verification/mandate_verify_20261127T214059Z/EXECUTIVE_VERIFICATION_REPORT_mandate_verify_20261127T214059Z.md` | `a572ada80cddf1742d55926dd6271b50d6e34b25` |
| `audits/mandate-verification/mandate_verify_20261127T214059Z/RESULTS_SUMMARY_mandate_verify_20261127T214059Z.md` | `14a923e4d64308015262c012d2a82fefe0dfab9f` |
| `audits/mandate-verification/mandate_verify_20261127T214059Z/TEST_AND_SCENARIO_LEDGER_mandate_verify_20261127T214059Z.md` | `91f3397d03138dc73a2d8590711540686e3e5eee` |
| `audits/mandate-verification/mandate_verify_20261127T214059Z/WORKFLOW_AND_CONSTITUTION_LEDGER_mandate_verify_20261127T214059Z.md` | `6291ac445f83bb8bc53b57937962ef29319f035d` |
| `audits/persona-5000-lifecycle/verify_5000_20261128T063646Z/MAWDA_PLATFORM_5000_LIFECYCLE_REPORT_verify_5000_20261128T063646Z.md` | `f13810da96b2488eeb2a9283e56de4c779114e88` |
| `audits/practical-execution/practical_exec_20261127T214527Z/MAWDA_PLATFORM_PRACTICAL_VERIFICATION_practical_exec_20261127T214527Z.md` | `58baaeaa37bd04c48ecbe4d3f953be3042e20725` |
| `audits/practical-execution/practical_exec_20261127T214527Z/MAWDDA_5000_LAB_PRACTICAL_VERIFICATION_practical_exec_20261127T214527Z.md` | `6a07cf1485a3f1bc50720d50d5b24ff7651f764b` |
| `audits/practical-execution/practical_exec_20261127T214527Z/PRACTICAL_TEST_AND_POLICY_LOGS_practical_exec_20261127T214527Z.md` | `09f2928905da3781f22b8ea0426bb4f56274049f` |
| `reports/mawda-5000-run-46055971553-detailed-report.md` | `48a97a0508a85facfe38bc5efa1643e38bf8de59` |

The raw JSON/TSV artifacts and the nested merged-PR evidence directory were not moved, rewritten, or deleted. The two `docs/reports/INDEX.md` files were byte-identical at review start (blob SHA `6cb6c68af71ab8b8ee81a77482a34531c0d1071a`) and did not list these legacy report paths.

## 3. Root cause and conflict

Historical report files were retained in legacy root/audit paths while the current owner-directed reporting policy now permits report storage only in `docs/reports/`. At the same time, the current main-only authorization prohibits deleting or rewriting archived evidence, and the earlier independent audit explicitly requires preservation of original evidence paths unless a separate owner decision authorizes archival or deletion.

Therefore, silently deleting or moving these existing paths would exceed the verified preservation authority. Leaving them untouched means the current tree still contains legacy report paths outside the current reporting destination. This is a real governance conflict, not a naming error and not a reason to rewrite historical commits.

## 4. Work and evidence completed in this cycle

- Read the latest branch authorization, Super Owner Lock, dual-reporting policy, deployment approval policy, report index, and latest 17:55 UTC workflow-triage report from both repositories.
- Verified the current branch inventory contains only `main` in each repository; no open PRs or Issues were returned.
- Verified the current main-only rulesets are active but explicitly exclude `refs/heads/main`. Direct reads of each `branches/main/protection` endpoint returned HTTP 403 `Resource not accessible by integration`; exact required status-check protection remains not independently verifiable through this connection.
- Reviewed the latest 50 workflow runs in each repository:
  - Platform: 49 success, 0 failure, 1 cancelled. Latest run [46710627554](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46710627554) on the review-start HEAD completed successfully; both CodeQL analysis jobs passed.
  - Lab: 36 success, 8 failure, 6 cancelled. The failures in this 50-run window were historical and were checked against later fixes or current workflow retirement; none was a new failure on the current lab HEAD.
- Reviewed the latest 50 Gmail notification threads (50 returned; estimate 143+): 11 concerned the current platform repository, 3 the current lab repository, and 36 concerned legacy Mawdda-named repositories. Current-repository alerts were matched to GitHub run records; legacy repository notifications were not treated as current X-MOOD work.
- Inspected the latest relevant failed jobs and logs:
  - Platform run [46685571425](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46685571425), SHA `0ddded066e7ac6dbeed11fb6e40d20c4697887ca`: `Verify patched cross-spawn lockfile and emulator project identifiers` failed because the compatibility test used an over-escaped regular expression for `npm-audit-preview-install.log`. The same test caused the backend unit-test step in [46685571518](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46685571518) to fail. Later platform audit run [46685787727](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46685787727) passed, and later domain run [46703601476](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46703601476) passed the Flutter and backend/emulator jobs.
  - Lab run [46687545417](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46687545417), SHA `d3dd814fabf4289425c349b5406fa60b4f38dead`: two Android download-policy fixtures failed because their host entries contradicted the whitespace-free allow-list contract. Later safe regression run [46688007219](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46688007219) passed Dart analysis and Flutter unit/widget tests on SHA `33f3180fe05e02aaa7a33bc9fde8ea59d69f6377`.
  - Lab audit run [46685585083](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46685585083), SHA `7ce31ec06aaed6d1b256f2d07c52e42597147ed7`: the same over-escaped compatibility-test expression failed. Later lab audit run [46685797849](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46685797849) passed.
  - Lab audit run [46648512934](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46648512934) failed its emulator-project-ID compatibility assertion; the later current package manifest contains explicit demo project identifiers and the subsequent audit passed.
  - Lab Flutter lockfile run [46632110496](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46632110496) failed analysis on stale imports and dependent undefined symbols after earlier media-plane renames; the later safe regression passed. The current lab source uses the normalized `./x_mood_media_plane` import.
  - Lab candidate/economy runs [46637195610](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46637195610) and [46637187565](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46637187565) exposed the stale media-plane import and Firebase Emulator CLI `Too many arguments` invocation errors. The current lab candidate and economy workflow files are read-only retirement guards; they are not represented as successful lab product validation.
  - Lab audit run [46637179711](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46637179711) reported 1 critical and 21 moderate advisories. Later audit run `46685797849` passed with 0 critical, 0 high, and 20 moderate advisories. The 20 moderate advisories remain; the preview's `npm audit fix` exited 1, so no blind or breaking upgrade was applied.
  - Lab historical run [46488981005](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46488981005) was on the former unauthorized codex branch and failed the manual-only simulation guard due to a Ruby regex syntax error. It was not rerun; its log shows the guard failed before any persona simulation execution.
- Compared successful verification SHAs with current `main`: subsequent platform changes in the comparison were workflow/governance/report files, not application source; subsequent lab changes after the successful safe Flutter run were documentation/governance/report changes, not app source or the safe regression workflow.
- No source, workflow, dependency, production, Firebase/Google Cloud, billing, data, iOS identity, signing, secret, or simulation changes were made in this cycle. No new tests were executed directly; the test outcomes above are existing GitHub Actions evidence inspected in this cycle.

## 5. Owner decision required

Please explicitly choose one path before any legacy-path mutation:

1. **Authorize migration:** permit adding canonical copies of the legacy report records to `docs/reports/` and removing the legacy current-tree paths in a new `main` commit, while preserving all historical commits and blob history; also classify whether the merged-PR README manifest is a report or raw evidence.
2. **Authorize an archive exception:** amend the current reporting policy to allow the specifically identified legacy archive paths to remain as immutable historical evidence, with no new reports written there.

No legacy file was moved, copied, renamed, or deleted in this cycle.

## 6. Remaining work and limits

- The legacy report-path conflict remains blocked pending the owner decision above.
- Exact main-branch protection settings and required checks remain unavailable through the connected integration (HTTP 403); the current deployment policy already records this limitation.
- The platform dependency audit still reports 20 moderate advisories; a controlled Firebase SDK/CLI compatibility migration remains separate work and must not be replaced with `npm audit fix --force` or a downgrade.
- The platform dependency-candidate workflow has not been independently run on the current HEAD; no dispatch was initiated because the available connected GitHub actions operations in this session were read-only for workflow execution.
- The 5,000-persona engine and all simulation-specific suites were not run. The historical report under `reports/` is not current validation evidence.
- No production deployment, live Firebase/Google Cloud mutation, billing, destructive retention/deletion, or irreversible operation occurred.
