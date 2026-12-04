# Platform CI Dependency Audit JSON Path Repair

- **Report ID:** 2026-12-04T033900Z
- **UTC:** 2026-12-04 03:39
- **Scope:** platform
- **Status:** source correction committed; post-repair CI verification in progress
- **Platform repository:** productionhome2022-hash/x-mood-platform
- **Platform branch / tested source:** main / 394bc2d0fb76204c6157eb22e2dba8fe3a4d5242
- **Lab repository:** productionhome2022-hash/x-mood-5000-simulation-lab
- **Lab branch / HEAD observed:** main / 491e1bcb87784f5c0a7edd8fd55781a97d890c0e

## Root cause

The platform Dependency Security Audit workflow redirected the explicit `npm audit --json` output to `npm-audit.jsonn`, but parsed and uploaded `npm-audit.json` in other parts of the same job. On platform SHA `19fec343cd21c8562e7bedcf61d4b6b72bb7d047`, run [47258817959](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/47258817959), job **Functions dependency audit (Node 22)**, step **Run npm audit and preserve machine-readable evidence**, failed with:
`SyntaxError: Unexpected token ':'` while loading `functions/npm-audit.jsonn`, followed by `Invalid or incomplete npm audit JSON` and exit code 2. The npm audit command itself and the non-breaking preview completed; the failure was evidence-file naming/JSON module loading, not a newly reported dependency advisory.

A related earlier regression at run [47217011578](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/47217011578) had exposed an over-escaped test regular expression. The later test had been weakened to a substring assertion that still accepted the misspelled `jsonn` suffix.

## Changes committed

1. [06065e5](https://github.com/productionhome2022-hash/x-mood-platform/commit/06065e5480434b96f2862d024185d2fe8d6dd744): changed every `npm-audit.jsonn` reference in `.github/workflows/dependency-security-audit.yml` to the canonical `npm-audit.json` path, aligning generation, parsing, summary, enforcement, and artifact upload.
2. [394bc2d](https://github.com/productionhome2022-hash/x-mood-platform/commit/394bc2d0fb76204c6157eb22e2dba8fe3a4d5242): strengthened `functions/test/dependency-security-compatibility.test.js` to match the complete JSON filename followed by a line ending, reject the known typo, and assert the artifact path.

## Verification

- Read-back of the workflow confirmed `npm audit --json > npm-audit.json` and no `npm-audit.jsonn` reference.
- Read-back of the test confirmed the stricter filename assertion and explicit typo rejection.
- Before correction, the failing dependency audit run [47258817959](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/47258817959) showed step 5 passed and step 6 failed as described.
- After the workflow change, run [47261005759](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/47261005759) was cancelled by the subsequent push/test commit; it is not counted as a pass.
- On the test commit, domain regression [47261014358](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/47261014358), economy regression [47261014370](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/47261014370), candidate audit [47261014362](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/47261014362), and dependency audit [47261014392](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/47261014392) were observed in progress at report creation. No post-fix pass is claimed.
- The lab was inspected only; no lab code, simulation engine, load test, or lab workflow was run or modified.

## Remaining work and safety

Wait for and inspect the exact post-fix workflow results before closing this defect. Verify the dependency audit artifact contains valid JSON and that the strict test passes. Other platform regressions remain separate acceptance evidence. No production deployment, live Firebase/Google Cloud mutation, billing change, secret change, data deletion, merge, or 5,000-persona simulation was performed.
