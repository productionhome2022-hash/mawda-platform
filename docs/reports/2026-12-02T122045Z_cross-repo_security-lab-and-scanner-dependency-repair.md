# Cross-Repository Security, CI, and Regression Remediation Report

**Report ID:** XMOOD-2026-12-02-122045  
**UTC timestamp:** 2026-12-02T12:20:45Z  
**Scope:** Cross-repository  
**Status:** Verified repairs completed; provider, reproducibility, and account-security follow-ups remain open.

## 1. Authoritative governance and repository snapshot

The following repository HEADs were read before this report was committed:

- Platform `productionhome2022-hash/x-mood-platform`, branch `main`: `b43c63fe2d17f759dff136646d25a10bcbf3001c`
- Lab `productionhome2022-hash/x-mood-5000-simulation-lab`, branch `main`: `533f5a642f80b893ab878b7d664834044f5f2c26`

Both repositories expose only `main`. No open pull requests or issues were returned for either repository. The current owner authorization, Super Owner Lock, dual-reporting policy, and zero-failure baseline policy were read in both repositories and are byte-identical:

- `OWNER_MAIN_ONLY_EXECUTION_AUTHORIZATION_2026-12-01.md`: blob `926793e01bde...`
- `SUPER_OWNER_LOCK.md`: blob `36257f5f71e2...`
- `DUAL_REPOSITORY_REPORTING_POLICY.md`: blob `604fbe16a9c3...`
- `ZERO_FAILURE_BASELINE_POLICY.md`: blob `0f488318d755...`

The owner-authorized direct-main-only model was followed. No branch, pull request, merge, production deployment, live Firebase/Firestore/Storage/Cloud Functions mutation, paid service, billing change, transaction, signing identity change, secret change, or live retention change was performed. No 5,000-persona simulation, load test, or simulation-engine workflow was run or modified.

The GitHub branch-protection endpoint returned HTTP 403 for both repositories. Therefore, required status-check enforcement on protected `main` could not be independently inspected, despite the main-only authorization and repository ruleset evidence.

## 2. Lab: restore the independent dependency audit and remediate the high-severity tar finding

### Root cause

The lab's `functions/package.json` and `functions/package-lock.json` were not identical to the platform's. Direct comparison showed the only manifest difference was the missing `overrides.tar = 8.0.2`; the only resolved package-tree difference was `node_modules/tar`:

- Lab before repair: `tar@7.5.24`
- Platform's validated dependency tree: `tar@8.0.2`

The lab's `.github/workflows/dependency-security-audit.yml` had been reduced to a manual retirement notice. The notice explicitly acknowledged that the platform audit did not validate the lab lockfile. As a result, the lab's distinct lockfile had no active audit gate.

The first restored audit detected one high-severity vulnerable package on lab SHA `363aed4f35b724bedb8fc904da36bae38f714d35`:

- Run: [46876597998](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46876597998)
- Job: `Audit the lab's own Functions lockfile (read-only)`
- Step: `Audit the lab dependency tree and enforce zero advisories`
- Finding: `tar@7.5.24`, high severity, fix available at `8.0.2`
- Evidence artifact: [lab audit artifact 15601485658](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46876597998/artifacts/15601485658)

### Changes made on lab main

1. Restored a read-only audit workflow on main pushes affecting the Functions manifest/lockfile or the workflow itself, plus manual dispatch.
2. Limited workflow permissions to `contents: read`; it performs lockfile installation with package scripts disabled, runs `npm audit`, and uploads the JSON evidence. It does not write to the repository or deploy anything.
3. Added `overrides.tar = 8.0.2` to the lab Functions manifest.
4. Updated the lab Functions lockfile to the matching resolved tree. The manifest and lockfile are now byte-identical to the platform's shared Functions dependency tree.
5. Removed an intermediate duplicate lockfile-install step; the final workflow contains one validation install.

Relevant lab commits:

- [363aed4](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/commit/363aed4f35b724bedb8fc904da36bae38f714d35) — restored the lab audit gate.
- [798cf8e](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/commit/798cf8eab11645541f38e3233543cd0df5e9a7c9) — applied the tar override and lockfile remediation.
- [533f5a6](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/commit/533f5a642f80b893ab878b7d664834044f5f2c26) — removed the duplicate install step and left the final audit workflow.

### Verification

- [Current-head lab dependency audit](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46877483168), SHA `533f5a642f80b893ab878b7d664834044f5f2c26`: lockfile validation passed; npm audit passed with critical 0, high 0, moderate 0, low 0, info 0, total 0. Evidence artifact: [15602090152](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46877483168/artifacts/15602090152).
- [Lab media and emulator regression](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46876936991), SHA `798cf8eab11645541f38e3233543cd0df5e9a7c9`: 96 targeted tests passed across media/privacy contracts (23), media upload/import (39), retention (10), direct-message deletion (14), legal hold (2), profile media (6), and privacy acknowledgement (2); backup/restore smoke verification also passed.
- [Lab Flutter safe regression](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46830974556), SHA `df924951e592ec42a78ea63db538f79a35798fa6`: passed. A Git comparison from that SHA to the current lab HEAD showed no subsequent Flutter source or test changes; later commits concern documentation, workflow notices, and Functions dependency/audit files.

The lab's earlier high-severity audit failure is closed by the current-head zero-advisory audit. The 13 other failures in the latest 50 lab Actions runs are historical Flutter/UI and media/emulator contract failures, superseded by later successful safe regressions. Opened logs show the recurring root causes: widget assertions still expected the superseded `X-MOOD PLATFORM` display label instead of the approved `X-Mood-Platform` label; a media/privacy contract pinned an obsolete policy-body digest (`94a81b97…`) while the current digest was `cc15a471…`; one test helper read `candidate` before initialization; an emulator-project-ID assertion treated a regex-like pattern as a literal project ID; and a DOM/CSS contract used invalid regular-expression flags. The UI assertions were aligned with the approved label in [df924951](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/commit/df924951e592ec42a78ea63db538f79a35798fa6); the later [Flutter safe regression](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46830974556) passed. The later [media/emulator regression](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46876936991) passed 96 targeted tests and backup/restore smoke verification. These failures remain historical evidence and have not been deleted or reclassified as never having occurred.

## 3. Platform: scanner dependency security and real processor regression

### Root cause and audit progression

The platform scanner package had no active CI test/audit workflow and no committed scanner lockfile. Its direct dependencies were outdated:

- `@google-cloud/storage@7.16.0`
- `sharp@0.34.3`

The first scanner audit on SHA `fa5bc38f224e8c795ff0922d73841cf3e8db7b5b` found seven vulnerable packages: one high and six moderate. Run: [46878169092](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46878169092).

Updating direct dependencies alone reduced the result to five moderate findings. Run: [46878431352](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46878431352). The remaining findings were rooted in the transitive `gaxios` and `uuid` dependency chain used by the storage client and its request helpers.

An intermediate lock-generation attempt used `npm install --package-lock-only` followed by `npm ci`; npm reported that `gaxios@6.7.1`, `is-stream@2.0.1`, and `node-fetch@2.7.0` were missing from that generated lock. Run: [46879361478](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46879361478). The workflow was corrected to generate and install the dependency tree with a full `npm install` in the isolated runner before audit and tests.

### Changes made on platform main

1. Updated scanner direct dependencies to `@google-cloud/storage@7.22.0` and `sharp@0.35.6`. The sharp update crosses a 0.x minor boundary because the audit's fixed release is 0.35.6; compatibility was tested rather than assumed.
2. Added targeted transitive overrides: `gaxios@6.7.1 -> 7.3.1`, `gaxios@7.1.3 -> 7.3.1`, and `uuid -> 11.1.1`.
3. Added `scanner/test/sharp.integration.test.js` to exercise the same bounded PNG-to-WebP transformation pattern used by the scanner server: metadata validation, rotate, bounded resize, WebP encoding, and output-size assertion.
4. Added `.github/workflows/scanner-regression.yml`, a read-only main-push/workflow-dispatch job. It installs the scanner's required system tools, resolves the package tree in the runner, audits it, runs the real scanner tests, and uploads the generated lockfile and audit evidence. It does not build/push a registry image, deploy, or access production resources.

Relevant commits:

- [d4205d0](https://github.com/productionhome2022-hash/x-mood-platform/commit/d4205d05c0463cf6b0a6de30bbd85d5fcc5b6f86) — direct scanner dependency security updates and transitive overrides.
- [96e9b1f](https://github.com/productionhome2022-hash/x-mood-platform/commit/96e9b1f3fd901a7fd3f9dfe4ac397d85849a3595) — sharp integration regression test.
- [b43c63f](https://github.com/productionhome2022-hash/x-mood-platform/commit/b43c63fe2d17f759dff136646d25a10bcbf3001c) — corrected scanner workflow to generate a complete lockfile in the isolated runner.

### Verification

[Current-head scanner regression](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46879586672), SHA `b43c63fe2d17f759dff136646d25a10bcbf3001c`, completed successfully:

- npm audit: critical 0, high 0, moderate 0, low 0, info 0, total 0.
- Scanner test suite: 22 passed, 0 failed.
- The new sharp image-pipeline regression passed.
- The existing real FFmpeg/media and security tests passed.
- Evidence artifact: [15601672778](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46879586672/artifacts/15601672778).

**Remaining reproducibility limitation:** the generated scanner lockfile is uploaded as CI evidence but is not committed in the repository. The scanner Dockerfile still resolves dependencies with `npm install`; therefore the transitive scanner dependency tree is not yet pinned by a repository lockfile. The current audit is clean, but deterministic scanner builds are not fully closed.

## 4. Platform: repair the owner's biometric-screen wiring without removing the intended features

Owner commit [e04958e](https://github.com/productionhome2022-hash/x-mood-platform/commit/e04958eb90fbbad187060fb58d2a4ccb989bf37d) intentionally added biometric verification/review navigation and removed unreferenced duplicate screens. Those intended additions and removals were preserved.

The commit introduced Flutter syntax/analyzer errors:

- [Run 46878572440](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46878572440), job `validate`, step `Analyze`:
  - `lib/screens/profile_screen.dart:1823`: missing identifier caused by a duplicate comma before the `Scaffold.floatingActionButton` parameter.
  - `lib/screens/super_admin_screen.dart:1567`: extra positional argument caused by a misplaced `SizedBox` closing delimiter around the biometric review button.
  - `lib/screens/call_usage_policy_screen.dart`: unused `group_call_pricing_screen.dart` import.

The cause was malformed widget nesting and one unused import, not the biometric feature itself.

The repair in [b6ad60d](https://github.com/productionhome2022-hash/x-mood-platform/commit/b6ad60dba64329d8fde194dc1a14a98281a5068c):

- Corrected the Scaffold parameter list.
- Corrected the nested SizedBox/OutlinedButton widget structure.
- Removed only the unused import; the existing group-call pricing controls remain in `CallUsagePolicyScreen`, and the separate screen file was not deleted.
- Preserved the biometric verification and owner-review screens.

[Flutter CI](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46879247869), SHA `b6ad60dba64329d8fde194dc1a14a98281a5068c`, passed all steps: PWA/DOM contract, Flutter Analyze, Flutter tests, and Web release build.

## 5. Current platform regression and security status

- [Domain Regression](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46871918167) passed on platform SHA `3196eaf6329f7601c970a68cf8fb5ef0365073a7`.
- [Economy Regression](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46871918046) passed on the same SHA.
- [Platform dependency security audit](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46865598260) reported zero advisories; the Functions manifest and lockfile were unchanged after that audit.
- [Current-head CodeQL](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46879585613) passed both Actions and JavaScript/TypeScript analyses on `b43c63fe2d17f759dff136646d25a10bcbf3001c`.

The latest 50 platform Actions runs contain 35 successes, four failures, and 11 cancellations. All four failures are historical and superseded by later successful evidence:

1. Run 46878169092 — initial scanner audit: one high and six moderate advisories; corrected by scanner dependency updates and final zero-advisory run 46879586672.
2. Run 46878431352 — five remaining moderate scanner advisories; corrected by gaxios/uuid overrides and final zero-advisory run.
3. Run 46879361478 — incomplete lockfile from package-lock-only generation; corrected by full runner-side install and final successful scanner run.
4. Run 46878572440 — owner biometric UI syntax errors; corrected in b6ad60d and verified by Flutter CI 46879247869.

The latest 50 lab Actions runs contain 20 successes, 14 failures, and 16 cancellations. One failure was the tar audit finding repaired above; the other 13 are older UI/privacy contract failures superseded by later successful safe regressions. There are no failing runs on either current HEAD.

## 6. Gmail reconciliation and account-security observation

The latest 50 Gmail threads were reviewed:

- 22 platform workflow notifications.
- 22 lab workflow notifications.
- 3 GitHub account-security threads containing 4 messages (one thread contained two password-reset notices).
- 3 unrelated legacy `mawda-platform` messages.

All 44 in-scope repository workflow notifications were matched to GitHub run records by repository, commit SHA, and workflow name. Gmail was not used as the source of truth for run status.

Three GitHub account-security threads containing four messages were also present, all on 2026-12-01:

- `Please set your password` — 04:54:48 UTC.
- `Your password was reset` — 04:56:01 UTC.
- `Your password was reset` — 04:58:34 UTC (second message in the same thread).
- `Please reset your password` — 04:57:50 UTC.

No reset link was opened or copied, and no credential or account setting was changed. The repository integration does not expose the user's GitHub account security log/session inventory, so the initiator cannot be confirmed from this audit. The owner should verify the GitHub security log, active sessions, 2FA/passkeys, and revoke any unrecognized sessions or tokens. If this sequence was not owner-initiated, treat it as a possible account-security incident.

## 7. Open decisions and verification gaps

1. **TURN provider/protocol decision:** current `functions/src/index.ts` creates TURN REST credentials with HMAC-SHA256. The call integration test currently exercises the STUN-only fallback (`turnConfigured = false`), and the call implementation record still states that real TURN credentials/relay connectivity and physical-device acceptance are not established. The standard coturn TURN REST interface specifies HMAC-SHA1; see [coturn TURN REST documentation](https://github.com/coturn/coturn/wiki/turnserver). Because no provider or custom credential algorithm is approved in the repository, no algorithm change was made. The owner must specify the intended TURN provider and its supported credential MAC algorithm before relay compatibility can be closed.
2. **Scanner lockfile:** commit a repository-owned `scanner/package-lock.json` and switch the scanner Dockerfile from `npm install` to `npm ci` after validating the exact artifact. Current audit is clean, but transitive resolution remains non-deterministic.
3. **Branch protection visibility:** the GitHub integration still returns HTTP 403 for both `branches/main/protection` endpoints. Required status-check enforcement cannot be confirmed.
4. **Account security:** owner verification of the three password setup/reset messages is required.
5. **Release acceptance:** no physical Android/iOS device acceptance, iOS signing/provisioning validation, production readiness, or real TURN relay test is claimed.

## 8. Execution totals and safety boundary

- Root-cause repairs completed: 3 (lab tar/audit coverage; platform scanner dependencies/tests/CI; owner biometric UI syntax).
- Historical failing runs superseded by newer successful evidence in the latest 50 windows: 18 (4 platform and 14 lab).
- Failing runs on current HEADs: 0.
- Gmail threads reviewed: 50; in-scope workflow notification threads reconciled: 44/44; account-security messages: 4 across 3 threads.
- GitHub Actions summaries reviewed: 100 (50 per repository).
- Open pull requests: 0; open issues: 0.
- 5,000-persona simulations or load tests run: 0.

No production deployment or live-resource mutation occurred. No production Firebase/Google Cloud resources, billing, financial transactions, retention rules, signing identities, secrets, or simulation-engine files/workflows were changed. Current CI success does not imply production readiness, real-device acceptance, or completion of the 5,000-persona simulation.
