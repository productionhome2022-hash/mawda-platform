# Mawdda Platform 2026 — P02 Callable Entrypoint Recovery Report

- **Date:** 2026-11-30
- **Primary repository:** `productionhome2022-hash/mawda-platform`
- **Authorized branch:** `codex/mawda-full-platform-implementation`
- **Baseline head before recovery:** `29a931cfd89868ee4adfd3ee829d99bee98db31c`
- **Recovery commits:** `902251673581ff42596472087d68a2984fa4f7a2`, `a7f2b38b484bf24e8d6740228a354bfca357e8b1`
- **Status:** Source recovery committed; full validation remains **NOT VERIFIED**.

## 1. Root-cause evidence

The current Functions entrypoint had been reduced from a 14,212-line implementation to a short export-only file. The destructive reduction is present in commit `cbf05c8d0e5453a0887ce72044eef30765abc74a`; comparison against the last inspected full entrypoint snapshot showed approximately 14,123 deleted lines.

The resulting missing callable surface matched the observed emulator failures:

- `Validate Mawda`, run `46401943741`: media integration failures included unavailable `createMemberStory`, `listMemberStories`, `getDirectMessages`, `placeMediaLegalHold`, and `getRoomMessages`.
- `Mawdda economy regression`, run `46398087321`: the Functions build and unit suite succeeded, while the wallet/store emulator job failed because callable exports such as `transferCoins` and store/wallet operations were undefined.
- `Economic phase verification`, run `46401943743`: Functions build and unit tests succeeded; the call-signaling emulator failed because Firebase Admin's default app was not initialized before the test imported the handler. A test initialization change exists in commit `29a931cfd89868ee4adfd3ee829d99bee98db31c`.

These are distinct integration failures; they must not be collapsed into a generic CI configuration problem.

## 2. Changes committed

### Commit `902251673581ff42596472087d68a2984fa4f7a2`

- Recovered the full callable implementation from the last inspected complete entrypoint snapshot.
- Reconciled the entrypoint with the current biometric, media, guest-session, retention, and shared-guard exports.
- Removed duplicate export blocks and the superseded inline biometric-cycle implementation.
- Confirmed by static symbol inspection that 251 exported symbols are present without duplicate export names, and that the 14 targeted wallet, store, messaging, room, story, media-hold, and Media Saver callable names are present.

### Commit `a7f2b38b484bf24e8d6740228a354bfca357e8b1`

- Added a compatibility adapter so the legacy entrypoint's UID-string call sites delegate to the shared authentication guard's auth-object contract.
- Static inspection found 107 call sites passing `request.auth?.uid`; the adapter preserves that contract while using the shared guard.

## 3. Validation status

The static checks above are source inspections only. They are **not** a TypeScript build, unit-test result, emulator acceptance, or deployment proof.

Post-change combined GitHub commit status returned no status checks for the recovery commits through the available GitHub interface. Therefore the following remain **NOT VERIFIED** on the recovery SHA:

1. Cloud Functions TypeScript build and complete unit suite.
2. Media callable authorization/audit integration.
3. Wallet/store atomicity and idempotency integration.
4. Call-signaling Firestore Emulator integration.
5. The remaining P02-A/B/C/D and F01–F33 cross-feature acceptance matrix.

The historical failures above remain historical evidence until the same tests are rerun against the recovery SHA. No test has been marked successful by this report.

## 4. Governance boundaries

- No merge to `main`.
- No deployment or production Firebase mutation.
- No Blaze/billing activation.
- No production data deletion or retention-policy activation.
- No iOS identity or Firebase registration changes.
- No 5,000-persona simulation, simulation-lab code, tests, or workflows were run or modified.
- Issue `#99` was closed as `not_planned` because it was an obsolete tracking record; closing it is not evidence that the underlying failures passed validation.

## 5. Remaining engineering work

1. Complete dependency and policy review of the recovered callable implementation against current domain modules and F01–F33 dossiers; do not treat historical source restoration alone as acceptance.
2. Run the permitted isolated build, unit, and emulator checks against one exact recovery SHA when an authorized execution path is available.
3. Fix any compile, contract, authorization, transaction, retention, or integration regressions revealed by those checks.
4. Update the feature matrix and acceptance evidence only from verified results.
5. Keep the phase open until the required end-to-end feature links and acceptance gates are evidenced.

## 6. Workflow failure review and CI dependency correction — 2026-11-30

### Historical job evidence reviewed

The three failed jobs were read from their GitHub Actions logs, not inferred from notification titles:

- Run `46401943741`, media integration job `141790671816`: 39 tests, 34 passed, 5 failed. All five failures were `Cannot read properties of undefined (reading 'run')` on callable handlers used by story publication, retention, legal-hold race, and room-message authorization tests. The parent Functions build/unit job succeeded; later focused integration steps and dependent jobs were skipped after this first failing step.
- Run `46398087321`, wallet/store emulator job `141777141387`: 14 tests, 0 passed, 14 failed. Each failed at the same missing-callable surface with the same undefined `.run` access. Its parent Functions build/unit job succeeded.
- Run `46401943743`, call-signaling job `141790483227`: the test process failed during module initialization because Firestore was requested before a default Firebase Admin app existed. The current test file now initializes Admin before importing/using Firestore; that change is present in commit `29a931cfd89868ee4adfd3ee829d99bee98db31c`.

These run IDs are historical and predate the entrypoint recovery commits. They are not proof that the recovered source still fails.

### Current source-level reconciliation

On the current canonical branch, static source inspection confirms the entrypoint is again approximately 14,237 lines and exposes the previously missing callable names, including story, direct/room message, legal-hold, wallet, store, owner reconciliation, and owner live-stream handlers. The current call-signaling test initializes Firebase Admin before Firestore access. All `npm run` script names referenced by the current `validate.yml` were found in `functions/package.json`.

These are source and workflow inspections only; no build, emulator test, or successful post-fix CI run is claimed.

### Workflow dependency defect and correction

In `.github/workflows/validate.yml`, the Flutter job previously depended on `server-focused-integration`. That made an unrelated media integration failure skip Flutter analysis/tests/web build, while the emulator job then skipped because it depended on Flutter. This hid independent validation evidence and amplified one failure into several skipped jobs.

Commit `f566eb1d5d8210260684f8a969e43eaea12a7eb7` makes the minimum CI graph correction on the canonical branch:

1. Flutter now depends on the Functions build/unit job, not on the independent server-focused integration job.
2. The eight server-focused integration test steps now continue after an earlier test failure, provided dependency installation succeeded, so one failing suite does not suppress the remaining diagnostic suites.
3. The comprehensive emulator job still depends on successful Functions and Flutter prerequisites; scanner validation remains gated behind the emulator matrix.

### Verification and remaining state

- Confirmed only one repository branch remains: `codex/mawda-full-platform-implementation`.
- Confirmed the edited workflow has the expected dependency declarations and all eight server test steps have the continue-after-failure guard.
- The available GitHub connector exposes historical run jobs/logs and PR-triggered runs, but not a list of current push-triggered runs or a workflow-dispatch action. Therefore a fresh run on `f566eb1d5d8210260684f8a969e43eaea12a7eb7` could not be inspected from this session.
- YAML/Actions execution, the recovery build, the media/wallet/call emulators, Flutter, and scanner jobs remain **NOT VERIFIED** on the new SHA.
- No old failed run was rerun against its historical commit; doing so would not validate the recovered code.
- No production, Firebase production, billing, iOS identity, or 5,000-persona lab operation was performed.
