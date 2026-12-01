# X-MOOD PLATFORM — Lab Dependency Security Baseline Alignment

- **Report ID:** XMOOD-LAB-DEPENDENCY-SECURITY-ALIGNMENT-2026-12-01-192400Z
- **Timestamp:** 2026-12-01T19:24:00Z
- **Scope:** lab
- **Status:** VERIFIED — zero-advisory dependency baseline, Functions build/unit tests, five emulator regressions, and Flutter safe regression passed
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

## 4. Lab regression drift discovered and repaired

The first candidate run exposed three pre-existing verification mismatches, not dependency incompatibilities:
- The canonical administrative terminology document lacked Arabic display labels required by the lab regression test. It now includes **مشرف إنتاج عام 1–5** and **مشرف إنتاج الفريق**, plus Arabic labels for the other role families.
- The lab README did not link the canonical terminology source. The link was restored while retaining the lab repository identity.
- The lab Flutter privacy notice hash was stale (`3af7c404…`) while the backend policy constant and canonical platform notice used `cc15a471…`. The lab Flutter notice was synchronized to the canonical policy body and hash.

The candidate workflow path filter now runs the full regression set when the README, canonical terminology, privacy policy, or backend privacy acknowledgement inputs change. Its concurrency group uses the X-MOOD identity.

## 5. Final lab verification evidence

- Dependency Security Audit [run 46726135353](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46726135353): **success**; log output explicitly reports 0 critical, 0 high, 0 moderate, 0 low, 0 total.
- Functions Dependency Override Candidate [run 46727241630](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46727241630) on lab SHA `1d7081d9c0125d12d406cdd705c2d8b5324632e7`: **success**. Candidate installation and audit passed; Functions build and full unit suite passed; wallet/store, call-signaling, retention, featured-ad finance/reward-policy, and store-gifting emulator regressions all passed; zero-advisory gate passed.
- Lab Flutter Safe Regression [run 46727226651](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46727226651) on SHA `e2d4b3cee36b7cd62fd61fe5f0749e8fb8f52ae9`: **success**; Flutter analysis and unit/widget tests passed. No 5,000-persona simulation ran.

## 6. Canonical platform verification evidence

- Platform candidate verification [run 46727217998](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46727217998) on current platform main SHA `3bd9830db0117443fda99a4fe10eca05a20239ca`: **success**.
- Platform Push-on-main CodeQL [run 46727227251](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46727227251) on the same SHA: **success**.
- Platform dependency audit [run 46720400614](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46720400614) and domain/economy regressions [run 46720400575](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46720400575), [run 46720400604](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46720400604) remain successful on validated revision `5c7bf65579517c4bf4678f08ded4aa492b3f6cd2`.

## 7. Remaining independent blocker

The GitHub `main` required-status-check enforcement gap remains open. The connected integration receives HTTP 403 when reading branch-protection details, and the available GitHub actions do not expose branch-protection writes. The owner account is reported as an administrator, but the integration endpoint remains restricted. This is not a dependency or code regression and must be closed through an authorized GitHub administration path.

The historical workflow failure ledger remains a separate review item; this report closes the current lab dependency and regression failures only.
