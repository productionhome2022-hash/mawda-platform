# X Mood Platform and X Mood 5000 Simulation Lab — Branch Protection Policy Reconciliation

- Report ID: XMOOD-CROSS-REPO-BRANCH-PROTECTION-POLICY-2026-12-01T130020Z
- UTC timestamp: 2026-12-01 13:00:20 UTC
- Scope: cross-repo
- Status: VERIFIED_WITH_OWNER_DECISION_REQUIRED
- Authorized branch: main in both repositories
- Platform HEAD at audit close: df7809ec1ec78749891d0cb160dc7b644034d64b
- Lab HEAD at audit close: d3701cab5ba8dd93d348c0c5969e86fc2d866cb1

## Executive summary

A fresh GitHub read confirms that the only branch exposed in either repository is `main`, and both branch objects currently report `protected: true`. Both repositories also have an active `X-MOOD-MAIN-ONLY` ruleset. However, those rulesets explicitly exclude `refs/heads/main` and only apply creation, update, and deletion restrictions to other refs. The branch objects report required-status-check enforcement as `off`, with empty `contexts` and `checks` arrays. The detailed branch-protection endpoint returned HTTP 403 (Resource not accessible by integration), so the integration cannot inspect the complete protection configuration.

The mirrored `docs/governance/DEPLOYMENT_APPROVAL_POLICY.md` is therefore stale: its Branch Protection Status paragraph still states that the latest inventory returned `protected=false`. The current GitHub branch objects return `protected=true`. This report records the mismatch without changing the policy, because governance-policy amendments remain reserved to the Super Owner.

## Governing records inspected

- Platform Super Owner Lock: `docs/governance/SUPER_OWNER_LOCK.md`, blob `8b9113773052525d14cec903594e6b71bf39be95`.
- Lab Super Owner Lock: `docs/governance/SUPER_OWNER_LOCK.md`, blob `8b74f2f1b2f7204bf70d125ff2d40c4e3fbc9c49`.
- Main-only owner authorization: `docs/governance/OWNER_MAIN_ONLY_EXECUTION_AUTHORIZATION_2026-12-01.md`, identical blob `faf81c76ad5127adc30cd52ddd2efd4e54a844de`.
- Dual-repository reporting policy: `docs/governance/DUAL_REPOSITORY_REPORTING_POLICY.md`, identical blob `604fbe164caaf366fcd39bdb5d1d9bb6f71ed68a`.
- Deployment approval policy: `docs/governance/DEPLOYMENT_APPROVAL_POLICY.md`, identical blob `6a6e8a39b6b699a61d2700d6e42cdb01689a5fec`.

The current authorization permits eligible work directly on `main`, but does not authorize amendments to sovereign governance policy or any production operation.

## Branch and ruleset evidence

### X Mood Platform

- Current `main` SHA: `df7809ec1ec78749891d0cb160dc7b644034d64b`.
- Branch object: `protected=true`.
- `required_status_checks.enforcement_level=off`; `contexts=[]`; `checks=[]`.
- Active ruleset: `X-MOOD-MAIN-ONLY`, ID `28470721`.
- Ruleset conditions: include `~ALL`, exclude `refs/heads/main`.
- Rules: `creation`, `update`, and `deletion`; bypass actors empty; current user bypass is `never`.
- Detailed branch-protection endpoint: HTTP 403, `Resource not accessible by integration`.

### X Mood 5000 Simulation Lab

- Current `main` SHA: `d3701cab5ba8dd93d348c0c5969e86fc2d866cb1`.
- Branch object: `protected=true`.
- `required_status_checks.enforcement_level=off`; `contexts=[]`; `checks=[]`.
- Active ruleset: `X-MOOD-MAIN-ONLY`, ID `28472976`.
- Ruleset conditions: include `~ALL`, exclude `refs/heads/main`.
- Rules: `creation`, `update`, and `deletion`; bypass actors empty; current user bypass is `never`.
- Detailed branch-protection endpoint: HTTP 403, `Resource not accessible by integration`.

The active rulesets enforce the single-branch restriction by preventing creation, update, and deletion of non-main refs. They do not enforce CI success on main. The branch-object `protected=true` value must not be interpreted as proof that required CI checks are configured.

## Workflow and run review

### Platform

- Current-HEAD CodeQL run: [46650966377](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46650966377) — completed successfully on `df7809ec1ec78749891d0cb160dc7b644034d64b`; JavaScript/TypeScript and GitHub Actions jobs both succeeded.
- Dependency audit: [46650039988](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46650039988) — succeeded on `9367f376dadb84cd73e0c014be9b8df17a96e35f`; zero critical, zero high, 20 moderate advisories. The only commits from that tested SHA to current HEAD add this report and update the report index; no source, dependency, or workflow files changed.
- Audit artifacts: 15489102729 (SHA-256 `c6f61d52c928911f2e67e1a0259e015287878ec7960830379e3894cb45e5cf36`) and 15489162512 (SHA-256 `83c5da70818a53ede8b179e14d4f9896b97a66d1c25c1408e712f7801858b17d`).

### Simulation Lab

- Dependency audit: [46649138960](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46649138960) — succeeded on `ca96b63e44e6c1fa471d48fb4d5b8879cb6fa9b8`; both static regression subtests passed, zero critical, zero high, 21 moderate advisories. The only commits from that tested SHA to current HEAD add this report and update the report index; no source, dependency, or workflow files changed.
- Audit artifacts: 15488897080 (SHA-256 `691142062c018e31f3c0856c6fd28ff64379489d138f4303fec6a0c76763a686`) and 15489166592 (SHA-256 `18de29a92fc5d3ba9186bb15a0cf64eb8cc3ed2b4b8bae6ae5212b14671ae5bb`).

### Gmail alert reconciled

Gmail returned a failure notification for lab run [46648512934](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46648512934), SHA `be427037d2b37ba37ef3095f0eed8a2389ffb579`, workflow `Dependency Security Audit`, job `Functions dependency audit (Node 22)`. The failing step was `Verify patched cross-spawn lockfile and emulator project identifiers`. Its exact assertion was `Expected emulator project IDs in npm scripts`: the initial matcher was over-escaped and did not extract the valid IDs. Because the test failed, audit-output generation was skipped; the subsequent enforcement step then produced a secondary `Cannot find module './npm-audit.json'` error.

This was not a current unresolved failure. The matcher was corrected, the enforcement step was conditioned on successful audit output, and run 46649138960 passed on the later workflow revision. The failure and repair are already documented in the 12:52 UTC cross-repository CI remediation report. No duplicate fix was applied.

## Documentation consistency finding

The following statement in `docs/governance/DEPLOYMENT_APPROVAL_POLICY.md` is now inconsistent with GitHub's current branch objects: it says the latest inventory returned `protected=false` for both repositories. The current branch objects return `protected=true`, while required status checks remain disabled and detailed protection configuration is inaccessible to this integration.

No governance file was modified. Updating that statement, or changing required status-check policy, requires a Super Owner decision.

## Owner decisions required

1. Authorize or decline a factual amendment to `docs/governance/DEPLOYMENT_APPROVAL_POLICY.md` in both repositories so its branch-protection description reflects the current GitHub evidence without overstating protection.
2. Decide whether required status checks should be enabled for main, and if so identify the exact platform and lab CI checks that must be required. Current branch objects show no required checks.

## Remaining work and limitations

- Obtain an authorized read path for full branch-protection settings; the direct endpoint returned HTTP 403.
- Reconcile the Moderate dependency advisories: platform 20, lab 21. No major dependency upgrade or incomplete lockfile preview was applied.
- Keep the lab Flutter/full-domain checks manual-only; no full UI mirror analysis, 5,000-persona simulation, simulation test, or load test was run.
- No new production, billing, live Firebase/Google Cloud, destructive retention, iOS identity/signing, or secrets operation was attempted.
- No branch was created, no pull request was opened, and no merge was performed.

## Safety confirmation

All inspection and permitted report writes were confined to the two authorized repositories and their `main` branches. No production resources, live member data, billing, secrets, signing identities, retention policies, or prohibited simulation workflows were changed or executed.
