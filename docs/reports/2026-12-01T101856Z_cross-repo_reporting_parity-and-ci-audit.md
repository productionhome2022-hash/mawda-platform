# Cross-Repository Reporting Parity and CI Audit — 2026-12-01

- **Report ID:** 2026-12-01T101856Z-cross-repo-reporting-parity-ci-audit
- **UTC timestamp:** 2026-12-01 10:18:56 UTC
- **Scope:** cross-repo
- **Status:** COMPLETED_WITH_OPEN_FINDINGS
- **Repositories:** productionhome2022-hash/x-mood-platform and productionhome2022-hash/x-mood-5000-simulation-lab

## 1. Evidence snapshot and governing authority

The audit snapshot was taken before this report's own mirrored commits:

| Repository | Authorized branch observed | HEAD at snapshot |
|---|---|---|
| X-MOOD Platform | main | 5f0e949a81084e5a35aad91e7743db4157f5bc1e |
| X-MOOD 5000 Simulation Lab | main | d7e9964c5a8063534d0eaa484c3a25f0d5272699 |

Both repositories expose only the main branch. GitHub reports protected=false for both branches. There are no open pull requests or open issues in either repository.

The latest docs/governance/SUPER_OWNER_LOCK.md in both repositories is timestamped 2026-12-01 04:24:08 UTC and explicitly declares main as the single active branch, with all verified changes to reside on and synchronize with origin/main. The platform lock blob is f7ef8c90f7f60a26db5755328acce7eff844b786; the lab lock blob is 43a55f2b315e55805239d4dac79b738ed9a684fc.

The mandatory docs/governance/DUAL_REPOSITORY_REPORTING_POLICY.md is byte-identical in both repositories at blob 604fbe164caaf366fcd39bdb5d1d9bb6f71ed68a. It requires every report to exist under docs/reports/ in both repositories, with identical names and bytes, and requires both indexes to match.

A stale governance reference remains: OWNER_EXECUTION_AUTHORIZATION_2026-11-30.md (blob fd07188aaa8e01884330350f33154c5a2cfff849) and the older final constitution still name the former codex/ development branch. The newer 1 December Super Owner lock establishes main as the sole active branch. This cycle followed the newer single-main lock for documentation-only corrections. The older authorization document was not edited because that would be a governance amendment reserved to the Super Owner.

## 2. Completed reporting-parity repair

The prior report inventory had two unmatched owner-published audit reports:

| Report | Original location | Original blob SHA | Bytes |
|---|---|---|---:|
| Detailed platform operations audit | Platform only | b879bd079e87de9b9243a94f6ea2ce7df326b358 | 1,560,641 |
| Detailed simulation-lab operations audit | Lab only | 783a7e403b8ef8a5f5ef5ca035f62d73f945f0a0 | 489,691 |

Neither report was listed in docs/reports/INDEX.md at the start of this cycle. No content was rewritten or shortened. Each original blob was copied to the missing counterpart path using the exact UTF-8 source content, then both indexes were updated with the paired links.

Read-back verification established:

- The detailed platform report now has blob b879bd079e87de9b9243a94f6ea2ce7df326b358 in both repositories; its full 1,560,641-character content compares exactly.
- The detailed simulation-lab report now has blob 783a7e403b8ef8a5f5ef5ca035f62d73f945f0a0 in both repositories; its full 489,691-character content compares exactly.
- Both docs/reports/INDEX.md files compare exactly and had the same post-repair blob be87e25807b71b5607fd5102b8b6ab24fec81fce before this report was added.
- A full Git tree comparison found 26 files under docs/reports/ in each repository, with identical paths and blob SHAs for every file.
- All 24 report files, excluding INDEX.md and README.md, are represented in the index.
- No report copy was placed outside the two approved docs/reports/ directories.

The paired report and index commit SHAs are recorded in the completion notification, not in this mirrored report body, as required by the reporting policy.

## 3. Platform CI failure review and verified disposition

### 3.1 Historical failures superseded by a later verified source revision

The earlier platform failures were tied to the approved X-MOOD rename and English-only governance/document terminology being only partially propagated through tests and references. The rename itself is intentional and is not classified as a product defect.

The key later repair is commit 629c3704bbe57bc1368cad81b1cac98c37e42799 (fix(ci): repair X-MOOD rename regressions in isolated tests). Its changed files include the README, canonical administrative terminology, privacy acknowledgement constants/tests, Firestore and Storage rules tests, media-plane test paths, and Android download-policy tests. It did not change functions/package.json or functions/package-lock.json.

The repair corrected:
- the stale media-plane import ../lib/X-MOOD PLATFORM-media-plane to the normalized module ../lib/x_mood_media_plane;
- stale test expectations that still required Arabic role labels after governance had moved to English-only canonical terminology;
- the missing canonical terminology link in the README;
- the stale privacy-policy SHA-256 value in the Flutter/backend acknowledgement contract;
- invalid demo emulator project identifiers and stale Android distribution-host test values.

The latest full validation on that source SHA passed:
- Flutter CI run 46598767404: Analyze reported No issues found!; 32 Flutter tests passed; Web release build completed.
- Domain regression run 46598767495: successful.
- Economy regression run 46598767541: both jobs successful; backend unit suite recorded 506 tests, 505 passed, 0 failed, 1 skipped.
- Dependency Security Audit run 46595044002: successful on the dependency manifests later confirmed unchanged through the tested source revision.

The Flutter CI log also contains cache-save reservation warnings because another job may have been creating the same cache key. These warnings did not fail Analyze, tests, or build and were not suppressed.

### 3.2 Dependency candidate failure and artifact analysis

Functions Dependency Override Candidate run 46595165609 ran on main at SHA 36a8f3c6b06f12aa7bddd02fc1931cd83a769a24. Job 142462346927 failed at step 9, Run Functions build and full unit suite.

The exact test result was 501 tests: 496 passed, 4 failed, 1 skipped. The four failures were:
1. test/mawdda-media-plane.test.js could not resolve the old X-MOOD PLATFORM-media-plane module path.
2. The canonical terminology test still expected Arabic supervisor labels, conflicting with the approved English-only governance text.
3. The README test expected the canonical terminology source link before that link had been added.
4. The privacy acknowledgement test expected the previous SHA-256 value while the canonical notice had already changed.

Commit 629c3704bbe57bc1368cad81b1cac98c37e42799 corrected these mismatches; the later full suite passed with zero failures. The failed historical job was not rerun because rerunning it would repeat the old SHA rather than validate the repaired source.

Artifact 15461780103 (SHA-256 bd68e9f0e0b90b0cf80fbc02d1dcfdda491c32356d12f890b921ded0fa51df1c) was inspected. It proves the proposed gRPC override was a no-op: @grpc/grpc-js was already 1.14.7, package count remained 754, and changedPackageCount was 0. The candidate audit still reported 21 moderate advisories, zero high, and zero critical. No candidate lockfile or override was committed.

### 3.3 Remaining dependency findings

The successful dependency-audit artifact records 21 moderate advisories, zero high, and zero critical. The audit was performed at SHA 27213743014efcc6da5e3998158fa4b7add7b51b. The current and audited functions/package.json blob SHA is cec24d78fc85af36ba29d46fc27adf3dbbbda471; the current and audited functions/package-lock.json blob SHA is 2e250ace73f2ab781e67d3a4298122c3aa3e848d. Therefore the audit remains applicable to the current dependency tree.

The non-forced remediation preview artifact 15461346454 was also inspected. It changed the lockfile but not package.json, still returned 20 moderate advisories, and exited non-zero. Its log states that some remaining fixes require npm audit fix --force and would install firebase-tools@13.11.2, a breaking change. The preview was not applied because it has not passed the full test matrix and the forced upgrade is explicitly outside the safe-change threshold. No security finding was hidden or downgraded.

The two newest CodeQL runs triggered by the reporting commits both passed:
- https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46624772486
- https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46624799436

Each run completed both Analyze (actions) and Analyze (javascript-typescript) jobs successfully. Neither run produced artifacts.

## 4. Simulation-lab CI review and safety boundary

The historical lab failure 46488981005 ran on the obsolete development branch at SHA 1715ffdd52fcc01c5259e4914f1488c54537eee4. Job 142096090993 failed at step 8, Enforce manual-only simulation entrypoints, with the exact Ruby error unknown regexp option - r followed by syntax error, unexpected backslash, expecting do or { or (.

The later 46521652012 run succeeded on the same obsolete branch at SHA 605b2bba438df6ef8ad0bb1403431f327a3475ee. Its validation job passed all steps, including JavaScript/shell syntax, workflow YAML syntax, ignored generated artifacts, checks for deployment/live-project commands, and the manual-only entrypoint guard. It produced no artifacts.

This is historical evidence only. The current lab main HEAD d7e9964c5a8063534d0eaa484c3a25f0d5272699 has no corresponding .github/workflows/validate-lab.yml active workflow. The former validation and simulation-related workflows are present only under .locked-super-owner-only names, and the available Actions history contains no validation run on current main.

No 5,000-persona engine, load test, simulation workflow, deployment, or production/cloud mutation was executed. The lab remains unverified on its current main revision.

## 5. Workflow and governance risks left open

The platform still contains:
- .github/workflows/refresh-flutter-lock.yml
- .github/workflows/resolve-flutter-lock.yml

Both grant contents: write and reference the former codex/mawda-full-platform-implementation branch. Both expose workflow_dispatch. The refresh workflow hard-codes the former branch for checkout and push. The resolve workflow uses the selected github.ref and can push a generated pubspec.lock to that selected branch, including main if manually dispatched there.

Neither workflow was run or edited. Their write behavior and branch targeting need an explicit, consistent owner-approved policy before use; no automatic lockfile push was attempted.

The older owner authorization still names the former development branch, while the newer Super Owner lock names main. The latest lock was followed for the documentation-only work in this report, but the stale authorization document remains a governance reconciliation item.

## 6. Gmail security notices

Gmail contained the following GitHub account notices on 2026-12-01:
- 04:54:48 UTC — Please set your password;
- 04:56:01 UTC — Your password was reset;
- 04:57:50 UTC — Please reset your password;
- 04:58:34 UTC — a second Your password was reset notification.

The messages confirm two password-reset completion notices, but do not identify who initiated the requests. No reset links or tokens were used or copied. The GitHub account security log and active-session details were not accessible through the connected repository interface; the owner should review https://github.com/settings/security-log and active sessions. If either reset was not owner-initiated, revoke unknown sessions/tokens and verify MFA.

## 7. Work completed and remaining

Completed:
- Mirrored both previously unmatched detailed audit reports into the counterpart repository without changing their content.
- Updated both docs/reports/INDEX.md files identically.
- Verified all 26 report-directory files have identical paths and blob SHAs across both repositories.
- Verified the repaired platform code revision and subsequent successful CI, backend regression, and CodeQL runs.
- Inspected the failed dependency candidate logs and artifact, and confirmed the candidate was a no-op.
- Inspected the lab historical failure and later successful manual-only validation without running the simulation engine.

Remaining:
- The 21 moderate dependency advisories remain; a non-forced preview still leaves 20 and is not yet test-verified. The forced Firebase CLI downgrade is breaking and was not applied.
- The lab has no current-main validation evidence. Only safe static review is appropriate until the owner authorizes a permitted non-simulation validation workflow.
- The two lockfile workflows still reference the obsolete branch and retain repository write permission.
- The old owner authorization document needs a formal governance reconciliation with the newer main-only Super Owner lock.
- The owner must review the two password-reset events if they were not initiated by the owner.

No merge, release, deployment, production/cloud mutation, billing change, live retention/deletion action, iOS identity/signing change, secret change, or prohibited simulation was performed.
