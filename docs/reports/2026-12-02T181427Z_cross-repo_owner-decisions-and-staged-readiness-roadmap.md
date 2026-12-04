# Owner decision update and staged readiness roadmap

- **Report ID:** XMOOD-2026-12-02T181427Z-CROSS-REPO-OWNER-DECISIONS-ROADMAP
- **UTC timestamp:** 2026-12-02T18:14:27Z
- **Scope:** cross-repo
- **Status:** owner-confirmed account-security closure recorded; governance-document and branch-protection decisions delegated by owner; staged engineering roadmap established; implementation work not claimed by this report
- **Title:** Record owner confirmations and organize the remaining platform closure work into executable stages

## 1. Repository and authorization baseline

- **Platform repository:** `productionhome2022-hash/x-mood-platform`
  - Authorized branch: `main`
  - HEAD immediately before this report: `4f288c05a62ac200350f58ee4ba957be020224b3`
  - Latest source-code baseline documented by the current reconciliation: `bbf90243b00680e13c2c6ee7c3f04813a313f934`
- **Simulation lab:** `productionhome2022-hash/x-mood-5000-simulation-lab`
  - Authorized branch: `main`
  - HEAD immediately before this report: `98f1ee481b898ebaadf657a0832e277560973473`
  - Latest lab source baseline documented by the current reconciliation: `533f5a642f80b893ab878b7d664834044f5f2c26`
- The latest commits inspected before this report are documentation-only corrections/clarifications. This report does not claim that the listed source baselines are newer than those documented in the preceding reconciliation.
- The owner expressly authorized this report to be mirrored in both repositories. Both report copies and both report indexes are required to be identical.
- Direct work remains limited to the existing `main` branches. No branch, pull request, merge, deployment, production mutation, paid-resource action, or simulation execution is authorized by this report.

## 2. Owner confirmations and disposition of the three decision items

### 2.1 GitHub account security — closed by owner confirmation

The owner explicitly confirmed that the password-reset and account-security actions were initiated and completed by the owner, including changing the password and completing the relevant account controls.

Disposition:
- Mark the prior owner follow-up concerning the 2026-12-01 password-reset notifications as **closed by owner confirmation**.
- Do not ask the owner again to review the same notifications, Security Log, sessions, passkeys, or two-factor settings as part of this already-closed item.
- This is an owner attestation, not a claim that this integration independently inspected private Security Log or active-session data.
- Reopen only if a distinct new security event or concrete contradictory evidence appears.

This section supersedes the earlier open-owner-action wording in the 2026-12-02 Actions/Gmail reconciliation reports for this specific account-security item.

### 2.2 Two incomplete governance documents — owner/Gemini handling

The owner will review and address the two documents with Gemini:
- `MAWDDA_UNIFIED_PLATFORM_INTEGRATION_AND_PILOT_GOVERNING_DIRECTIVE_2026-11-30.md`
- `VISION_AND_PLATFORM_GUIDE.md`

Disposition:
- Status: **owner/Gemini review pending**.
- No translation, reconstruction, deletion, supersession, or replacement is performed or implied by this report.
- Preserve Git history and current files until the owner confirms the intended treatment.
- Any later correction must preserve the original meaning and decision history; a proposed translation is not an approved policy change until the owner accepts it.

### 2.3 Main branch protection — owner/Gemini handling

The owner will handle the branch-protection decision and related review with Gemini.

Disposition:
- Status: **owner-led review pending**.
- The integration's previous read attempt returned HTTP 403 for detailed branch-protection settings; this report does not infer the required-check configuration.
- No ruleset, branch protection, required-check setting, or repository permission is changed here.
- Record the final state only after owner/Gemini provides verifiable settings or GitHub evidence.

## 3. Evidence baseline carried forward

The latest detailed Actions/Gmail reconciliation is:
`docs/reports/2026-12-02T180200Z_cross-repo_actions_gmail-source-reconciliation.md`.

Its recorded evidence includes:
- 100 Actions run summaries reviewed (50 per repository).
- 50 GitHub notification threads reconciled to exact run records.
- The latest 50-run windows recorded 18 failed runs (4 platform, 14 lab), with later successful evidence for the reviewed failures; this is historical run-window reconciliation, not blanket product acceptance.
- Platform domain regression run [46934094643](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46934094643) and economy regression run [46934094638](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46934094638) passed on source SHA `bbf90243b00680e13c2c6ee7c3f04813a313f934`.
- Platform Flutter CI run [46934069590](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46934069590) passed on `550b08e9b5cd0ad368411eec67d73dd460d3da1d`; the preceding reconciliation states later platform changes did not modify Flutter application files.
- Platform scanner regression run [46917618411](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46917618411) passed on `e4109d41ddcfdfaa3b3737e786c09869e925c16b`; scanner files were reported unchanged through the source baseline.
- Current-HEAD CodeQL run [46934492004](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46934492004) passed both analysis jobs on `98a23c4801cf5fc98f9de3249cf9098696c50c5b`.
- Lab Flutter safe regression [46830974556](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46830974556) passed 34 tests.
- Lab media/emulator regression [46876936991](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46876936991) passed 39/39 media-callables and 23/23 focused media/privacy checks, with relevant emulator suites completing without failed tests.
- Lab dependency audit [46877483168](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46877483168) reported zero advisories.
- These are results on their named SHAs. They do not establish that every test has run on the latest documentation HEAD or that real-device acceptance is complete.

The preceding reconciliation also identified a scanner dependency reproducibility item requiring explicit confirmation of the committed lockfile, CI installation mode, Docker build behavior, audit, and scanner tests before closure. Treat it as an open engineering verification item until current source and workflow evidence prove otherwise.

## 4. Ordered engineering roadmap

The following stages convert the reviewed gaps into bounded work packages. They are a plan, not a declaration that the work is complete. Execute eligible source/test/documentation work on `main` only, in small auditable changes, and mirror every report.

### Stage 1 — Establish a clean current-source verification baseline

**Priority:** P0  
**Scope:** platform and lab safe checks, without running the 5,000-persona simulation.

Work:
- Re-read both repository HEADs and identify the exact source SHAs separately from documentation-only commits.
- Run or obtain fresh Actions evidence for Flutter Analyze/tests/Web release build, Functions compile/unit tests, domain and economy regressions, Firestore/Storage emulator and security-rule tests, scanner install/audit/tests, and CodeQL as applicable.
- Confirm whether the scanner lockfile reproducibility issue is actually closed in the current tree; verify the lockfile is committed and CI/Docker use deterministic installation before marking it complete.
- Classify each failure by exact run, job, step, source SHA, root cause, repair, and later verification.

**Acceptance:** every claimed pass is tied to an exact SHA and run; every current failure is repaired and retested or explicitly blocked; historical failures are not counted as current defects without evidence.

### Stage 2 — Screen, service, callable, and data-contract integration

**Priority:** P0  
**Scope:** platform-wide integration.

Work:
- Reconcile all Flutter screens, shared widgets, services, callable functions, Firestore paths, storage operations, and security rules.
- Use the existing screen/service/callable matrix as a static inventory, not as proof that user journeys work.
- Trace each high-value user journey end-to-end, including authorization, loading/error states, retries, idempotency, and server-side validation.
- Add missing integration tests where a static reference check is insufficient.

**Acceptance:** every in-scope journey has a traceable UI-to-service-to-server/data path, enforced authorization, negative-path coverage, and passing automated tests.

### Stage 3 — Members, identity, guest sessions, and account lifecycle

**Priority:** P1  
**Scope:** member and guest account flows.

Work:
- Verify the unified member data contract across Flutter models, services, Firestore documents, and Functions.
- Validate registration, sign-in, session restoration, profile updates, guest-session expiry, guest-to-member upgrade, account recovery, and authorization boundaries.
- Ensure privileged operations are enforced server-side and do not rely on hidden UI controls.

**Acceptance:** lifecycle and permission tests pass, data fields remain consistent, and unauthorized or replayed operations fail closed.

### Stage 4 — Private/public conversations, rooms, and live audio

**Priority:** P1  
**Scope:** messaging and room lifecycle.

Work:
- Verify private/public messages, public/private/rented rooms, membership and role changes, concurrent joins, message ordering, and failure recovery.
- Complete room availability, reservation, rental, payment-state handling, cancellation, refund, expiry, and duplicate-booking prevention in isolated tests.
- Enforce the fixed 60-second maximum for live audio recording in both client and server validation, with tests across conversation and room types.
- Keep live recording distinct from uploaded or attached audio files.

**Acceptance:** concurrency, authorization, room lifecycle, replay protection, and 60-second enforcement tests pass. No live deletion or financial production action is included.

### Stage 5 — Media pipeline, privacy, retention, and Media Saver

**Priority:** P1  
**Scope:** media contracts and privacy controls.

Work:
- Verify centralized upload-policy enforcement at UI, service, and server boundaries for the approved maximums: images 3 MiB; GIF 3 MiB/20 seconds/50 frames; audio 5 MiB/60 seconds; original video 25 MiB; safe derivative video 15 MiB/up to 90 seconds; owner-pinned PDF 20 MiB.
- Verify media processing, derivative generation, download authorization, and failure cleanup.
- Verify the approved temporary/normal/important retention calculations and server-recorded activity timestamps.
- Complete Media Saver entitlement verification on every save operation; local saving must not extend server retention.
- Ensure both participants receive the required retention-policy notice.

**Acceptance:** boundary, authorization, expiry-calculation, and emulator tests pass. Do not activate live deletion/retention jobs or alter live retention behavior under this stage.

### Stage 6 — Central economy, wallet, store, entitlements, and grants

**Priority:** P1  
**Scope:** unified economic engine.

Work:
- Trace coins, wallet, store products, subscriptions, entitlements, titles, badges, free grants, and owner-grant operations through one server-authoritative economic model.
- Verify atomic ledger writes, idempotency keys, replay resistance, balance consistency, audit history, expiry at 24 hours/7 days/30 days, and concurrent requests.
- Preserve owner control over prices and quotas; do not invent or hard-code commercial values.
- Test individual, bulk, and repeated intended owner grants while preventing only duplicate technical submissions of the same request.

**Acceptance:** emulator and backend tests demonstrate atomicity, exact-once effects, auditable ledger entries, and correct expiry. No live money, billing, or production wallet mutation.

### Stage 7 — Calls, TURN/WebRTC, notifications, and security hardening

**Priority:** P1/P2  
**Scope:** real-time communication and security.

Work:
- Verify call signaling, permissions, call-state transitions, reconnects, audio routing, and notification delivery.
- Keep TURN credentials server-generated and secret material out of source and logs. The previous reconciliation records a non-production TURN configuration/relay-acceptance gap.
- Complete group-call reservation/debit/refund/settlement design and tests before any billing enablement; pricing UI or policy controls alone do not prove financial settlement.
- Recheck Firestore/Storage rules, callable authorization, PWA private-data caching boundaries, abuse controls, and CodeQL/dependency findings.

**Acceptance:** isolated tests cover relay configuration, credential expiry, authorization, replay, settlement idempotency, and fail-closed behavior. Billing remains disabled and no paid infrastructure is created without separate approval.

### Stage 8 — Internal release-readiness gate, then physical-device acceptance

**Priority:** P2  
**Scope:** final pre-device gate and device matrix.

Work:
- Reconcile the release checklist against actual code and test evidence; distinguish incomplete engineering work from intentionally gated production/device tasks.
- Require all prior stages to have evidence, no unresolved critical/high security finding, no untriaged current-head workflow failure, and documented owner decisions.
- Only after the internal gate, define and execute owner-approved Android/iOS device acceptance covering install/update, authentication, notifications, backgrounding, camera/microphone, Bluetooth/audio routing, network handoff, reconnect, media download, and privacy behavior.
- Preserve iOS Bundle ID, Firebase registration, signing identity, and Android signing-key identity.

**Acceptance:** internal readiness is evidence-backed; real-device results are separately recorded and are not inferred from CI.

### Separate future gate — 5,000-persona simulation

The simulation lab remains a separate validation environment. No 5,000-persona simulation, load test, or simulation-specific suite is authorized or executed by this report. Before any such run, obtain a separate explicit owner approval defining the exact scenario, persona count, duration, environment, cost boundary, and acceptance criteria. Do not treat small regression tests as a substitute.

## 5. Work sequencing and execution policy

1. Start with Stage 1 and repair any reproducible source/test/workflow defect immediately using the smallest safe change.
2. Continue through Stages 2–7 in dependency order; do not activate future product features merely because their UI exists.
3. Keep unresolved owner/Gemini governance decisions visible as external gates; do not silently make policy decisions.
4. Stage 8 begins only after the internal engineering acceptance criteria for Stages 1–7 are met.
5. Device acceptance and the 5,000-persona simulation remain separate, later gates.
6. Every repair or material validation must be reported in both repositories with identical content and identical index entries.

## 6. Explicit non-actions and safety boundary

This report records decisions and a roadmap only. It does not claim source-code repairs, test executions, CI dispatches, device tests, or simulation results.

No deployment, merge, production mutation, live Firebase/Firestore/Storage/Cloud Functions operation, billing enablement, paid-resource creation, financial transaction, signing change, secret publication, destructive retention action, or 5,000-persona simulation was performed.

## 7. Supersession and traceability

For the account-security item only, the owner's confirmation in this report supersedes the earlier owner-action-required statements in:
- `2026-12-02T134746Z_cross-repo_ui-ci_root-cause-and-report-parity-reconciliation.md`
- `2026-12-02T135203Z_cross-repo_actions-gmail-window-reconciliation.md`
- `2026-12-02T180200Z_cross-repo_actions_gmail-source-reconciliation.md`

Other historical evidence remains intact. The two governance-document review and branch-protection review remain owner/Gemini matters and are not marked complete.
