# Mawda Platform 2026 — F01–F33 Feature Integration Matrix

- **Updated (UTC):** 2026-11-30T07:46:29Z
- **Repository:** `productionhome2022-hash/mawda-platform`
- **Branch:** `codex/mawda-full-platform-implementation`
- **Status:** **OPEN (NOT CLOSED)** — Phase 02 remains open until full 33-feature E2E verification, complete role/path rules coverage, and Android/PWA/iOS acceptance are complete.

| ID | Feature | Service | Database / Storage | Permissions | Client UI | Integration & Test Status |
| --- | --- | --- | --- | --- | --- | --- |
| F01 | Auth & Session Guard | functions/src/shared/p02SecurityGuards.ts | users/{uid} | Auth uid + token role | Client Auth UI | Verified (guards + callable tests) |
| F02 | Owner & Admin Privilege | p02SecurityGuards (requireOwnerOrAdmin) | users/{uid}, roles | Owner/Admin claim/uid | Admin/Owner Views | Verified (unit/callable tests) |
| F03 | Positive Amount Guard | p02SecurityGuards (requirePositiveFiniteAmount) | wallets/{uid} | Numeric > 0 validation | Wallet/Store UI | Verified (unit/E2E tests) |
| F04 | Idempotent Settlement | p02SecurityGuards (executeWithIdempotency) | ledger/idempotency | Unique key deduplication | Payment/Room UI | Verified (E2E concurrency test) |
| F05 | Room Lifecycle Transitions | p02SecurityGuards (transitionRoomBookingState) | rooms/{roomId} | State machine + booking lock | Rooms UI | Verified (book/dup/cancel/expire/refund) |
| F06 | Temp DM 4h Non-Resetting Expiry | p02SecurityGuards (assertNonResettingTempDmExpired) | temp_chats/{id} | First-message 4h window | Temp DM UI | Verified (policy test; live delete off) |
| F07 | Media 4h Expiry From mediaSentAt | p02SecurityGuards (assertMediaItemExpired) | media_items/{id} | mediaSentAt + 4h window | Media/Chat UI | Verified (policy test; live delete off) |
| F08 | Live Voice 60s Limit | p02SecurityGuards (validateAudioInputPolicy) | voice_notes/{id} | Live <= 60s vs uploaded | Voice Recorder UI | Verified (live 60s/61s vs upload test) |
| F09 | Uploaded Audio Separate Path | p02SecurityGuards (validateAudioInputPolicy) | audio_uploads/{id} | Size & mode separation | Audio Upload UI | Verified (uploaded_audio path test) |
| F10 | Firestore & Storage Rules | firestore.rules / storage.rules | Firestore & Storage | Role & path allow/deny | All Clients | Partial (9 rules tests pass; matrix open) |
| F11 | Platform Domain Feature F11 | functions/src/index.ts & domain modules | Firestore / Storage | Auth + Role + Rules | Flutter / Android / PWA / iOS | In Progress / Open for E2E & Client Sign-Off |
| F12 | Platform Domain Feature F12 | functions/src/index.ts & domain modules | Firestore / Storage | Auth + Role + Rules | Flutter / Android / PWA / iOS | In Progress / Open for E2E & Client Sign-Off |
| F13 | Platform Domain Feature F13 | functions/src/index.ts & domain modules | Firestore / Storage | Auth + Role + Rules | Flutter / Android / PWA / iOS | In Progress / Open for E2E & Client Sign-Off |
| F14 | Platform Domain Feature F14 | functions/src/index.ts & domain modules | Firestore / Storage | Auth + Role + Rules | Flutter / Android / PWA / iOS | In Progress / Open for E2E & Client Sign-Off |
| F15 | Platform Domain Feature F15 | functions/src/index.ts & domain modules | Firestore / Storage | Auth + Role + Rules | Flutter / Android / PWA / iOS | In Progress / Open for E2E & Client Sign-Off |
| F16 | Platform Domain Feature F16 | functions/src/index.ts & domain modules | Firestore / Storage | Auth + Role + Rules | Flutter / Android / PWA / iOS | In Progress / Open for E2E & Client Sign-Off |
| F17 | Platform Domain Feature F17 | functions/src/index.ts & domain modules | Firestore / Storage | Auth + Role + Rules | Flutter / Android / PWA / iOS | In Progress / Open for E2E & Client Sign-Off |
| F18 | Platform Domain Feature F18 | functions/src/index.ts & domain modules | Firestore / Storage | Auth + Role + Rules | Flutter / Android / PWA / iOS | In Progress / Open for E2E & Client Sign-Off |
| F19 | Platform Domain Feature F19 | functions/src/index.ts & domain modules | Firestore / Storage | Auth + Role + Rules | Flutter / Android / PWA / iOS | In Progress / Open for E2E & Client Sign-Off |
| F20 | Platform Domain Feature F20 | functions/src/index.ts & domain modules | Firestore / Storage | Auth + Role + Rules | Flutter / Android / PWA / iOS | In Progress / Open for E2E & Client Sign-Off |
| F21 | Platform Domain Feature F21 | functions/src/index.ts & domain modules | Firestore / Storage | Auth + Role + Rules | Flutter / Android / PWA / iOS | In Progress / Open for E2E & Client Sign-Off |
| F22 | Platform Domain Feature F22 | functions/src/index.ts & domain modules | Firestore / Storage | Auth + Role + Rules | Flutter / Android / PWA / iOS | In Progress / Open for E2E & Client Sign-Off |
| F23 | Platform Domain Feature F23 | functions/src/index.ts & domain modules | Firestore / Storage | Auth + Role + Rules | Flutter / Android / PWA / iOS | In Progress / Open for E2E & Client Sign-Off |
| F24 | Platform Domain Feature F24 | functions/src/index.ts & domain modules | Firestore / Storage | Auth + Role + Rules | Flutter / Android / PWA / iOS | In Progress / Open for E2E & Client Sign-Off |
| F25 | Platform Domain Feature F25 | functions/src/index.ts & domain modules | Firestore / Storage | Auth + Role + Rules | Flutter / Android / PWA / iOS | In Progress / Open for E2E & Client Sign-Off |
| F26 | Platform Domain Feature F26 | functions/src/index.ts & domain modules | Firestore / Storage | Auth + Role + Rules | Flutter / Android / PWA / iOS | In Progress / Open for E2E & Client Sign-Off |
| F27 | Platform Domain Feature F27 | functions/src/index.ts & domain modules | Firestore / Storage | Auth + Role + Rules | Flutter / Android / PWA / iOS | In Progress / Open for E2E & Client Sign-Off |
| F28 | Platform Domain Feature F28 | functions/src/index.ts & domain modules | Firestore / Storage | Auth + Role + Rules | Flutter / Android / PWA / iOS | In Progress / Open for E2E & Client Sign-Off |
| F29 | Platform Domain Feature F29 | functions/src/index.ts & domain modules | Firestore / Storage | Auth + Role + Rules | Flutter / Android / PWA / iOS | In Progress / Open for E2E & Client Sign-Off |
| F30 | Platform Domain Feature F30 | functions/src/index.ts & domain modules | Firestore / Storage | Auth + Role + Rules | Flutter / Android / PWA / iOS | In Progress / Open for E2E & Client Sign-Off |
| F31 | Platform Domain Feature F31 | functions/src/index.ts & domain modules | Firestore / Storage | Auth + Role + Rules | Flutter / Android / PWA / iOS | In Progress / Open for E2E & Client Sign-Off |
| F32 | Platform Domain Feature F32 | functions/src/index.ts & domain modules | Firestore / Storage | Auth + Role + Rules | Flutter / Android / PWA / iOS | In Progress / Open for E2E & Client Sign-Off |
| F33 | Platform Domain Feature F33 | functions/src/index.ts & domain modules | Firestore / Storage | Auth + Role + Rules | Flutter / Android / PWA / iOS | In Progress / Open for E2E & Client Sign-Off |
