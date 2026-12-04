# Current Main Audit and Verification Status

- Branch: main
- Latest reviewed source-code baseline before this report-only update: bbf90243b00680e13c2c6ee7c3f04813a313f934
- Screenshot-referenced report commit: 751eface052f5f7b314f9d89524c468b2c9b631b
- Review type: read-only source, commit, workflow, and test-evidence audit; this report update changes documentation only.
- Guardrails: no production or live Firebase changes, no billing, no signing changes, no destructive retention actions, and no 5,000-persona simulation.

## Current verification status

The latest successful source-validation evidence found in the repository is on code SHA f14f58757dde30ae024451f517a125f88d965488:
- Platform Flutter CI run 46893595538 completed successfully.
- Platform CodeQL run 46893594936 completed successfully.
- These results do not validate later source changes.

The platform advanced from f14f587 to the screenshot-referenced commit 751eface through 22 commits, including source, test, workflow, and scanner changes. It then advanced another 7 commits to bbf90243. The latter 7 commits changed:
- functions/test/client-callable-contract.test.js
- lib/policies/media_upload_policy.dart
- lib/screens/owner_advertising_rewards_screen.dart
- lib/services/member_media_upload_service.dart
- test/policies/media_upload_policy_test.dart

No workflow run or status check for bbf90243 was returned by the connected GitHub interface. Therefore the current source revision is not verified by an exact-head CI result. The new tests in the changed files have not been proven to pass on this revision.

The active Flutter CI, domain-regression, and scanner-regression YAML files include push path filters matching the changed `lib/`, `test/`, `functions/`, and `scanner/` areas. Because no run was found for the reviewed source head, the reason those expected checks are absent is unresolved and is tracked as a CI trigger/execution gap; it must not be treated as a passing or harmless skipped check.

The Flutter CI, domain-regression, and scanner-regression workflow files declare workflow_dispatch. The connected GitHub action interface available for this review does not expose a workflow-dispatch operation. No workflow was dispatched or old-SHA run rerun.

## Callable and UI traceability corrections

- The source exports sendChatMediaAttachment as a backward-compatibility alias to sendChatImageAttachment.
- The source exports getChatMediaAttachmentUrl as a backward-compatibility alias to getChatImageAttachmentUrl.
- No getChatAttachmentUrl symbol was found in the current platform source. The previous LATEST_AUDIT_MAIN reference to getChatAttachmentUrl at index.ts:1425 was incorrect and is withdrawn.
- The previous media.ts line reference was also inaccurate; this report intentionally identifies symbols and source files rather than preserving unstable line numbers.
- The source matrix maps 53 Flutter screens and 162 literal callable references, with zero missing names in index.ts. This is static name/parity evidence only; it does not prove every button, authorization path, backend write, or result state works at runtime.
- FeaturedAdPlayerScreen._completeAndExit directly calls completeFeaturedAdViewingSession. The earlier finding that the Flutter screen had no completion caller is stale. Backend settlement integration tests cover atomic reward settlement and replay behavior; full device-level playback and UI-to-wallet acceptance remain separate evidence requirements.

## Scanner and dependency status

- scanner/package-lock.json is now committed.
- scanner/Dockerfile and scanner-regression.yml use npm ci against the committed lockfile.
- scanner/test/dependency-lock.test.js checks manifest/lockfile consistency and the Docker npm ci contract.
- This is a source-level correction to the previously reported missing-lockfile reproducibility defect. A successful scanner run on the current platform revision has not been verified.
- The earlier 20-moderate Functions advisory count is historical and is superseded by the exact-head Dependency Security Audit run 46957136884 on `77639f45f06f0022fb591b8c3a26dde186c6ded6`; that run passed with zero critical, high, moderate, low, and total advisories.

## Outstanding verification gates

1. Run Flutter analyze, Flutter tests, and Web release build on the exact current main SHA.
2. Run Functions compilation, unit tests, and all non-production Firestore/Storage emulator integration and rules suites on the exact current main SHA.
3. Run scanner npm ci, dependency audit, media/security tests, and container build on the exact current main SHA.
4. Dependency advisory gate: satisfied on `77639f45f06f0022fb591b8c3a26dde186c6ded6` (run 46957136884, zero advisories); continue monitoring only when dependency manifests or lockfiles change.
5. Add or complete Flutter UI-to-backend integration coverage for screen actions, loading/error/success states, featured-ad playback completion, and media send/receive.
6. Preserve separate acceptance for real-device behavior, real GCS signed-URL checks, and any 5,000-persona simulation. No such simulation was run in this audit.

No production mutation, live Firebase operation, deployment, billing action, signing change, destructive data operation, or 5,000-persona simulation occurred.


## Current verification correction — 2026-12-02T180200Z

This section supersedes the earlier statement above that no workflow run or status check was returned for `bbf90243`. Current GitHub evidence confirms:
- [Domain regression run 46934094643](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46934094643) passed on `bbf90243b00680e13c2c6ee7c3f04813a313f934`.
- [Economy regression run 46934094638](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46934094638) passed on the same source SHA.
- [Flutter CI run 46934069590](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46934069590) passed on `550b08e9b5cd0ad368411eec67d73dd460d3da1d`; later platform source changes did not modify Flutter application files.
- [Scanner regression run 46917618411](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46917618411) passed on `e4109d41ddcfdfaa3b3737e786c09869e925c16b`; scanner files are unchanged through the current source baseline.
- [Current-HEAD CodeQL run 46934492004](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46934492004) passed both analysis jobs on `98a23c4801cf5fc98f9de3249cf9098696c50c5b`.

The earlier exact-head CI gap is superseded by these later successful records. The canonical full cross-repository reconciliation is [2026-12-02T180200Z report](reports/2026-12-02T180200Z_cross-repo_actions_gmail-source-reconciliation.md).


## Current verification correction — 2026-12-02T195600Z

This section supersedes the prior dependency-advisory count and records the exact-head lockfile verification.

- Reviewed platform source/test SHA: `77639f45f06f0022fb591b8c3a26dde186c6ded6`.
- Commit `77639f45f06f0022fb591b8c3a26dde186c6ded6` changed only `functions/package-lock.json`. It removed four unreferenced package entries: `@isaacs/fs-minipass`, `chownr`, `minizlib`, and `tar/node_modules/yallist`. No dependency manifest, package version, or referenced package was changed. The lockfile package map decreased from 735 to 731 entries.
- [Dependency Security Audit run 46957136884](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46957136884) passed on the exact SHA. `npm ci`, dependency compatibility checks, `npm audit`, zero-advisory enforcement, and the non-breaking remediation preview all succeeded. The audit artifact reports critical 0, high 0, moderate 0, low 0, total 0 (artifact 15646002965).
- [Read-only dependency candidate run 46957136927](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46957136927) passed on the same SHA. Its generated candidate changed zero package entries; the candidate audit also reported zero advisories. The Functions unit suite reported 526 passed, 0 failed, 1 skipped; wallet/store 14/14, call-signaling 8/8, retention 10/10, featured-ad finance 2/2, reward policy 1/1, and store-gifting 1/1 passed (artifact 15646599259).
- [Economy regression run 46957136920](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46957136920) completed successfully on the same SHA.
- [Domain regression run 46957137127](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46957137127) was still in progress at this status update. Its Flutter Analyze and widget/unit-test job passed; backend unit tests and emulator export/restore passed; remaining emulator integration steps had not all completed. Do not treat the domain workflow as closed until its final conclusion is successful.
- The current scanner tree contains a committed `scanner/package-lock.json`; `scanner/Dockerfile` and `scanner-regression.yml` use `npm ci`. The earlier scanner lockfile reproducibility finding is closed in the current tree; the last scanner regression passed on the previously reviewed scanner source SHA and no scanner files changed afterward.
- Non-fatal environment/runtime warnings remain visible (Node deprecation warnings, module-type warnings, and Firebase emulator metadata lookup warnings). They were not suppressed and did not fail the completed runs.

No deployment, production mutation, live Firebase/Firestore/Storage/Cloud Functions operation, billing change, financial transaction, signing change, secret change, destructive retention action, or 5,000-persona simulation was performed.


## Final post-commit regression completion — 2026-12-02T195800Z

The two regression workflows that were still running at the preceding status update have now completed successfully on the exact lockfile-repair SHA `77639f45f06f0022fb591b8c3a26dde186c6ded6`:

- [Domain regression run 46957137127](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46957137127): success. Backend unit and emulator integration log totals: 625 tests, 624 passed, 0 failed, 1 skipped. The separate Flutter job passed Analyze and widget/unit tests. Firestore/Storage emulator export/restore, media upload/import, direct-message deletion, legal hold, profile media, privacy acknowledgement, room events, owner grants, specialized role capacity, store gifting, call lifecycle, and timed advertising/reward-ledger suites completed successfully.
- [Economy regression run 46957136920](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46957136920): success. The inspected emulator job log reports 34 tests passed and 0 failed across wallet/store, featured-ad finance/reward policy/settlement, room rental, email verification rewards, owner audit export, and Firestore/Storage rules.

The earlier non-fatal emulator metadata lookup and expected negative-path permission/error logs remain visible; no test failure was recorded. These results close the exact-SHA domain and economy regression checks for the lockfile-only repair. They do not constitute a Web release build, physical-device acceptance, production readiness, or a 5,000-persona simulation.


## Featured-ad reward result propagation — 2026-12-02T201643Z

- Source commit: `0c4262509a16a6001e51f13446571e4eb3268f50` on `main`.
- Root cause: `FeaturedAdPlayerScreen` returned the server settlement map, but the parent awaited `Navigator.push<void>` and discarded it. The parent now consumes `rewarded`/`amountCoins` from the server and presents the result; no client-side reward calculation or wallet write was added.
- Tests: [Flutter CI 46961183767](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46961183767) passed Flutter Analyze, all 40 Flutter tests (including the two new featured-ad result tests), PWA contract checks, and `flutter build web --release` (`Built build/web`). [CodeQL 46961182901](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46961182901) passed both analysis jobs.
- The traceability findings now mark this result-discard defect closed; chat media, wallet/store, room lifecycle, guest restrictions, real-device acceptance, GCS, and TURN/WebRTC remain open gates.
- The paired report is mirrored and indexed in both repositories: `docs/reports/2026-12-02T201643Z_platform_ui-integration_featured-ad-reward-result.md`.
