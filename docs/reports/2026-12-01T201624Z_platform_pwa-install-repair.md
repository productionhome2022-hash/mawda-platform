# X-MOOD PLATFORM — PWA Install Prompt and Icon Contract Repair

- **Report ID:** XMOOD-PLATFORM-PWA-INSTALL-REPAIR-2026-12-01-201624Z
- **Timestamp:** 2026-12-01T20:16:24Z
- **Scope:** platform
- **Status:** VERIFIED — PWA contract, Flutter analysis, Flutter tests, Web release build, and CodeQL passed on the final code revision
- **Platform repository:** productionhome2022-hash/x-mood-platform
- **Platform code SHA:** 2df5b1a406e080d257b02aa374f43387ead52b88
- **Supporting lab repository:** productionhome2022-hash/x-mood-5000-simulation-lab
- **Lab HEAD at verification:** 95f4a6220e5f47f583ac00281d482c025b7eccd3

## 1. Root cause

The PWA install prompt used inconsistent and invalidly formed class identifiers after the brand rename. Whitespace was embedded in the CSS selectors and DOM class/query identifiers, preventing reliable selector matching between the install-panel markup, its styles, and its JavaScript event wiring.

The web app manifest and browser notification service worker also referenced icon paths that did not correspond to the canonical X-MOOD icon assets. The install contract had no focused regression test to detect class-selector drift or missing icon files.

## 2. Changes committed

The repair was committed directly to the sole authorized `main` branch in the canonical platform repository. The final code revision is `2df5b1a406e080d257b02aa374f43387ead52b88`.

Files changed:

- `web/index.html`
  - Replaced invalid install-panel CSS identifiers with consistent `x-mood-install-*` selectors.
  - Corrected the install animation identifier.
  - Updated the HTML favicon path to the canonical 192px icon.
- `web/install-prompt.js`
  - Aligned the panel class, generated markup classes, query selectors, and dismissal-storage key.
- `web/manifest.json`
  - Updated the 192px and 512px icon references to existing canonical X-MOOD assets.
- `web/firebase-messaging-sw.js`
  - Updated the background notification icon path to the canonical 192px asset.
- `web/icons/x-mood-192.svg` and `web/icons/x-mood-512.svg`
  - Added canonical-name icon assets using the existing approved artwork.
- `tool/pwa_install_contract.test.cjs`
  - Added regression checks for CSS/DOM class alignment, selector wiring, animation identifiers, manifest icon paths, icon-file existence, and service-worker icon consistency.
- `.github/workflows/flutter-ci.yml`
  - Added the PWA contract test to Flutter CI and included the test file in the workflow path filter.

The historical icon files were retained. No deletion or change to signing identity, application ID, Firebase registration, or production configuration was performed.

## 3. Verification evidence

All final checks below ran against the exact final code SHA `2df5b1a406e080d257b02aa374f43387ead52b88`.

- [Flutter CI run 46735817433](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46735817433): **success**.
  - PWA install prompt and icon contract test: passed.
  - Flutter Analyze: passed.
  - Flutter unit/widget tests: passed.
  - Flutter Web release build: passed.
- [Push-on-main CodeQL run 46735815405](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46735815405): **success**.
  - JavaScript/TypeScript analysis: passed.
  - GitHub Actions analysis: passed.

## 4. Verification correction

The first PWA contract test attempt, run 46735323258 on the initial repair commit, failed because the test incorrectly required a dynamic `querySelector` call for the static content container class. The container is present in the generated markup but is not queried dynamically. The test was corrected to require query selectors only for interactive elements. The Flutter workflow path filter was also expanded to cover the contract-test file. The final run 46735817433 passed all checks.

## 5. Safety and scope

- No production deployment or release was performed.
- No production Firebase, Firestore, Storage, Cloud Functions, Google Cloud, or live member data was modified.
- No billing or paid service was enabled.
- No iOS Bundle ID, Firebase iOS registration, signing identity, key, or secret was changed.
- No 5,000-persona simulation engine or simulation-specific suite was executed.
- The lab repository received this mirrored report and index plus a byte-identical copy of the updated central traceability register. No lab application or simulation code was changed.

## 6. Remaining independent blockers

- Main-branch required-status-check enforcement remains unverified because the connected GitHub integration receives HTTP 403 from the branch-protection details endpoint. The active main-only ruleset excludes `main`; it does not prove that required checks are enforced on `main`. This requires an authorized GitHub administration view.
- Two historical 5,000-persona simulation failures remain unverified. Any new simulation run remains subject to the exact-scope prior-approval gate in the Super Owner Lock Charter.
- The broader documentation inventory, conflict reconciliation, and controlled deletion work remains open; this focused repair does not claim that the full documentation set has been reconciled.

## 7. Traceability synchronization

- The platform central traceability register was reconciled with the 2026-12-01 main-only execution authorization and committed as `c083ba9485259859e3c8373401c664b07196b34c`.
- The identical `docs/IMPLEMENTATION_TRACEABILITY.md` content was mirrored to the lab repository in commit `b9f3a0a60c6863f942fe57dd07a3b81703f3c5c0`.
- The updated register explicitly classifies earlier development-branch and no-main-commit statements as historical, not current instructions.
- The lab received documentation only; no lab application code, simulation engine, or simulation workflow was executed or modified.
