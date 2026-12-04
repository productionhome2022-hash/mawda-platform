# Cross-Repository Current-HEAD Validation and Lab Workflow Notice Repair

- Report ID: XMOOD-CROSS-REPO-VALIDATION-2026-12-02T110309Z
- UTC timestamp: 2026-12-02T11:03:09Z
- Scope: cross-repo
- Status: PARTIALLY_VERIFIED — all observed platform current-HEAD workflows passed; lab source/test coverage is current by commit comparison; a lab-specific dependency audit is intentionally retired and therefore not freshly executed; branch-protection visibility and two damaged governance documents remain unresolved.
- Platform repository: productionhome2022-hash/x-mood-platform
- Platform branch / pre-report HEAD: main / ad971a16625ec51ba120dc7bd06b38349c2b8f26
- Lab repository: productionhome2022-hash/x-mood-5000-simulation-lab
- Lab branch / pre-report HEAD: main / 09dd76061dafe01a5bdea20e34bc60d9d301c2ff

## Executive result

A material validation pass was completed and a factual inconsistency in two retired lab workflow notices was corrected directly on the authorized main branch. No product source, dependency version, Firebase resource, production resource, signing identity, or simulation engine was changed.

- The latest 50 GitHub notification threads returned by Gmail were reviewed: 32 platform and 18 lab. All 50 were failure notifications and were reconciled to exact repository commit prefixes and corresponding Actions workflow-run records. Gmail estimated 62 matching threads; only the latest 50 requested/returned were reviewed.
- The latest 50 Actions runs in each repository were reviewed (100 run summaries): platform 28 successes, 22 cancellations, 0 failures; lab 16 successes, 15 failures, 19 cancellations.
- All 15 failures in the lab's latest-50 Actions window were inspected at job/step/log level. They are on earlier main SHAs and are superseded by later successful runs. The platform's current-HEAD validation runs all completed successfully.
- No 5,000-persona simulation, simulation-specific test suite, or load test was run. No workflow was manually dispatched by this audit. The six platform current-HEAD runs listed below were already present in Actions when first observed and completed during the inspection.

## Current platform HEAD validation

All six observed runs target platform SHA \`ad971a16625ec51ba120dc7bd06b38349c2b8f26\` on \`main\` and completed successfully:

- [Domain regression — run 46865615904](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46865615904): both jobs succeeded. The backend/emulator job recorded 623 tests, 622 passed, 1 skipped, 0 failed. It covered backend unit tests, retention, media upload/import, direct-message deletion, media legal hold, member-profile media, privacy acknowledgement, room reservations, owner entitlement grants, role capacity, store gifting, calls, and timed-ad/reward ledger cases.
- [Flutter CI — run 46865609280](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46865609280): Dart analysis reported “No issues found”; 34 Flutter tests passed; the Web release build step succeeded. This is a CI build, not device acceptance, signing, deployment, or production approval.
- [Dependency Security Audit — run 46865598260](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46865598260): the zero-advisory gate passed; npm audit and the non-breaking remediation preview both exited 0. Audit and preview artifacts were uploaded.
- [Functions Dependency Override Candidate — run 46865592238](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46865592238): 560 tests, 559 passed, 1 skipped, 0 failed. The candidate audit summary reported critical/high/moderate/low/total = 0/0/0/0/0, with root \`@grpc/grpc-js\` 1.14.7 and \`tar\` 8.0.2. The workflow used isolated local emulator checks and did not mutate the repository.
- [Flutter lockfile validation — run 46865621829](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46865621829): passed and uploaded the validated lockfile artifact.
- [Retired Flutter lockfile writer guard — run 46865627682](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46865627682): read-only retirement guard passed.

The prior platform failures were also reconciled against their exact runs. Examples:
- [Domain regression failure 46828198591](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46828198591), SHA 3b296af: backend unit step 6 exposed stale member-label expectations (\`X-MOOD PLATFORM Member\` expected versus \`X-Mood-Platform Member\` actual) and stale media-plane contract assertions. Later current-HEAD domain regression passed.
- [Dependency candidate failure 46828198415](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46828198415), SHA 3b296af: unit and store-gifting steps failed, including \`Cannot read properties of undefined (reading 'type')\`. The current-HEAD candidate workflow passed.
- [Flutter CI failure 46826841454](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46826841454), SHA c97fc6c: 31 tests passed and 3 failed because test finders expected older Arabic display strings. Current-HEAD Flutter CI passed with 34 tests.
- [Dependency audit failure 46685571425](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46685571425), SHA 0ddded0: the compatibility-check step failed against the then-current audit workflow shape. Current-HEAD audit and candidate gates passed with zero advisories.
- [Economy regression failure 46595044052](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46595044052), SHA 2721374: Firestore/Storage rules emulator runtime returned HTTP 500/UNKNOWN and Storage retry-limit errors. Later economy and current-HEAD domain/candidate emulator coverage passed.

## Lab validation and freshness of evidence

The lab pre-report HEAD is \`09dd76061dafe01a5bdea20e34bc60d9d301c2ff\`. No new app-source or test changes were made after the latest successful lab source/test validation:

- [Lab Flutter Safe Regression — run 46830974556](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46830974556), source/test SHA \`df924951e592ec42a78ea63db538f79a35798fa6\`: pinned Flutter SDK setup and committed-lockfile dependency install succeeded; DOM/CSS contract checks passed; Dart analysis reported no issues; 34 unit/widget tests passed.
- [Lab media and emulator regression — run 46830950627](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46830950627), SHA \`a5100daa0325409592680d8a8d3142f2a5dfff86\`: all focused suites passed — media/privacy contract 23/23, media upload/import 39/39, retention 10/10, direct-message deletion 14/14, legal hold 2/2, member-profile media 6/6, privacy acknowledgement 2/2.
- Commit comparison from \`df924951e592ec42a78ea63db538f79a35798fa6\` to the lab pre-report HEAD contains only documentation/report/index and the two workflow-notice files corrected in this report; it contains no app source or test changes.
- Commit comparison from \`a5100daa0325409592680d8a8d3142f2a5dfff86\` to the pre-report HEAD additionally includes the two Flutter widget-test files that were validated by the later successful \`df924951\` run. The Functions/media source and emulator test contracts were unchanged after the successful media/emulator run.

The 15 failed runs in the latest lab Actions window were all inspected:
- Flutter step 7 failures included stale iOS/desktop-install label assertions (31 passed, 3 failed); later widget-test updates were validated by run 46830974556.
- Flutter DOM/CSS step 5 failures included invalid regular-expression flags, a class-token parser treating a JavaScript selector expression as a class token, and a missing CSS selector for \`.PLATFORM-install-close\`. The corrected contract checks passed in run 46830974556.
- One Flutter Android download-policy assertion failure was followed by the path-policy/test corrections and the successful safe regression.
- Media/emulator step 7 failures included privacy-policy digest mismatches, legacy media-plane configuration compatibility assertions, an invalid emulator project-ID expectation, and a JavaScript temporal-dead-zone error (\`Cannot access 'candidate' before initialization\`). The later privacy/media-contract corrections were verified by run 46830950627.

Additional older lab failures from the Gmail window were checked:
- [Dependency audit failure 46741485959](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46741485959), SHA 215331f: the uploaded npm audit artifact (artifact ID 15537317733) reported one critical advisory for \`websocket-driver <=0.8.0\`. The subsequent [dependency baseline repair commit 2faaaf46](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/commit/2faaaf46fd22fd003a60e0b06f27af77b499a7c9) upgraded the patched dependency tree. The current lab lockfile resolves \`websocket-driver\` 0.8.3, outside the reported affected range. The current lab lockfile has not received a fresh independent npm audit because the duplicate lab audit workflow is intentionally retired.
- [Dependency candidate failure 46726902103](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46726902103), SHA 4e3728e: the unit suite had one privacy acknowledgement digest assertion failure (expected 3af7c…; actual cc15a…). The subsequent privacy-digest alignment was validated by later successful media/emulator checks.
- [Economy regression failure 46637187565](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46637187565), SHA b63124c: Functions compilation failed because the intentionally incomplete mirrored lab source did not contain \`./X-MOOD PLATFORM-media-plane\`. The current lab economy workflow is a read-only retirement guard because the lab is supporting verification infrastructure, not a second product source.
- [Flutter lockfile validation failure 46632110496](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46632110496), SHA 39c947a: Flutter analysis failed on an invalid constant in the old downloads widget test. The later safe Flutter run passed lockfile installation, analysis, DOM/CSS checks, and all 34 tests.

## Root-cause repair performed on the lab

Two current retired workflow notices incorrectly stated that the lab Functions package manifests and lockfile were byte-identical to the canonical platform files. Direct comparison disproved that claim:

- Lab \`functions/package.json\` blob SHA: \`fe8f6f60ee499442503df6af5bb85315d8239533\`; platform blob SHA: \`b020ec41bee93cdba8c81a5cb64589c1d7f4fe8e\`. The only top-level manifest difference is the \`overrides\` map: the platform includes \`tar: 8.0.2\`, while the lab does not.
- Lab \`functions/package-lock.json\` blob SHA: \`74e3030711f40a0836179259a780ec858fb4e68c\`; platform blob SHA: \`65ebdc3674928e773a74333c9bd90c450ad24421\`. Across 735 package entries, the only differing package entry is \`node_modules/tar\`: lab 7.5.24 versus platform 8.0.2; the other 734 entries are identical.
- The lab's \`tar\` 7.5.24 is above the fixed 7.5.21 threshold and an advisory aggregator reported no known advisories for that release as of 2026-12-01 ([reference](https://npmscan.io/package/npm/tar%407.5)). This is supporting advisory context, not a substitute for a full current lab npm audit.

The smallest safe correction was to change only the misleading echo text, preserving the retirement decision, workflow triggers, and permissions:
- [Commit 45299eb3](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/commit/45299eb3c7b6408c70faa696c741fb3a0fd2296f): the retired dependency-audit notice now states that the lab manifests are distinct and that the canonical platform audit does not validate the lab lockfile.
- [Commit 09dd7606](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/commit/09dd76061dafe01a5bdea20e34bc60d9d301c2ff): the retired dependency-candidate notice now accurately describes the lab's separate supporting manifest/lockfile.

Both workflows remain \`workflow_dispatch\`-only, \`contents: read\`, and read-only retirement guards. No audit/candidate workflow was re-enabled, no dependency version was changed, and no workflow was run as a consequence of these text-only edits. A separate current lab npm audit remains unexecuted; do not infer that the platform's zero-advisory result automatically audits the distinct lab lockfile.

## Governance, reporting, and remaining gates

- Both repositories have only \`main\`; each branch object reports \`protected=true\`. The active \`X-MOOD-MAIN-ONLY\` rulesets exclude \`refs/heads/main\` and apply creation/update/deletion restrictions to other refs. Direct branch-protection detail reads still return HTTP 403 (\`Resource not accessible by integration\`), so required-status-check enforcement on \`main\` remains unverified.
- Open PRs: 0 in each repository. Open Issues: 0 in each repository.
- The main-only authorization (SHA \`9267933facc208068b129e586ec25003d96b3fd9\`), Super Owner Lock (SHA \`36257be6923e0d35553fe8e0719860d711062ad1\`), and dual-reporting policy (SHA \`604fbe164caaf366fcd39bdb5d1d9bb6f71ed68a\`) are byte-identical across both repositories.
- \`docs/governance/VISION_AND_PLATFORM_GUIDE.md\` and \`docs/governance/MAWDDA_UNIFIED_PLATFORM_INTEGRATION_AND_PILOT_GOVERNING_DIRECTIVE_2026-11-30.md\` still contain incomplete/corrupted content. No translation or restoration was invented. The prior owner decision remains required: approve a faithful English rendering that preserves historical source, or confirm the damaged documents are superseded historical references.
- The lab-specific dependency audit remains intentionally retired. The current lockfile comparison and historical fix evidence are reassuring, but a fresh independent lab audit was not performed. Any decision to re-enable a lab-specific audit should preserve the lab's supporting-repository role and remain read-only.
- No APK signing, iOS signing, real-device acceptance, production readiness, deployment, or release approval is established by these CI results.

## Work not performed

- No 5,000-persona engine or simulation-specific suite was executed or re-run.
- No load/performance test was executed.
- No live Firebase, Firestore, Storage, Cloud Functions, Google Cloud, production data, billing, paid service, or production deployment was touched.
- No secrets, credentials, signing keys, application identities, retention policies, or destructive data/resource operations were changed.

## Final counts

- New root-cause corrections: 1 documentation/CI-notice correction, touching 2 lab workflow files in 2 commits.
- Historical failure notifications reconciled: 50/50 (32 platform, 18 lab).
- Latest Actions runs reviewed: 50 platform + 50 lab = 100.
- Failures in latest-50 Actions windows: platform 0; lab 15, all historical and superseded by later success.
- Failures observed on current platform HEAD: 0.
- Lab current source/test coverage: successful on the latest source/test SHAs; current HEAD differs only by docs/report/index and the two workflow-notice edits.
- Outstanding: branch-protection detail 403; owner decision on damaged governance documents; no fresh independent npm audit on the intentionally retired lab dependency workflow; exact-scope approval remains mandatory before any future 5,000-persona simulation.
