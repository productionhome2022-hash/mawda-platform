# Featured-Ad Reward Result Propagation Repair

- **Report ID:** XMOOD-PLATFORM-2026-12-02T201643Z-FEATURED-AD-REWARD-RESULT-PROPAGATION
- **UTC timestamp:** 2026-12-02T20:16:43Z
- **Scope:** platform UI integration; report mirrored to the simulation-lab repository under the dual-reporting policy
- **Status:** source repair and safe CI verification completed on `main`; no production acceptance is claimed

## 1. Repository and authority baseline

The current main-only authorization and dual-repository reporting policy were checked before the source write.

- Platform `productionhome2022-hash/x-mood-platform`: branch `main`, source commit `0c4262509a16a6001e51f13446571e4eb3268f50`.
- Simulation lab `productionhome2022-hash/x-mood-5000-simulation-lab`: branch `main`, pre-report HEAD `c87d2696b47af94d227fa126cefb053143e45288`. No lab source or simulation-engine file was changed.
- The platform source change was committed directly to the authorized `main` branch. No branch, PR, merge, or protection bypass was used.

## 2. Root cause

The backend callable `completeFeaturedAdViewingSession` returns the authoritative settlement result, including `rewarded` and `amountCoins` (and, when applicable, a no-reward reason or ledger identifier). `FeaturedAdPlayerScreen._completeAndExit` already converted the callable response into a map and returned it with `Navigator.pop(context, data)`.

The parent `FeaturedAdsScreen._start`, however, awaited `Navigator.push<void>`. That route type discarded the map returned by the player. The parent then reloaded the showcase without presenting the server's settlement outcome. In addition, the player displayed a fixed statement that viewing rewards were disabled, which could contradict a server policy that had enabled rewards.

This was a client navigation/result-contract defect, not a wallet-ledger or reward-policy defect.

## 3. Changes made

Files changed on platform `main`:

1. `lib/screens/featured_ads_screen.dart`
   - Changed the player route to `Navigator.push<Map<String, dynamic>>`.
   - Consumed the returned server result after refreshing the showcase.
   - Added a notice state and a result formatter that uses only server-provided `rewarded` and `amountCoins` values.
   - Added an optional completion callback seam for deterministic widget testing; production continues to call `completeFeaturedAdViewingSession` through Firebase Functions when no callback is supplied.
   - Replaced the inaccurate fixed “rewards disabled” statement with a neutral statement that reward eligibility is determined by server-side visibility/playback verification.
   - No client-side coin calculation, wallet write, or reward-policy change was introduced.

2. `test/featured_ads_screen_test.dart`
   - Added a unit test for rewarded, zero-amount, and no-reward server outcomes.
   - Added a widget test proving that the player returns the server completion map to the caller.
   - Updated the player-copy assertion to the server-authoritative wording.

3. `docs/traceability/INTEGRATION_AUDIT_FINDINGS.md`
   - Marked the discarded featured-ad result as closed.
   - Kept full device playback and UI-to-wallet acceptance separate.
   - Retained the remaining chat-media, wallet/store, room-lifecycle, and guest-restriction integration gaps.

No Cloud Functions, Firestore rules, wallet schema, reward policy, pricing, media-retention policy, signing identity, or production resource was changed.

## 4. Verification performed on the exact source SHA

- [Flutter CI run 46961183767](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46961183767): **success** on `0c4262509a16a6001e51f13446571e4eb3268f50`.
  - `flutter pub get --enforce-lockfile`: success.
  - PWA install-prompt, icon, and cross-file CSS/JS contract tests: success.
  - `flutter analyze`: success; log says `No issues found! (ran in 6.5s)`.
  - `flutter test`: success; log says `40 tests passed`. The two new tests are explicitly reported as passed:
    - `featured completion notice reflects only the server settlement result`
    - `featured player returns the server completion result to its caller`
  - `flutter build web --release`: success; log says `✓ Built build/web`.
- [CodeQL run 46961182901](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46961182901): **success** on the same SHA. Both `Analyze (actions)` and `Analyze (javascript-typescript)` jobs completed successfully.

The CI log also reports that 51 packages have newer versions incompatible with the current dependency constraints and includes a successful WebAssembly dry-run advisory. These are informational warnings; no dependency upgrade or warning suppression was made. Icon tree-shaking messages were informational.

No local Flutter test was claimed; validation was performed by the exact-SHA GitHub Actions run.

## 5. Regression and safety assessment

- The server remains the only authority for whether a viewing session is rewarded and for the amount credited.
- The client only displays the server result; it does not write to the wallet or infer eligibility from local elapsed time.
- The cancellation path still returns no reward result and does not display a success notice.
- The optional callback is a test seam; the production default still invokes the existing callable.
- The Web release build now has exact-SHA evidence on `0c426250...`. This closes the previous source-baseline Web-build verification gap, but does not establish signed mobile builds or device acceptance.

## 6. Remaining work

1. Add exact-head UI-to-backend coverage for chat media send/receive, wallet/store flows, room lifecycle, and guest restrictions.
2. Complete real-device Android/iOS/Web acceptance separately from CI.
3. Complete non-production GCS signed-URL wire verification and TURN/WebRTC relay acceptance when the approved non-production environment is available.
4. Owner/Gemini review of the two pending governance documents and classic branch-protection details remains open; the protection-detail endpoint continues to return HTTP 403 to this connection.
5. The 5,000-persona simulation and its load tests remain behind the separate explicit owner-approval gate; none was run or modified.

## 7. Disposition

- Root cause: closed for the featured-ad result-discard defect.
- Source files changed: 2; traceability document updated: 1.
- Exact-SHA Flutter Analyze, Flutter tests, PWA contract checks, Web release build, and CodeQL: passed.
- Simulation-lab source changes: 0.
- Production deployment or live-resource mutation: none.
- Device acceptance, end-to-end journeys outside featured ads, and production readiness: not claimed.
