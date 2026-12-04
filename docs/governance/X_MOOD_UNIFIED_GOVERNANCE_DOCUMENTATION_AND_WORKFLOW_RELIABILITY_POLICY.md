# X-MOOD PLATFORM — Unified Governing Policy for Reference Precedence, Documentation, Failure Closure, and Workflow Reliability

- **Status:** Owner-approved and effective
- **Effective date:** 2026-12-01
- **Scope:** All X-MOOD PLATFORM repositories, work, documents, code, features, tests, workflows, agents, developers, and related tools
- **Canonical repository:** `productionhome2022-hash/x-mood-platform`
- **Governing-copy repository:** `productionhome2022-hash/x-mood-5000-simulation-lab`
- **Version:** 1.2

## Article 1 — Purpose, Binding Effect, and Effective Date

1. This policy establishes one binding governance framework for precedence among owner decisions, policies, documents, and historical records; closure of failures; GitHub Workflow reliability; traceability between requirements, code, documentation, and tests; and mandatory cross-repository records.
2. Its purpose is to resolve conflicts within its scope, prevent closed failures from being reopened without new evidence, and prevent documentation from diverging from actual implementation.
3. **Upon the Project Owner's explicit approval, this policy takes effect immediately and binds every project repository, workstream, agent, developer, tool, workflow, codebase, feature, record, document, test, and related activity, whether created before, on, or after the approval date.** Publishing copies and updating indexes are mandatory evidence and distribution steps; they are not conditions that postpone the policy's effective date.
4. No agent, developer, tool, or workflow may establish a parallel governing source or rely on a conflicting provision within the subject matter governed by this policy.
5. The policy applies to pre-approval work by requiring its current state to be reviewed, classified, reconciled, and recorded. It does not rewrite history or falsely represent that the policy's controls were applied before its effective date.
6. This policy is read together with other governing policies. It resolves conflicts within its expressly defined subjects, but does not cancel independent sovereign or technical requirements that it does not address, and does not grant production, financial, or destructive authority not expressly granted by the Owner.

## Article 2 — Repository Scope and Application

1. This policy applies to `productionhome2022-hash/x-mood-platform`, `productionhome2022-hash/x-mood-5000-simulation-lab`, and any repository formally added to the project.
2. It covers source code, dependencies, features, interfaces, services, tests, GitHub Actions and Workflows, governing, engineering and operational documents, failure and repair records, audit reports, and cross-repository integrations.
3. The repositories' different roles do not exempt either repository from this policy. Each repository's purpose and operational boundaries must be respected while maintaining one aligned governing framework.

## Article 3 — Precedence and Conflict Resolution

1. In a conflict, apply the following order:
   - The latest explicit and effective Project Owner approval within its stated subject and scope.
   - The latest Owner-approved governing policy, unless a later Owner approval expressly changes it.
   - The latest Owner-approved decision for the specific subject.
   - The latest successful implementation supported by evidence, provided it does not violate a newer effective governing decision or later explicit Owner approval.
   - Earlier engineering documents and specifications that have not been superseded and do not conflict with a higher authority.
2. **Document recency:** The latest document is treated as the current approved reference when it does not conflict with another binding Owner decision, charter, or Owner-issued document. Where such a conflict exists, resolve precedence by authority, approval status, scope, and date under this Article; date alone does not override a binding Owner approval.
3. **Successful implementation:** A successful, evidenced implementation must not be rejected merely because it differs from an old governing decision. It remains valid if it does not conflict with a newer effective governing decision or later explicit Owner approval. Older requirements that remain compatible and have not been superseded continue to apply.
4. A proposal or draft is not an effective decision unless Owner approval is established.
5. A document's creation date alone is not sufficient proof of approval where its status, source, or Owner authorization is unclear.
6. An older requirement must not be discarded solely because it is old if it remains compatible, necessary, and unsuperseded.
7. Every material conflict must be recorded with the conflicting sources, the controlling authority, its impact on code and tests, the resolution, and the status of the affected indexes.
8. For the subjects governed by this policy, this policy is the controlling common reference. Conflicting older references must be updated or marked superseded/historical and must not be used as current operational instructions.

## Article 4 — Inventory of Documents Before 2026-11-18 and Controlled Deletion

1. A comprehensive inventory must be performed for every document, record, report, decision, specification, and test created before 2026-11-18 in every project repository. The inventory must identify path, Git history, date evidence, approval source, status, references, dependencies, and impact on current code and features.
2. Each item must be reviewed individually. The date alone is not a deletion criterion.
3. **A pre-2026-11-18 document must be deleted from the active repository documentation set when either condition is proven:**
   - It has been fully rewritten or fully replaced such that the old copy contains no independent requirement, approved decision, operational instruction, or audit evidence that must be retained; or
   - It has no remaining operational or actual effect on the current platform, including its code, features, services, tests, effective policies, and decisions.
4. If an old document contains an Owner decision, requirement, security constraint, or behavior that remains effective, or evidence needed to understand a change, prove a repair, or support an audit, its necessary substance or evidence must first be transferred to the current governing record. Unique historical evidence must not be discarded merely because it is old.
5. Where an old policy has been superseded, retain only the material needed to prove the decision history, compliance, or rationale. The old copy may be removed from active references after its necessary substance and provenance are preserved and its remaining references are reconciled.
6. Exact duplicate copies may be removed after verifying identical content and confirming that no unique audit value or live reference depends on the duplicate. Unapproved drafts may be deleted only after confirming that they have no remaining effect or required audit value.
7. **The Owner's deletion decision in this Article applies to items proven to meet its criteria.** Actual deletion must follow the inventory, classification, dependency/reference checks, and transfer of necessary content. Blind bulk deletion and deletion of unreviewed items are prohibited.
8. Every item must receive an explicit disposition: `KEEP_ACTIVE`, `ARCHIVE_HISTORICAL`, `MERGE_THEN_DELETE`, `DELETE_NO_REMAINING_EFFECT`, or `BLOCKED_OWNER_REVIEW`, with evidence, rationale, date, and responsible task.
9. Deletion must not break required links or destroy effective decisions, audit records, or necessary test evidence. Indexes and references must be updated after each documented deletion batch.
10. Compatible and effective pre-cutoff requirements remain in force unless proven superseded. Historical archives must not be used as current operational instructions where they conflict with this policy or a newer decision.

## Article 5 — Failure Records, Repair, Closure, and Reopening Controls

1. A unified, auditable record must be maintained for every past, current, and future failure found in a Workflow, Job, test, build, analysis, integration, or tool operation.
2. Each failure record must include, where available:
   - Repository, Workflow, Run, and Job identifiers.
   - Commit SHA, branch, and failure time.
   - Original error message and log evidence.
   - Affected file, component, or path.
   - Proven root cause, or `ROOT_CAUSE_UNCONFIRMED` where not yet established.
   - Impact and affected features.
   - Specific repair, changed files, and repair SHA.
   - The test proving the repair, its Run/Job, and result.
   - Current status, last verification date, and evidence links.
3. A failure must not be closed merely because a Workflow was rerun, an alert disappeared, or an unrelated run succeeded. Closure requires evidence that the root cause was corrected through an appropriate test or verifiable technical proof.
4. After verification, the failure must be closed and removed from open-failure lists while its original failure and repair evidence remain in the audit history. Historical evidence must not be deleted or listed as a current open defect.
5. **A closed failure must not be reopened without specific new evidence** that the defect returned or that an uncovered impact exists. The new occurrence must be recorded as a new event linked to the earlier record, with the new evidence and relevant SHA, environment, input, or behavior difference.
6. A historical failure superseded by a proven successful repair must be classified `CLOSED_SUPERSEDED_BY_VERIFIED_FIX` and must not be presented as a current failure.
7. Distinguish transient, structural, environmental, dependency, test, source-code, and Workflow-configuration failures. Do not collapse them into an unproven generic cause.
8. Every new failure must be triaged, recorded, and addressed as part of the same operating process. Repeated failure notifications must not be ignored or left unanalyzed.
9. Failed repair attempts must also be recorded and linked to the original failure, including why the repair failed. The same unsuccessful attempt must not be repeated without a justified change.
10. Preserve original evidence, verification results, GitHub links, and exact SHAs. Never fabricate results or mark a check successful without observing it.
11. Apply these controls to earlier failures to the extent evidence is available, and to all future failures without exception.
12. Do not close a task while affected branches or dependent functions remain unreviewed; record remaining work as a separate open item.

## Article 6 — Mandatory Traceability Between Requirements, Code, Documentation, and Tests

1. A real, auditable traceability link must exist between every requirement, feature, section, source change, document, test, and acceptance record. A prose statement or superficial link alone is insufficient.
2. Each material requirement, feature, or repair must have a stable identifier or unified reference linked to:
   - The Owner decision, governing policy, or originating requirement.
   - The feature dossier, current status, and acceptance criteria.
   - Relevant source files, services, interfaces, database rules, and server functions.
   - Dependencies, integrations, and affected paths.
   - Relevant unit, integration, security, UI, and regression tests.
   - The implementation SHA.
   - Relevant Workflow Run/Job and test outcomes.
   - Acceptance evidence, constraints, and remaining blockers.
3. Create and maintain a central traceability register or equivalent machine-auditable mechanism. Link it to feature records in the canonical repository and keep a synchronized governing reference in the simulation lab.
4. A feature must not be declared complete solely because files, interfaces, or documentation exist. The required behavior must be implemented and tested against its acceptance criteria.
5. A test does not verify a feature unless it covers the intended requirement or behavior, and its SHA must match the implementation being accepted or its applicability must be explicitly justified.
6. When code changes, identify and update affected documents and tests in the same change where practical, or record a justified deferral.
7. When a policy or requirement changes, identify affected features, code, and tests, and create the necessary verification or implementation tasks.
8. Automated or periodic reviews must detect broken traceability, including requirements without tests, tests without a clear requirement, completed features without evidence, and documentation describing nonexistent or different code.
9. Open traceability gaps must remain visible with status, rationale, action owner, and acceptance criteria; they must not be hidden by status changes or reference deletion.
10. Traceability must be auditable at feature, section, and platform level to prevent defects caused by divergence between documentation and implementation.

## Article 7 — Mandatory Dual-Repository Records and Governing Copies in the Simulation Lab

1. **Every report, request, plan, or record concerning feature creation, feature development, a section, integration, root-level repair, general failure repair, conflict resolution, or material test result must be documented in both repositories.**
2. Documentation is incomplete if it is published in only one repository. Both copies must carry a common identifier or reciprocal links proving they represent the same record.
3. The `x-mood-5000-simulation-lab` repository is also a governing-document container. It must hold a reference copy of every approved governing document, policy, and Owner decision for the platform; it is not merely a location for simulation results.
4. A copy of every approved governing policy and governing document, including this policy and every approved amendment, must be present in the lab and match the canonical governing content in the platform repository.
5. When a governing document is issued, amended, or superseded, update both copies, their indexes, and the version history as one documentation task. Record each repository's commit SHA and verify content equivalence.
6. If either repository cannot be updated, record an open documentation failure with its cause. Do not claim dual-repository completion until synchronization is verified.
7. Shared development, repair, and test reports must state each repository's result independently and then state the combined result. Success in one repository does not prove success in the other.
8. Mirroring governing documents into the lab does not authorize running the simulation or changing production.

## Article 8 — GitHub Workflow Reliability

1. Workflows in both repositories must be inspected and root causes of known failures corrected; rerunning or hiding failures is not a repair.
2. Review YAML structure, triggers, conditions, permissions, least privilege, dependencies, job ordering, environments, referenced secrets without exposing them, concurrency, cancellation, retries, file paths, build/test commands, and success/failure conditions.
3. Verify that every Workflow references existing files, tools, and environments and is consistent with repository policy and scope.
4. Do not bypass a required test, weaken an acceptance gate, or turn a real failure into a cosmetic success without a documented engineering justification and the required approval.
5. Link every run to its SHA, result, root cause, and repair, in accordance with Article 5.
6. Review interactions between Workflows across both repositories and prevent incorrect dependencies, duplicate execution, and permission conflicts.
7. Do not declare Workflow reliability until relevant safe checks have actually run and their results are recorded against a specific SHA.

## Article 9 — Cross-Repository Integration

1. Treat the canonical platform repository and the simulation lab as components of one system while preserving each repository's environment and permission boundaries.
2. Document integration points, dependencies, data sources, tests, and responsibilities.
3. Success in one repository is not automatic evidence of success in the other.
4. Verify each repository independently and then perform safe, authorized integration verification.
5. Prevent governing-document and policy divergence through the mirrored copies required by Article 7.
6. The lab must not be used to perform production changes, deployment, or live-resource mutation.

## Article 10 — Tests, Simulation, and Safety Boundaries

1. Safe, isolated checks and tests may be performed within existing authorization.
2. Passing limited tests or a Harness does not prove completion of a 5,000-persona simulation.
3. Running the 5,000-persona simulation engine or its simulation-specific test suites requires separate, explicit, scope-specific Owner approval in advance.
4. Before requesting approval, present the purpose, scope, scale, duration, workload, concurrency, environment, resources, cost, external exposure, risks, alternatives, and acceptance criteria.
5. Record every approved run with its SHA, scenario, scale, duration, and results.
6. Do not expand a safe test into a costly, external, or production test without the required separate approval.

## Article 11 — Change and Execution Records

Every material change must record the need or problem, root cause or rationale, governing decision, affected files and components, implemented change, tests and results, SHA, run links, risks and constraints, task status, and acceptance criteria. Update both repositories under Article 7.

## Article 12 — Sovereign Authority and Execution Boundaries

This policy does not independently authorize any agent, developer, or tool to:
- Deploy, publish, or modify production.
- Mutate live Firebase, Firestore, Storage, Cloud Functions, Google Cloud resources, or member data.
- Enable billing, Blaze, paid services, or paid resources.
- Activate live deletion/retention workers or change live retention policies.
- Change iOS registration, App ID, Bundle ID, signing identity, or secrets.
- Run the 5,000-persona simulation.
- Perform destructive, financial, production, or irreversible actions not expressly covered by a separate Owner authorization.

The documentation deletion authority in Article 4 applies only to documents that meet its stated criteria. It does not authorize deletion of production data or operational resources.

## Article 13 — Final Closure Criteria

The governance, documentation, and Workflow reliability project may be declared closed only after evidence proves:
1. The pre-2026-11-18 document inventory is complete and every item has been classified and handled under Article 4.
2. Known conflicts within scope have been resolved and affected references and indexes updated.
3. Proven repaired failures are closed, and remaining failures have clear causes or blockers.
4. Known root causes of Workflow failures in both repositories have been addressed.
5. Relevant safe checks pass on identified SHAs.
6. Real, auditable traceability exists between requirements, features, code, documentation, and tests.
7. Matching copies of all governing policies and documents exist in both repositories.
8. Each repository's results and the combined integration result are documented.
9. Completed, tested, pending, blocked, and approval-gated work are distinguished.

Closure does not guarantee that no future defect will ever occur. It means known causes have been addressed, controls exist to prevent or detect recurrence, and every new failure enters a mandatory triage and repair process.

## Article 14 — Versioning, Effective Date, and Amendments

1. This policy is Owner-approved and effective as of 2026-12-01.
2. Any later amendment requires explicit Owner approval and must be published in both repositories with its effective date, version, and each repository's SHA.
3. No silent edit or replacement is permitted. Preserve a record of the prior version, the change, its rationale, and its approval.
4. If the two repository copies diverge, record an open documentation failure, identify the latest Owner-approved version, and restore matching copies.
5. Delayed publication or index updates do not suspend the Owner's effective decision.

## Article 15 — Immediate Effective Execution and Mandatory Work

1. **This policy is not a static documentation artifact or statement of intent. It is a direct, binding execution mandate. The technical agent and all relevant agents, developers, tools, and development processes must immediately begin carrying out every applicable provision, procedure, and required output. Creating, copying, or referencing this document alone is not compliance.**
2. Execution begins on the Owner's approval date and covers accumulated, prior, current, and future work within scope, including retrieval, inspection, inventory, comparison, classification, updating, traceability, repair, testing, documentation, and permitted documentation deletion under Article 4.
3. Convert every executable provision into a traceable task with scope, requirements, priority, acceptance criteria, responsibility, status, evidence, and outcome. Track it to closure or a specific genuine blocker.
4. Do not defer commencement on the grounds that the policy has been published or that a future plan has been prepared. Retrieval, inspection, inventory, repair, traceability, synchronization, and dual-repository documentation are actual required work and must proceed in safe, documented batches.
5. Begin by retrieving the actual current state of both repositories, including branch heads, documents, files, run/failure records, and tests. Build a verified inventory before deletion or broad changes.
6. Execute deletions allowed by Article 4 only after proving the criteria for each item, checking for operational effects, effective decisions, dependencies, references, and necessary audit evidence, and transferring necessary content first. Immediate effect is not permission for blind deletion or production-data deletion.
7. Implement real traceability between requirements, features, code, documents, and tests. Do not substitute superficial links. Record gaps as tasks and verify results against specific SHAs.
8. Address failures and Workflows under Articles 5 and 8 when discovered, preserve evidence, and do not reopen closed failures without new evidence. A rerun alone is not a repair.
9. Update both repositories for every policy, report, record, repair, and material result under Article 7. A failure to document in either repository remains open until synchronized and verified.
10. The agent must work proactively within the tools and permissions available in each session and continue from the last documented state without asking the Owner to repeat recorded decisions or work. Do not claim background or between-session execution unless a tool proves it.
11. If a step is blocked by permission, tooling, risk, or a sovereign approval gate, record the exact blocker, impact, safe alternative, and Owner action required. Continue all independent work that remains authorized; a partial blocker must not halt the entire project.
12. This Article does not waive Article 12 or the separate approval gate for running the 5,000-persona simulation, and does not authorize deployment, production mutation, billing, live-resource changes, or other prohibited actions.
13. Do not declare the policy or project complete merely because the document was updated. Closure requires the evidence specified in Article 13, with a report distinguishing completed, tested, remaining, and blocked work.
