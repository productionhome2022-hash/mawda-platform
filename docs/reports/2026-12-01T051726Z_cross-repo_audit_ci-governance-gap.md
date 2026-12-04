# X-MOOD Platform and X-MOOD 5000 Simulation Lab — CI and Governance Audit

- **Report ID:** \`XMOOD-REPORT-20261201-051726-CI-001\`
- **UTC timestamp:** 2026-12-01 05:17:26Z
- **Scope:** cross-repo
- **Status:** BLOCKED — owner decision required before changing CI branch targets or restoring lab validation workflows
- **Platform repository:** \`productionhome2022-hash/x-mood-platform\`
- **Simulation Lab repository:** \`productionhome2022-hash/x-mood-5000-simulation-lab\`
- **Branch inspected:** \`main\` (the only branch returned by GitHub for each repository)
- **Platform HEAD before this report:** \`9f7da78c9e47326dbf3c8d458f7f3997236dff15\`
- **Lab HEAD before this report:** \`605771f5b034e269a1e2d88139fc0a89ee7e8280\`

## 1. Governing records inspected

- Platform Super Owner Lock: \`docs/governance/SUPER_OWNER_LOCK.md\`, blob \`f7ef8c90f7f60a26db5755328acce7eff844b786\`, updated 2026-12-01 04:24:08 UTC.
- Lab Super Owner Lock: \`docs/governance/SUPER_OWNER_LOCK.md\`, blob \`43a55f2b315e55805239d4dac79b738ed9a684fc\`, updated 2026-12-01 04:24:08 UTC.
- Dual-repository reporting policy: \`docs/governance/DUAL_REPOSITORY_REPORTING_POLICY.md\`, identical blob \`604fbe164caaf366fcd39bdb5d1d9bb6f71ed68a\` in both repositories.
- Owner Execution Authorization: \`docs/governance/OWNER_EXECUTION_AUTHORIZATION_2026-11-30.md\`, blob \`fd07188aaa8e01884330350f33154c5a2cfff849\` in both repositories.
- Product branch reconciliation: \`docs/governance/MAWDDA_SINGLE_PRODUCT_BRANCH_RECONCILIATION_2026-11-30.md\`, blob \`7a5015f9e9f6b517432564e60542ca7b0855de47\`.
- Deployment approval policy: \`docs/governance/DEPLOYMENT_APPROVAL_POLICY.md\`, blob \`befda4df87dd180a8c1e6ca8df9342444a1a79af\`.

The latest Super Owner Lock and both current READMEs identify \`main\` as the sole active branch. The detailed Owner Execution Authorization, product branch reconciliation, and deployment approval policy still name the retired \`codex/X-MOOD PLATFORM-full-platform-implementation\` branch; the execution authorization also says development-branch-only and prohibits merging to \`main\`. GitHub currently returns only \`main\` in both branch inventories. The newer lock does not explicitly amend every older execution restriction. The latest owner branch change is treated as intentional; this is recorded as a governance-document conflict, not as a branding defect.

## 2. Platform workflow failures and verified disposition

### 2.0 Earlier platform failures on 2026-11-30

- [Validate Mawda — run 46441011565](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46441011565), SHA `d2a3d42c680ca0065f4ef71eb1f3769f46983fa6`, failed in job `141925712486`.
- [Mawdda economy regression — run 46441011406](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46441011406), the same SHA, failed in job `141925712423`.
- The exact failing contract was `every literal Flutter callable resolves to a Cloud Functions entrypoint`. The log identified two legacy references: `getOwnerFeaturedAdFinancialEvents` at `lib/screens/owner_featured_ads_screen.dart:344` and `saveFeaturedAdCampaign` at `lib/screens/owner_featured_ads_screen.dart:182`. The backend no longer exported those obsolete endpoints while the legacy screen still called them. The later owner-advertising consolidation removed the parallel legacy callable client, routed legacy screens to `OwnerAdvertisingRewardsScreen`, and updated the contract test to assert the canonical timed-ad/reward engine. The current `main` test blob matches the later successful test blob `44629c5d131a0cd26617e9131797780aba6676f6`.
- [Validate Mawda — run 46396076621](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46396076621), SHA `861516946540412e6694d31f79f85b00ee5d4729`, failed the P02 callable-auth probe at `functions/test/p02-real-callable-handlers.test.js:44-88`. The exact error was `Runnable callable cleanupDecidedBiometricEvidence did not return explicit auth/permission/validation error code: app/no-app`. Root cause: the test discovery treated every exported trigger with a `.run` helper as a callable, including the scheduled `cleanupDecidedBiometricEvidence` job. The later test fix restricts the probe to `__endpoint.callableTrigger` and excludes scheduled triggers. The corrected test is present on current `main`; [Validate Mawda — run 46424310283](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46424310283) passed on SHA `8a635e8ded012362a24aee6322938651b92f3072`.
- [Dependency Security Audit — run 46424310296](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46424310296) on SHA `8a635e8ded012362a24aee6322938651b92f3072` and [run 46441011675](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46441011675) on SHA `d2a3d42c680ca0065f4ef71eb1f3769f46983fa6` both failed the explicit no-critical/no-high gate. The logs reported 26 vulnerabilities: 0 critical, 5 high, 21 moderate. The root package-lock resolution was `@grpc/grpc-js@1.9.16`, including advisories `GHSA-m9gg-hp2v-232j` and `GHSA-f596-whhp-79r4`. A later non-breaking override to `@grpc/grpc-js@1.14.7` is now present in the current platform `functions/package.json` and `functions/package-lock.json`. The later [audit run 46540104191](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46540104191) passed with 0 critical, 0 high, 21 moderate. The remediation preview still returned exit code 1 because moderate advisories remain; no forced or major-version upgrade was applied.

### 2.1 Historical failure on 2026-11-30

Three platform workflows failed on the same source SHA \`a33ba2489a3c0dade22b99b83b8bc3fd1655e08d\`:

- [Mawdda economy regression — run 46448459055](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46448459055), failed job \`141952112767\`.
- [Validate Mawda — run 46448458993](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46448458993), failed job \`141952219115\`.
- [Economic phase verification — run 46448458940](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46448458940), failed job \`141952104823\`.

The failing step was the Cloud Functions unit-test step. The exact failing subtest was:

\`owner featured-ad reward policy form sends the complete server policy schema\`

The exact assertion was:

\`AssertionError: owner reward-policy callable payload must be present\`

The test was located at \`functions/test/client-callable-contract.test.js:80-85\`. It expected the legacy \`lib/screens/owner_featured_ads_screen.dart\` to call \`setOwnerFeaturedAdRewardPolicy\`. The later implementation consolidated the owner advertising/reward interface into \`lib/screens/owner_advertising_rewards_screen.dart\`; the legacy owner screens delegate to that canonical screen and no longer maintain a parallel callable client. The failure was therefore a stale test contract after the UI/API consolidation, not evidence that the canonical owner reward policy was absent.

### 2.2 Later successful evidence

- [Mawdda economy regression — run 46478160925](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46478160925), SHA \`7723984ec31b199011a29a5f5125fb1c08d01f72\`: both the complete backend unit-regression job and the wallet/store emulator-regression job passed.
- The corrected test file at that successful SHA has blob \`44629c5d131a0cd26617e9131797780aba6676f6\`. The current platform \`main\` contains the same test-file blob, confirming that the stale assertion was replaced by checks for the canonical owner advertising/reward engine and legacy-route delegation.
- [Validate Mawda — run 46553908013](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46553908013), SHA \`8c096202310b7d6074d71d8c8595a7cec4e8b3c6\`: all five jobs passed, including Cloud Functions compile/unit tests, server authorization/biometric integration, Flutter analyze/tests/web build, comprehensive backend emulator integration, and isolated ClamAV scanner tests.
- [Economic phase verification — run 46553908049](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46553908049), the same SHA: Functions build/unit tests and call-signaling Firestore emulator integration passed.
- [Dependency Security Audit — run 46540104191](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46540104191), SHA \`7da19e6443e54b695aff952ea2fd9f254003667d\`: the audit and the explicit no-critical/no-high gate passed.

The successful Validate Mawda run produced these retained artifacts (all were inspected in GitHub metadata; no artifact was deployed):

- [Web production-configured candidate](https://api.github.com/repos/productionhome2022-hash/x-mood-platform/actions/artifacts/15443185395) — SHA-256 \`af0252b153ded8976e5082a137241ac8241fab706b995f0d298b1814fb30b4ff\`.
- [Web build](https://api.github.com/repos/productionhome2022-hash/x-mood-platform/actions/artifacts/15442591722) — SHA-256 \`b8c1e4aba9ea4e12d25574fc2ee4e1019a800de52adfaa3049ce58ebba8cb3c5\`.
- [Flutter lockfile](https://api.github.com/repos/productionhome2022-hash/x-mood-platform/actions/artifacts/15442391789) — SHA-256 \`d0c56a0c3e909204c6a684773edcd628f627c8dac5cb256e537ded875ca8dbd4\`.
- [Compiled Cloud Functions](https://api.github.com/repos/productionhome2022-hash/x-mood-platform/actions/artifacts/15441683851) — SHA-256 \`40365d8cc2ae939a9a4d18c859d3f2af3c9a32001176318568ad6d2a379c5c8f\`.
- Dependency audit artifacts: [npm audit evidence](https://api.github.com/repos/productionhome2022-hash/x-mood-platform/actions/artifacts/15435896658) and [non-breaking remediation preview](https://api.github.com/repos/productionhome2022-hash/x-mood-platform/actions/artifacts/15436895195).

No repeat repair was applied because the failing test contract has already been corrected on a later SHA and the same corrected test blob is present on current \`main\`.

## 3. Simulation Lab workflow failure and safety disposition

- [Validate simulation lab harness — failed run 46488981005](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46488981005), branch \`codex/mawda-full-platform-implementation\`, SHA \`1715ffdd52fcc01c5259e4914f1488c54537eee4\`, job \`142096090993\`.
- The failed step was \`Enforce manual-only simulation entrypoints\`. The exact log contained Ruby parser errors: \`unknown regexp option - r\`, \`end pattern with unmatched parenthesis\`, and \`syntax error, unexpected backslash\`.
- [Later harness validation — successful run 46521652012](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46521652012), SHA \`605b2bba438df6ef8ad0bb1403431f327a3475ee\`: all eight validation steps passed, including workflow YAML syntax, generated-artifact ignore rules, deployment/production-command exclusion, and the manual-only simulation-entrypoint boundary.
- Current Lab \`main\` no longer contains \`.github/workflows/validate-lab.yml\` or \`.github/workflows/run-persona-simulation.yml\`; release, deployment, smoke, and other privileged workflows are present only as \`.locked-super-owner-only\` files. These are treated as the current owner lock, not automatically restored.

No simulation engine, 5,000-persona lifecycle, load test, or simulation workflow was executed or dispatched. No Lab test or workflow was modified.

### 3.1 Historical store-catalog version failure

- [Lab Mawdda economy regression — run 46015915287](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46015915287), SHA `341e0ef48db56dbc6f2be7478d7397c89be878e3`, failed job `140562859663` in four wallet/store tests. The exact application error was `إصدار عنصر المتجر المتوقع غير صالح.` (invalid expected store-item version). The fixture published a catalog item without the server-required `expectedVersion: 1`; the purchase request already carried `expectedCatalogVersion: 2`.
- The later fixture adds `expectedVersion: 1` to the catalog publication request. [Lab Mawdda economy regression — run 46483084175](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46483084175), SHA `973c2583ad7e4b1eddaefbaca4d51b50aa576741`, passed both jobs, including all 16 wallet/store/entitlement/emulator regression steps. The same corrected fixture is present on current Lab `main`.
- [Lab Mawdda Test Center — run 46015915189](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46015915189) failed the same store-version tests on the old SHA. No later successful Test Center run was found; the workflow is now `.locked-super-owner-only` on current `main`, so it was not restored or dispatched.
- This was an isolated catalog-version contract test failure. No 5,000-persona simulation was involved or executed.

## 4. Current-main CI coverage gap

The platform currently has only \`main\`, but the active workflow definitions are not aligned with that branch:

- \`.github/workflows/flutter-ci.yml\` is \`workflow_dispatch\` only.
- \`.github/workflows/dependency-security-audit.yml\`, \`.github/workflows/economy-regression.yml\`, and \`.github/workflows/dependency-remediation-candidate.yml\` still filter pushes to \`codex/mawda-full-platform-implementation\`.
- \`.github/workflows/refresh-flutter-lock.yml\` and \`.github/workflows/resolve-flutter-lock.yml\` also target the retired branch and have repository-write permissions; they were deliberately not retargeted.
- \`.github/workflows/mawdda-domain-regression.yml\` remains manual-only.

The latest platform run on current \`main\` is [Push on main — run 46578139072](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46578139072). It is not the full Flutter/Functions/emulator validation pipeline.

The Lab has no current-main run for the removed harness-validation workflow. The latest successful harness run is on the retired branch/SHA above. Compare results show current platform \`main\` and the previously tested \`8c096202...\` SHA are diverged (17 commits ahead, 3 behind); current Lab \`main\` and the previously validated \`605b2bba...\` SHA are diverged (17 ahead, 1 behind). Therefore the historical green runs are evidence for their recorded SHAs only, not a certification of either current \`main\` HEAD.

## 5. Reports and repository state

- Both repositories currently have no open pull requests and no open issues.
- Platform PR #98 is historically merged into the former development branch; PR #97 is closed unmerged. Lab PRs #6 and #5 are closed unmerged. No merge action was performed in this audit.
- The owner-published \`docs/reports/TERMUX_MOBILE_EXECUTION_AND_GITHUB_AUDIT_REPORT.md\` exists in both repositories with the same Git blob SHA \`1c948e44b866c265b32ce589221a656e705712b4\`. GitHub content retrieval returned an empty body for both copies, so line-level review was unavailable; the matching blob SHA verifies that the stored copies are identical. The existing report was not rewritten or renamed.
- The prior \`docs/reports/INDEX.md\` files were identical (blob \`b82e9128700e576ac5da051675ad98c8b1325a0f\`) but did not list the owner-published Termux/GitHub report. This audit adds that existing report and this blocker report to both indexes.

## 6. Work performed in this cycle

- Searched Gmail for GitHub notifications and assignments, then independently inspected both GitHub repositories.
- Read the current governance locks, reporting policy, owner execution authorization, branch reconciliation, deployment policy, README files, report indexes, and relevant report records.
- Inspected branch inventories, commit history, pull requests, issues, Actions runs, failed jobs, individual steps, logs, and available artifacts.
- Compared failed and later successful workflow evidence and checked the corrected test blob on current platform \`main\`.
- Created this mirrored blocker report and updated the two report indexes only.
- No application source, dependency manifest, workflow, Firebase configuration, production resource, or simulation code was changed.
- No platform functional test, Flutter build, emulator workflow, or Lab simulation was manually dispatched in this cycle. The report/index commits automatically triggered the platform dynamic CodeQL scans [run 46582978437](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46582978437) and [run 46583002148](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46583002148). Both JavaScript/TypeScript and GitHub Actions analysis jobs completed successfully. These were read-only security scans; no deployment step ran. No new Lab Actions run was triggered.
- No merge, deployment, billing change, production mutation, or simulation was performed.

## 7. Remaining work and owner decisions required

1. Confirm whether the 2026-12-01 main-only Super Owner Lock supersedes the older development-branch clauses in the Owner Execution Authorization, product branch reconciliation, and deployment approval policy, and whether \`main\` is the authorized target for direct source and CI commits.
2. If \`main\` is the authorized CI target, explicitly authorize retargeting only the non-deploying platform validation workflows (Flutter CI, dependency audit, and economy regression) to \`main\`, and authorize a bounded validation run. The lockfile-refresh workflows have repository-write permissions and require separate review before any retargeting.
3. Confirm whether the Lab must remain CI-locked on \`main\` or whether a static-only harness/workflow-definition validator may be restored without exposing or dispatching the 5,000-persona simulation. The simulation entrypoint itself remains disabled.
4. Re-run the approved platform validation on the exact current \`main\` SHA only after branch authorization and Actions-minute budget are confirmed. Historical passing SHAs must not be presented as current-main acceptance.

## 8. Safety statement

No merge, release, deployment, production Firebase/Firestore/Storage/Functions or Google Cloud mutation, billing activation, financial transaction, live deletion/retention operation, signing/Bundle ID change, secret access, or 5,000-persona simulation was performed.

## 9. Follow-up evidence — 2026-12-01 05:43 UTC

### Current repository revisions and current-main checks

- Platform current `main` HEAD: `c9dda15431b48557e480302de8546d878cc9b611`.
- Lab current `main` HEAD: `385f46dce3cc7080d3355cab899e8a1253fe4099`.
- Platform [CodeQL run 46584053711](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46584053711) completed on the exact current platform HEAD. Both jobs passed: `Analyze (actions)` and `Analyze (javascript-typescript)`. No artifacts were produced.
- The Lab's latest harness validation on its former development branch remains [run 46521652012](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46521652012), SHA `605b2bba438df6ef8ad0bb1403431f327a3475ee`; all eight validation steps passed. The latest harness run visible for Lab `main` is [run 45904630316](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/45904630316), SHA `c9a3a330c914e84a8e0a3bbb524028d79264cf30`; its validation job passed. Neither is a test of current Lab HEAD `385f46dce3cc7080d3355cab899e8a1253fe4099`. The current `main` tree still has no active `validate-lab.yml` or `run-persona-simulation.yml`; privileged workflow files remain locked.
- No open PRs or Issues were returned for either repository in the current GitHub query.

### Additional platform failure surfaced by Gmail and independently verified in GitHub

- [Economic phase verification — run 46442680343](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46442680343), branch `codex/mawda-full-platform-implementation`, SHA `4b3d327ada1f4d65daedd436d0bc9afb63f16613`, job `141931643419`.
- Failed step: `Build Functions and run unit tests` (step 6). Exact assertion: `every literal httpsCallable name used by Flutter must be exported by functions/src/index.ts`. The actual stale references were `getOwnerFeaturedAdFinancialEvents` at `lib/screens/owner_featured_ads_screen.dart:344` and `saveFeaturedAdCampaign` at `lib/screens/owner_featured_ads_screen.dart:182`.
- Test summary: 502 tests, 500 passed, 1 failed, 1 skipped. The call-signaling emulator step was skipped because the preceding unit-test step failed. No workflow artifact was produced.
- This is the same root cause already recorded in section 2.0 (legacy owner-advertising callable references after the canonical advertising/reward-screen consolidation), not a new defect requiring a second repair. The later [Economic phase verification — run 46553908049](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46553908049), SHA `8c096202310b7d6074d71d8c8595a7cec4e8b3c6`, passed: Functions unit suite 504 tests / 503 passed / 0 failed / 1 skipped, followed by 8/8 call-signaling emulator tests. The current platform `main` retains the corrected callable-contract test blob `44629c5d131a0cd26617e9131797780aba6676f6`; no duplicate source repair was applied.
- The commit `4b3d327` also modified the media-scanner deployment-freeze workflow, but the observed failure was in the Functions unit-test contract, not a deployment attempt. No deployment was executed.

### Execution limitation and unchanged boundary

- The connected GitHub operations exposed run/job/log/artifact inspection and failed-job rerun, but no workflow-dispatch operation. A fresh `workflow_dispatch` run could therefore not be started from this session. Historical failed jobs were not rerun because their fixes are already present on later revisions and the source branches are no longer listed by GitHub.
- No new Lab test, simulation, load test, deployment, production mutation, or source/workflow change was performed. Current-main functional acceptance remains unverified; the successful CodeQL result is static security analysis only.
