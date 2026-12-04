# X-MOOD Scanner Regression Lockfile Follow-up

- Report ID: XMOOD-CROSS-REPO-2026-12-02T232700Z-SCANNER-LOCKFILE-FOLLOW-UP
- UTC timestamp: 2026-12-02T23:27:00Z
- Scope: cross-repo audit and validation follow-up
- Status: historical lockfile failure root cause corrected in source; exact-HEAD scanner workflow verification remains unobserved. No new source repair was made in this cycle.

## 1. Repository and governance baseline

- Platform: `productionhome2022-hash/x-mood-platform`, branch `main`, pre-report HEAD `a6a2c23049633489848099626f6b0418aa9aabf1`.
- Lab: `productionhome2022-hash/x-mood-5000-simulation-lab`, branch `main`, pre-report HEAD `63e8d97e2dbd2848f11592c7ff434d25e71f2b2b`.
- Re-read in both repositories: `SUPER_OWNER_LOCK.md`, `OWNER_MAIN_ONLY_EXECUTION_AUTHORIZATION_2026-12-01.md`, and `DUAL_REPOSITORY_REPORTING_POLICY.md`. The charter permits routine repairs directly on main, but still prohibits production mutation and requires explicit approval before any 5,000-persona simulation or simulation-specific suite.
- The two report indexes were byte-identical before this report (blob SHA `26889cc04633d619f2cf9b3b43715e3ba2742b08`). No open Issues or PRs were returned for either repository.

## 2. Scanner failures verified from Gmail against GitHub Actions

The latest 50 matching Gmail threads were searched. Two scanner notifications were opened and matched to exact Actions runs:

1. [Run 46878169092](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46878169092), platform `main`, SHA `fa5bc38f224e8c795ff0922d73841cf3e8db7b5b`, workflow `X-MOOD media scanner regression`, job `Build scanner dependencies and run real media processor tests`.
   - Step 9, `Enforce scanner dependency audit result`, failed because the audit found 7 advisories: 1 high and 6 moderate. The real scanner media/security tests themselves passed 21/21.
   - The audit evidence artifact was downloaded and inspected (artifact 15601787418). Findings included vulnerable historical versions of sharp, fast-xml-parser, uuid, gaxios and transitive Google Storage dependencies.

2. [Run 46879361478](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46879361478), platform `main`, SHA `96e9b1f3fd901a7fd3f9dfe4ac397d85849a3595`, same workflow and job.
   - Step 6, `Install the generated locked dependency tree`, failed at `npm ci` with EUSAGE: package.json and package-lock.json were out of sync. Exact missing entries were `gaxios@6.7.1` (three references), `is-stream@2.0.1`, and `node-fetch@2.7.0` (three references).
   - The audit and media/security test steps were skipped because dependency installation failed. The subsequent enforcement step failed because no valid audit JSON existed.

A further scanner run was found in the 100-run platform Actions window:
- [Run 46914642239](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46914642239), SHA `9ab9c56467279062da487d8c416b8b9e98e9cc2f`, same workflow/job.
- Step 5, `Install scanner dependencies and verify clean lockfile installation`, again failed at `npm ci` with the same missing lock entries. The dependent audit and tests were skipped. This is the latest scanner failure in the inspected window.

## 3. Root cause and corrective source commits already present

The failing scanner workflow tried to bootstrap/update dependencies in CI and then require a clean `npm ci` against the resulting lockfile. The committed dependency manifest and lockfile were not reproducible under that sequence; the workflow also had a conditional job to commit a lockfile from CI, making the verification path mutable.

The correction is already present on platform `main`; it was not repeated in this cycle:

- [Commit c5ca4077](https://github.com/productionhome2022-hash/x-mood-platform/commit/c5ca4077): committed the scanner dependency lockfile.
- [Commit e4109d41](https://github.com/productionhome2022-hash/x-mood-platform/commit/e4109d41): changed scanner CI to install only from the committed lockfile using `npm ci`, and removed the CI job that could commit a lockfile to main.
- [Commit 8b9b0c3a](https://github.com/productionhome2022-hash/x-mood-platform/commit/8b9b0c3a): removed an incompatible `gaxios@6.7.1 -> 7.3.1` override. The Google Storage v7 dependency tree requires gaxios 6.x; the corrected manifest retains gaxios 6.7.1 and pins `uuid@11.1.1`.
- The current lockfile also records `sharp@0.35.6` and `fast-xml-parser@5.12.1`, above the affected ranges reported by the historical audit.

Current source inspection confirms:
- `scanner/package.json` and `scanner/package-lock.json` are both committed.
- The current `.github/workflows/scanner-regression.yml` has a single read-only job, runs `npm ci`, audit, and `npm test`; it no longer generates or commits a lockfile.
- The current lockfile contains the previously missing gaxios, is-stream, and node-fetch entries; it records the corrected sharp, fast-xml-parser and uuid versions.

## 4. Verification status and unresolved gate

No scanner regression run was returned for the later corrective commits `c5ca4077`, `e4109d41`, or `8b9b0c3a` when querying their push events. Therefore:
- The historical EUSAGE cause is addressed structurally in the current workflow and committed lockfile, but a clean `npm ci` on the exact current HEAD has not been observed.
- The historical 7-advisory audit result predates the corrected lockfile. A fresh `npm audit` on the exact current lockfile has not been observed; do not describe the scanner dependency audit as clean.
- Scanner media/security tests passed 21/21 on the older `fa5bc38` run, but were skipped on the later lockfile-failure runs. No exact-current-HEAD scanner test result is claimed.

The next safe verification is a scanner-only run of the existing read-only workflow on the current platform HEAD, observing `npm ci`, `npm audit`, and `npm test`. It must not deploy the scanner or mutate Google Cloud/Firebase resources. No workflow was manually re-run in this cycle.

## 5. Current Actions and repository window

- Reviewed the latest 100 GitHub Actions run summaries for each repository and the latest 50 matching Gmail threads.
- Platform: 6 failure entries in the inspected 100-run window. This cycle opened and diagnosed the scanner run `46914642239` and cross-checked the two earlier scanner notifications. The two domain-regression failures on `fbd90f7` and `fda29d4` have later passing domain-regression runs on `f14dd18` and `77639f45`. The remaining older platform failures were counted but not individually re-opened in this cycle; they are not independently root-cause classified here.
- Lab: 16 failure entries in the inspected 100-run window. The prior mirrored audit documents 14 failures (one Functions dependency audit, six Flutter safe regression, seven media/emulator regression) and later passing evidence for those documented groups. Two additional failure entries in this 100-run window were not individually re-opened in this cycle and are not independently classified here. The latest lab HEAD `63e8d97` is newer than the last returned lab Actions runs; exact-current-HEAD lab validation is not established.
- No open Issues or PRs were returned.

## 6. Files changed in this cycle

No application source, workflow, dependency manifest, or lockfile was changed in this cycle. This report and its index entry are the only intended repository writes.

## 7. Remaining work and restrictions

1. Obtain a read-only scanner workflow result on current platform HEAD; confirm clean `npm ci`, zero current npm audit advisories, and passing media/security tests before closing the scanner validation item.
2. Obtain appropriate safe exact-HEAD validation for the lab; do not run the 5,000-persona engine or any simulation-specific suite without separate explicit approval.
3. Device acceptance, signed mobile builds, non-production GCS/TURN wiring, and production readiness remain separate gates.
4. No production deployment, live Firebase/Google Cloud mutation, billing activation, destructive data operation, secret change, or 5,000-persona simulation was performed.

## 8. Disposition

- New source repairs in this cycle: 0.
- Historical scanner lockfile defect: corrective commits exist on main; exact-HEAD CI proof remains outstanding.
- Historical scanner audit advisories: corrected package versions are visible in the current lockfile; fresh audit result remains unverified.
- Failure counts in the inspected 100-run windows: platform 6, lab 16. Root-cause disposition is complete only for the named scanner and domain failures plus the 14 lab failures documented in the earlier mirrored audit; two additional lab failures and three older platform failures were not individually re-opened in this cycle. No historical failure was retried.
- Current unresolved verification gates: scanner exact-HEAD workflow and lab exact-HEAD validation. No failed run was returned on either current HEAD, but the absence of a run is not a passing result.
- Repository report copies and index parity must be verified after both writes before documentation is considered complete.
