# Functional Integration Audit Findings (`main`)

## Scope & Guardrails
- Branch: `main` only.
- No production/Firebase live project changes, no locked workflow edits, no iOS signing, no 5,000-actor simulations.

## Key Verifications
1. **Screen-Service-Callable Matrix (`docs/traceability/SCREEN_SERVICE_CALLABLE_MATRIX.md`)**: Mapped all 53 screens in `lib/screens/` with `lib/` reference counts, services, `httpsCallable` calls, and `index.ts` parity (`TOTAL_LIB_CALLABLES=162`, `MISSING_IN_INDEX=0`).
2. **Privacy Gate Chain**: `auth_gate.dart` checks `getPrivacyAcknowledgementStatus` and submits `recordPrivacyAcknowledgement` paired with `PrivacyAcknowledgementScreen`.
3. **Owner Advertising & Rewards**: `OwnerFeaturedAdsDashboardScreen` delegates to `OwnerAdvertisingRewardsScreen`. Backend settlement logic in `completeFeaturedAdViewingSession` and integration tests in `functions/test/integration/featured-ad-reward-settlement.integration.test.js` verify atomic settlement and receipt/session mismatch rejection.

## Observed Gaps to Track
- **Featured Ad Session Completion vs. End**: `featured_ads_screen.dart` invokes `endFeaturedAdViewingSession` (which marks active sessions `abandoned` on end/cancel), whereas `completeFeaturedAdViewingSession` is exported and tested in `functions/` without a direct caller path traced in `lib/screens/featured_ads_screen.dart`.
- **Direct Firestore / Service Screens**: Screens without direct `httpsCallable` (such as `wallet_screen.dart` using Firestore streams and `Navigator.push` routes to gift/history/purchase screens) rely on direct collection reads and screen-level navigation rather than callable wrappers.
