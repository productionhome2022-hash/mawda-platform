# F17 — Current Status & Acceptance

- **Primary Status:** `IMPLEMENTED_NOT_FULLY_VERIFIED`
- **Governing policy:** `docs/policies/RETENTION_AND_DELETION_GOVERNING_POLICY_2026-11-28.md` (owner-approved; no bilateral sender/recipient consent gate).
- **Owner execution authorization:** `docs/governance/OWNER_EXECUTION_AUTHORIZATION_2026-11-30.md`.
- **Source implementation evidence:** The development branch contains mode-aware text retention, fixed first-successful-message expiry for temporary direct chats, a separate full-conversation retention worker/backfill, purpose-scoped media expiry, access-expiry checks, cursor-based reconciliation, retry/legal-hold handling, and corresponding unit/emulator integration tests.
- **Verified acceptance:** Existing test source covers immutable mode resolution, exact 7/30-day text boundaries, fixed four-hour temporary expiry, and exclusion of temporary messages from the per-message text worker. These are source-level test definitions; they are not a claim that tests passed on the current branch head.
- **Pending / Unverified:**
  1. Exact-head Cloud Functions build, unit suite, retention emulator suite, media/legal-hold regression suite, and full relevant CI confirmation.
  2. Full proof that every read, download, preview, notification, search, scanner, derivative, and retry path denies expired/blocked content.
  3. Exact-head proof of full temporary-chat deletion, complete pagination, retry/resume, late-callback non-resurrection, and legal-hold behavior.
  4. Non-production real-bucket generation/versioning/soft-delete behavior, backup/PITR/replica/CDN/cache implications, and monitoring/backlog recovery remain unverified.
- **Activation state:** Retention jobs remain disabled by default. No live deletion worker may be enabled and no production deletion is authorized.
- **Acceptance criteria:** All applicable source and tests must match the governing policy; exact-head internal CI/emulator evidence must pass; all expiry/access paths and retry/legal-hold cases must be proven; external storage-layer limitations must be documented without claiming physical erasure that has not been verified. No real-device test or 5,000-persona simulation is required or authorized in this phase.
