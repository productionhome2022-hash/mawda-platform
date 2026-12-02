# Functional Integration Audit Findings (main)

## Scope and guardrails
- Branch: main only.
- No production or live Firebase project changes, no locked workflow edits, no iOS signing changes, and no 5,000-persona simulation.

## Verified source-level traceability
1. `docs/traceability/SCREEN_SERVICE_CALLABLE_MATRIX.md` maps all 53 Flutter screens, their `lib/` references, services, literal `httpsCallable` names, and `index.ts` parity. The current source inventory is `TOTAL_LIB_CALLABLES=184`, `MISSING_IN_MATRIX=0`, and `MISSING_IN_INDEX=0`. Shared service/widget callables are now listed in a dedicated inventory section.
2. `functions/test/client-callable-contract.test.js` checks Cloud Functions export parity and matrix coverage/count. Its first run exposed 43 shared-service/widget callable names omitted from the matrix; all 43 were added. A subsequent run on `1bbf94c6c73bdbbbf8f46e4e51a258e51b409053` confirmed the missing-name assertion passed but failed because the summary still said 163 while the source contained 184. The summary and missing-count matcher were corrected. Exact-SHA verification is now complete on source SHA `77639f45f06f0022fb591b8c3a26dde186c6ded6`: [domain regression run 46957137127](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46957137127) passed the `Retention and room reservation emulator regression` job and its `Compile and run backend unit tests` step; the log records `ok 119 - screen-service-callable matrix includes every literal Flutter callable`. The Flutter analysis/widget-test job also passed on that SHA. This supersedes the prior pending statement; it validates the callable-matrix contract, not every end-to-end user journey.
2. The privacy gate chain is present: `auth_gate.dart` checks `getPrivacyAcknowledgementStatus` and submits `recordPrivacyAcknowledgement`, paired with `PrivacyAcknowledgementScreen`.
3. The owner advertising dashboard delegates to `OwnerAdvertisingRewardsScreen`. Featured-ad settlement logic is implemented in `completeFeaturedAdViewingSession` and covered by backend integration tests for atomic settlement and replay behavior.
4. The Flutter featured-ad player has a direct completion path: `FeaturedAdPlayerScreen._completeAndExit` calls `completeFeaturedAdViewingSession`. `endFeaturedAdViewingSession` remains a separate abandonment/cancel path. The earlier statement that no Flutter completion caller existed is stale and is superseded by the current source.

## Remaining integration evidence gaps
- The 53-screen matrix proves static name parity, not complete runtime integration. It does not prove every button's navigation, payload correctness, server authorization, Firestore/Storage mutation, or UI loading/empty/error/success states.
- Direct Firestore stream screens (for example, `wallet_screen.dart`) intentionally use repository/Firestore reads and screen navigation rather than a callable for every read. Their access control must be validated through Firestore rules and widget/emulator integration tests; absence of a direct callable is not by itself a defect.
- Featured-ad completion now propagates the server settlement result from the player route to the parent screen and presents the server-reported reward amount or no-reward outcome. Widget tests cover the player route result and notice mapping; backend integration tests continue to cover atomic settlement and replay. This closes the result-discard defect, but full device-level playback and UI-to-wallet acceptance remain separate gates.
- Full Flutter UI-to-backend end-to-end coverage remains incomplete for chat media send/receive, wallet/store flows, room lifecycle, and guest restrictions. Add exact-head integration tests for those journeys.
- Physical Android/iOS/Web acceptance, real GCS signed-URL wire verification, and production readiness remain separate gates and are not established by source-level mapping or emulator tests.

## Audit interpretation
- `MISSING_IN_INDEX=0` means no literal callable name found by the static inventory is missing from the exported Functions index. It is not a security review or an end-to-end success claim.
- A callable export or compatibility alias is not proof that the corresponding media type has a complete safe-processing and delivery pipeline.
- Historical successful test runs must be matched to their exact source SHA before being used as evidence for current main.
