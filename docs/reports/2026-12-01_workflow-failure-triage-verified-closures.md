# X-MOOD PLATFORM — GitHub Actions Failure Triage and Verified Closure Register — 2026-12-01

- **Report ID:** XMOOD-WORKFLOW-FAILURE-TRIAGE-2026-12-01-01
- **Status:** VERIFIED_SUPERSEDED_FAILURES — the failures below are historical and closed by later verified fixes; they are not current open failures
- **Scope:** simulation-lab safe, non-simulation checks
- **Branch:** main

## 1. Lab Flutter test failure — closed by verified fix

- Failed run: [46687545417](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46687545417)
- Failure SHA: `d3dd814fabf4289425c349b5406fa60b4f38dead`
- Job: `142785569258`
- Failed step: `Run Flutter unit and widget tests`
- Result: 30 tests passed and two failed in `test/policies/android_download_policy_test.dart`. The two tests expected the official and alternative download hosts to be accepted, while the then-current host policy rejected them.
- Comparison with the later successful SHA found one intervening commit and one changed file: `test/policies/android_download_policy_test.dart` (+19/-9).
- Later successful run: [46688007219](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46688007219)
- Verification SHA: `33f3180fe05e02aaa7a33bc9fde8ea59d69f6377`
- Job: `142787247815`
- Result: analysis passed and all 33 tests passed; the updated tests explicitly reject hostnames containing whitespace.
- **Disposition:** `CLOSED_SUPERSEDED_BY_VERIFIED_FIX`. Do not reopen unless new evidence proves recurrence.

## 2. Lab dependency compatibility failure — closed by verified fix

- Failed run: [46685585083](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46685585083)
- Failure SHA: `7ce31ec06aaed6d1b256f2d07c52e42597147ed7`
- Job: `142778535486`
- Failed step: `Verify patched cross-spawn lockfile and emulator project identifiers`.
- Because the compatibility step failed, the Workflow skipped creation of `npm-audit.json` and the severity gate. The missing audit file is therefore not a separate advisory-result failure.
- Comparison with the later successful SHA found one intervening commit and one changed file: `functions/test/dependency-security-compatibility.test.js` (+1/-1).
- Later successful run: [46685797849](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46685797849)
- Verification SHA: `6ef53e91f373297e224f77afc06ea2e16d42d65c`
- Job: `142779310668`
- Result: the compatibility step passed, npm audit ran, the severity gate passed, and evidence artifacts uploaded.
- **Disposition:** `CLOSED_SUPERSEDED_BY_VERIFIED_FIX`.

## 3. Current results must remain distinct from closed failures

- The latest reviewed safe Flutter check passed on SHA `33f3180fe05e02aaa7a33bc9fde8ea59d69f6377`.
- The reviewed lab dependency audit passed on SHA `6ef53e91f373297e224f77afc06ea2e16d42d65c`.
- These results do not prove completion of the 5,000-persona simulation or real-device platform acceptance.
- Neither failed run was rerun for this triage. The later successful runs were inspected and verified against the relevant checks.

## 4. Mandatory ledger controls

1. Preserve failed runs as historical evidence; do not list them as open current defects after verified closure.
2. Link every event to failure SHA, Job, failed step, repair SHA, successful verification run, and result.
3. Do not reopen these events without new evidence of recurrence.
4. Do not infer success from a later commit alone; the later run must actually execute the relevant test.
5. No simulation engine or simulation-specific suite was run in this review.

## 5. Boundaries

No source code was changed in this triage; the verified repairs were already present in the later commits identified above. No production deployment, production resource mutation, Firebase mutation, billing change, live deletion/retention operation, or simulation run was performed. This report closes only the two identified events and does not claim that every failure in both repositories has been closed.
