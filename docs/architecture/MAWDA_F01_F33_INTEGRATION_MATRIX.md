# Mawda Platform 2026 — Consolidated Feature Integration & Verification Matrix (F01–F33)

- **Generated (UTC):** 2026-11-29T17:04:57Z
- **Baseline HEAD SHA:** `6c33a563c2f86f24038533881aecfebc72531364`
- **Branch:** `codex/mawda-full-platform-implementation`
- **Sovereign Guardrails:** No merge/push to `main`; no production Firebase (`mawda-app-2026` / `697303475139`) or billing changes; no live retention deletion; no iOS bundle/signing changes; no simulation lab code/test/workflow/engine execution.

| ID | Feature | Track | Primary Source/Test Surface | Baseline Status | Acceptance & Integration Gate |
| --- | --- | --- | --- | --- | --- |
| F01 | Platform Architecture & Shared Foundations | P02-A | `lib/, functions/src/, firebase.json` | `IMPLEMENTED_NOT_FULLY_VERIFIED` | Verify end-to-end & negative/boundary cases with reproducible evidence |
| F02 | Member Accounts, Profiles & Identity | P02-A | `lib/, functions/src/` | `IMPLEMENTED_NOT_FULLY_VERIFIED` | Verify end-to-end & negative/boundary cases with reproducible evidence |
| F03 | Authentication, Authorization & Sessions | P02-A | `functions/src/, firestore.rules` | `IMPLEMENTED_NOT_FULLY_VERIFIED` | Verify end-to-end & negative/boundary cases with reproducible evidence |
| F04 | Privacy, Blocking, Reporting & Moderation | P02-A | `functions/src/, lib/` | `IMPLEMENTED_NOT_FULLY_VERIFIED` | Verify end-to-end & negative/boundary cases with reproducible evidence |
| F05 | Private Conversations & Messaging | P02-B | `lib/, functions/src/` | `IMPLEMENTED_NOT_FULLY_VERIFIED` | Verify end-to-end & negative/boundary cases with reproducible evidence |
| F06 | Public Conversations | P02-B | `lib/, functions/src/` | `IMPLEMENTED_NOT_FULLY_VERIFIED` | Verify end-to-end & negative/boundary cases with reproducible evidence |
| F07 | Public Rooms | P02-B | `lib/, functions/src/` | `IMPLEMENTED_NOT_FULLY_VERIFIED` | Verify end-to-end & negative/boundary cases with reproducible evidence |
| F08 | Private Rooms | P02-B | `lib/, functions/src/` | `IMPLEMENTED_NOT_FULLY_VERIFIED` | Verify end-to-end & negative/boundary cases with reproducible evidence |
| F09 | Rented Rooms & Room Lifecycle | P02-B | `functions/src/, lib/` | `IMPLEMENTED_NOT_FULLY_VERIFIED` | Verify end-to-end & negative/boundary cases with reproducible evidence |
| F10 | Room Billing & Reservations | P02-C | `functions/src/, functions/test/room-rental*.test.js` | `IMPLEMENTED_AND_VERIFIED` | Verify end-to-end & negative/boundary cases with reproducible evidence |
| F11 | Wallet & Coin Ledger | P02-C | `functions/src/, functions/test/wallet-reconciliation.test.js` | `IMPLEMENTED_AND_VERIFIED` | Verify end-to-end & negative/boundary cases with reproducible evidence |
| F12 | Store, Products, Subscriptions & Entitlements | P02-C | `functions/src/, lib/` | `IMPLEMENTED_NOT_FULLY_VERIFIED` | Verify end-to-end & negative/boundary cases with reproducible evidence |
| F13 | Free Grants, Titles, Badges & Owner Administration | P02-C | `functions/src/, lib/` | `IMPLEMENTED_NOT_FULLY_VERIFIED` | Verify end-to-end & negative/boundary cases with reproducible evidence |
| F14 | Media Uploads & Processing | P02-B | `functions/src/, storage.rules, lib/` | `IMPLEMENTED_NOT_FULLY_VERIFIED` | Verify end-to-end & negative/boundary cases with reproducible evidence |
| F15 | Media Restrictions | P02-B | `functions/src/, lib/` | `IMPLEMENTED_NOT_FULLY_VERIFIED` | Verify end-to-end & negative/boundary cases with reproducible evidence |
| F16 | Mawdda Media Saver | P02-B | `functions/src/, lib/` | `IMPLEMENTED_AND_VERIFIED` | Verify end-to-end & negative/boundary cases with reproducible evidence |
| F17 | Retention, Expiry, Access Blocking & Deletion | P02-B | `functions/src/, docs/policies/` | `IMPLEMENTED_NOT_FULLY_VERIFIED` | Verify end-to-end & negative/boundary cases with reproducible evidence |
| F18 | Notifications & Background Processing | P02-B | `functions/src/, lib/` | `IMPLEMENTED_NOT_FULLY_VERIFIED` | Verify end-to-end & negative/boundary cases with reproducible evidence |
| F19 | Firebase Authentication, Firestore & Storage | P02-A | `firebase.json, firestore.rules, storage.rules` | `IMPLEMENTED_NOT_FULLY_VERIFIED` | Verify end-to-end & negative/boundary cases with reproducible evidence |
| F20 | Cloud Functions & Server-Side Business Logic | P02-A | `functions/src/, functions/lib/index.js` | `IMPLEMENTED_AND_VERIFIED` | Verify end-to-end & negative/boundary cases with reproducible evidence |
| F21 | Firestore & Storage Security Rules | P02-A | `firestore.rules, storage.rules, functions/test/rules/` | `IMPLEMENTED_NOT_FULLY_VERIFIED` | Verify end-to-end & negative/boundary cases with reproducible evidence |
| F22 | Android Application | P02-D | `android/, lib/` | `IMPLEMENTED_NOT_FULLY_VERIFIED` | Verify end-to-end & negative/boundary cases with reproducible evidence |
| F23 | PWA Application | P02-D | `web/, lib/` | `IMPLEMENTED_NOT_FULLY_VERIFIED` | Verify end-to-end & negative/boundary cases with reproducible evidence |
| F24 | iOS Application & Identity Preservation | P02-D | `ios/, lib/` | `IMPLEMENTED_NOT_FULLY_VERIFIED` | Verify end-to-end & negative/boundary cases with reproducible evidence |
| F25 | CI/CD & GitHub Actions | P02-C | `.github/workflows/` | `IMPLEMENTED_NOT_FULLY_VERIFIED` | Verify end-to-end & negative/boundary cases with reproducible evidence |
| F26 | Dependency & Supply-Chain Security | P02-A | `functions/package.json, pubspec.yaml` | `IMPLEMENTED_NOT_FULLY_VERIFIED` | Verify end-to-end & negative/boundary cases with reproducible evidence |
| F27 | Testing Infrastructure & Emulator Integration | P02-D | `functions/test/, firebase.json` | `IMPLEMENTED_AND_VERIFIED` | Verify end-to-end & negative/boundary cases with reproducible evidence |
| F28 | Performance, Concurrency & Scalability | P02-D | `functions/src/, lib/` | `IMPLEMENTED_NOT_FULLY_VERIFIED` | Verify end-to-end & negative/boundary cases with reproducible evidence |
| F29 | Cost Controls & Operational Sustainability | P02-C | `functions/src/, firebase.json` | `IMPLEMENTED_NOT_FULLY_VERIFIED` | Verify end-to-end & negative/boundary cases with reproducible evidence |
| F30 | Accessibility, Localization & User Experience | P02-D | `lib/` | `IMPLEMENTED_NOT_FULLY_VERIFIED` | Verify end-to-end & negative/boundary cases with reproducible evidence |
| F31 | Administration, Auditing & Observability | P02-C | `functions/src/` | `IMPLEMENTED_NOT_FULLY_VERIFIED` | Verify end-to-end & negative/boundary cases with reproducible evidence |
| F32 | Backup, Recovery & Failure Handling | P02-C | `functions/src/, functions/test/` | `IMPLEMENTED_NOT_FULLY_VERIFIED` | Verify end-to-end & negative/boundary cases with reproducible evidence |
| F33 | Platform Release & Acceptance Gate | P02-D | `docs/` | `IMPLEMENTED_AND_VERIFIED` | Verify end-to-end & negative/boundary cases with reproducible evidence |
