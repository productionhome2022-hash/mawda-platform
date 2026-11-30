# Featured Ads Owner Console — Callable Contract Remediation
- Date: 2026-11-30
- Authorized branch: `codex/mawda-full-platform-implementation`
- Source-fix commit: `48ee713d60544f3bc82f0e1a54615c1767589094`
- Status: `FIX_COMMITTED_AWAITING_EXACT_HEAD_CI`

## 1. Failure evidence reviewed

GitHub Actions notifications and job logs were inspected for the recent economic/validation failures, including:
- Validate Mawda run `46448459055`
- Economic phase verification run `46448458940`
- Earlier Validate Mawda run `46441011565`

The failing Node unit contract was `functions/test/client-callable-contract.test.js`. It scanned every literal Flutter `httpsCallable` and found legacy owner featured-ad calls that were not part of the canonical exported API. The separate owner featured-ad reward-policy test also asserted a form/payload that no longer represented the canonical owner advertising workflow.

## 2. Root cause

Two legacy Flutter owner screens retained a parallel featured-ad implementation:
- `lib/screens/owner_featured_ads_screen.dart`
- `lib/screens/owner_featured_ads_dashboard_screen.dart`

Those screens directly called legacy campaign, reward-policy, and financial-history endpoints. The current backend and owner workflow have already consolidated standard and featured advertising around the shared timed-ad campaign and finance APIs. Reintroducing the legacy callable surface would create a second advertising subsystem and contradict the documented unification decision.

This was a stale UI/API contract and test-target defect, not a missing backend feature to be restored.

## 3. Changes committed on the development branch

- Replaced `OwnerFeaturedAdsScreen` with a compatibility route delegating to `OwnerAdvertisingRewardsScreen`.
- Replaced `OwnerFeaturedAdsDashboardScreen` with the same compatibility delegation.
- Reworked the callable contract regression test to verify that the canonical owner console uses:
  - `getOwnerTimedAdCampaigns`
  - `setTimedAdCampaign`
  - `setTimedAdCampaignStatus`
  - `recordFeaturedAdFinancialEvent`
- Added a regression assertion that both legacy route widgets delegate to the canonical owner console and do not maintain independent `httpsCallable` clients.
- Removed the obsolete test expectation that the old featured-only reward policy form and payload remain active.

No backend callable was added, removed, or reintroduced by this remediation.

## 4. Verification state

Static post-commit inspection confirms:
- Both legacy screen files now contain only compatibility wrappers.
- The canonical screen contains the expected unified campaign/status/finance callables.
- The revised test file contains the canonical API and wrapper assertions.
- The latest source/test commit is `48ee713d60544f3bc82f0e1a54615c1767589094`.

The available combined-status query returned no status entries for that commit, and the available GitHub run-list connector does not expose push-triggered run listings. Therefore the post-fix Functions build, unit test, Flutter analysis/test, economic emulator, and full Validate Mawda results are **NOT VERIFIED** yet. The historical failures remain evidence about their original SHAs only; they are not evidence that this new commit failed or passed.

## 5. Safety boundaries

- Development branch only.
- No merge to `main`, deployment, production Firebase mutation, billing activation, or live advertising campaign activation.
- No production data changes.
- No 5,000-persona simulation or simulation-lab changes.

## 6. Acceptance required to close this defect

A fresh exact-head run must pass:
1. `every literal Flutter callable resolves to a Cloud Functions entrypoint`.
2. `featured ads use the unified owner advertising and reward engine`.
3. `legacy featured-ad owner routes delegate to the canonical owner console`.
4. Functions build and full unit suite.
5. Economic emulator regression and the relevant Validate Mawda jobs.

Until those results are available on one SHA containing this remediation, this defect remains `FIX_COMMITTED_AWAITING_EXACT_HEAD_CI`, not closed.
