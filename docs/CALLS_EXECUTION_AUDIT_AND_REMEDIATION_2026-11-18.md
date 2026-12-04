# — 2026-11-18

: `productionhome2022-hash/x-mood-platform`
: `codex/economic-phase1-closeout-2026-11-18`
: HEAD `e75c15e913aec676930c279fbcbedf4f53016513`
Commit : `b0ddd12c4b7675e34fe7b69faa18bc533ac69e6d`

## 1.

- `functions/src/index.ts` — `startCall`, `respondToCall`, `markCallConnected`, signaling, `getActiveCall`.
- `functions/src/call-signaling.ts`.
- `functions/src/group-call-economy.ts`.
- `functions/src/room-call-policy.ts`.
- `functions/src/store-purchase.ts`, `functions/src/default-store-catalog.ts`.
- `functions/test/integration/call-signaling.integration.test.js`.
- `lib/screens/x_mood_call_screen.dart`.
- `functions/package.json`.

## 2.

`startCall` . fixture .

fixture :

- `isRented=true` .
- `roomRentals` Super Owner .

: `functions/test/integration/call-signaling.integration.test.js`
Commit: `b0ddd12c4b7675e34fe7b69faa18bc533ac69e6d`

** Emulator TypeScript build** fixture .

## 3.

### CALL-P0-A —

- `startCall` `members.limit(6)`.
- 2–5 .
- `respondToCall` / .

### CALL-P0-B —

- `users/{uid}/entitlements/{itemId}`.
- `voice_call_24h/7d/30d` `video_call_24h/7d/30d` .

### CALL-P0-C —

- `markCallConnected` .
- immutable participant set .
- `calculateGroupCallCoinShares` ledger.
- /idempotent .

### CALL-P0-D — WebRTC

- `offer` `answer` .
- `_remoteUids` .
- `x_moodCallScreen` Grid .

** :** . mesh SFU. mesh SFU . TURN SFU / . SFU . Super Owner.

### CALL-P1-E —

Super Owner :

- : 2×2 .
- : 2×2 / .
- Android .

## 4.

1. **CALL-P0-A:** state machine auto-invite .
2. **CALL-P0-B:** .
3. **CALL-P0-D:** : mesh SFU . .
4. **CALL-P0-C:** Ledger.
5. **CALL-P1-E:** .
6. Callable/Firestore Emulator Flutter Widget/Integration SHA .

## 5.

- : 2 4 7 9 .
- : 2 3 4 .
- / UI.
- : 2×2 .
- P0.

## 6.

- : fixture .
- : SFU/mesh .
- `npm test` `npm run test:call-signaling-integration` Firestore Emulator Flutter Analyze/Tests.
- CI Commit .
- Firebase .
- `main` .

## — 2026-11-18

- GitHub: `24fb901684d851108d47c476b7030695cd01194c`.
- `startCall` `members.limit(6)` 2–5 . .
- `respondToCall` / .
- `markCallConnected` `connectedUids` .
- `voice_call_24h/7d/30d` `video_call_24h/7d/30d` `store-catalog.ts` `FULFILLMENT_READY_ITEM_CATEGORIES`. `isStoreItemPurchasable` fail-closed .
- `calculateGroupCallCoinShares` `index.ts` Ledger.
- / Media Saver Callable . .
- Super Owner : CI GitHub Actions Emulator . .
- Firebase. / CALL-P0-A/B/C/D.

## Re-audit evidence — 2026-11-18 13:23 (+03:00)

Reviewed the current branch source directly at `functions/src/index.ts` (call lifecycle region, approximately lines 9630–10380), plus `call-signaling.ts`, `room-call-policy.ts`, `group-call-economy.ts`, and the call-signaling integration test.

Confirmed implementation gaps (not fixed in this audit):

1. **Room invitee selection is absent.** `startCall` reads room members itself and treats all current members as recipients. The request contract only carries callId/scope/targetId/mode; it does not carry an explicit caller-selected invitee set.
2. **Consent is not the admission boundary.** `startCall` creates active-member locks for every selected-by-server participant before they accept. `respondToCall` records acceptance/rejection later. This reserves non-consenting invitees and can block their unrelated calls.
3. **Audio participant count is hard-coded.** Room membership is constrained to 2–5 for both modes, even though the approved product rule is audio participation according to room capacity and explicit sender-approved invitees. Video's four-person maximum is a separate approved rule.
4. **Connection measurement is coarse.** `markCallConnected` records client-reported connected UIDs and starts one call-wide five-minute ceiling when caller plus any accepted recipient report connected. It does not establish per-participant billable intervals and is not proof of media delivery.
5. **No group-call charge settlement is present in this call lifecycle region.** The existing `calculateGroupCallCoinShares` helper only calculates integer shares; it does not create atomic wallet debits, idempotent per-call/per-interval ledger entries, or reconcile participant connection intervals.
6. **The current room-call integration test reflects the automatic-membership behavior** by expecting all three room members in the call. It must be replaced/extended to test explicit invitees, pending requests, sender approval, participant-specific admission/locks, disconnect/reconnect intervals, and replay-safe settlement.

Safety boundary: do not enable call charging or mark this path economically complete until invitation/approval, entitlement checks, explicit financial consent, trusted per-participant measurement, atomic settlement, and emulator tests are implemented together.

Validation status: source review only. No local tests were run in this audit. The connected execution container does not contain a checked-out X-MOOD PLATFORM repository; an attempted shallow clone could not resolve github.com. No CI/workflow was triggered, per the owner's local-only testing instruction.

## Owner clarification — group audio capacity (2026-11-18)

The owner explicitly confirmed that the existing group-audio participant cap must remain unchanged:
- Group audio supports **2–5 people total, including the call initiator**.
- Do not raise the audio cap above five.
- Do not alter the existing 2–5 validation as part of the call-economy remediation.
- This clarification concerns group audio only; the separately approved group-video maximum remains four people total, including the initiator.
- Continue implementing the remaining call-economy lifecycle (individual join requests, initiator approval, entitlement and explicit financial consent, trusted participant-level connection measurement, and idempotent atomic settlement) without changing this audio capacity rule.

## Economic integration verification — 2026-11-18

A second source-level pass checked whether the existing helper/catalog are actually connected to the callable lifecycle.

- `functions/src/group-call-economy.ts` exports `calculateGroupCallCoinShares`, but the current `functions/src/index.ts` has **zero references** to that helper. It is a calculation helper only; it does not debit wallets or write ledger entries.
- The current `functions/src/index.ts` has no call-specific entitlement, billing, or settlement identifiers/references. The general wallet ledger exists for other flows, but no call-session billing flow was found in the inspected source.
- The default catalog contains `voice_call_*` and `video_call_*` entries, but catalog presence alone does not enforce entitlement checks inside `startCall`/admission or create call billing.
- `functions/test/group-call-economy.test.js` currently labels 7-person and 9-person splits as audio tests. Those test fixtures exceed the owner's explicitly approved audio maximum of five total participants. They are math-helper tests, not proof that runtime call admission allows those sizes. Future call-economy tests must use 2–5 total participants for group audio and 2–4 total participants for group video.
- The current room admission code enforces 2–5 members for room calls and additionally rejects video groups above four. Preserve the 5-person audio cap and the 4-person video cap; do not broaden them.

Execution and validation:
- Local runtime inspection: Node.js v22.16.0 and npm are present; this execution container has no X-MOOD PLATFORM checkout, no `.git` working tree for X-MOOD PLATFORM, and no Flutter, Dart, or Firebase CLI.
- Therefore neither the Functions build nor Node unit tests nor Firestore Emulator integration tests could be executed locally in this session. No remote CI/workflow was started, in accordance with the owner's instruction.
- No production Firebase resource, billing setting, deployment, or merge was touched.

Status: call economy is **not complete**. Do not enable call charges until the missing server-side entitlement/admission, trustworthy per-participant metering, atomic/idempotent wallet settlement, and local emulator coverage are implemented and pass.

## Partial code remediation — 2026-11-18

Status: **partial; not a completed call-economy phase**.

Implemented on `codex/economic-phase1-closeout-2026-11-18`:

- Added `isCallMemberBusyInSession` to `functions/src/call-signaling.ts`.
- Wired the helper into the `startCall` transaction in `functions/src/index.ts`.
- A caller remains reserved while their call is ringing/accepted.
- A room invitee is not treated as busy until they explicitly accept; accepted members remain reserved, while rejected/departed members do not retain a reservation.
- Added pure unit coverage in `functions/test/call-signaling-policy.test.js`.
- Added explicit five-person audio and four-person video allocation cases in `functions/test/group-call-economy.test.js`; the seven/nine-entry tests are now labelled generic arithmetic coverage, not supported audio-call capacities.

Commits:
- `7bf65b812c2f456ab4a4187f6257cb20ac42324f` — call reservation policy helper.
- `53d6a038a60158ba57ef8f4d3f968d37ef921aeb` — lifecycle wiring.
- `6d54df1b251033aecbc7ee8c25e162ce6676b87f` — unit tests.
- `6ef8fc34262d3ea8c947cf6839b0070995ecc5d2` — group-call math test corrections.

Verification: GitHub read-back confirmed the helper, wiring, and test files are present. **No local test command was executed**: this session has no checked-out repository and no installed project dependencies/TypeScript compiler/Firestore emulator. No CI/workflow was run, per owner instruction.

Still open and blocking completion:
- Explicit per-invitee selection and request/approval lifecycle for room calls.
- Server-side entitlement validation and explicit financial consent for direct and group calls.
- Trusted per-participant connected-time measurement; client connectivity reports are not billing proof.
- Atomic, idempotent call settlement and wallet-ledger integration.
- Front-end integration for invitations, consent, participant state, and call UI.
- Local unit/build/emulator verification after a runnable checkout is available; Firebase integration remains deferred until the owner-requested later stage.

No production resources, billing, deployment, or main branch were changed.
