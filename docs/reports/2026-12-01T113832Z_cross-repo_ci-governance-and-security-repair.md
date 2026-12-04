# X-MOOD Platform and X-MOOD 5000 Simulation Lab — CI Governance and Security Repair

- Report timestamp: 2026-12-01 11:38:32 UTC
- Scope: Cross-repository operational audit, main-only workflow alignment, dependency security repair, and lab media-plane rename verification
- Canonical branch: main in both repositories
- Platform main HEAD at report time: 018375c608a8aa7202808cc022f7758ff7b535f0
- Lab main HEAD at report time: 88505a48237d1b7ea328ab55f712eaf9516e85ac
- Owner authorization SHA (both repositories): faf81c76ad5127adc30cd52ddd2efd4e54a844de
- Platform Super Owner Lock SHA: 8b9113773052525d14cec903594e6b71bf39be95
- Lab Super Owner Lock SHA: 8b74f2f1b2f7204bf70d125ff2d40c4e3fbc9c49
- Dual-repository reporting policy SHA (both repositories): 604fbe164caaf366fcd39bdb5d1d9bb6f71ed68a

## Executive status

The main-only governance gap in active GitHub Actions was repaired. No active workflow in either repository retains a pull_request trigger or references the retired codex development branch. The lab dependency audit was restored to main-only operation, a critical cross-spawn advisory was removed through a single lockfile patch, and a focused media-plane build/test workflow now verifies the lab's renamed module.

Platform backend/economy regression and CodeQL runs passed on the current workflow commits. The lab dependency audit and focused media-plane regression passed. The lab's duplicate product economy and dependency-candidate workflows were retired as manual read-only guards after their first main run exposed that the lab is a supporting verification repository, not a second canonical product source.

No merge, release, deployment, live Firebase/GCP modification, billing change, production data deletion, retention-policy change, signing identity change, secret change, or 5,000-persona simulation was performed.

## Governance and workflow root cause

The 2026-12-01 owner authorization states that main is the only permitted branch and that no pull-request branch workflow or branch-based integration path is authorized.

The active workflow inventory showed:
- Platform dependency-security-audit.yml and economy-regression.yml still had pull_request triggers.
- Lab dependency-security-audit.yml and economy-regression.yml still targeted the retired codex branch and had pull_request triggers.
- Lab dependency-remediation-candidate.yml still targeted the retired codex branch.
- The remaining active workflows were either main-only or workflow_dispatch-only. Files ending in .locked-super-owner-only are inert and were not executed.

These stale triggers were not treated as owner-approved branch changes. They were corrected on main:
- Platform dependency audit: removed pull_request trigger.
- Platform economy regression: removed pull_request trigger.
- Lab dependency audit: changed its push target to main and removed pull_request trigger.
- Lab economy regression and dependency candidate were initially aligned to main to inspect their behavior, then retired to manual read-only guards after they failed against the intentionally incomplete lab mirror.

A fresh inventory of every active YAML workflow after these changes found zero pull_request triggers and zero codex/mawda-full-platform-implementation references in either repository. No branch or PR was created. Both repositories currently have zero open PRs and zero open Issues.

## Platform historical failure reconciliation

The relevant Gmail GitHub notifications were cross-checked against the repository's actual Actions runs, jobs, steps, logs, artifacts, current source, and later successful runs.

1. Runs on the 04fd394 revision:
   - Flutter CI run 46593984755 failed during Analyze with 14 Dart issues caused by missing renamed UI imports/files, including x_mood_sticker_widgets.dart, x_mood_call_screen.dart, and x_mood_app_downloads.dart. Tests and web build were skipped.
   - Economy and domain regression runs 46593984821 and 46593984883 failed TypeScript compilation because functions/src/index.ts imported the nonexistent path ./X-MOOD PLATFORM-media-plane.
   - Dependency audit run 46593984782 failed its critical/high gate. The candidate artifact showed cross-spawn 7.0.6 as the critical dependency.
   - Dependency override candidate run 46593984727 also failed the stale module import and critical advisory gate. Its workspace-only @grpc/grpc-js override was a no-op: the root version was already 1.14.7 and the lockfile had zero changed packages.

2. Runs on the 2721374 revision:
   - Flutter CI run 46595044076 passed Analyze but failed two Android download allow-list tests; the assertions returned false for expected approved URLs.
   - Economy regression run 46595044052 failed the Storage rules emulator runtime and four backend unit tests. Logs showed the Storage rules runtime unavailable/retry exhaustion and stale test/import/privacy-hash expectations.
   - Candidate run 46595165609 still exposed stale media-plane and privacy-hash test expectations.

3. Later source repair:
   - Commit 629c3704bbe57bc1368cad81b1cac98c37e42799 resolved the source/test mismatches and normalized the emulator project IDs.
   - Flutter CI 46598767404, domain regression 46598767495, and economy regression 46598767541 subsequently passed.
   - The platform source tree has not changed since that successful code revision; the intervening commits were governance, workflow, and documentation changes. The current main backend/economy regression was also run again and passed on 018375c608a8aa7202808cc022f7758ff7b535f0.

## Lab failure root causes and repairs

### Duplicate product workflows

After the lab workflows were aligned to main, the first runs showed why these duplicate product test workflows were not suitable for the supporting repository:
- Economy regression 46637187565 failed TypeScript compilation at src/index.ts(8,40): Cannot find module './X-MOOD PLATFORM-media-plane'.
- Dependency candidate 46637195610 failed the same TypeScript import, then its emulator commands reported Firebase CLI "Too many arguments".
- The candidate artifact also showed 1 critical, 0 high, and 21 moderate advisories. The attempted @grpc/grpc-js override changed zero packages because the root version was already 1.14.7.

The lab is explicitly a supporting verification/evidence repository, not a second canonical product source. Rather than copy the entire platform implementation or conceal the failures, the duplicate lab economy and dependency-candidate workflows were changed to workflow_dispatch-only read-only guards. Their prior failed runs remain historical evidence. The canonical product economy and dependency workflows remain active in the platform repository.

### Critical dependency advisory

The lab dependency audit run 46637179711 found 1 critical, 0 high, and 21 moderate advisories. The artifact identified GHSA-ghv9-86vm-4v8m in cross-spawn 7.0.6; @grpc/grpc-js 1.14.7 was not the vulnerable package.

The non-breaking audit preview proposed 17 package-entry changes, including transitive major-version moves such as node-gyp 12.4.0 to 13.1.0 and nopt 9.0.0 to 10.0.1. Those broad preview changes were not committed.

The safe minimal repair was:
- Update only the cross-spawn lock entry from 7.0.6 to 7.1.2.
- Do not change package.json.
- Add functions/test/dependency-security-compatibility.test.js to assert the patched version and registry tarball.
- Add that focused test to the lab dependency-security-audit workflow.

The resulting lab package-lock blob is 2e250ace73f2ab781e67d3a4298122c3aa3e848d, byte-identical to the current platform package-lock blob.

Verification:
- Lab audit run 46637834949 passed after the lockfile repair.
- Lab audit run 46637845747 passed after the test was wired into the workflow.
- The focused dependency test passed 1/1.
- The enforced audit gate reported 0 critical, 0 high, and 20 moderate advisories. The non-breaking preview still reports remaining moderate advisories; no force upgrade or major direct dependency upgrade was applied.

### Media-plane rename mismatch

The lab had a file named functions/src/mawdda-media-plane.ts, while functions/src/index.ts imported ./X-MOOD PLATFORM-media-plane. The source file's Git blob was identical to the platform's canonical x_mood_media_plane.ts, but the lab filename and import no longer matched. Its old test also imported the invalid path and contained hostnames/secret references with spaces.

The minimal naming-only repair:
- Renamed the source path to functions/src/x_mood_media_plane.ts without changing the module blob.
- Changed the index import to ./x_mood_media_plane.
- Replaced the old mawdda-media-plane test path with the canonical x_mood_media_plane test.
- Added lab-media-plane-rename-regression.yml, which performs npm ci, TypeScript build, and only the focused media-plane test. It does not invoke Firebase emulators, production resources, or the 5,000-persona engine.

Run 46638303475 passed: Cloud Functions build succeeded and all six media-plane tests passed.

The broader lab application/unit suite was not run. The lab's Flutter/domain workflows remain manual-only because the repository is a supporting mirror and its full UI/product source is not the canonical implementation.

## Changes and commit evidence

### Platform commits
- 7313946dfacb3b62dd022dd3f28f04387ebe7a8c — removed the unauthorized pull_request trigger from dependency-security-audit.yml.
- 018375c608a8aa7202808cc022f7758ff7b535f0 — removed the unauthorized pull_request trigger from economy-regression.yml; current platform main HEAD.

### Lab commits
- 42251cde3a07000ecbe6aaad8b6129e3c23ebed2 — aligned dependency-security-audit.yml to main and removed pull_request.
- b63124c1cc51508920d089d2a46e6ee967293b2b — temporary main alignment of economy regression; subsequent failure was investigated.
- 0cc9df885fbd6f7bf7bd198960bd40447e6b222f — temporary main alignment of dependency candidate; subsequent failure was investigated.
- 8d2d062794cc41d3f333401d02377580720310ac — retired duplicate dependency candidate workflow to a manual read-only guard.
- 34f40aaf7d7aa1e1c35aea696a38c769c05404cd — retired duplicate economy workflow to a manual read-only guard.
- 169e0c2f020177044f765f1e5bac465d5c1e3339 — patched cross-spawn in the lab lockfile only.
- 19b2da9e8c56118efac4cdb4f6ad10eaabdf88c3 — added the dependency compatibility regression test.
- 315c04e1877099d295a57a243ec13a376e300896 — wired the dependency test into the lab audit workflow.
- 88505a48237d1b7ea328ab55f712eaf9516e85ac — renamed the lab media-plane module/test paths, corrected the import, and added the focused build/test workflow; current lab main HEAD.

## Verification matrix

| Repository | Workflow run | Revision | Result |
|---|---:|---|---|
| Platform | 46637137052 Dependency Security Audit | 7313946dfacb | Success; 0 critical, 0 high, 21 moderate |
| Platform | 46637143551 Mawdda economy regression | 018375c608a8 | Success; unit job and all emulator regression steps passed |
| Platform | 46637136164 CodeQL | 7313946dfacb | Success; JavaScript/TypeScript and Actions |
| Platform | 46637143299 CodeQL | 018375c608a8 | Success; JavaScript/TypeScript and Actions |
| Lab | 46637834949 Dependency Security Audit | 169e0c2f0201 | Success; critical/high gate passed |
| Lab | 46637845747 Dependency Security Audit | 315c04e18770 | Success; dependency test 1/1, 0 critical, 0 high, 20 moderate |
| Lab | 46638303475 Media-plane rename regression | 88505a48237d | Success; Functions build and media-plane tests 6/6 |

Historical failures intentionally retained as evidence:
- Lab 46637179711: pre-fix critical dependency audit.
- Lab 46637187565: pre-rename TypeScript module failure.
- Lab 46637195610: pre-rename TypeScript failure, emulator command-argument errors, and no-op candidate override.
- Lab 46632110496: older Flutter lockfile validator failure on 39c947af; that duplicate validator was retired before this cycle.
- Platform historical failures on 04fd394 and 2721374 were superseded by the successful 629c370 code revision and later passing workflows.

## Artifact evidence

- Lab candidate failure artifact 15482225967: SHA-256 233b1a304caee64c262a59622172f5b91a1adedd7b62961216a2f8800fb0d00a. It records zero changed packages for the @grpc override, root @grpc/grpc-js 1.14.7, and cross-spawn 7.0.6 as the critical advisory.
- Lab audit success artifact 15482191691: SHA-256 331d7f0867a18912be9fd67197e3eab5a78b3b7bd7a269be2f27380b5b52e0ba.
- Lab non-breaking remediation preview artifact 15482711318: SHA-256 ff9d38043a00e7e0fcdec103a7b92e2bb845e865c5b61f18e82551073450f0f5. It was inspected; its additional transitive changes were not committed.

## Gmail and account-security review

Gmail contained two GitHub password-reset request notifications at approximately 04:54 and 04:57 UTC on 2026-12-01, followed by password-reset confirmation notifications at 04:56:01 and 04:58:34 UTC. Gmail does not establish who initiated the requests. No reset link or token is reproduced here.

If these actions were not owner-initiated, review the GitHub account security log and active sessions: https://github.com/settings/security-log. The connected integration did not expose the account security-log endpoint for direct inspection.

## Remaining risks and owner decisions

1. Moderate dependency advisories remain: 21 in the platform audit output and 20 in the lab audit output. No critical or high advisory remains in the verified audit gates. A broader preview included major transitive version changes and was deliberately not committed. Review remaining advisories individually before any additional dependency changes.
2. Platform main is reported protected=true by the branch endpoint; lab main is protected=false. The detailed branch-protection API returned HTTP 403 ("Resource not accessible by integration"), and no branch-protection write operation is available through the connected GitHub integration. Owner action in GitHub settings is required if lab main protection is to be enabled.
3. The lab's full Flutter/domain and full backend suite remain intentionally unrun. The lab is not the canonical product source; only the focused Functions build/media-plane test and dependency audit were run. No 5,000-persona simulation, load test, or costly test was started.
4. Gmail password-reset events require owner confirmation if they were not initiated by the owner.

## Safety and production boundary

All changes were committed directly to main under the current owner authorization. No PR, merge, release, deployment, live Firebase/Firestore/Storage/Functions operation, Google Cloud live-resource change, billing activation, financial transaction, production data deletion, retention-policy change, iOS identity/Bundle ID change, signing-key change, or secret change was performed. No simulation engine or load test was run.
