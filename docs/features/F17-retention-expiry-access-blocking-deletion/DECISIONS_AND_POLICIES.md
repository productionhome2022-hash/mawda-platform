# F17 — Decisions & Policies

- `AUTHORITATIVE_POLICY`: Sovereign safety rules (no push/merge to `main`, preserve `mawda-app-2026` / `697303475139` and iOS bundle `com.mawdda.platform.app`, no billing enablement, no live retention deletion worker activation, no lab execution or 5,000-persona simulation).
- `OWNER_APPROVED`: Phase 01 read-only audit, feature-centric documentation structure, and dual report delivery (`MAWDA-HQ-PHASE-01-2026-11-29`).
- `PENDING_OWNER_DECISION`: Phase 02 scope and implementation authorization following Phase 01 review.

- `OWNER_APPROVED` (2026-11-30): The owner confirmed that no sender/recipient/bilateral consent gate applies to the approved retention policy and authorized implementation, repair, documentation, and internal verification across all eligible platform workstreams on `codex/mawda-full-platform-implementation`. This supersedes the earlier pending Phase 02 scope/implementation-authorization entry for this feature. It does not authorize production deletion, deployment, merge to `main`, live Firebase changes, billing, or 5,000-persona simulation. See `docs/governance/OWNER_EXECUTION_AUTHORIZATION_2026-11-30.md` and the governing retention policy.
