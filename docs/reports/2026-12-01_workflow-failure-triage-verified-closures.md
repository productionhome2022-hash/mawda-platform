# X-MOOD PLATFORM — GitHub Actions Failure Triage and Verified Closure Register — 2026-12-01

- **Report ID:** XMOOD-WORKFLOW-FAILURE-TRIAGE-2026-12-01-01
- **Status:** VERIFIED_SUPERSEDED_FAILURES — the failures below are historical and closed by later verified fixes; they are not current open failures
- **Scope:** platform and simulation-lab safe, non-simulation checks
- **Branch:** main

## 1. Platform backend regression and dependency-audit failures — closed by verified fix

- Failed domain run: [46685571518](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46685571518)
- Failed dependency run: [46685571425](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46685571425)
- Failure SHA for both: `0ddded066e7ac6dbeed11fb6e40d20c4697887ca`
- Domain failed Job: `142778486493`; failed test: `dependency remediation preview audits the installed candidate lockfile`.
- Dependency audit failed Job: `142778486105`; failed step: `Verify patched cross-spawn lockfile and emulator project identifiers`.
- Both failures had the same root cause: the compatibility test asserted an incorrect escaped Workflow pattern. The dependency audit stopped at the compatibility gate, so npm audit and its severity gate were skipped. The domain regression ran 507 tests successfully, one test failed, and one was skipped; the Flutter job passed.
- Comparison from failure SHA to the later verified SHA found exactly one intervening commit and one changed file: `functions/test/dependency-security-compatibility.test.js` (+1/-1).
- Later successful domain run: [46685787984](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46685787984), SHA `97eed2146143ac4a08caa56ccce46eeb258f7427`. The backend unit job and all configured retention, room reservation, owner grant, role capacity, store gifting, call lifecycle, and timed advertising/reward integration steps passed. The Flutter analysis/widget-test job also passed.
- Later successful dependency run: [46685787727](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46685787727), same SHA. Compatibility, npm audit, severity gate, remediation preview, and artifact upload all passed.
- **Disposition for both failures:** `CLOSED_SUPERSEDED_BY_VERIFIED_FIX`. Do not reopen unless new evidence proves recurrence.

## 2. Lab Flutter test failure — closed by verified fix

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
- **Disposition:** `CLOSED_SUPERSEDED_BY_VERIFIED_FIX`.

## 3. Lab dependency compatibility failure — closed by verified fix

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

## 4. Current results must remain distinct from closed failures

- The reviewed platform domain and economy regression runs passed on SHA `97eed2146143ac4a08caa56ccce46eeb258f7427`; the dependency audit passed on the same SHA.
- The reviewed lab safe Flutter check passed on SHA `33f3180fe05e02aaa7a33bc9fde8ea59d69f6377`.
- The reviewed lab dependency audit passed on SHA `6ef53e91f373297e224f77afc06ea2e16d42d65c`.
- The latest machine-readable dependency audit artifacts previously reviewed in the cross-repository audit reported 0 critical, 0 high, 20 moderate, and 0 low advisories. The moderate advisories remain open; the safe preview did not clear them, and no forced or breaking dependency upgrade was applied.
- These results do not prove completion of the 5,000-persona simulation or real-device platform acceptance.
- None of the failed runs above was rerun for this triage. The later successful runs were inspected and verified against the relevant checks.

## 5. Mandatory ledger controls

1. Preserve failed runs as historical evidence; do not list them as open current defects after verified closure.
2. Link every event to failure SHA, Job, failed step, root cause, repair SHA, successful verification run, and result.
3. Do not reopen these events without new evidence of recurrence.
4. Do not infer success from a later commit alone; the later run must actually execute the relevant test.
5. No simulation engine or simulation-specific suite was run in this review.

## 6. Boundaries

No source code was changed in this triage; the verified repairs were already present in the later commits identified above. No production deployment, production resource mutation, Firebase mutation, billing change, live deletion/retention operation, or simulation run was performed. This report closes only the four identified failure events and does not claim that every failure in both repositories has been closed.
