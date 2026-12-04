# X-MOOD PLATFORM — Main-Only Owner Execution Authorization

- Record ID: `X-MOOD-PLATFORM-MAIN-ONLY-OWNER-AUTHORIZATION-2026-12-01`
- Effective date: 2026-12-01
- Updated date: 2026-12-01
- Authority source: Explicit Super Owner confirmation in the project conversation dated 2026-12-01
- Canonical product repository: `productionhome2022-hash/x-mood-platform`
- Supporting simulation and verification repository: `productionhome2022-hash/x-mood-5000-simulation-lab`
- Sole permitted branch in both repositories: `main`
- Status: OWNER-CONFIRMED; aligned with the updated Super Owner Lock Charter

## 1. Binding branch decision

The Super Owner confirms that `main` is the only permitted branch for all authorized development, source changes, builds, internal verification, and documentation in both X-MOOD PLATFORM repositories.

- No parallel, development, feature, temporary, backup, integration, or alternative branches may be created or used.
- All authorized repository changes must be committed directly to the existing `main` branch.
- No pull-request branch workflow or branch-based integration path is authorized.
- Existing tags and historical commits must not be rewritten. Archived report files may be migrated from legacy paths into `docs/reports/` only under the narrow, explicit owner authorization recorded in Section 6 below; preserve their original content/blob and Git history, and remove only the superseded working-tree path after verifying the approved destination.
- Before any future branch-related operation, re-read this authorization and the current Super Owner Lock Charter.

## 2. Unified product and repository roles

`x-mood-platform` is the single canonical product source and integrated platform. Its features and services must be engineered as one coherent system with shared contracts, models, authorization, data rules, economic controls, media lifecycle, and cross-feature integration.

`x-mood-5000-simulation-lab` is a supporting engineering, simulation, and verification repository. It is not a second product implementation, a parallel platform, or an alternate development branch. It may contain mirrored governance, audit evidence, simulation tooling, tests, and workflows maintained under the Super Owner Lock Charter.

## 3. Authorized engineering and root-cause repair

1. Authorized engineering work may be performed directly on `main` in both repositories.
2. In the simulation lab, verified source defects, failing tests, broken workflows, build failures, configuration faults, dependency faults, and documentation inconsistencies must be investigated and repaired at their root cause.
3. This repair authority includes changes to the 5,000-persona simulation engine source, its tests, workflows, and supporting configuration when necessary to fix a verified defect or restore reliable verification.
4. The authority to inspect, edit, repair, build, statically analyze, or run safe isolated checks does not grant permission to execute the 5,000-persona simulation engine or simulation-specific test suites.
5. The Super Owner Lock Charter, especially Sections 3, 4, 5, and 6, governs the exact repair and simulation-execution boundary. Its approval gate must be followed before every simulation run.

## 4. Engineering method and acceptance

For each eligible change on `main`:

1. Inspect current source, dependencies, governing documents, and affected integration paths.
2. Identify the root cause and smallest safe compatible change.
3. Preserve security boundaries, data integrity, and cross-feature contracts.
4. Add or update appropriate tests without weakening safeguards.
5. Run only internal checks known to be isolated from production and explicitly permitted by the Super Owner Lock Charter.
6. Before running the 5,000-persona engine or any simulation-specific test suite, present the Super Owner with the purpose, necessity, scope, persona count, duration, workload, environment, risks, resource/cost implications, safer alternatives, and acceptance criteria; wait for explicit approval for that exact run.
7. Inspect actual results and record exact commit SHA, workflow run IDs, and test outcomes.
8. Update mirrored governance/reporting evidence in both repositories.

A source commit, successful static analysis, passing unit tests, passing emulator tests, successful build, device acceptance, simulation verification, and production approval are distinct states. Do not claim final completion while required gates remain unverified.

## 5. Continuing sovereign restrictions

This authorization does not approve:

- deployment, release, or production publication;
- mutation of production Firebase, Firestore, Storage, Cloud Functions, Google Cloud, or live member data;
- enabling Blaze, billing, paid services, or paid resources;
- enabling or running live destructive retention/deletion workers;
- changing live retention, backup, bucket, or cloud infrastructure settings;
- changing Firebase iOS registration, App ID, Bundle ID, signing identity, or secrets;
- exposing or publishing credentials, signing keys, secrets, or access tokens;
- destructive or irreversible production/data/resource changes;
- any simulation run not explicitly approved in advance for its exact scope under the Super Owner Lock Charter.

Any action in these excluded categories requires separate, specific owner authorization immediately before that action. The 2026-12-01 Super Owner Lock Charter controls if any older wording in this record is inconsistent with its explicit repair-versus-execution rules.


## 6. Specific superseding authorization — legacy report-path migration

- **Owner direction:** Explicit Super Owner instruction in the project conversation dated 2026-12-01, issued after review of the legacy report-path conflict.
- **Authorized scope:** Move legacy operational, engineering, audit, validation, milestone, and completion report-like text files outside `docs/reports/` into the approved `docs/reports/` directory in both repositories; update both report indexes; remove their old working-tree paths only after confirming the destination preserves the exact original blob content.
- **Conflict-record handling:** Once the paired resolution report and matching index entries are committed and verified, remove the superseded legacy report-path conflict record from both current trees. The resolution report remains the authoritative record.
- **Preservation boundary:** Do not rewrite historical commits or tags. Do not delete raw JSON/TSV evidence, source artifacts, or non-report files merely because they share a legacy directory. Preserve all migrated report contents byte-for-byte.
- **Reporting:** The migration report must be mirrored byte-for-byte and indexed in both repositories under the current dual-repository reporting policy.
- **Limit:** This exception authorizes documentation-path consolidation only. It does not authorize production changes, destructive data/resource actions, billing, release/deployment, or 5,000-persona simulation execution.
