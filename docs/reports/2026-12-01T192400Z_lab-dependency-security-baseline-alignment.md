# X-MOOD PLATFORM — Lab Dependency Security Baseline Alignment

- **Report ID:** XMOOD-LAB-DEPENDENCY-SECURITY-ALIGNMENT-2026-12-01-192400Z
- **Timestamp:** 2026-12-01T19:24:00Z
- **Scope:** lab
- **Status:** IMPLEMENTED_UNVERIFIED — dependency baseline aligned; post-change Actions verification not yet observed
- **Platform repository:** `productionhome2022-hash/x-mood-platform`
- **Platform `main` HEAD at report preparation:** `e6867ce28dc484ee88fb346068fbfa918c1ac3f4`
- **Lab repository:** `productionhome2022-hash/x-mood-5000-simulation-lab`
- **Lab `main` HEAD containing this change:** `56cf9bdd50bedc4e4342cac1e12ed6cbfc55fa41`

## 1. Root cause

The lab's Functions source tree was substantially shared with the canonical platform, including an identical `functions/src/index.ts`, but its dependency manifest and lockfile remained on Firebase Admin `^13.0.0` and Firebase Functions `^6.0.0`. The lab dependency audit at run `46685797849` reported 0 critical, 0 high, 20 moderate, and 0 low advisories. Its audit gate failed to block moderate advisories, so the successful audit run did not mean the dependency graph was advisory-free.

## 2. Change applied

Commit `56cf9bdd50bedc4e4342cac1e12ed6cbfc55fa41` on lab `main` aligned these five files with the already validated canonical platform security baseline:

- `functions/package.json`
- `functions/package-lock.json`
- `functions/test/dependency-security-compatibility.test.js`
- `.github/workflows/dependency-security-audit.yml`
- `.github/workflows/dependency-remediation-candidate.yml`

The resulting dependency manifest and lockfile have the same Git blob SHAs as the canonical platform:
- package manifest: `e9874c3ff1818389272972521f127116aa73fa5e`
- package lock: `202de877f220f8d053f00f645bff0f0041d42b2a`

The audit workflow now blocks any npm advisory severity. The candidate workflow validates the Firebase SDK and transitive overrides, installs the candidate, audits it, runs Functions build/unit tests and selected emulator regressions, and only commits after successful verification.

## 3. Canonical platform evidence reused

The baseline was validated on the canonical platform before aligning the lab:
- Candidate verification run [46719841843](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46719841843): success; Functions build, full unit suite, wallet/store, call signaling, retention, featured-ad finance/reward policy, store gifting, and zero-advisory gate all passed.
- Current-main dependency audit [46720400614](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46720400614): success; log output explicitly reports 0 critical, 0 high, 0 moderate, 0 low, 0 total.
- Domain regression [46720400575](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46720400575): success.
- Economy regression [46720400604](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46720400604): success.
- Current platform CodeQL push run [46720994941](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46720994941): success on platform HEAD `e6867ce28dc484ee88fb346068fbfa918c1ac3f4`.

## 4. Lab verification status and limitation

After lab commit `56cf9bdd50bedc4e4342cac1e12ed6cbfc55fa41`, the connected GitHub Actions run-list and commit-workflow-run queries returned no new lab workflow runs. Therefore the lab's post-change install, audit, build, unit tests, and emulator regressions have **not** been observed and are not claimed as passed. The previous lab Flutter Safe Regression success `46688007219` and previous dependency audit `46685797849` predate this change and cannot verify it.

The next required acceptance evidence is a lab candidate workflow run on the new dependency baseline showing a zero-advisory npm audit and passing all candidate build/unit/emulator steps. If GitHub Actions remains unavailable or does not trigger, the exact workflow execution blocker must be resolved before marking this repair VERIFIED.

## 5. Boundaries

No production Firebase resources, live member data, billing, release, deployment, iOS identity, signing material, or 5,000-persona simulation were touched or run. The lab remains a supporting verification repository; this change aligns its dependency test environment with the canonical platform and does not authorize a separate product implementation.
