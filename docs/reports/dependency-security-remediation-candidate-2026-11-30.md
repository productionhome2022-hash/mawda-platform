# Dependency Security Remediation Candidate — 2026-11-30
- Repository: `productionhome2022-hash/mawda-platform`
- Branch: `codex/mawda-full-platform-implementation`
- Candidate workflow commit: `28580e7efd325b3b5aefa9d30caff2b13a97eae6`
- Status: `CANDIDATE_WORKFLOW_COMMITTED_AWAITING_RUN_EVIDENCE`

## 1. Exact audit evidence

The artifact from Dependency Security Audit run `46424310296` was downloaded and its machine-readable `npm-audit.json` inspected.

| Severity | Count |
|---|---:|
| Critical | 0 |
| High | 5 |
| Moderate | 21 |
| Low | 0 |
| Total | 26 |

The high findings are dependency paths rooted in `@grpc/grpc-js` and propagated through Firebase SDK packages, including `@firebase/firestore`, `@firebase/firestore-compat`, `firebase`, and `@firebase/rules-unit-testing`. The lockfile's root `node_modules/@grpc/grpc-js` remains at `1.9.16`, while other parts of the same lockfile already resolve `@grpc/grpc-js` `1.14.7`.

The relevant upstream gRPC advisories include `GHSA-m9gg-hp2v-232j` and `GHSA-f596-whhp-79r4`. The upstream release record shows patched releases in the 1.13.6/1.13.7 and 1.14.5/1.14.6 lines, with 1.14.7 released on 2026-10-29. The 1.14.7 choice is a same-major transitive override candidate, not yet an accepted dependency update.

## 2. Candidate workflow added

A new isolated workflow was committed:
`.github/workflows/dependency-remediation-candidate.yml`

It is restricted to the development branch and performs only ephemeral CI workspace changes:
1. Adds a workspace-only npm override for `@grpc/grpc-js@1.14.7`.
2. Regenerates a candidate lockfile with npm; it does not modify the repository ref.
3. Runs `npm ci` against the generated candidate lockfile.
4. Produces a complete npm audit JSON report and summary.
5. Runs the Functions build/unit suite and targeted wallet/store, call-signaling, retention, featured-ad finance/reward-policy, and store-gifting emulator suites.
6. Enforces zero critical/high findings and confirms the resolved root gRPC version is 1.14.7.
7. Uploads the candidate manifest, lockfile, audit JSON, and summary as a CI artifact for review.

The workflow does not deploy, access production Firebase, change billing, commit the candidate lockfile, or run any 5,000-persona simulation or load test.

## 3. Current verification boundary

- The committed production manifest and lockfile have **not** been changed by this candidate.
- No candidate artifact or completed workflow result has yet been exposed through the available run/status/Gmail evidence.
- Combined status queries for the candidate workflow commits returned no status entries; this is not a pass.
- The prior `npm audit fix --force` path remains prohibited. The existing audit threshold is not weakened.
- The 5 High / 21 Moderate audit result remains the latest verified audit evidence until a new exact-head audit is completed.

## 4. Acceptance before applying the dependency update

Do not copy the candidate lockfile into the development branch unless:
- the candidate lockfile installs cleanly with `npm ci`;
- the Functions build and full unit suite pass;
- all selected isolated emulator regressions pass;
- the fresh audit returns zero critical and zero high findings;
- the lockfile diff is reviewed for unintended major package changes and duplicate copies;
- the candidate manifest/lockfile are then committed together and revalidated on the resulting exact branch SHA.

If the override fails compatibility or the audit remains high, reject the candidate and investigate an upstream-compatible parent dependency update. Do not force a downgrade or suppress an advisory.
