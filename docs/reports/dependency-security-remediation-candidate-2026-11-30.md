# Dependency Security Remediation Candidate — 2026-11-30
- Repository: `productionhome2022-hash/mawda-platform`
- Authorized branch: `codex/mawda-full-platform-implementation`
- Candidate workflow commit: `28580e7efd325b3b5aefa9d30caff2b13a97eae6`
- Candidate workflow run: [46455387970](https://github.com/productionhome2022-hash/mawda-platform/actions/runs/46455387970)
- Candidate artifact: `mawda-dependency-override-candidate-28580e7efd325b3b5aefa9d30caff2b13a97eae6` (artifact ID `15396431355`)
- Current development head at review: `4eccb2a8212abf4897b3e550b5badf40efbcb826`
- Status: `CANDIDATE_VERIFIED_NOT_YET_APPLIED`

## 1. Committed-tree audit evidence

The latest committed-tree Dependency Security Audit evidence remains run `46424310296` on SHA `8a635e8ded012362a24aee6322938651b92f3072`:

| Severity | Count |
|---|---:|
| Critical | 0 |
| High | 5 |
| Moderate | 21 |
| Low | 0 |
| Total | 26 |

The high findings were rooted in the committed `@grpc/grpc-js` 1.9.16 resolution and propagated through Firebase SDK dependency paths. Relevant advisories include `GHSA-m9gg-hp2v-232j` and `GHSA-f596-whhp-79r4`.

The current committed development-branch files are still unchanged by the candidate:
- `functions/package.json` blob `9f9675e075063d1c6102fa7fe3ed44ffe33fd623` — no npm override is committed.
- `functions/package-lock.json` blob `95062d9e81ce31a61cba0d1f5623633522db3040` — root `node_modules/@grpc/grpc-js` remains `1.9.16`; other nested paths already resolve `1.14.7`.

Therefore the five High findings are **not yet closed in the committed dependency tree**.

## 2. Candidate workflow and artifact verification

The isolated workflow generated a workspace-only npm override for `@grpc/grpc-js@1.14.7`, regenerated the lockfile with npm, installed it with `npm ci`, and ran the candidate checks without changing the repository ref.

Run `46455387970` completed successfully. Every listed step passed:
- Candidate manifest and lockfile generation.
- Candidate `npm ci`.
- Candidate `npm audit` report generation.
- Functions build and full unit suite.
- Wallet/store, call-signaling, retention, featured-ad finance/reward-policy, and store-gifting emulator regressions.
- Enforcement of zero critical/high findings and root gRPC version 1.14.7.
- Candidate evidence artifact upload.

The downloaded artifact was inspected. Its machine-readable summary is:

| Severity | Candidate count |
|---|---:|
| Critical | 0 |
| High | 0 |
| Moderate | 21 |
| Low | 0 |
| Total | 21 |

The candidate lockfile resolves root `@grpc/grpc-js` to `1.14.7`. `npm audit` still exits non-zero because 21 Moderate advisories remain; the candidate workflow correctly gates on Critical/High and verifies the exact gRPC version. No advisory threshold was lowered or suppressed.

## 3. Current-head CI is separate evidence

On current development head `4eccb2a8212abf4897b3e550b5badf40efbcb826`:
- [Validate Mawda run 46455703327](https://github.com/productionhome2022-hash/mawda-platform/actions/runs/46455703327) — success.
- [Economic phase verification run 46455703567](https://github.com/productionhome2022-hash/mawda-platform/actions/runs/46455703567) — success.

Those runs used the still-committed package manifest and lockfile, not the candidate artifact. They verify the current platform baseline, not the candidate dependency override.

## 4. Acceptance still required before closing the security issue

Do not mark the committed dependency issue resolved until:
1. The complete candidate-versus-committed lockfile diff is reviewed for unintended package changes and duplicate dependency paths.
2. The candidate `package.json` and resolver-generated `package-lock.json` are committed together on the authorized development branch.
3. A fresh Dependency Security Audit runs on that exact resulting SHA and reports zero Critical and zero High findings.
4. The exact resulting SHA passes the relevant Functions, economic, Flutter, and emulator validation workflows.

Until those steps pass, retain the original committed-tree result of 5 High / 21 Moderate as the unresolved baseline. Do not use `npm audit fix --force`, downgrade packages, suppress advisories, or treat the ephemeral candidate as an applied fix.
