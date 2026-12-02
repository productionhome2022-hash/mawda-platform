# Cross-Repository Governance Document Integrity Audit

- Report ID: XMOOD-CROSS-REPO-GOV-DOC-INTEGRITY-2026-12-02T054033Z
- UTC timestamp: 2026-12-02T05:40:33Z
- Scope: cross-repo
- Status: BLOCKED_OWNER_DECISION
- Authorized branch: main
- Platform HEAD before report commits: 9e3e0f71955760c4a1da294ba865d27dc492138b
- Lab HEAD before report commits: 3005681f8c73703cb8424e6368f9f2a96ebd8fb8
- Latest verified source revisions: platform 19034e6a13aa56038a00e044fdc5819b1c479382; lab 6565a3a9885bae9119d477436cb8f044976e9604

## Executive result

No new application-code defect remained on the latest verified source revisions in this cycle. The 28 GitHub failure notifications for the two current repositories were matched to exact GitHub Actions runs; later passing runs or explicit workflow retirement supersede those failures. No new code, production, Firebase, billing, or simulation changes were made.

A material governance-document integrity gap remains: the current 2026-11-30 unified pilot directive and the current vision guide have incomplete content. The last intact versions are recoverable from Git history, but the current Super Owner Lock requires governance and technical documentation to be maintained in English. Restoring Arabic verbatim would conflict with that rule; a faithful English translation or a decision to supersede/archive these documents requires the Super Owner's direction.

## Scope and repository state

- Reviewed the 50 latest GitHub notification threads: 19 for x-mood-platform, 9 for x-mood-5000-simulation-lab, and 22 for the legacy mawda-platform repository/branch. All 28 notifications for the two current repositories matched exact GitHub Actions run records. The 22 legacy notifications were not treated as current work because that repository/branch is outside the present authorization.
- Queried up to 500 platform Actions run summaries and all 84 lab run summaries; opened relevant failing jobs, steps, logs, and available artifacts.
- Both repositories have only the main branch. Both branch objects report protected=true. Reads of /branches/main/protection and /rules/branches returned HTTP 403, so required-check enforcement could not be verified. No protection rule was changed or bypassed.
- Open GitHub Issues: 0 in each repository. Open Pull Requests: 0 in each repository.
- At the time of the initial review, 81 report/evidence files were mirrored and both INDEX.md files were byte-identical. This report added the 82nd. A separate Stage 02 report was then created in both repositories under the same path with divergent contents and invalid pre-report SHAs; this cycle reconciled that report byte-for-byte and indexed it. The resulting total is 83 paired report/evidence files. docs/reports/README.md is directory guidance, not a report entry.
- A read-only relative-Markdown-link scan covered 106 links in seven mirrored core documents. It found zero broken relative links in each repository.
- Source-code comparisons show that the platform source revision 19034e6 and lab source revision 6565a3a were unchanged by the subsequent report/index-only commits. The current HEADs are later documentation-only revisions; the lab did not run a new source workflow on its documentation-only HEAD.

## Historical workflow failures and closure evidence

### Platform

- Flutter CI run 46744355784, SHA 90ffff07: the test loader failed with SyntaxError: Invalid regular expression flags in tool/web_dom_css_class_contract.test.cjs. A later Flutter CI run, 46746261028 on SHA 5b15b60, passed.
- Mawdda domain regression run 46685571518, SHA 0ddded0: dependency-remediation compatibility test expected npm-audit-preview-install.log while the workflow generated npm-audit-remediation-preview.log. The later domain regression run 46747156727 on SHA 19034e6 passed.
- Dependency audit run 46741365483, SHA ca66e01: npm audit reported one critical websocket-driver advisory. The committed lockfile now resolves websocket-driver 0.8.3. The canonical platform audit run 46746575784 on SHA 36809d7 passed with zero advisories.
- Platform economy regression run 46747156651 on SHA 19034e6 passed. The latest CodeQL run 46795461534 on the documentation HEAD 9e3e0f7 passed.

### Simulation lab

- Flutter safe regression run 46741486042, SHA 215331f: android_download_policy_test.dart demonstrated that a path-traversal URL, https://x-mood-platform.example/a/../app.apk, was accepted. The current shared policy inspects the raw URL path before URI normalization and the tests cover dot-segments, encoded separators, backslashes, double encoding, malformed escapes, and NUL. Later safe regression run 46746298170 on SHA 501edf5 passed.
- Media/emulator regression run 46743935956, SHA 96e2c14: invalid regular-expression flags in the media-emulator contract test. Run 46745196176, SHA 16aa9e1: the emulator project-ID contract test treated a pattern as a literal project ID. Run 46745600633, SHA 758dee3: ReferenceError, Cannot access 'candidate' before initialization, in the test. The later media/emulator regression run 46747190592 on SHA 6565a3a passed.
- Dependency audit run 46741485959, SHA 215331f: the artifact recorded one critical websocket-driver vulnerability for versions <=0.8.0, with a fix available. The mirrored lockfile now resolves 0.8.3; the canonical platform audit passed with zero advisories. The duplicate lab dependency-audit workflow is now a read-only retirement guard.
- Dependency candidate run 46726902103, SHA 4e3728e: a later candidate run 46744216585 on SHA dba174bc passed before the duplicate lab candidate workflow was retired.
- The lab economy-regression failure 46637187565 was caused by a stale import of the renamed media-plane module. The lab Flutter lockfile workflow failure 46632110496 arose from analysis against incomplete mirrored application UI sources. Both current lab workflows are read-only retirement guards; neither was rerun.
- The current lab dependency-audit, economy-regression, Flutter-lock, and dependency-candidate workflow definitions are read-only retirement guards. The active lab Flutter-safe and media/emulator checks do not execute the 5,000-persona engine.

### Historical 5,000-persona verification gate

Runs 43769264292 and 43691324361, both from 2026-11-15, failed with 10 ABORTED: Transaction lock timeout errors at test/persona-load.integration.test.js:293. The current tree does not contain run-persona-simulation.yml, and the old artifacts are no longer available from the artifact API. These failures remain historically unverified; they are not represented as current CI failures. No engine or simulation-specific suite was run. Any future run remains subject to exact per-run approval under SUPER_OWNER_LOCK.md.

## Governance-document integrity finding

The current file docs/governance/MAWDDA_UNIFIED_PLATFORM_INTEGRATION_AND_PILOT_GOVERNING_DIRECTIVE_2026-11-30.md has blob 60fc393dfda95b5ba0cde46a0dc10dfe32395d84 in both repositories, 5,103 characters, 217 lines, and zero Arabic code points. The last intact shared blob is 7f2b50d52579d2bfb86e1f60de6e3191c5be2612, present in platform commit fd66a0f207060bb8b416134e1e74d61b4c834b5a and lab commit 66a60299726c7617220383ca3ed4719d62fe9e5b; it contains 21,840 characters, 273 lines, and 14,238 Arabic code points. The lossy rewrite is visible in platform commit 9f7da78c9e47326dbf3c8d458f7f3997236dff15 and lab commit 605771f5b034e269a1e2d88139fc0a89ee7e8280.

The related docs/governance/VISION_AND_PLATFORM_GUIDE.md also lost its Arabic content in those commits. Its previous platform and lab blobs were 805b8505047582db26287452464a284f9893cf88 and 1a4194330e24048fb5672b01c4693a1369e584af; current blobs are efb196624a956930ff1206f75000a500537b7804 and b61b2c916db597322f83a6d3af310c9273d03b36. The current versions contain zero Arabic code points and have incomplete headings/labels.

The current OWNER_MAIN_ONLY_EXECUTION_AUTHORIZATION_2026-12-01.md and SUPER_OWNER_LOCK.md are present and identical in both repositories. They establish main as the only authorized branch, direct commits without PR branches, mandatory root-cause repair, English-only governance/technical documentation, and a strict approval gate before any 5,000-persona engine or simulation-specific test execution. Their current branch and simulation rules supersede conflicting older wording in the 2026-11-30 directive.

No historical content was overwritten or reconstructed in this cycle. The original full documents remain recoverable from the cited Git commits. A translation or replacement of a governing document was not attempted because it could change the meaning of approved policy.

## Follow-up: Stage 02 report parity reconciliation

The Stage 02 report was independently created after this report under the same path in both repositories, but the two drafts had different blobs and were absent from INDEX.md. The draft pre-report SHAs did not resolve, and the dependency snapshot was stale relative to the current committed manifests and lockfiles. The two drafts have now been replaced with one cross-repository report, with valid parent SHAs, current dependency versions, the canonical zero-advisory audit result, and a matching index entry. Both copies are byte-identical.

## Tests and validation actually performed

- Read-only GitHub branch, commit, tree, workflow-run, job, step, log, artifact, issue, and pull-request inspection.
- Gmail notification reconciliation: 50 latest threads; 28 current-repository notifications matched to GitHub run IDs.
- Static source comparison confirmed no application-source changes between the cited passing source revisions and the subsequent documentation-only revisions.
- Current lockfile inspection confirmed websocket-driver 0.8.3 in both repositories.
- Static relative-Markdown-link scan: 106 links checked across seven mirrored core documents; zero broken links in each repository.
- Report inventory and index comparison: 83 paired reports and identical indexes before this report.
- No Flutter, Node, emulator, build, CodeQL, or simulation command was executed locally in this cycle. Existing successful Actions results are cited above; they are not represented as tests run in this cycle.

## Remaining work and owner decisions

1. Approve a faithful English translation of the 2026-11-30 pilot directive and vision guide, preserving the historical source and explicitly marking the 2026-12-01 main-only and simulation rules as superseding older wording; alternatively, confirm that these older documents are superseded and should remain historical references only.
2. Provide the necessary GitHub administrative visibility or owner decision to verify required branch-protection checks. The current API read returned 403; no bypass or rule change was attempted.
3. Keep the two 2026-11-15 simulation lock-timeout failures classified as unverified until the Super Owner approves a specific simulation run with its exact scope, duration, environment, risks, and acceptance criteria.

## Change and safety statement

This report is documentation-only. No application code, simulation engine, simulation test, workflow, branch-protection rule, production resource, Firebase resource, billing setting, signing identity, or live retention/deletion policy was changed. No deployment, merge, financial transaction, or 5,000-persona simulation was performed.


## Evidence links

- [Platform latest main CodeQL scan — run 46819497793, in progress at last check](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46819497793)
- [Platform Flutter CI failure — run 46744355784](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46744355784) · [later passing run 46746261028](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46746261028)
- [Platform domain regression failure — run 46685571518](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46685571518) · [later passing run 46747156727](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46747156727)
- [Platform dependency audit pass — run 46746575784](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46746575784)
- [Lab Flutter-safe failure — run 46741486042](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46741486042) · [later passing run 46746298170](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46746298170)
- [Lab media/emulator failure — run 46745600633](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46745600633) · [later passing run 46747190592](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46747190592)
- [Historical 5,000-persona run 43769264292](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/43769264292) · [historical run 43691324361](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/43691324361)
- [Platform 2026-11-30 directive before content reduction](https://github.com/productionhome2022-hash/x-mood-platform/commit/fd66a0f207060bb8b416134e1e74d61b4c834b5a) · [lab source commit](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/commit/66a60299726c7617220383ca3ed4719d62fe9e5b)
- [Platform content-reduction commit 9f7da78](https://github.com/productionhome2022-hash/x-mood-platform/commit/9f7da78c9e47326dbf3c8d458f7f3997236dff15) · [lab content-reduction commit 605771f](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/commit/605771f5b034e269a1e2d88139fc0a89ee7e8280)
- [Current main-only authorization](https://github.com/productionhome2022-hash/x-mood-platform/blob/main/docs/governance/OWNER_MAIN_ONLY_EXECUTION_AUTHORIZATION_2026-12-01.md) · [current Super Owner Lock](https://github.com/productionhome2022-hash/x-mood-platform/blob/main/docs/governance/SUPER_OWNER_LOCK.md)
