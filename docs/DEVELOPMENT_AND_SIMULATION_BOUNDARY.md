# X-MOOD PLATFORM Development and Simulation Boundary

## Primary repository: X-MOOD PLATFORM 2026

Repository: productionhome2022-hash/x-mood-platform

The primary repository is the sole source of truth for the product. It contains the Flutter application, backend and Cloud Functions, Firebase rules and configuration, owner controls, economy, store, wallet, rooms, messaging, media, calls, security, product documentation, and all ordinary engineering tests.

The primary CI pipeline is build-and-test only:
- Flutter analysis, unit/widget tests and Web build.
- Cloud Functions compilation and unit tests.
- Firebase Emulator integration and rules tests.
- Local scanner tests and container image verification.
- Android/iOS native build validation.

No workflow in the primary repository may deploy Firebase Hosting, Cloud Functions, a scanner, or modify live infrastructure. Production deployment is not authorized. Any future change to this boundary requires a separate explicit owner decision.

## Separate repository: X-MOOD PLATFORM 5000 Simulation Lab

Repository: productionhome2022-hash/X-MOOD PLATFORM-5000-simulation-lab (private)

The separate repository contains only the large-scale synthetic-persona harness:
- 5,000 synthetic persona fixture generator.
- Cohort/concurrency orchestration.
- Large-scale lifecycle and load scenarios.
- Machine-readable simulation reports and run workflow.

The lab checks out a specific branch, tag or immutable commit of the primary repository, installs its locked dependencies, compiles its real Cloud Functions and imports those compiled functions. It does not duplicate product business logic. Every run must record the exact platform revision and lab revision.

## What remains in the primary repository

All ordinary engineering and product verification remains in the primary repository:
- Flutter unit/widget tests and static analysis.
- Backend unit tests.
- Deterministic Firebase Emulator integration and security-rules tests.
- Media scanner/security tests.
- Small synthetic persona interaction tests.
- Normal build validation and native Android/iOS build checks.

Only the dedicated 5,000-persona simulation is external. Do not move source code, business rules, shared contracts, wallet logic, room logic, profile logic, or ordinary test suites into the lab.

## Isolation and safety requirements

- Synthetic identities and synthetic data only; reserved test email domain.
- Firebase Auth and Firestore Emulator only for the current load harness.
- Fixed demo project ID; no production project, production credentials, real payment provider, live push delivery or production Storage bucket.
- No production deployment or live Firebase mutation.
- No real member data, production secrets, service-account keys or payment secrets in the lab.
- Generated fixtures and reports are ignored by Git and retained only as short-lived workflow artifacts.
- No test may issue real money, charge a payment instrument, or send a real member notification.
- Each run must record the primary repository commit SHA, simulator commit SHA, configuration, cohort sizes and result artifact.
- A successful emulator simulation is not proof of production capacity, physical-device acceptance, live GCS/Cloud Run readiness, or release authorization.

## Extraction status

The private lab repository has been created and contains:
- README and isolation/run documentation.
- A manual workflow that checks out the exact primary repository revision.
- The 5,000-persona fixture generator.
- The large-scale integration harness.
- A syntax/safety validation workflow.

The latest lab validation workflow passed on commit bb19a83b431411beba1f280324938c6103ab96df (run 43667179459). This verifies JavaScript/shell syntax, workflow YAML parsing and the deployment-command safety scan only. It does **not** mean the 5,000-persona simulation itself has been executed. The manual load workflow still requires a controlled run against a selected immutable platform commit.

Because both repositories are private, the lab workflow also requires a fine-grained token stored only as the lab repository Actions secret x_mood_PLATFORM_READ_TOKEN, with Contents: read access to the primary repository. This secret has not been provisioned by this workflow and must never be committed or pasted into chat.

**Historical note:** the former primary-repository load harness is not an authorized prerequisite and must not be restored. The owner's later absolute exclusion decision supersedes any earlier staged-transfer or post-lab-removal sequence. The large-scale lab remains untouched unless separately commissioned.

## Consolidation gate

Do not merge the primary development branch into main until:
1. The lab's 5,000-persona workflow has run successfully against an exact platform commit.
2. The lab report confirms required persona coverage and no cross-environment leakage.
3. The old primary load harness is removed only after successful transfer and comparison.
4. Primary CI remains green on the exact resulting PR head.
5. The comprehensive vision, constitution, decision register and implementation traceability agree.


## Owner governance override — absolute 5,000-persona exclusion (2026-11-21)

The owner reconfirmed this prohibition repeatedly today (owner-reported: more than twenty repetitions since 00:00) and stated that it had already been documented in the documentation/governance section. This explicit owner decision overrides any older workflow definition or inherited CI behavior:

- The 5,000-persona simulation and its large-scale lifecycle/load scenarios MUST NOT run, be invoked, scheduled, or be included in any workflow, job, step, reusable workflow, composite action, script, package command, test suite, build, or automated check in productionhome2022-hash/x-mood-platform.
- The only repository boundary for the large-scale harness remains productionhome2022-hash/X-MOOD PLATFORM-5000-simulation-lab. This decision does not authorize running or modifying that lab; separate explicit owner instruction is required.
- Ordinary deterministic product unit, integration, security, and build tests remain in the primary repository only when they do not invoke the 5,000-persona harness or large-scale simulation.
- Compliance must be checked by static inspection only. Never run the simulation to verify compliance. A historical successful run does not authorize future runs.
- Any exception or amendment requires a separate explicit owner approval.

This governance entry records the owner's statement that the prohibition was repeated more than twenty times today; that count is attributed to the owner and is not represented as an independently audited message count.


## Current compliance record — GOV-SIM-5000-001 (2026-11-21)

Static inspection at platform HEAD `81a0ade1086fddbcb11490d5348b6eadb428587d` found a residual `test:persona-load` package command that generated 5,000 fixtures and invoked the large-scale emulator test. It was removed from `functions/package.json`; the associated generator `functions/scripts/generate-persona-load-fixtures.cjs` and test `functions/test/integration/persona-load.integration.test.js` were removed from this repository. Ordinary deterministic persona interaction (`test:seeded-persona-interaction`) is separate and remains in product CI; it is not the 5,000-persona harness. No simulation was run to verify this change. Static re-scan and exact-HEAD CI remain required.

## Owner authorization amendment — 2026-11-27

The owner has now explicitly authorized GitHub-hosted internal validation and large-scale simulation in the separate `productionhome2022-hash/X-MOOD PLATFORM-5000-simulation-lab`. This supersedes the earlier requirement for another separate commission to run the lab. The primary repository remains the sole source of product code and ordinary CI; it must not invoke the 5,000-persona harness. The lab must track and test the exact Full Platform branch commit SHA, preserve its own scenarios/fixtures/reports, use synthetic identities and emulator-only services, and never deploy to or mutate Firebase, Google Cloud, Cloudflare, production data or paid resources. Every run records both repository SHAs, scenario, cohort, duration, result and artifact. A simulation run does not establish production capacity or release readiness.


## Current owner restriction — 2026-11-30 (latest; supersedes 2026-11-27)

The latest explicit owner instruction for operational monitoring supersedes the 2026-11-27 authorization above. Until a separate, later, explicit owner authorization is issued:

- Do not run, dispatch, schedule, or invoke any 5,000-persona simulation, persona-load scenario, or other load/expensive test in the simulation lab.
- Do not dispatch `.github/workflows/run-persona-simulation.yml` or `.github/workflows/X-MOOD PLATFORM-5000-emulator-integration.yml`.
- Do not invoke `scripts/run-load-test.sh`, `npm run test:persona-load`, the persona-load integration test, or any 5,000-persona fixture-generation command.
- Limit lab work to static code, documentation and CI review, plus safe non-load checks that do not enter the simulation engine.
- Do not alter simulation settings or live resources. Keep lab results separate from primary-platform results.
- The presence of manual workflows, scripts, historical runs or prior authorization text is not permission to execute the simulation.

This restriction does not change the primary repository's ordinary deterministic unit, integration, security-rules or build checks, provided those checks do not invoke the 5,000-persona engine.
