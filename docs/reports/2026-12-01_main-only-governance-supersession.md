# Main-only execution authority — historical branch policy supersession

- **Date:** 2026-12-01
- **Scope:** Cross-repository governance reconciliation
- **Status:** DOCUMENTED AND MIRRORED
- **Platform commit:** `2f61caa8065449a3fe247ec6efc68f8307db2d41`
- **Lab commit:** `25140d51ecd03d5bc5adec8003d12e034857865c`

## 1. Conflict identified

The active master development charter and the 2026-11-20 single-development-branch policy still contained operational wording for a separate development branch and restrictions against direct commits to `main`. Those instructions conflicted with the Owner-approved 2026-12-01 main-only execution authorization and current deployment approval policy.

The conflict was also present in older implementation and feature records. The central `docs/IMPLEMENTATION_TRACEABILITY.md` has already been updated to state that historical development-branch and no-direct-main-commit references are not current execution instructions.

## 2. Reconciliation applied

Two documents were amended in both repositories:

1. The master development charter now carries a supersession notice clarifying that only its older branch-execution provisions are superseded. All compatible security, privacy, product, cost, and production-approval requirements remain in force.
2. The 2026-11-20 single-development-branch policy is explicitly marked superseded and historical. It must not be used to create or operate the old branch.

The current execution model is direct authorized development and verification on the sole permitted branch, `main`, under the Owner's 2026-12-01 authorization.

## 3. Safety boundaries retained

This reconciliation does not authorize or perform:

- production deployment or release;
- live Firebase, Firestore, Storage, Cloud Functions, or Google Cloud mutation;
- billing activation or paid-service provisioning;
- destructive retention or data deletion;
- iOS Bundle ID, Firebase registration, or signing-identity changes;
- 5,000-persona simulation execution.

The main-branch required-status-check enforcement gap remains separately unverified because the connected GitHub integration receives HTTP 403 from the branch-protection details endpoint. No branch protection or ruleset settings were changed.

## 4. Verification

- Both amended governance documents were committed to `main` in the platform and lab repositories.
- The updated central `docs/IMPLEMENTATION_TRACEABILITY.md` remains byte-identical across both repositories.
- This report and its index entry are mirrored byte-for-byte in both repositories.
- No application code, simulation code, workflow execution policy, or production resource was changed by this governance reconciliation.
- This is a documentation reconciliation, not a declaration that all historical documents have been semantically reviewed or that the broader documentation inventory is complete.
