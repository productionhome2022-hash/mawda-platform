# Functions Dependency Security Remediation — 2026-11-30

- Repository: `productionhome2022-hash/x-mood-platform`
- Authorized branch: `codex/X-MOOD PLATFORM-full-platform-implementation`
- Previous committed audit SHA: `8a635e8ded012362a24aee6322938651b92f3072`
- Applied development SHA: `7723984ec31b199011a29a5f5125fb1c08d01f72`
- Status: `HIGH_AND_CRITICAL_ADVISORIES_CLOSED_ON_DEVELOPMENT_SHA; MODERATE_ADVISORIES_REMAIN`

## 1. Original failure

Dependency Security Audit run [46424310296](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46424310296), on SHA `8a635e8ded012362a24aee6322938651b92f3072`, failed its security gate:

| Severity | Count |
|---|---:|
| Critical | 0 |
| High | 5 |
| Moderate | 21 |
| Low | 0 |
| Total | 26 |

The high-severity findings included the vulnerable root resolution `@grpc/grpc-js@1.9.16`, affected by `GHSA-m9gg-hp2v-232j` and `GHSA-f596-whhp-79r4`.

## 2. Isolated candidate verification

Candidate workflow run [46477499676](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46477499676) tested the resolver-generated `@grpc/grpc-js@1.14.7` override against baseline SHA `dd03551e79a36f6960b8e6d2f9b50ae03d47973b`.

- Candidate artifact ID: `15405767269`.
- Candidate root gRPC resolution: `1.14.7`.
- Only the intended top-level manifest key, `overrides`, changed.
- Five lockfile package entries changed; package entries decreased from 756 to 754.
- Candidate `npm ci`, Functions build and full unit suite, wallet/store, call-signaling, retention, featured-ad finance/reward-policy, and store-gifting emulator regressions all passed.
- Candidate audit: 0 Critical, 0 High, 21 Moderate, 0 Low.

The candidate was inspected before being applied. No force upgrade, advisory suppression, or downgrade was used.

## 3. Applied fix

Commit [`7723984ec31b199011a29a5f5125fb1c08d01f72`](https://github.com/productionhome2022-hash/x-mood-platform/commit/7723984ec31b199011a29a5f5125fb1c08d01f72) applied the verified override to the authorized development branch.

Changed files:
- `functions/package.json` — pins the npm override `@grpc/grpc-js: 1.14.7`.
- `functions/package-lock.json` — resolver-generated lockfile removes the vulnerable root 1.9.16 resolution and consolidates the dependency paths.

## 4. Committed-tree security evidence

Dependency Security Audit run [46478160944](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46478160944), on the exact applied SHA `7723984ec31b199011a29a5f5125fb1c08d01f72`, completed successfully.

- Audit artifact ID: `15406661636`.
- Current committed-tree audit: 0 Critical, 0 High, 20 Moderate, 0 Low.
- The workflow's no-Critical/no-High gate passed.
- The audit artifact and step summary retain the Moderate findings; this is **not** a zero-vulnerability result.

The non-breaking remediation preview artifact `15406451855` reports that its preview still contains 20 Moderate findings, does not change `package.json`, and does not use force. Several remaining findings require major Firebase SDK changes; the CLI advisory's suggested `firebase-tools@13.11.2` would be a downgrade from the committed `15.37.0` line. No such downgrade or blind major migration was applied.

## 5. Exact-SHA validation

All listed runs below target the applied SHA `7723984ec31b199011a29a5f5125fb1c08d01f72`:

- [Validate X-MOOD PLATFORM — 46478160885](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46478160885): success. Cloud Functions, Flutter analysis/tests/web build, server authorization/biometric integration, comprehensive backend emulator integration, and isolated scanner tests all passed.
- [Economic phase verification — 46478161106](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46478161106): success.
- [X-MOOD PLATFORM economy regression — 46478160925](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46478160925): success.
- [Push/code-scanning run — 46478161797](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46478161797): success.

The Validate run uploaded the Functions build, Web build, production-configured Web candidate, and Flutter lockfile artifacts. The production-configured Web candidate was built only; no deployment occurred.

## 6. Remaining security work and boundaries

The committed development dependency tree still has 20 Moderate advisories. The next dependency workstream is a controlled compatibility migration for the affected Firebase Admin/Functions packages and a separate resolution for the Firebase CLI dependency tree. Each proposed major change must be resolver-generated and tested on the development branch before application.

Do not use `npm audit fix --force`, downgrade dependencies to satisfy an advisory mechanically, suppress findings, or report the dependency tree as clean while Moderate advisories remain.

No merge to `main`, deployment, production Firebase/Google Cloud mutation, billing activation, live data change, or 5,000-persona simulation was performed.
