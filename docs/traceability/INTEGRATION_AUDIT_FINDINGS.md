# Functional Integration Audit Findings (main)

## Scope and guardrails
- Branch: main only.
- No production or live Firebase project changes, no locked workflow edits, no iOS signing changes, and no 5,000-persona simulation.

## Verified source-level traceability
1. `docs/traceability/SCREEN_SERVICE_CALLABLE_MATRIX.md` maps all 53 Flutter screens, their `lib/` references, services, literal `httpsCallable` names, and `index.ts` parity. The recorded static inventory is `TOTAL_LIB_CALLABLES=162` and `MISSING_IN_INDEX=0`.
2. The privacy gate chain is present: `auth_gate.dart` checks `getPrivacyAcknowledgementStatus` and submits `recordPrivacyAcknowledgement`, paired with `PrivacyAcknowledgementScreen`.
3. The owner advertising dashboard delegates to `OwnerAdvertisingRewardsScreen`. Featured-ad settlement logic is implemented in `completeFeaturedAdViewingSession` and covered by backend integration tests for atomic settlement and replay behavior.
4. The Flutter featured-ad player has a direct completion path: `FeaturedAdPlayerScreen._completeAndExit` calls `completeFeaturedAdViewingSession`. `endFeaturedAdViewingSession` remains a separate abandonment/cancel path. The earlier statement that no Flutter completion caller existed is stale and is superseded by the current source.

## Remaining integration evidence gaps
- The 53-screen matrix proves static name parity, not complete runtime integration. It does not prove every button's navigation, payload correctness, server authorization, Firestore/Storage mutation, or UI loading/empty/error/success states.
- Direct Firestore stream screens (for example, `wallet_screen.dart`) intentionally use repository/Firestore reads and screen navigation rather than a callable for every read. Their access control must be validated through Firestore rules and widget/emulator integration tests; absence of a direct callable is not by itself a defect.
- Full Flutter UI-to-backend end-to-end coverage remains incomplete. Add exact-head integration tests for high-risk user journeys, including featured-ad playback completion and reward presentation, chat media send/receive, wallet/store flows, room lifecycle, and guest restrictions.
- Physical Android/iOS/Web acceptance, real GCS signed-URL wire verification, and production readiness remain separate gates and are not established by source-level mapping or emulator tests.

## Audit interpretation
- `MISSING_IN_INDEX=0` means no literal callable name found by the static inventory is missing from the exported Functions index. It is not a security review or an end-to-end success claim.
- A callable export or compatibility alias is not proof that the corresponding media type has a complete safe-processing and delivery pipeline.
- Historical successful test runs must be matched to their exact source SHA before being used as evidence for current main.
