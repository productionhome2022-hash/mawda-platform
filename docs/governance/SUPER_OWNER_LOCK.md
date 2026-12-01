# Super Owner Lock Charter — X-MOOD PLATFORM

- Official Brand Identity: `X-MOOD PLATFORM`
- Canonical Product Repository: `productionhome2022-hash/x-mood-platform`
- Supporting Simulation and Verification Repository: `productionhome2022-hash/x-mood-5000-simulation-lab`
- Repository Scope: This charter governs both repositories and their integration
- Sole Authorized Branch: `main`
- Exclusive Sovereign Authority: Super Owner
- Effective Date: 2026-12-01
- Updated Date: 2026-12-01
- Governing Branch Authorization: `docs/governance/OWNER_MAIN_ONLY_EXECUTION_AUTHORIZATION_2026-12-01.md`

## 1. Sovereign Authority and Governance

1. The Super Owner retains exclusive authority over product vision, architecture, governance, security and privacy policy, financial rules, pricing, commissions, payouts, appointments, releases, production operations, and any action expressly reserved to the owner.
2. `main` is the only permitted branch for authorized development, maintenance, verification, and documentation in both repositories. No parallel, feature, development, temporary, backup, integration, or alternative branches may be created or used.
3. Authorized changes are committed directly to the existing `main` branch. No pull-request branch or side-branch integration path is authorized.
4. This dated charter directly replaces the prior wording of this charter on the matters expressly revised here. Historical commits and prior authorization records remain preserved as evidence; they must not be interpreted to reinstate a restriction expressly superseded by this charter.
5. Governance and technical documentation must be maintained in English. User-facing Arabic localization is permitted only within explicitly approved application strings.

## 2. Product and Repository Roles

1. `x-mood-platform` is the single canonical product source and integrated platform.
2. `x-mood-5000-simulation-lab` is a supporting engineering, simulation, and verification repository. It is not a second product implementation or an alternate platform.
3. Both repositories must preserve aligned governance, security invariants, interfaces, evidence, and cross-repository reporting where applicable.
4. The lab's supporting role does not make its source code, tests, workflows, or configuration exempt from maintenance. Defects that prevent reliable verification must be repaired under this charter.

## 3. Mandatory Root-Cause Repair in the Simulation Lab

1. Verified software defects, broken builds, failing workflows, failing tests, configuration faults, dependency faults, and documentation inconsistencies on the lab repository's `main` branch are eligible and required engineering repair work.
2. The authorized engineering agent must investigate the root cause and implement the smallest safe, complete correction directly on `main`, without waiting for a separate approval for ordinary code repairs.
3. This repair authority includes the simulation engine's source code, its test code, workflow definitions, and supporting configuration when changing them is necessary to correct a verified defect or restore reliable verification.
4. Repairs must not conceal failures by deleting or weakening tests, skipping required checks, suppressing errors, reducing assertions, fabricating successful results, or bypassing security controls.
5. Every repair must preserve platform safety, test isolation, data integrity, access boundaries, and the restrictions in Sections 5 and 6.
6. A failed workflow is evidence to investigate, not automatic permission to execute a high-scale simulation. Diagnose using available logs, static inspection, isolated unit tests, and other safe checks first.

## 4. Strict Approval Gate for the 5,000-Persona Simulation Engine

1. **No automatic execution:** The 5,000-persona simulation engine and simulation-specific test suites must not be run automatically, periodically, speculatively, or merely because a workflow is failing.
2. **Permitted proposal points:** The agent may propose using the engine only when:
   - a feature has been developed or completed and simulation verification is materially relevant;
   - a platform section has been built or completed and section-level simulation verification is materially relevant;
   - a feature or section has undergone a substantial/root-level code or architectural change for which simulation verification is materially relevant; or
   - the Super Owner expressly directs the agent to consider or run the simulation.
3. **Mandatory owner decision before every run:** Before any execution of the 5,000-persona engine or simulation-specific test suite, the agent must stop and present the Super Owner with:
   - the exact feature, section, defect, or change to be verified;
   - the technical reason simulation is necessary and why safer/lower-scale checks are insufficient;
   - the proposed scenario, persona count, duration, workload, concurrency, and environment;
   - expected resource use, external-service exposure, cost implications, and any data or platform risk;
   - available choices, including not running the simulation and using safer alternatives;
   - the expected evidence and acceptance criteria.
4. The agent must wait for an explicit, specific approval from the Super Owner before starting. Silence, general development authorization, previous approvals, a failed workflow, or approval of a different scenario does not constitute permission.
5. Approval applies only to the described run, scope, environment, workload, and purpose. Any material increase or change requires renewed approval.
6. If approval is withheld or not provided, do not run the engine or simulation-specific suite. Continue with safe static analysis, code review, isolated unit tests, and non-simulation verification where possible, and record the remaining verification limitation.
7. The engine may be repaired without being executed. Code repair authorization must never be treated as execution authorization.

## 5. Production, Infrastructure, and High-Risk Restrictions

This charter does not authorize any of the following without separate, specific, explicit owner approval immediately before the action:

- production deployment, release publication, or production mutation;
- mutation of live Firebase, Firestore, Storage, Cloud Functions, Google Cloud resources, or live member data;
- enabling Blaze, billing, paid services, or paid resources;
- enabling or running live destructive retention/deletion workers, or changing live retention/deletion policy;
- changing production backup, bucket, or cloud infrastructure settings;
- changing Firebase iOS registration, App ID, Bundle ID, signing identity, or production application identity;
- exposing, replacing, or publishing secrets, credentials, signing keys, or access tokens;
- destructive actions or irreversible data/resource changes;
- any simulation run outside the exact scope approved under Section 4.

Main-only development authority and the repair authority in Section 3 do not waive these restrictions.

## 6. Engineering Method, Safety, and Acceptance

For each eligible repair or development change:

1. Read the current source, dependencies, applicable governance documents, and affected integration paths.
2. Establish the root cause using reproducible evidence where possible.
3. Select the smallest safe and compatible correction.
4. Preserve security boundaries, privacy, data integrity, platform contracts, and cross-feature integration.
5. Add or update meaningful tests without weakening existing safeguards.
6. Run only checks that are safe, isolated, and authorized. Apply the Section 4 approval gate to all 5,000-persona engine execution and simulation-specific suites.
7. Inspect actual command and workflow results; distinguish source changes, static analysis, unit tests, emulator tests, builds, device acceptance, simulation verification, and production approval.
8. Record exact commit SHAs, workflow run IDs, test commands, outcomes, evidence, unresolved risks, and blocked gates.
9. Do not claim success for any check that was not actually run and observed.

## 7. Dual-Repository Documentation and Reporting

1. Material governance changes, audits, and root-cause repair outcomes must be documented under `docs/reports/` in both repositories.
2. Each paired report must be byte-for-byte identical across the two repositories and must describe both repository states accurately.
3. Update `docs/reports/INDEX.md` in both repositories and verify that the index contents match.
4. Reports must include the relevant commit SHAs, root cause, changed files, tests actually executed and their outcomes, workflow/run evidence, remaining work, risks, and any owner decision required.
5. Do not place duplicate report copies in README files, issues, pull-request descriptions, or unrelated locations.
6. Governance documents in both repositories must remain aligned. Repository-specific metadata may differ only where required to identify the relevant repository accurately.

## 8. Interpretation and Precedence

1. This charter is the controlling governance source for the repair-versus-execution distinction governing the 5,000-persona simulation engine.
2. Any older statement that categorically prohibits modifying the engine, its tests, or its workflows is superseded only to the extent it conflicts with the repair authority expressly granted in Section 3.
3. The strict prior-approval requirement for running the engine and simulation-specific test suites remains in force and is clarified and strengthened by Section 4.
4. If an action's safety classification or authorization is uncertain, do not perform the action. Explain the uncertainty and request the Super Owner's decision.
