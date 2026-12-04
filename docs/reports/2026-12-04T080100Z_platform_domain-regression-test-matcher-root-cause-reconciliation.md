# X-MOOD Platform Domain Regression Matcher Root-Cause Reconciliation

- Report ID: XMOOD-PLATFORM-DOMAIN-REGRESSION-MATCHER-2026-12-04T080100Z
- UTC timestamp: 2026-12-04 08:01:00 UTC
- Scope: platform
- Status: HISTORICAL_FAILURE_ROOT_CAUSE_CONFIRMED_AND_SUPERSEDED
- Authorized branch: main
- Platform HEAD before this report: 90233e85646e66b8c37fc211b56783534203c180
- Lab HEAD before this report: de806dbbff83976e69c41865265841460fd401d2

## Finding and root cause

GitHub notification [47217011594](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/47217011594) was matched to its actual Actions run and job log.

- Repository: productionhome2022-hash/x-mood-platform
- Branch/SHA: main / 88e6b1e6569df18ceadba8fbae538bf5b9d90dce
- Workflow: X-MOOD Platform domain regression
- Workflow file: .github/workflows/mawdda-domain-regression.yml
- Failed job: Retention and room reservation emulator regression (job 144649074650)
- Failed step: 6, Compile and run backend unit tests
- Flutter UI analysis and widget tests job: successful.
- Exact failing test: functions/test/dependency-security-compatibility.test.js, subtest 158, "dependency, candidate and scanner audit workflows preserve valid JSON paths and audit exit codes".
- Observed error: AssertionError / ERR_ASSERT — input did not match /npm audit --json > npm-audit\\.json\\r?\\n/.
- Test summary: 528 tests, 526 passed, 1 failed, 1 skipped. The emulator integration steps 7–19 were skipped because step 6 failed.

Root cause: the regression assertion over-escaped the dot/newline expression in its JavaScript regular-expression literal. The workflow itself wrote the canonical `npm-audit.json` path; the assertion was looking for a literal backslash pattern rather than matching the actual workflow command. This was a test defect, not a production service failure and not an npm advisory.

## Superseding correction and verification

The correction is present in platform commit [394bc2d0fb76204c6157eb22e2dba8fe3a4d5242](https://github.com/productionhome2022-hash/x-mood-platform/commit/394bc2d0fb76204c6157eb22e2dba8fe3a4d5242). The test matcher was corrected and the audit-path guard retained.

The subsequent domain regression [47261014358](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/47261014358), on SHA `394bc2d0fb76204c6157eb22e2dba8fe3a4d5242`, completed both jobs successfully:
- Flutter UI analysis and widget tests: success.
- Backend unit tests: success.
- Mode-aware chat retention integration: success.
- Firestore/Storage export-restore smoke test: success.
- Media upload/import, direct-message deletion, legal hold, member-profile media, privacy acknowledgement, room reservation/cancellation, owner entitlement replay, role capacity/concurrency, store gifting, call lifecycle, and advertising/reward ledger integration steps: all success.

The platform dependency audit [47261014392](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/47261014392) also completed successfully on the same source baseline. Current platform HEAD 90233e85646e66b8c37fc211b56783534203c180 is seven commits ahead of 394bc2d; the intervening changes are reporting/index documentation only. No application source or test code changed after the successful source-validation baseline.

## Current lab correlation

Current lab HEAD before this report: `de806dbbff83976e69c41865265841460fd401d2`. Its commits after the verified lab code/security baseline `533f5a642f80b893ab878b7d664834044f5f2c26` are report/index/documentation commits. The lab remains a separate supporting repository; no simulation engine or simulation-specific suite was run.

## Actions and safety

- No code change was needed in this cycle; the root-cause correction already exists on platform main.
- No workflow was rerun.
- No 5,000-persona simulation, load test, production deployment, live Firebase/Firestore/Storage/Functions mutation, billing action, destructive retention action, signing-identity change, or secret operation was performed.

## Remaining gates

- This historical domain regression is closed by the later test correction and successful domain regression evidence.
- Current lab Flutter Safe Regression has not been rerun against the documentation-only lab HEAD; the prior successful Flutter run remains evidence for the unchanged application/test source baseline, not a fresh run on the latest report commit.
- Production release, real-device acceptance, signing, and 5,000-persona simulation remain separate, unapproved gates.
- No owner decision is required for this already-corrected test matcher.
