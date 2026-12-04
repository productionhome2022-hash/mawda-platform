# Platform CI Audit Evidence Path Repair

- **Report ID:** XMOOD-2026-12-03-202800-PLATFORM-CI-PATH-REPAIR
- **UTC:** 2026-12-03T20:28:00Z
- **Scope:** platform
- **Status:** source repair committed; partial validation passed; domain regression and economy checks still running
- **Authorized branch:** `main`
- **Platform tested source SHA:** `174cf1d5cf27bdbc60399bfa26b2a45ffc33f811`
- **Lab HEAD SHA at audit:** `592cd241e810bdfea5fce77bda6dad26b702e5c2`

## Finding and root cause

The platform's latest pre-repair revision `e6db69c8adc2014fcc8da89ba51d43a8a73a95bb` had three linked CI failures:

1. **Dependency Security Audit**, run [47193718306](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/47193718306), job `Functions dependency audit (Node 22)`, step `Verify patched cross-spawn lockfile and emulator project identifiers`. The backend unit suite included a stale workflow-contract assertion. Exact failure: `dependency workflow must not mask npm audit failures with a misspelled shell command` at `functions/test/dependency-security-compatibility.test.js:143`.
2. **X-MOOD Platform domain regression**, run [47193718455](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/47193718455), job `Retention and room reservation emulator regression`, step `Compile and run backend unit tests`. It executed the same failing backend test suite (526 passed, 1 failed, 1 skipped), so the same stale assertion blocked all subsequent emulator integration steps.
3. **X-MOOD media scanner regression**, run [47193718273](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/47193718273), job `Build scanner dependencies and run real media processor tests`, step `Enforce scanner dependency audit result`. Scanner tests themselves passed (24/24), and npm reported zero advisories, but the workflow redirected JSON to `npm-audit.jsonnn`; Node treated the unknown extension as JavaScript during `require()` and threw `SyntaxError: Unexpected token ':'`. The following evidence check then failed with `ENOENT: no such file or directory, open 'npm-audit-exit.txt'`.

The common dependency-test failure was caused by a contract assertion that used a broad substring check for `true`, which also rejected legitimate workflow settings such as `continue-on-error: true`. The test also retained the misspelled `npm-audit.jsonn` expectation. The scanner/dependency workflow evidence filename was malformed as `npm-audit.jsonnn`, making the JSON loader incompatible with the filename extension.

## Changes committed on main

- [Dependency audit workflow correction](https://github.com/productionhome2022-hash/x-mood-platform/commit/88fd3b6c315d489ebdd7815758c22b7987ed07d2): canonicalized the JSON evidence filename to `npm-audit.json`.
- [Scanner regression workflow correction](https://github.com/productionhome2022-hash/x-mood-platform/commit/9fcb153459b922e57145a273242851a9e8231955): canonicalized the JSON evidence filename to `npm-audit.json` consistently across redirect, parse, gate, and artifact paths.
- [Compatibility test correction](https://github.com/productionhome2022-hash/x-mood-platform/commit/2716e6816884e058dae427deb55b76c9e91e1bae): updated expected filenames.
- [Assertion precision correction](https://github.com/productionhome2022-hash/x-mood-platform/commit/174cf1d5cf27bdbc60399bfa26b2a45ffc33f811): replaced the over-broad `!workflow.includes("true")` check with a targeted assertion against the unsafe `npm audit ... || true` shell fallback. Legitimate workflow error-handling configuration is no longer rejected.

No dependency versions, security thresholds, audit exit gates, secrets, production resources, or simulation code were changed.

## Validation evidence

- **Dependency Security Audit:** [run 47196119231](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/47196119231) completed successfully on `174cf1d5cf27bdbc60399bfa26b2a45ffc33f811`.
- **Scanner regression:** [run 47196041140](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/47196041140) completed successfully on `9fcb153459b922e57145a273242851a9e8231955`; the scanner's 24 media/security tests and zero-advisory audit gate passed. The later `174cf1d` change only refined the shared compatibility test and did not alter scanner files.
- **Domain regression:** [run 47196119267](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/47196119267) was still in progress at report preparation; no pass is claimed.
- **Economy regression:** run [47196119262](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/47196119262) was still in progress at report preparation; no pass is claimed.
- **CodeQL:** run [47196118681](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/47196118681) was still in progress.
- No workflow was manually re-run. No deployment or production workflow was invoked.

## Cross-repository review

- The latest 50 platform Actions runs contained 26 successes, 9 failures, 8 cancellations, 6 in-progress runs, and 1 pending run at the time of review. The three latest failures on `e6db69c` were traced to the causes above; the dependency and scanner gates have since passed on corrected revisions. The domain regression remains pending validation.
- The latest 50 lab Actions runs contained 20 successes, 14 failures, and 16 cancellations. The latest lab functional/security runs on `533f5a642f80b893ab878b7d664834044f5f2c26` and `798cf8eab11645541f38e3233543cd0df5e9a7c9` succeeded. Failures reviewed in this 50-run window are on older revisions; this is historical evidence, not a new 5,000-persona simulation result.
- The lab HEAD `592cd241e810bdfea5fce77bda6dad26b702e5c2` is a documentation/index commit. No simulation engine, simulation-specific test suite, or load test was executed.
- Both repositories' dual-report policy files were read and confirmed identical. Their report indexes were also identical before this report was added.

## Remaining work and limits

- Await the domain regression and economy regression results on platform SHA `174cf1d5cf27bdbc60399bfa26b2a45ffc33f811`, and CodeQL completion. A failing current-HEAD result must be diagnosed from its exact job/step logs.
- The remaining six failures in the platform's reviewed 50-run window were older than the current source revision and were not individually root-caused in this pass; they are not counted as current-HEAD failures or declared closed without per-workflow successor evidence.
- No 5,000-persona simulation, load test, production deployment, live Firebase/Google Cloud mutation, billing action, or destructive operation was performed.
- No owner decision is required for the completed CI source corrections. Production and simulation execution gates remain unchanged.
