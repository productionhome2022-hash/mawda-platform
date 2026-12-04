# Stage 02 Governance & Dependency Audit Report — Cross-Repository Reconciliation

- Report ID: XMOOD-STAGE02-GOVERNANCE-DEPENDENCY-AUDIT-2026-12-02
- Original draft timestamp: 2026-12-02T05:40:49Z
- Reconciled UTC: 2026-12-02T05:45:38.454Z
- Status: OPEN — this is an audit record, not a Phase 02 closeout or pilot acceptance.
- Platform main HEAD before reconciliation: 6504524e5005819439c9bac08bc5a3d5b60bbd71
- Lab main HEAD before reconciliation: 18e8f440ac60beb860e37fc658d645082d6be0ce
- Verified platform source revision: 19034e6a13aa56038a00e044fdc5819b1c479382
- Verified lab source revision: 6565a3a9885bae9119d477436cb8f044976e9604

## 1. Reconciliation of the two original drafts

Two reports were published under this same path, but they were not byte-identical:
- Platform draft commit: 3bf8b852eaab5ac2dbe70d9757778151122bbc3c; original blob: dcb0c6afa8ccd9a2f369b4c094d8cd4b14a2e8b4.
- Lab draft commit: 70ff124c28c17cf2d80b464de871e00ef2be6e71; original blob: 2ad508649a4962c9af07271f2412b7b8aefd0809.

The draft pre-report SHAs e8260fdb33dacdfce0f787564ca55b58f06d8f4d and 6c795e0c0ff7b64c8566e1be34585be7048152c3 do not resolve in their respective repositories (GitHub returned 422, no commit found). The actual parent commits at report creation were platform 9e3e0f71955760c4a1da294ba865d27dc492138b and lab 3005681f8c73703cb8424e6368f9f2a96ebd8fb8.

The two drafts also carried different dependency snapshots. The lab draft showed direct dependencies as MISSING because no installed node_modules snapshot was present; that was not evidence that the committed manifest entries were absent. This reconciled report replaces both drafts with one cross-repository record, corrects the invalid SHA references, and is stored byte-for-byte in both repositories.

## 2. Current canonical Functions dependency baseline

The current functions/package.json blob is fe8f6f60ee499442503df6af5bb85315d8239533 and the current functions/package-lock.json blob is 74e3030711f40a0836179259a780ec858fb4e68c; both blobs are identical across the platform and lab repositories.

Locked package versions:
- firebase-admin: 14.5.1
- firebase-functions: 7.4.0
- websocket-driver: 0.8.3
- package-lock format: 3

The current manifest requests firebase-admin ^14.5.1 and firebase-functions ^7.4.0. The earlier report snapshot of firebase-admin 13.10.0, firebase-functions 6.6.0, and one critical plus ten moderate advisories is historical and is not the current lockfile state.

Evidence:
- Platform canonical dependency audit run 46746575784 on SHA 36809d7 passed with zero advisories.
- Platform dependency-remediation candidate run 46741365516 on SHA ca66e01 passed.
- Lab candidate run 46744216585 on SHA dba174bc passed before the duplicate lab candidate workflow was retired.
- The lab dependency-audit and candidate workflow definitions are now read-only retirement guards. The canonical audit runs in x-mood-platform because the two repositories share byte-identical Functions manifests and lockfiles.

## 3. Current targeted regression evidence

- Platform Flutter CI run 46746261028 on SHA 5b15b60 passed.
- Platform domain regression run 46747156727 and economy regression run 46747156651 passed on SHA 19034e6.
- Lab Flutter-safe regression run 46746298170 on SHA 501edf5 passed.
- Lab media/emulator regression run 46747190592 on SHA 6565a3a passed.
- The source code did not change after the cited verified source revisions; later commits on both main branches were documentation/report changes.

These are existing GitHub Actions results, not commands executed locally in this reconciliation.

## 4. Governance and stage status

- Main remains the only authorized branch in both repositories. No PR, merge, deployment, branch-protection change, production resource mutation, or billing change was performed.
- The lab economy-regression, Flutter-lock, dependency-audit, and dependency-candidate workflows are read-only retirement guards. The active lab Flutter-safe and media/emulator regressions do not invoke the 5,000-persona engine.
- No 5,000-persona simulation or simulation-specific suite was run. Historical transaction-lock timeout failures remain unverified pending exact per-run owner approval.
- The existing Phase 02 records continue to show OPEN / NOT READY. This report does not declare Stage 02 complete, pilot acceptance, or production readiness.
- The branch-protection detail endpoints returned HTTP 403; required-check enforcement remains unverified and no protection setting was changed.

## 5. Work performed and remaining

This reconciliation updated only the report record and the shared reports index. No application code, simulation engine, simulation test, workflow logic, Firebase resource, production resource, signing identity, secret, or live retention/deletion policy was changed.

Remaining:
1. Owner acceptance of Phase 02/pilot criteria remains separate from this audit.
2. Required branch-protection checks remain unverified because of the HTTP 403 read restriction.
3. Any future 5,000-persona run remains gated by exact per-run owner approval.


## Evidence links

- [Platform canonical dependency audit — run 46746575784](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46746575784)
- [Platform dependency-remediation candidate — run 46741365516](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46741365516)
- [Platform domain regression — run 46747156727](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46747156727)
- [Platform economy regression — run 46747156651](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46747156651)
- [Platform Flutter CI — run 46746261028](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46746261028)
- [Lab Flutter-safe regression — run 46746298170](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46746298170)
- [Lab media/emulator regression — run 46747190592](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46747190592)
- [Lab dependency candidate before retirement — run 46744216585](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46744216585)
- [Platform Firebase SDK upgrade commit](https://github.com/productionhome2022-hash/x-mood-platform/commit/887d616838fc1e3e9ea3035d18628204fdbd3762)
- [Platform patched lockfile commit](https://github.com/productionhome2022-hash/x-mood-platform/commit/dc8b6adb014be8997b8b6a362749e0c99864dc9b)
- [Lab patched lockfile commit](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/commit/2faaaf46fd22fd003a60e0b06f27af77b499a7c9)
