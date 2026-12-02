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
- The latest recorded Functions dependency audit found 0 critical, 0 high, and 20 moderate advisories. The Functions dependency manifests were not changed in the reviewed post-f14f587 range, but a fresh audit on bbf90243 was not run.

## Outstanding verification gates

1. Run Flutter analyze, Flutter tests, and Web release build on the exact current main SHA.
2. Run Functions compilation, unit tests, and all non-production Firestore/Storage emulator integration and rules suites on the exact current main SHA.
3. Run scanner npm ci, dependency audit, media/security tests, and container build on the exact current main SHA.
4. Reconcile the 20 moderate Functions dependency advisories through compatibility-led remediation; do not force major dependency changes.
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
