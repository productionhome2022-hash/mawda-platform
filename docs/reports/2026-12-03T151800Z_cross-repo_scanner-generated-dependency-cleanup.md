# X-MOOD Platform — Scanner Generated Dependency Cleanup

- **Report ID:** XMOOD-20261203-151800-CROSS-REPO-SCANNER-NODE-MODULES-CLEANUP
- **Timestamp (UTC):** 2026-12-03 15:18:00Z
- **Scope:** cross-repo
- **Status:** repaired-and-verified
- **Platform repository:** `productionhome2022-hash/x-mood-platform`
- **Platform branch / tested HEAD:** `main` / `da3fdf479fcd9fae555ebc8420c8a734f4ca9227`
- **Lab repository:** `productionhome2022-hash/x-mood-5000-simulation-lab`
- **Lab branch / HEAD:** `main` / `f7c6f626c49c464af00e6b5c431d4ccb7a67429d`

## Scope reviewed

Reviewed the latest 50 Actions runs on each repository's authorized `main` branch (platform: 50 runs from 2026-12-03 14:10:52Z through 15:17:09Z; lab: 50 runs from 2026-12-01 20:55:07Z through 2026-12-02 12:04:39Z), plus 50 Gmail threads returned by the GitHub-notification search. Open PR and issue searches returned zero open items in each repository. Both repositories currently expose only the `main` branch. Gmail notices were treated as leads and checked against GitHub Actions.

## Root cause and correction

The platform's current Git tree contained **1,456 tracked paths** under `scanner/node_modules/`. These are generated third-party installation artifacts, while `scanner/package.json` and the committed `scanner/package-lock.json` define the reproducible dependency source and the scanner CI explicitly installs them with `npm ci`. The root `.gitignore` excluded `functions/node_modules/` but omitted `scanner/node_modules/`, allowing generated scanner dependencies to remain tracked.

Committed directly to the authorized platform `main`:
- Commit: [da3fdf479fcd9fae555ebc8420c8a734f4ca9227](https://github.com/productionhome2022-hash/x-mood-platform/commit/da3fdf479fcd9fae555ebc8420c8a734f4ca9227)
- Added `scanner/node_modules/` to `.gitignore`.
- Removed all 1,456 tracked generated paths under `scanner/node_modules/`.
- Verified the resulting Git tree contains zero paths under `scanner/node_modules/` and the ignore rule is present.

No scanner source, package manifest, lockfile, runtime configuration, production resource, live Firebase/Google Cloud service, billing, signing identity, secret, or member data was changed. No branch, PR, merge, deployment, or simulation run was used.

## Validation and failure classification

### Current cleanup validation

The change triggered the scoped [X-MOOD media scanner regression run 47136689639](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/47136689639) on exact SHA `da3fdf479fcd9fae555ebc8420c8a734f4ca9227`. The workflow is limited to installing scanner system tools, running `npm ci`, auditing scanner dependencies, running scanner media/security tests, enforcing the zero-advisory gate, and uploading evidence. The exact-SHA run completed successfully. All 24 scanner media/security tests passed (24 passed, 0 failed). Scanner dependency audit returned 0 critical, 0 high, 0 moderate, 0 low, and 0 total advisories; the zero-advisory enforcement step passed. The dependency installation, audit, test, enforcement, and artifact-upload steps all completed successfully. Evidence artifact [15739148364](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/47136689639/artifacts/15739148364) was uploaded (SHA-256 `2388533d62dcc1712143f3d519dab49c04bc9dfe8e472003a311f2be0c18d2a5`).

### Earlier failures superseded by later successful runs

- Platform dependency audit failure [47129667515](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/47129667515), SHA `4e7cb96e49e5ab9333dde3c6a30d6ef27fd3fb40`: the workflow compatibility test used a negative filename prefix that also matched the valid `.json` filename. The assertion was narrowed in `5e8db388a7ad8c6d2043536954c420e2162a81dc`; audit run [47129796125](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/47129796125) then passed all steps.
- Platform domain regression failure [47129483764](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/47129483764), SHA `e8b8ee511059bdca798069bf5a4066a7a9d3830e`: over-escaped regular expressions in the new workflow guard test. Direct string assertions replaced them; exact corrected domain run [47129796044](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/47129796044) passed Flutter analysis/tests and all retention, media, privacy, reservation, entitlement, and emulator regression steps.
- Platform economy regression [47129795743](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/47129795743) passed wallet/store atomicity, featured-ad governance/settlement, room rental, reward-cycle, audit-chain, and Firestore/Storage security rules checks on `5e8db388...`.
- Platform isolated dependency candidate [47129795727](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/47129795727) passed candidate generation/review, lock installation, candidate audit, Functions unit suite, wallet/store, call signaling, retention, featured-ad and gifting emulator suites, and zero-advisory enforcement.
- Lab Functions dependency audit failure [46876597998](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46876597998), SHA `363aed4f35b724bedb8fc904da36bae38f714d35`: the lab lockfile contained one high-severity advisory. Later lab audit [46877483168](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46877483168) on `533f5a642f80b893ab878b7d664834044f5f2c26` passed lockfile validation and zero-advisory enforcement.
- Lab Flutter safe regression [46830799562](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46830799562) and media/emulator failures [46830794410](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46830794410), [46830668561](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46830668561), [46829483387](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46829483387), [46827339092](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46827339092) were followed by successful safe Flutter run [46830974556](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46830974556) and media/emulator run [46876936991](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46876936991). Lab commits after the successful audit/media/Flutter revisions in this cycle are documentation/report-only.

The older failed runs are classified as historical/superseded where a later relevant passing run is cited. No historical failure is counted as current solely because Gmail still contains its notification.

## Remaining work and decisions

1. Await the completion of scanner regression run `47136689639`; inspect its exact job steps and logs. A failure must be diagnosed and repaired before closing this item.
2. Scanner validation is closed for this cleanup at exact SHA `da3fdf479fcd9fae555ebc8420c8a734f4ca9227`.
3. No full 5,000-persona simulation, load test, production deployment, or live-cloud mutation was performed or authorized.
4. No owner decision is currently required for the source cleanup; no sovereign action was taken.

## Counts at review

- Platform latest 50 Actions runs: 5 failures, 9 cancelled, 34 successes; the failures identified above were superseded by later relevant passing runs, while the new scanner cleanup run remained in progress.
- Lab latest 50 Actions runs: 14 failures, 16 cancelled, 20 successes; failures were historical and followed by later successful relevant Flutter, media/emulator, or dependency-audit runs as linked above.
- Repairs committed in this execution: 1 source cleanup commit; 1,456 generated paths removed and ignored.
- Current unresolved validation item: 0; scanner regression run 47136689639 passed.
- Sovereign or permission-blocked actions performed: 0.
