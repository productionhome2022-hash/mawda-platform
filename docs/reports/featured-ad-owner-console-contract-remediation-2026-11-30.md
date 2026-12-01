# Featured Ads Owner Console — Callable Contract Remediation
- Date: 2026-11-30
- Repository: `productionhome2022-hash/x-mood-platform`
- Authorized branch: `codex/X-MOOD PLATFORM-full-platform-implementation`
- Source-fix commit: `48ee713d60544f3bc82f0e1a54615c1767589094`
- Verification head: `4eccb2a8212abf4897b3e550b5badf40efbcb826`
- Status: `FIX_VERIFIED_ON_DEVELOPMENT_BRANCH_EXACT_HEAD`

## 1. Failure evidence and root cause

The historical failures were tied to their own source revisions:
- Validate X-MOOD PLATFORM run `46441011565` on `d2a3d42c680ca0065f4ef71eb1f3769f46983fa6`.
- Economic phase verification run `46442680343` on `4b3d327ada1f4d65daedd436d0bc9afb63f16613`.

Both failed in the Functions unit suite at `functions/test/client-callable-contract.test.js`. The test found legacy Flutter callables `getOwnerFeaturedAdFinancialEvents` and `saveFeaturedAdCampaign` in `lib/screens/owner_featured_ads_screen.dart`, while the backend no longer exposed those obsolete endpoints. The separate reward-policy assertion also targeted the retired featured-only form.

Two legacy owner screens had retained a parallel featured-ad subsystem even though the canonical backend and owner workflow had consolidated standard and featured advertising around the shared timed-ad campaign and finance APIs.

## 2. Source remediation

The development branch now:
- Routes `OwnerFeaturedAdsScreen` and `OwnerFeaturedAdsDashboardScreen` to `OwnerAdvertisingRewardsScreen`.
- Removes their independent legacy callable clients.
- Tests the canonical callables `getOwnerTimedAdCampaigns`, `setTimedAdCampaign`, `setTimedAdCampaignStatus`, and `recordFeaturedAdFinancialEvent`.
- Asserts that both legacy routes delegate to the canonical owner console.
- Removes the obsolete test expectation for the retired featured-only reward-policy form.

Relevant commits:
- `1f64dc96ea011cead67bd6a0d9e699f2e2502bec` — legacy owner screen delegation.
- `c88fffe0b5ae103be907942fe66c04646bf4b8c7` — canonical route consolidation.
- `48ee713d60544f3bc82f0e1a54615c1767589094` — callable contract regression tests.
- `4fc3b4e7d5b25fd5a8b0100ad84e18e4f876413e` — remediation evidence record.

No obsolete backend callable was restored and no second advertising subsystem was introduced.

## 3. Exact-head verification

The fix is verified on development-branch head `4eccb2a8212abf4897b3e550b5badf40efbcb826`:

- [Validate X-MOOD PLATFORM run 46455703327](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46455703327) — **success**.
- [Economic phase verification run 46455703567](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46455703567) — **success**.

The exact-head Validate run completed all five jobs successfully:
- Cloud Functions compile and unit tests.
- Server evidence, authorization and biometric reward integration.
- Flutter analysis, tests and web release build.
- Comprehensive backend emulator integration.
- Isolated ClamAV scanner gateway tests and image build.

The Functions unit log confirms:
- `featured ads use the unified owner advertising and reward engine` — passed.
- `legacy featured-ad owner routes delegate to the canonical owner console` — passed.
- 504 tests, 503 passed, 0 failed, 1 skipped.

The full emulator integration job and economic verification job also completed successfully. The historical failures remain failures of their original SHAs; they are not failures of the verified head.

## 4. Verification boundary

This closes the callable-contract regression on the authorized development branch. It does not mean the application has been merged, deployed, or accepted on a real device. No production Firebase operation, billing action, live advertising activation, or main-branch change was performed.

A separate scanner-image warning remains tracked outside this advertising defect: the CI image currently installs ClamAV 1.4.6 while FreshClam recommends 1.4.7. The scanner image job passed, but that version warning is not treated as resolved by this report.
