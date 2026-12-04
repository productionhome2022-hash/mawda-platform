# X-MOOD PLATFORM — Simulation Lab Charter Revision

- Effective date: 2026-12-01
- Scope: Both official repositories, `main` branch
- Owner decision: Explicit direction in the project conversation dated 2026-12-01
- Status: Governance text committed; content parity pending final read-back at report creation

## 1. Owner decision recorded

The Super Owner directed that the existing Super Owner Lock Charter be revised directly, not supplemented with a separate addendum. The revised charter governs both the canonical platform repository and the supporting simulation lab.

## 2. Binding repair-versus-execution boundary

The charter now authorizes and requires root-cause repair on the simulation lab's `main` branch for verified code defects, test failures, workflow failures, build/configuration/dependency faults, and documentation inconsistencies. This repair authority includes the simulation engine source, tests, workflows, and supporting configuration when necessary to fix verified defects.

Repair authority does not authorize execution of the 5,000-persona engine or simulation-specific test suites.

The engine and simulation-specific suites may only be proposed for use when a feature or section has been built/completed, when a feature or section receives a substantial/root-level change, or when the Super Owner expressly directs consideration of a run. Before every run, the agent must present the purpose, necessity, exact scope, persona count, duration, workload, concurrency, environment, resource/cost implications, external-service exposure, risks, safer alternatives, and acceptance criteria. Execution must wait for the Super Owner's explicit approval for that exact run. Silence, general development authorization, previous approvals, and workflow failures are not permission.

If approval is not given, the engine and simulation-specific suites remain unexecuted; safe static analysis, code review, isolated unit tests, and other authorized non-simulation checks may continue.

## 3. Files committed

- `docs/governance/SUPER_OWNER_LOCK.md` — directly revised and dated 2026-12-01 in both repositories.
- `docs/governance/OWNER_MAIN_ONLY_EXECUTION_AUTHORIZATION_2026-12-01.md` — aligned in both repositories so its former categorical ban on modifying engine code/tests/workflows no longer conflicts with the charter's root-cause repair authority. The pre-run approval gate remains mandatory.

## 4. Commit evidence

| Repository | Charter commit | Authorization commit |
|---|---|---|
| `productionhome2022-hash/x-mood-platform` | `80f4f4b9ab61cfcd9805a857921c67e61c5419ca` | `4e52d3b0cef6043031508f1c4916fd954d8d2e67` |
| `productionhome2022-hash/x-mood-5000-simulation-lab` | `e28f760b369dfd3e04c6632a4702c06abdf32c34` | `99066a0cd1afbda9ddce10b9a46f3887823824aa` |

Both repositories returned identical blob SHAs for the revised charter (`36257be6923e0d35553fe8e0719860d711062ad1`) and aligned authorization (`00af9034f10f8369e0864a3a92bf0413c867bb0b`).

## 5. Verification and limitations

- GitHub accepted all four governance file updates on `main`.
- A subsequent read-back confirmed the revised charter and authorization contents in both repositories; the returned blob SHAs are identical across repositories.
- The reports indexes were confirmed identical before this report was registered.
- No simulation engine, simulation-specific test suite, load test, production service, or live infrastructure was run or changed as part of this governance update.
- No application source defect was repaired in this governance-only operation.
- The next engineering task is to inspect current lab failures and repair eligible root causes under the newly clarified charter, without running the 5,000-persona engine or simulation-specific suites unless the Super Owner first approves the exact proposed run.

## 6. Continuing restrictions

Production deployment, live Firebase/Google Cloud mutation, billing activation, destructive live retention/deletion, iOS identity/signing changes, secrets operations, and any unapproved simulation execution remain prohibited. The charter's full restrictions and approval gates control.
