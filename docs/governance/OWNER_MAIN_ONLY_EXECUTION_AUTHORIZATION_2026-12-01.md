# X-MOOD PLATFORM — Main-Only Owner Execution Authorization
- Record ID: `X-MOOD-PLATFORM-MAIN-ONLY-OWNER-AUTHORIZATION-2026-12-01`
- Effective date: 2026-12-01
- Authority source: Explicit Super Owner confirmation in the project conversation dated 2026-12-01
- Canonical product repository: `productionhome2022-hash/x-mood-platform`
- Supporting verification repository: `productionhome2022-hash/x-mood-5000-simulation-lab`
- Sole permitted branch in both repositories: `main`
- Status: OWNER-CONFIRMED BY EXPLICIT CHAT DIRECTIVE

## 1. Binding branch decision
The Super Owner explicitly confirms that `main` is the only permitted branch for all development, source changes, builds, internal verification, and documentation in the X-MOOD PLATFORM repositories.

- No parallel, development, feature, temporary, backup, integration, or alternative branches may be created or used.
- All authorized repository changes must be committed directly to the existing `main` branch.
- No pull-request branch workflow or branch-based integration path is authorized.
- Existing tags, historical commits, and archived evidence are not branches and must not be rewritten or deleted under this authorization.
- Before any future branch-related operation, re-read this authorization and the current Super Owner Lock.

## 2. Unified product and repository roles
`x-mood-platform` is the single canonical product source and integrated platform. Its features and services must be engineered as one coherent system with shared contracts, models, authorization, data rules, economic controls, media lifecycle, and cross-feature integration.

`x-mood-5000-simulation-lab` is a supporting verification repository only. It is not a second product implementation, a parallel platform, or an alternate development branch. It may hold mirrored governance and audit evidence and isolated verification tooling. Its existence does not authorize running or modifying the 5,000-persona engine.

## 3. Supersession and preservation of prior authorization
This record supersedes the branch-location and merge-to-main clauses in `docs/governance/OWNER_EXECUTION_AUTHORIZATION_2026-11-30.md), including its references to a codex development branch and its prohibition on changes to `main`.

The 2026-11-30 record remains preserved as historical evidence. Its product decisions and all restrictions not expressly superseded here remain in force. In particular, this record does not authorize production deployment, release publication, live Firebase/Google Cloud mutation, billing or paid-resource activation, live destructive retention/deletion, iOS identity/signing changes, secret changes, or any 5,000-persona simulation execution or modification.

## 4. Engineering method and acceptance
For each eligible change on `main`:
1. Inspect current source, dependencies, governing documents, and affected integration paths.
2. Identify the root cause and smallest safe compatible change.
3. Preserve security boundaries, data integrity, and cross-feature contracts.
4. Add or update appropriate tests.
5. Run only internal checks known to be isolated from production and from the prohibited simulation engine.
6. Inspect actual results and record exact commit SHA, workflow run IDs, and test outcomes.
7. Update mirrored governance/reporting evidence in both repositories.

A source commit, successful static analysis, passing unit tests, passing emulator tests, successful build, device acceptance, and production approval are distinct states. Do not claim final completion while required gates remain unverified.

## 5. Continuing sovereign restrictions
This authorization does not approve:
- merging through a pull request or using any non-main branch;
- deployment, release, or production publication;
- mutation of production Firebase, Firestore, Storage, Cloud Functions, Google Cloud, or live member data;
- enabling Blaze, billing, paid services, or paid resources;
- enabling or running live destructive retention/deletion workers;
- changing live retention, backup, bucket, or cloud infrastructure settings;
- changing Firebase iOS registration, App ID, Bundle ID, signing identity, or secrets;
- running or modifying the 5,000-persona simulation engine, its tests, or its workflows.

Any action in these excluded categories requires a separate, specific owner authorization immediately before that action.
