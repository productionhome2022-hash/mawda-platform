# Phase 1 Verification Report — Functions & Scanner (2026-12-03)

- **Branch:** main
- **MAIN_SHA (Verified Baseline):** d6a74853683ec62b801360a4de8986120f78c037
- **LAB_SHA (Verified Baseline):** 35b141ce14f11990fb8d7a206cfb170c93ab58c1

## Functions Verification
- **Test Suites:** 8 suites, 527 tests total — 526 passed, 0 failed, 1 skipped.
- **Dependency Audit:** 0 vulnerabilities reported.
- **Coverage Verified:** X-Mood identity & anti-legacy-demo-project checks, guest rolling session limits, member/owner role boundaries, media/audio/sticker rules, ledger & balance reconciliation, and SFU/TURN/TLS validation.

## Scanner Verification (Termux vs. Ubuntu/Linux CI)
- **Termux (android-arm64):** 23 of 24 scanner tests passed; `test/sharp.integration.test.js` failed solely due to missing native `android-arm64` runtime support for `sharp` in Termux.
- **Ubuntu / Linux CI:** Run `scanner-regression.yml` on `main` in GitHub Actions to validate full Linux x64 `sharp` execution without altering production, real Firebase projects, locked files, iOS signing, or 5,000-persona simulations.
