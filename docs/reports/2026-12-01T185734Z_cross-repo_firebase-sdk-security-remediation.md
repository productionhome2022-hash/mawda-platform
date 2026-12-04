# X-MOOD PLATFORM — Firebase SDK and Transitive Dependency Security Remediation

- **Report ID:** XMOOD-CROSS-REPO-FIREBASE-SDK-SECURITY-REMEDIATION-2026-12-01-185734Z
- **Timestamp:** 2026-12-01T18:57:34Z
- **Scope:** cross-repo
- **Status:** COMPLETED — zero npm advisories; candidate and current-main regression evidence passed
- **Canonical product repository:** `productionhome2022-hash/x-mood-platform`
- **Supporting verification repository:** `productionhome2022-hash/x-mood-5000-simulation-lab`
- **Platform main HEAD before this report:** `5c7bf65579517c4bf4678f08ded4aa492b3f6cd2`
- **Lab main HEAD before this report:** `af7862aba40754022ca7cef188c0b6480ac2a6a4`

## 1. Root cause

The Functions dependency manifest used Firebase Admin `^13.0.0` and Firebase Functions `^6.0.0`. The locked transitive dependency graph included vulnerable versions across Google Cloud clients, OpenTelemetry, archive tooling, glob/minimatch, UUID, and related packages. The baseline audit reported 20 moderate advisories.

The automated force-fix recommendation proposed downgrading the Firebase CLI from the current stable `15.37.0` to `13.11.2`. An isolated compatibility candidate confirmed that this downgrade produced **1 critical, 5 high, and 13 moderate** advisories. It was rejected and was never committed. The supported Firebase CLI `15.37.0` was retained.

## 2. Applied remediation

The validated dependency update was committed to the canonical platform repository on `main`:

- Firebase Admin: `14.5.1`
- Firebase Functions: `7.4.0`
- Firebase CLI: retained at `15.37.0`
- gRPC JS: pinned to patched `1.14.7`
- Pub/Sub: `6.4.1`
- OpenTelemetry Core: `2.12.1`
- Archiver: `8.0.0`
- Glob: `14.0.7`
- Google GAX: `6.17.0`
- Google APIs Common: `9.3.1`
- Minimatch: `11.0.9`
- UUID: `11.1.1`
- Zip Stream: `7.0.5`
- Gaxios: vulnerable `6.7.1` and `7.1.3` dependency paths overridden to `7.3.1`
- Rimraf: `6.1.4`

The committed dependency source change is `887d616838fc1e3e9ea3035d18628204fdbd3762`. The committed manifest blob is `e9874c3ff1818389272972521f127116aa73fa5e`; the committed lockfile blob is `202de877f220f8d053f00f645bff0f0041d42b2a`.

## 3. Verification evidence

### Isolated candidate on the exact generated dependency tree

GitHub Actions run [46719841843](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46719841843) completed successfully. It installed the candidate lockfile, built Functions, ran the full unit suite, and passed all of these emulator regressions:

- Wallet and store
- Call signaling
- Chat retention
- Featured-ad finance and reward policy
- Store gifting

The candidate audit returned:

| Critical | High | Moderate | Low | Total |
|---:|---:|---:|---:|---:|
| 0 | 0 | 0 | 0 | 0 |

The non-forced `npm audit fix --package-lock-only` preview also exited successfully. The candidate was then committed without using the unsafe CLI downgrade.

### Independent current-main verification

The updated security audit workflow was tightened to fail on **any** npm advisory, not only critical/high. A regression test now pins the Firebase SDK baseline, the transitive security overrides, and the zero-advisory gate.

On current platform main SHA `5c7bf65579517c4bf4678f08ded4aa492b3f6cd2`:

- [Dependency Security Audit — run 46720400614](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46720400614): **success**, npm audit returned 0 critical, 0 high, 0 moderate, 0 low, 0 total.
- [Push-on-main CodeQL — run 46720398939](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46720398939): **success**.
- [Economy regression — run 46720400604](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46720400604): **success**.
- [Domain regression — run 46720400575](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46720400575): **success**, including backend unit tests, retention, room reservation/cancellation, owner entitlement grants, role capacity, gifting, call lifecycle, timed advertising/reward ledger, Flutter analysis, and widget tests.

## 4. Regression prevention

- The dependency audit workflow now fails if `metadata.vulnerabilities.total > 0`.
- `functions/test/dependency-security-compatibility.test.js` verifies the Firebase SDK baseline, the exact security overrides, and the zero-advisory workflow gate.
- The audit preview remains non-forced and cannot silently rewrite the committed dependency tree.
- The Firebase CLI downgrade candidate remains rejected; the committed CLI stays at `15.37.0`.

## 5. Scope and remaining independent blockers

This remediation changes only the Functions dependency manifest, lockfile, dependency audit workflow, and its compatibility tests. No production Firebase resources, live data, billing, release, deployment, iOS identity, signing material, or 5,000-persona simulation were touched.

The separate GitHub `main` required-status-check enforcement gap remains open: the connected GitHub integration previously received HTTP 403 when reading branch-protection details, and no branch-protection write action is available through the current connection. Historical workflow records outside the current-main scope also remain subject to the separate failure-ledger review. This report does not claim those unrelated items are closed.
