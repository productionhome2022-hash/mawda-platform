# Mawda Platform — Remediation & Verification Log (2026-11-29)

- **Branch / Head:** `codex/mawda-full-platform-implementation` @ `bb054577` (following `b84fa09a`).
- **Scope Compliance:** Primary repository only; no production changes, no merge to `main`, no simulator/workflow runs in lab.
- **Billing & Expiry (Phases 03–04):**
  - `lib/services/room_billing_service.dart` routes `attemptAutoRenewal` through `renewRoomRental` (`functions/src/index.ts:7801`) with `roomId`, `planId`, `expectedPriceCoins`, and `requestId`.
  - Direct client financial/time mutations (`setRoomRentalPolicy`, `checkAndProcessExpiredRooms`, client `FieldValue.increment`, client `DateTime.now()`) are disabled/guarded with `UnsupportedError`.
  - Removed unused `_firestore` field in commit `bb054577` to resolve Dart analyzer `unused_field` warning.
- **Retention & Media Saver (Phases 05–06):**
  - `CHAT_MEDIA_RETENTION_MS` and `TEMPORARY_CHAT_RETENTION_MS` are `4 * 60 * 60 * 1000` (`functions/src/chat-retention-policy.ts`).
  - `mediaSaver` checks in `functions/src/media.ts` and `MEDIA_SAVER_ITEM_DURATIONS` in `functions/src/store-catalog.ts` govern eligible categories and durations; `functions/scripts/test-retention-storage.cjs` verifies bucket/versioning controls and permanent deletion cleanup.
- **Workflows & CI (Phase 07):**
  - Separated `cancelled` runs from actual `failure` runs; diagnosed `Validate Mawda` run `46245924599` failure (`unused_field` in `lib/services/room_billing_service.dart:5:27`) and applied fix in `bb054577`.
