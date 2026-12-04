# X-MOOD Flutter CI lockfile enforcement repair

- Report ID: XMOOD-CROSS-REPO-FLUTTER-LOCKFILE-ENFORCEMENT-2026-12-04T160900Z
- UTC timestamp: 2026-12-04 16:09:00 UTC
- Scope: cross-repo
- Status: PLATFORM_REPAIR_VERIFIED; LAB_HEAD_REVIEWED_NO_EXECUTION
- Authorized branch: main in both repositories
- Platform HEAD after repair: 8e8a13efe7019739071a075f1e8945c8d0bbfdcd
- Lab HEAD at review: cc79903cd07b193f55fc5a62ea41e2cf97ffaf68
- Affected commit: platform 8e8a13efe7019739071a075f1e8945c8d0bbfdcd

## Objective and root cause

The platform Flutter CI dependency-install step used:
`flutter pub get --enforce-lockfile || flutter pub get`.

The fallback silently retried dependency resolution without enforcing the committed lockfile whenever the strict command failed. This weakened reproducibility and could allow CI to pass against a dependency graph not represented by the committed lockfile. The root cause was an unsafe fallback in the workflow command, not a demonstrated package vulnerability.

## Repair

- Repository: productionhome2022-hash/x-mood-platform
- Branch: main
- File: `.github/workflows/flutter-ci.yml`
- Change: removed the unconstrained fallback; the step now runs only `flutter pub get --enforce-lockfile`.
- Commit: https://github.com/productionhome2022-hash/x-mood-platform/commit/8e8a13efe7019739071a075f1e8945c8d0bbfdcd

No source, application behavior, Firebase configuration, production resource, signing identity, secret, or billing setting was changed.

## Verification

The push-triggered Flutter CI run for the exact affected commit completed successfully:

- Run: https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/47372441781
- Tested SHA: 8e8a13efe7019739071a075f1e8945c8d0bbfdcd
- Workflow: Flutter CI
- Job: validate
- Steps: Set up Flutter, Enable Flutter web, Install dependencies, PWA/DOM/CSS contract tests, Analyze, Run tests, Build web release — all completed successfully.
- Strict lockfile installation: passed.
- Node contract tests: passed.
- Flutter analyze: passed.
- Flutter tests: passed.
- Web release build: passed.

This is CI verification for the Flutter CI workflow on the exact commit. It is not a signed Android/iOS release, physical-device acceptance, or production-readiness certification.

## Current repository and historical failure review

- Platform HEAD: 8e8a13efe7019739071a075f1e8945c8d0bbfdcd. The latest relevant Flutter CI run passed on that exact SHA.
- Lab HEAD: cc79903cd07b193f55fc5a62ea41e2cf97ffaf68. It is a documentation/index-only commit after the last relevant safe Flutter regression and dependency audit passes; no new lab workflow was dispatched because the lab was not changed and no simulation or potentially costly workflow was run.
- The last 50 Actions runs on main were reviewed in each repository. Platform: 50 runs (41 success, 5 failure, 2 cancelled, 2 in progress at initial snapshot). Lab: 50 runs (20 success, 14 failure, 16 cancelled).
- Platform historical dependency audit failures included runs 47327805479, 47328350400, 47328952872 and 47329539307; the workflow/test contract was subsequently corrected and the audit passed at 47330140564 on SHA 0ec2310616372a55c96a57cff443857b70df2b68. An earlier malformed npm audit evidence filename failure at run 47258817959 was followed by later successful dependency audit run 47261014392.
- Lab historical failures were inspected at the failed job/step/log level. They included a high-severity dependency advisory (46876597998), Flutter widget text expectations (46826851344, 46826540021, 46830799562), media/privacy/emulator contract assertions (46827339092, 46829483387, 46830668561, 46830794410, 46743935956, 46745196176, 46745600633), and PWA contract matcher/regex errors (46743066770, 46744054025, 46744364858). Later safe Flutter regression run 46830974556, media/emulator regression run 46876936991, and dependency audit run 46877483168 succeeded on later commits. No lab simulation engine or load workflow was run.

## Governance, reporting, and remaining work

- The latest main-only authorization and dual-repository reporting policy were read from both repositories.
- Both repositories' report indexes and reporting policies were identical before this report.
- No PR was created and no merge was performed.
- No production deployment, live Firebase/Google Cloud mutation, billing action, destructive operation, secret handling, or 5,000-persona simulation was performed.
- Remaining: continue validating later changes; obtain separate owner authorization before any 5,000-persona simulation, load/costly test, production mutation, or deployment. The lab's current documentation-only HEAD has no newly executed CI run; historical passing checks are not represented as a fresh full validation of that HEAD.
- Decisions required now: none for this CI-only correction.
