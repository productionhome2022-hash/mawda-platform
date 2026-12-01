> **تحديث تنفيذي — 22 نوفمبر 2026:** E522 هي القاعدة والوجهة الوحيدة للنقل والدمج. مؤشر Git المتحرك الوحيد هو `codex/X-MOOD PLATFORM-recovery-integration-2026-11-21` بوصفه امتداداً لـE522. بعد مراجعة هذا الجرد، أُنشئ سجل التنفيذ التفصيلي `E522_NON_X_BRANCH_TRANSFER_LEDGER_2026-11-22.md`، وهو المرجع الحالي لحالة كل فرع غير X. دُمجت دفعة المصدر الموجودة على فرع التطوير السابق إلى مسار E522 عبر PR #88 (merge `18289a83fb67b92f3bf9aeaa29d0f1c70cafb1bb`). هذا الجرد الأصلي كان read-only وقت كتابته؛ لا تُستخدم عباراته التاريخية التي تفترض أن فرع التطوير السابق هو الوجهة. لا تزال ثلاثة فروع كبيرة تحتاج مراجعة تفصيلية، ولا يُعد هذا السجل إغلاقاً شاملاً. X مجمد ومستثنى حتى اكتمال جميع فروع non-X، ثم يصدر تقرير سلامة الحذف قبل أي حذف.

# Recovery Integration Audit — Domain Branch Inventory (2026-11-22)

## Scope and safety
- Comparison baseline: `e522acb5a47964b529b84f49bacd9db0167a6dc5`.
- Sole mutable continuation ref for E522 descendants: `codex/X-MOOD PLATFORM-recovery-integration-2026-11-21`.
- E522 (`e522acb5a47964b529b84f49bacd9db0167a6dc5`) is the sole canonical baseline and integration destination.
- This is a read-only source inventory and decision record. No source code was ported in this pass.
- No application source code was ported in this inventory pass. No integration into the E522-descendant continuation ref was performed in this pass. No merge to the former development branch or `main`, no deployment, and no production/Firebase/billing/retention changes were performed.

## Findings

### Historical unified branches
- `codex/X-MOOD PLATFORM-phase1-unified-2026-11-19` compares as 0 ahead / 421 behind the baseline, with `e12897ad7dc5f383501d997117fb1211c67632e7` as merge base. Its integrated history is already carried by the baseline.
- `codex/X-MOOD PLATFORM-unified-test-2026-11-18` is divergent (311 ahead / 771 behind; 77 changed paths in the compare response). It is a historical source for review, not a safe whole-branch merge candidate.
- `codex/X-MOOD PLATFORM-unified-final` and `codex/X-MOOD PLATFORM-unified-release` are divergent and show only a small set of unique paths; they are not suitable as replacement baselines without file-level review.
- `codex/X-MOOD PLATFORM-unified-final-v2` and `codex/X-MOOD PLATFORM-unified-final-v3` are behind the selected baseline.

### Economy and store
- Several economy branches are divergent from the selected baseline, including `codex/economic-phase1-closeout-2026-11-18`, `codex/economic-phase-completion-2026-11-18`, `codex/economy-official-port-2026-11-18`, and `codex/X-MOOD PLATFORM-economy-selective-port-2026-11-19`.
- `codex/economy-recovery-2026-11-18` is substantially divergent (618 ahead / 771 behind; 105 changed paths). It must not be merged wholesale.
- Store hardening branches have small unique deltas (e.g. wallet/store entitlement closure and gift-concurrency regressions). These require semantic comparison against the more recent baseline and current tests before any port.
- No pricing, quota, or entitlement policy is to be inferred from branch names or historical snapshots.

### Roles, advertising, rooms and calls
- `codex/phase1-advertising-callable-auth-2026-11-20` compares as behind the baseline; no separate port is indicated by ancestry.
- The rented-room call-gate branch is divergent (6 ahead / 504 behind) and has four changed paths. Its `room-call-policy.ts` includes call participant/member revalidation helpers; the baseline version also contains these helpers, so this is not yet evidence of a missing feature.
- Group-call capacity and role-denial branches have small divergent test/source deltas. Inspect their individual commits and current baseline behavior before deciding whether anything is missing.

### Biometric
- `codex/biometric-final-owner-policy-2026-11-20` compares as behind the baseline.
- The standalone Super Owner review-state branch has a divergent delta, but `functions/src/biometric-review-state.ts` is byte-identical on that branch and the selected baseline (same blob SHA `f324e85ef69e83f8d180e31cdf5b0fdd67407bbd`). Do not port it.
- `codex/biometric-server-lifecycle-2026-11-20` is divergent (73 ahead / 421 behind; 23 changed paths). The selected baseline already contains the lifecycle, server wallet-ledger credit, duration limits and integration suite. The specialist branch is not a replacement baseline; compare its remaining tests/docs only for missing assertions.
- Previously recorded evidence for the selected baseline remains: biometric emulator integration 5 passed / 0 failed, with owner review, versioned consent, exactly-once reward and media-duration rejection covered.

### Media and messaging
- Media specialist branches are divergent with small commit deltas. Their snapshots of `functions/src/media.ts`, media integration tests and scanner tests are shorter than the selected baseline files. This indicates the branch files are older snapshots, not a safe source to overwrite the baseline with.
- `codex/X-MOOD PLATFORM-deep-audit-profile-store` compares as behind the selected baseline.
- `codex/X-MOOD PLATFORM-member-inbox-rebased` is divergent with seven changed paths; inspect individual test/index/UI deltas before any port.

## Current decision
1. Keep E522 as the sole canonical platform baseline and destination. Use the existing recovery ref only as the mutable pointer for descendants of E522.
2. Do not merge any complete divergent specialist branch.
3. Prioritize targeted verification of economy/store transaction invariants, role/callable authorization, room/call race regressions, media hold/delete/scanner behavior, and messaging deletion/index behavior.
4. Port only a demonstrably missing assertion or safe code change, with focused tests and read-back verification.
5. After all non-X integration is complete, run the permitted internal GitHub Actions checks on the exact E522-descendant candidate SHA. Defer external/device testing and 5,000-persona simulation until separately reopened by the owner.
6. Keep X frozen and untouched until every non-X branch has been reviewed and all approved transfers are integrated. Then produce a branch-by-branch X deletion-safety report; do not delete X without that report and separate owner approval.

## Evidence limitation
Compare endpoints expose branch ancestry and changed-file summaries, not the full semantic effect of every unique commit. This inventory is a triage record, not a claim that every specialist branch has been exhaustively reviewed. Local Termux/Ubuntu historical replay evidence remains incomplete as recorded in the baseline-selection report.


## Additional role, capacity and room-media comparisons

- `codex/X-MOOD PLATFORM-role-capacity-final-2026-11-19` is divergent (40 ahead / 679 behind; 16 changed paths), but its copies of `platform-role-identities.ts`, `platform-role-identities.test.js`, and `advertising-governance.ts` are smaller than the selected baseline. The selected baseline versions are therefore not to be overwritten by this older branch snapshot.
- The same role-family pattern appears in `codex/X-MOOD PLATFORM-role-capacity-after-retention-2026-11-19` and `codex/X-MOOD PLATFORM-step1-role-reconcile-2026-11-19`: divergent histories and several unique docs/tests, but no justification for whole-branch integration.
- `codex/X-MOOD PLATFORM-room-audio-duration-enforcement` is divergent (5 ahead / 1,649 behind; 12 changed paths). Its versions of `media.ts` and scanner code are smaller than the selected baseline. Its Flutter room/audio UI files should be reviewed as regression-test references, not copied over current screens without a targeted gap.
- `codex/X-MOOD PLATFORM-room-events` is a separate audit-archive concern (4 changed paths: audit archive service, exports, tests and README). It is not the room rental/call lifecycle and must be evaluated independently.
- `codex/phase1-store-gifting-catalog-version-regressions-2026-11-20` contains a one-file test-only delta in the store-gifting integration suite. Review its exact assertions against the current suite before deciding whether a test-only port is warranted.

## Revised port decision
The second pass strengthens the decision to retain the selected baseline source files. Several specialist branches contain unique commits but their checked source snapshots are older/smaller than the baseline. The remaining candidate work is primarily assertion-level gap analysis, documentation reconciliation, and checking whether any newer specialist test covers a failure mode not already exercised by the baseline.


## Test assertion gap checks completed

- The older media hold/delete branch appeared to add an audit assertion for the scanner object's exact generation. The selected baseline already asserts the same `objectGeneration === generation` condition and additionally requires exactly one matching audit event after an idempotent scanner callback replay. No test port is needed.
- The older role-capacity branch tests a fixed five-seat boundary for two roles. The selected baseline's role-capacity integration suite is broader: it covers multiple specialist roles, owner-controlled capacity changes and concurrency/oversubscription behavior. The historical branch test is not a missing regression.
- The older store-gift concurrency and rented-room call-gate test files contain no nonblank source lines absent from the selected baseline test files in the comparison performed. No test port is indicated by those files.
- The current media implementation writes the scanner verdict's exact object generation into the audit event, matching the baseline integration assertion.

## Outcome of this pass
No code or test changes were justified by the inspected specialist branches. This is an intentional result: the selected baseline already contains the stronger or equivalent behavior, and importing older snapshots would reduce coverage or risk regressions. Continue with the remaining domains and final candidate validation rather than forcing a merge for its own sake.
