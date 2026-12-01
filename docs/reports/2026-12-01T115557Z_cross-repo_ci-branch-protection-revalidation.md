# X-MOOD PLATFORM and X-MOOD 5000 Simulation Lab — CI and Branch-Protection Revalidation

- Report ID: `XMOOD-CROSS-REPO-CI-BRANCH-PROTECTION-2026-12-01T115557Z`
- UTC timestamp: 2026-12-01 11:55:57 UTC
- Scope: `cross-repo`
- Status: `VERIFIED_WITH_LIMITATIONS`
- Canonical branch: `main` in both repositories
- Platform HEAD at audit start: `c727878f9fa54f2b7332bf0e6e8fd3ce5474d281`
- Lab HEAD at audit start: `3842aa0f559956fb38ca242ec067c6075c0e0bc9`
- Platform code revision covered by successful Flutter CI: `629c3704bbe57bc1368cad81b1cac98c37e42799`
- Platform code revision covered by successful backend/economy regression: `018375c608a8aa7202808cc022f7758ff7b535f0`
- Lab code revision covered by successful focused media-plane verification: `88505a48237d1b7ea328ab55f712eaf9516e85ac`
- Owner main-only authorization SHA (both repositories): `faf81c76ad5127adc30cd52ddd2efd4e54a844de`
- Platform Super Owner Lock SHA: `8b9113773052525d14cec903594e6b71bf39be95`
- Lab Super Owner Lock SHA: `8b74f2f1b2f7204bf70d125ff2d40c4e3fbc9c49`
- Dual-repository reporting policy SHA (both repositories): `604fbe164caaf366fcd39bdb5d1d9bb6f71ed68a`
- Both report indexes at audit start had blob SHA: `ef0f4e0cb7e89a8b95b6a0157ebee66288d99d33`

## Executive findings

1. GitHub currently reports only `main` in each repository's branch search result. Both branch objects currently return `protected: true`.
2. The platform repository has an active repository ruleset named `X-MOOD-MAIN-ONLY` (ID `28470721`). It applies creation/update restrictions to refs other than `refs/heads/main`.
3. The lab branch object also returns `protected: true`, whereas the repository rulesets endpoint returns an empty list. The legacy branch-protection detail endpoint is not readable by this integration (HTTP 403), so the actual lab protection settings and required status checks could not be inspected.
4. No open Issues or Pull Requests were returned for either repository.
5. Static review of every active `.yml` workflow in both repositories found no `pull_request` trigger and no reference to the retired `codex/mawda-full-platform-implementation` branch. The active workflows use `contents: read`; deployment/release workflows remain in `.locked-super-owner-only` files and were not run.
6. Existing CI evidence confirms that the platform source failures on earlier SHAs were superseded by successful runs. The platform application source has not changed since the tested code revision `629c3704`; the 22 commits between that revision and current platform HEAD consist of workflow/governance/report changes only. The lab's single commit after its tested source revision `88505a48` changes only this report and `docs/reports/INDEX.md`.
7. No new source repair or test dispatch was performed in this revalidation. Existing successful runs were inspected. The connected GitHub actions expose run/job/log/artifact reads and repository file writes, but no workflow-dispatch action is available in this execution interface.

## Branch-protection evidence and limitation

### X-MOOD PLATFORM

The branch endpoint for `main` returned `protected: true`. The repository rulesets endpoint returned:

- Ruleset ID: `28470721`
- Name: `X-MOOD-MAIN-ONLY`
- Target: `branch`
- Enforcement: `active`
- Condition: include `~ALL`, exclude `refs/heads/main`
- Rules: `creation`, `update`

This is evidence that branch creation/update outside `main` is restricted. It is not evidence that main requires successful CI checks, reviews, or linear history. The branch-protection detail endpoint returned HTTP 403 (`Resource not accessible by integration`), so those settings were not inferred.

### X-MOOD 5000 Simulation Lab

The branch endpoint for `main` returned `protected: true`. The repository rulesets endpoint returned an empty list. The legacy branch-protection detail endpoint returned HTTP 403 (`Resource not accessible by integration`). The previous 11:38 UTC audit recorded `protected: false`; the current branch response is therefore a material state change since that audit. The accessible read endpoints do not identify who changed the setting or when. No branch-protection setting was changed by this automation.

## Workflow inventory

Active workflow files inspected on `main`:

- Platform (7): `dependency-remediation-candidate.yml`, `dependency-security-audit.yml`, `economy-regression.yml`, `flutter-ci.yml`, `mawdda-domain-regression.yml`, `refresh-flutter-lock.yml`, `resolve-flutter-lock.yml`.
- Lab (8): `dependency-remediation-candidate.yml`, `dependency-security-audit.yml`, `economy-regression.yml`, `flutter-ci.yml`, `mawdda-domain-regression.yml`, `lab-media-plane-rename-regression.yml`, `refresh-flutter-lock.yml`, `resolve-flutter-lock.yml`.

The platform lockfile validation workflow is read-only; its legacy writer is a manual read-only guard. The lab's duplicate economy, dependency-candidate, Flutter, domain, and lockfile workflows are manual-only guards or manual-only checks. The lab's active media-plane workflow performs only `npm ci`, a Functions build, and the focused media-plane contract test. No 5,000-persona engine, load-test, or production-deployment workflow was executed.

## Failure analysis and resolution evidence

### Platform

- Run [46593984755 — Flutter CI](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46593984755), SHA prefix `04fd394`: Analyze failed before tests/build. The subsequent successful Flutter run [46598767404](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46598767404), SHA `629c3704`, completed Analyze with `No issues found`, passed all 32 Flutter tests, and built `build/web`.
- Run [46593984782 — Dependency Security Audit](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46593984782), SHA prefix `04fd394`: the audit gate failed on 1 critical and 21 moderate advisories. The later audit [46637137052](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46637137052), SHA `7313946d`, passed with 0 critical, 0 high, and 21 moderate advisories.
- Run [46593984821 — Mawdda economy regression](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46593984821), SHA prefix `04fd394`: TypeScript failed with `TS2307: Cannot find module './X-MOOD PLATFORM-media-plane'`. The source repair was present by `629c3704`; the later backend/economy run [46637143551](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46637143551), SHA `018375c6`, passed both jobs.
- Run [46595044076 — Flutter CI](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46595044076), SHA prefix `2721374`: two Android download-policy tests failed because approved-host assertions returned false. The later Flutter run on `629c3704` passed all 32 tests.
- Run [46595044052 — Mawdda economy regression](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46595044052), SHA prefix `2721374`: the unit job had four failures, including a stale privacy-policy hash expectation (`3af7c404...` expected, `cc15a471...` actual). The emulator job encountered `FirebaseError: Failed to send Cloud Storage rules request due to rules runtime not available`. The later run `46637143551` passed the backend suite (505 passed, 0 failed, 1 skipped) and all wallet/store emulator job steps, including Firestore and Storage rules regressions.
- Run [46595165609 — Functions Dependency Override Candidate](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46595165609), SHA prefix `36a8f3c`: the candidate unit step failed on the stale media-plane import. The later successful backend/economy run confirms the canonical source import and tests are passing on the repaired code line.

### Simulation Lab

- Runs [46637187565 — Mawdda economy regression](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46637187565) and [46637195610 — Functions Dependency Override Candidate](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46637195610), on the temporary main-alignment commits, failed because the supporting lab mirror imported the absent module `./X-MOOD PLATFORM-media-plane`. The candidate also invoked emulator commands that returned `Too many arguments`. The duplicate lab economy and dependency-candidate workflows are now manual read-only guards; they were not rerun.
- Run [46637179711 — Dependency Security Audit](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46637179711), SHA prefix `42251cde`, failed the critical/high gate with 1 critical and 21 moderate advisories.
- The lab lockfile repair changed the vulnerable `cross-spawn` entry from `7.0.6` to `7.1.2`, added a focused compatibility test, and wired it into the canonical lab dependency audit. Run [46637845747](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46637845747), SHA `315c04e1`, passed the compatibility test (1/1) and audit gate with 0 critical, 0 high, and 20 moderate advisories.
- The media-plane rename repair aligned the lab module/import/test path with the canonical naming. Run [46638303475](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46638303475), SHA `88505a48`, passed the Functions build and all six focused media-plane tests.

## Current source applicability

- Platform compare `629c3704...c727878f`: 22 commits ahead, 0 behind. The changed files are workflow configuration, governance authorization/lock/deployment policy, reports, and the report index; no Dart, Flutter, Functions source, or test file changed in this interval.
- Lab compare `88505a48...3842aa0f`: 1 commit ahead, 0 behind. The only changed paths are this report and `docs/reports/INDEX.md`.
- Therefore the successful platform Flutter/backend and lab focused media-plane runs remain applicable to the unchanged source trees, but they are historical runs on their stated SHAs, not fresh runs on the documentation HEADs.

## Security, artifacts, and remaining work

- Latest verified audit gates: platform 0 critical / 0 high / 21 moderate; lab 0 critical / 0 high / 20 moderate. Moderate advisories remain. The non-breaking preview did not produce a clean audit, and broader transitive major-version changes were not applied. No security threshold was weakened.
- Failed-run artifacts were enumerated with their run/job metadata. The 11:38 UTC report retains the previously inspected artifact summaries and hashes; this revalidation did not download artifact ZIP payloads again.
- Gmail still contains two GitHub password-reset confirmation messages dated 2026-12-01 04:56:01 UTC and 04:58:34 UTC, preceded by reset-request messages. Gmail does not identify who initiated them. The connected GitHub integration does not expose the account security-log endpoint; no reset link or token is reproduced. If these events were not owner-initiated, review the [GitHub security log](https://github.com/settings/security-log) and active sessions.
- Lab full Flutter/domain/backend suites remain unverified on current main and were not started. The 5,000-persona engine, its tests, and load tests remain prohibited without separate authorization.
- Branch-protection configuration details, especially required status checks on lab main, remain unreadable to this integration (HTTP 403). The current branch object reports `protected: true`, but this alone does not prove the exact required-check policy.

## Safety boundary

No branch was created. No PR, merge, release, deployment, production Firebase/Firestore/Storage/Functions operation, live Google Cloud mutation, billing activation, paid-resource use, financial transaction, production data deletion, retention-policy change, iOS identity/Bundle ID change, signing-key change, secret change, or 5,000-persona simulation was performed.
