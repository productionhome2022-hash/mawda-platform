# X-MOOD PLATFORM — Remediation & Verification Log (2026-11-29)

- **Branch / Head:** `codex/X-MOOD PLATFORM-full-platform-implementation` @ `ccda143c` (following `b84fa09a` and `bb054577`).
- **Scope Compliance:** Primary repository only; no production changes, no merge to `main`, no simulator/workflow runs in lab.
- **Billing & Expiry (Phases 03–04):**
  - `lib/services/room_billing_service.dart` routes `attemptAutoRenewal` through `renewRoomRental` (`functions/src/index.ts:7801`) with `roomId`, `planId`, `expectedPriceCoins`, and `requestId`.
  - Direct client financial/time mutations (`setRoomRentalPolicy`, `checkAndProcessExpiredRooms`, client `FieldValue.increment`, client `DateTime.now()`) are guarded with `UnsupportedError`.
  - Removed unused `_firestore` field in `bb054577` to clear the Dart analyzer `unused_field` warning.
- **Retention & Media Saver (Phases 05–06):**
  - `CHAT_MEDIA_RETENTION_MS` and `TEMPORARY_CHAT_RETENTION_MS` are `4 * 60 * 60 * 1000` (`functions/src/chat-retention-policy.ts`).
  - `mediaSaver` checks (`functions/src/media.ts`), `MEDIA_SAVER_ITEM_DURATIONS` (`functions/src/store-catalog.ts`), and `functions/scripts/test-retention-storage.cjs` govern eligible categories, durations, and storage cleanup checks.
- **Workflows & Dependencies (Phase 07):**
  - Separated `cancelled` runs from actual `failure` runs; diagnosed `Validate X-MOOD PLATFORM` `unused_field` and fixed it in `bb054577`.
  - Verified `functions` TypeScript build (`npm run build` / `tsc`) succeeds cleanly; remaining `critical`/`high` audit advisories in `functions` are tied to dev/tooling packages (`firebase-tools`, `@firebase/rules-unit-testing`, `firebase`) and transitive dependencies (`tar`, etc.), kept intact without forcing breaking upgrades.
