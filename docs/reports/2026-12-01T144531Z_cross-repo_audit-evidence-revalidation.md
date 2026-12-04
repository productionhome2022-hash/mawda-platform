# X Mood Platform and X Mood 5000 Simulation Lab — CI Failure and Audit Evidence Revalidation

- Report ID: XMOOD-CROSS-REPO-AUDIT-EVIDENCE-REVALIDATION-2026-12-01T144531Z
- UTC timestamp: 2026-12-01T14:45:31Z
- Scope: cross-repo
- Status: VERIFIED_WITH_LIMITATIONS
- Authorized branch: main in both repositories
- Platform HEAD at audit start, before this report's commits: 35a98131d30842282061829e27e24d9c2ec8b5f6
- Lab HEAD at audit start, before this report's commits: c619896c0bc9910153c031c606f6860b2513f055
- Platform code revision covered by the latest full regression and dependency audit: 093667b60691dfc49e7c425e6ec199930ed43c7d
- Lab code revision covered by the latest dependency audit: 75c7713dc0677c03e34940283791897d010c6e2e
- Lab media-plane revision covered by its focused regression: 88505a48237d1b7ea328ab55f712eaf9516e85ac
- Main-only owner authorization SHA (both repositories): faf81c76ad5127adc30cd52ddd2efd4e54a844de
- Platform Super Owner Lock SHA: 8b9113773052525d14cec903594e6b71bf39be95
- Lab Super Owner Lock SHA: 8b74f2f1b2f7204bf70d125ff2d40c4e3fbc9c49
- Dual-repository reporting policy SHA (both repositories): 604fbe164caaf366fcd39bdb5d1d9bb6f71ed68a
- Deployment approval policy SHA (both repositories): 6a6e8a39b6b699a61d2700d6e42cdb01689a5fec

## 1. Executive summary

Gmail GitHub notifications were correlated with the GitHub Actions API, run metadata, job logs, workflow files, source files, commits, and downloaded artifacts. The previously reported failures are historical failures on superseded SHAs; the corrected current code baselines have successful regression and dependency-audit evidence. No new source-code repair was necessary in this cycle.

The current platform HEAD contains documentation commits after the fully tested code revision 093667; the comparison from 093667 to 35a981 contains report/index changes only. The current lab HEAD contains the two approved duplicate-workflow retirement changes and mirrored report/index commits after the tested dependency revision 75c771; no Functions or media-plane source change was found after that audit baseline. The media-plane files exercised by run 46638303475 are unchanged at current lab HEAD.

The latest machine-readable dependency audit artifacts from both repositories are byte-identical and report 0 critical, 0 high, 20 moderate, and 0 low advisories. The non-breaking remediation previews did not clear those moderate advisories and were not committed. No forced or breaking dependency upgrade was applied.

A material reporting-timeline discrepancy was also found in the prior 13:36:23Z lab-CI report: it describes lab workflow commits dated 13:46:21Z and 13:46:23Z, while the mirrored report files were committed at 13:52:57Z and 13:53:00Z. The prior report header and index still identify 13:36:23Z. This report records the verified chronology; the historical report was not rewritten.

## 2. Governance and repository state

The current owner authorization and both Super Owner Locks were read before any repository write. They authorize main only, identify x-mood-platform as the canonical product source, and retain the prohibition on running or modifying the 5,000-persona engine, its tests, or its workflows. The lab remains a supporting verification/evidence repository.

Direct GitHub inventory returned only main in each repository, with no open pull requests and no open issues. Both main branch objects report protected=true. Active rulesets 28470721 and 28472976 are named X-MOOD-MAIN-ONLY; each includes all refs but explicitly excludes refs/heads/main and contains creation, update, and deletion rules. Neither returned ruleset contains a required-status-check rule.

The classic branch-protection endpoint for main returned HTTP 403, Resource not accessible by integration. Required-check settings therefore could not be independently read. The identical DEPLOYMENT_APPROVAL_POLICY.md in both repositories still says protected=false, which conflicts with the branch-object protected=true result. The ruleset exclusion and the inaccessible classic-protection endpoint leave the exact main protection and required-check state unresolved. This remains the previously recorded Super Owner governance decision; no policy or protection setting was changed.

## 3. Failure correlation and root causes

### Platform dependency-audit and domain-regression failures

- Dependency Security Audit run 46655285205, branch main, SHA 2cc19fac6d6cda8510b4cfdcce0b432745125f9a; job 142669948801, Functions dependency audit (Node 22); failed step 5, Verify patched cross-spawn lockfile and emulator project identifiers.
- Mawdda domain regression run 46655285306, same branch and SHA; job 142669950170, Retention and room reservation emulator regression; failed step 6, Compile and run backend unit tests. Its separate Flutter analysis/widget-test job passed.

The exact root cause was double-escaped regular-expression tokens in functions/test/dependency-security-compatibility.test.js. The project-ID assertion used literal backslash-s matching instead of whitespace matching, so it found no --project arguments. The workflow assertion similarly searched for literal escaped newline and whitespace tokens rather than the actual YAML text. The failing assertions were “Expected emulator project IDs in npm scripts” and the workflow-pattern mismatch.

Platform commit 093667b60691dfc49e7c425e6ec199930ed43c7d corrected the regex escapes. The corrected test file now uses the intended whitespace/newline expressions. No dependency downgrade or security-gate relaxation was involved.

### Lab dependency-audit failure

- Dependency Security Audit run 46648512934, branch main, SHA be427037d2b37ba37ef3095f0eed8a2389ffb579; job 142646062602; failed step 5, Verify patched cross-spawn lockfile and emulator project identifiers.

The lab had the same over-escaped compatibility-test expressions. Because the compatibility step failed, the audit JSON was not produced; the later severity-gate step then reported that npm-audit.json could not be found. That missing-file message was a downstream consequence of the earlier test failure, not evidence of a new advisory count. The corrected mirrored test and workflow are present on lab revision 75c7713dc0677c03e34940283791897d010c6e2e.

### Earlier critical dependency finding

Lab audit run 46637179711 on SHA 42251cde3a07000ecbe6aaad8b6129e3c23ebed2 and platform audit run 46593984782 on SHA 04fd394c055fabf8dd17c6e393eb9a4b7c60addd archived the same npm audit result: 1 critical and 21 moderate findings. The critical package was cross-spawn. The current compatibility test pins cross-spawn 7.1.2 and verifies its registry tarball; the current audit artifacts no longer contain that critical finding.

### Earlier lab source and Flutter mirror failures

- Lab Flutter lockfile validation run 46632110496, SHA 39c947af15419ea41cf2fec49acd71cbf0b870d0; job 142589087494; failed step 5, Analyze Flutter sources, with 14 analyzer issues. The log identified missing mirrored application files including lib/widgets/x_mood_sticker_widgets.dart, lib/screens/x_mood_call_screen.dart, and lib/widgets/x_mood_app_downloads.dart.
- Lab economy regression run 46637187565, SHA b63124c1cc51508920d089d2a46e6ee967293b2b; job 142606664916; failed step 6, Compile Functions before emulator tests, with TS2307 for the stale module path ./X-MOOD PLATFORM-media-plane. Its unit job 142606665369 failed on the same compile error.
- Lab dependency-remediation candidate run 46637195610, SHA 0cc9df885fbd6f7bf7bd198960bd40447e6b222f; job 142606693382; failed the Functions build/unit step with the same TS2307 import. Subsequent emulator steps returned “Too many arguments.” Its candidate audit also retained 1 critical and 21 moderate findings.

The lab is not the canonical application source. The duplicate Flutter, lockfile, domain, economy, and dependency-remediation application-validation workflows have since been converted to manual-only read-only retirement guards. Relevant retirement commits are fc822b5fc8ec509822307bdad4a39ed8398ce4d0 and 3264af64198c5091e60f7e0c812920ce5880fed1. These changes do not modify the 5,000-persona engine, simulation tests, or simulation workflows.

### Earlier platform candidate-workflow failures

Platform candidate runs 46593984727 on SHA 04fd394c055fabf8dd17c6e393eb9a4b7c60addd and 46595165609 on SHA 36a8f3c had stale media-plane import/test references; the latter also had terminology assertions that no longer matched the owner-updated canonical terminology. The current platform source imports x_mood_media_plane, and the full backend unit suite passed on 093667 in the current domain/economy regression runs. The platform gRPC override candidate workflow remains active but has not been dispatched on the latest main revision; that limitation is recorded below.

## 4. Current GitHub Actions verification

All results below are existing GitHub Actions executions inspected during this cycle; no local test command is claimed.

### X Mood Platform

- [Domain regression run 46655389940](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46655389940), SHA 093667b60691dfc49e7c425e6ec199930ed43c7d: backend unit/integration job and Flutter analysis/widget-test job both passed; every listed step passed.
- [Economy regression run 46655389868](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46655389868), same SHA: backend unit job and wallet/entitlement/featured-ad/store/emulator job both passed; Firestore and Storage rule regressions passed.
- [Dependency Security Audit run 46655389952](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46655389952), same SHA: all audit, compatibility, severity-gate, preview, and artifact-upload steps passed.
- [Current-HEAD CodeQL run 46661137418](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46661137418), SHA 35a98131d30842282061829e27e24d9c2ec8b5f6: JavaScript/TypeScript and GitHub Actions analysis jobs both passed.

### X Mood 5000 Simulation Lab

- [Dependency Security Audit run 46655444815](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46655444815), SHA 75c7713dc0677c03e34940283791897d010c6e2e: all audit, compatibility, severity-gate, preview, and artifact-upload steps passed.
- [Media-plane rename regression run 46638303475](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46638303475), SHA 88505a48237d1b7ea328ab55f712eaf9516e85ac: Functions compilation and the focused media-plane contract test both passed. The target media-plane source and test files are unchanged through current lab HEAD.

The platform comparison from 093667 to current HEAD 35a981 contains only report/index changes. The lab comparison from 75c771 to current HEAD c619896 contains the two read-only workflow retirements and report/index changes, not Functions or media-plane source changes. No simulation engine or load test was run.

## 5. Artifact inspection and dependency disposition

The current machine-readable npm audit files were downloaded from both successful audit runs and inspected:

- Platform artifact 15491678631, run 46655389952.
- Lab artifact 15491873284, run 46655444815.
- Both npm-audit.json files have SHA-256 59b38952e99217deac61a1537d883dc014cebc5684e1ca2b85be080a86576748.
- Both report 0 critical, 0 high, 20 moderate, and 0 low advisories.

The non-breaking preview artifacts were also inspected:

- Platform preview artifact 15491988398.
- Lab preview artifact 15490882834.
- Both metadata files report packageJsonChanged=false, packageLockChanged=true in the isolated preview, forceUsed=false, npmAuditFixExit=1, and previewAuditExit=1.
- The preview logs state that the force path would install firebase-tools 13.11.2, a breaking change. The preview lockfile was not committed.

Historical candidate artifacts 15459709947 (platform) and 15482225967 (lab) show that the proposed gRPC override changed zero package entries; the root @grpc/grpc-js version was already 1.14.7 before and after. Those old candidate audits still contained the cross-spawn critical finding. No dependency manifest or lockfile was changed by those candidate runs.

No npm audit --force, major Firebase upgrade, dependency downgrade, security-threshold relaxation, or suppression of deprecation warnings was performed. The 20 moderate findings remain open for package-by-package compatibility review.

## 6. Prior report chronology discrepancy

The mirrored report 2026-12-01T133623Z_cross-repo_lab-ci-scope-alignment.md and both indexes label its UTC timestamp as 13:36:23Z. However, the same report describes lab workflow-retirement commits dated 13:46:21Z and 13:46:23Z, and its two report copies were committed at 13:52:57Z and 13:53:00Z. The stated timestamp therefore predates changes included in the report and is not a reliable completion timestamp. It may represent an audit start time, but the report does not label it that way. The historical file was preserved unchanged; this report records the chronology discrepancy rather than rewriting historical evidence.

## 7. Remaining work, limitations, and owner decisions

1. Twenty moderate npm advisories remain in both repositories. The safe preview does not clear them; breaking upgrades were not forced.
2. The platform Functions Dependency Override Candidate workflow is still active and has no successful run on the current main code revision. The connected GitHub integration provides run/job/log/artifact reads and reruns for existing runs but exposes no workflow-dispatch action. Re-running an old SHA would not verify current main, and no artificial commit was created solely to trigger the workflow.
3. Main branch protection and required checks remain unresolved. The branch-protection endpoint returned 403; active main-only rulesets exclude main; the deployment approval policy still states protected=false. A Super Owner decision is required to reconcile the policy and specify required checks.
4. The lab's latest dependency audit is on 75c771 rather than documentation/CI-only HEAD c619896. The later changes do not alter the tested dependency/source files; no extra workflow dispatch was made.
5. The prior report timestamp inconsistency is now explicitly recorded; the historical report was not edited.

No source-code change was required in this cycle. No local test execution is claimed. No 5,000-persona simulation, simulation test, load test, production deployment, merge, live Firebase/Firestore/Storage/Functions or Google Cloud mutation, billing activation, live deletion/retention change, iOS identity/signing change, secret operation, or irreversible action was performed.

## 8. Safety confirmation

- No branch was created or switched to.
- No pull request was opened and no merge was performed.
- No production resource, live member data, billing state, or production Firebase/Google Cloud service was changed.
- No 5,000-persona engine, simulation test, simulation workflow, or load test was run or modified.
- No secret, signing key, iOS identity, Bundle ID, or access token was changed or uploaded.
- Only this required cross-repository report and the two reports indexes are being updated in this cycle.