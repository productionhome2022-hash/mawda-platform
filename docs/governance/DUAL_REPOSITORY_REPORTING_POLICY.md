# Dual-Repository Reporting and Evidence Policy

**Status:** Owner-directed mandatory operational policy  
**Applies to:** X-MOOD PLATFORM, X-MOOD 5000 Simulation Lab, and every human developer, AI agent, assistant, CLI, script, CI workflow, automation, and external tool acting on either repository.

## 1. Authoritative report locations

The only approved destination for operational, engineering, repair, validation, audit, milestone, and completion reports is:

- Primary platform: `docs/reports/`
- Simulation lab: `docs/reports/`

Do not publish or store report copies in any other repository path, issue body, pull-request description, code comment, chat transcript as a substitute for repository evidence, or miscellaneous documentation folder. Source code, tests, configuration, and ordinary product documentation remain in their normal governed locations; this restriction applies to reports and execution evidence summaries.

## 2. Mandatory dual-repository copy

Every report must be committed to both repositories, even when the work concerns only one repository:

- `productionhome2022-hash/x-mood-platform/docs/reports/`
- `productionhome2022-hash/x-mood-5000-simulation-lab/docs/reports/`

The two report files must be byte-for-byte identical and use the same filename. A report is not complete until both copies have been read back and verified as identical. Each report must identify its scope as `platform`, `lab`, or `cross-repo`, and must include the relevant platform and lab repository HEAD SHAs so the evidence can be correlated across repositories. Do not put either report-file commit SHA inside the mirrored report body; record the two destination commit SHAs in the completion notification instead.

## 3. Report triggers

Create and mirror a report whenever any of the following occurs:

- A repair or corrective change is completed.
- A workflow, build, test suite, security check, or validation failure is resolved and verified.
- A phase, milestone, audit, or assigned work package is completed successfully.
- A significant validation or review produces a material result that must be retained.
- Work is blocked by a governance restriction, unavailable permission, missing evidence, or a decision reserved to the Super Owner and the blocker needs to be tracked.

Do not create repetitive no-change status reports. Reports must describe actual work and evidence, not intentions or unverified claims.

## 4. Required report content

Each report must include, as applicable:

- Unique report ID, UTC timestamp, scope, status, and concise title.
- Relevant repository names, branch (only the authorized branch), platform HEAD SHA, lab HEAD SHA, and affected commit SHA(s).
- Original failure or objective, exact workflow/job/step or task reference, and root cause.
- Files changed and a precise summary of the correction or completed phase.
- Tests and validation commands actually executed, exact outcomes, skipped checks and reasons.
- Links to GitHub commits, Actions runs, logs, artifacts, and related evidence.
- Remaining work, risks, limitations, and any explicit Super Owner decision required.

Never claim a test, build, scan, repair, or milestone succeeded unless the exact result was observed. Distinguish static review from executed tests and historical evidence from current-HEAD validation.

## 5. Naming and index

Use this filename pattern:

`YYYY-MM-DDTHHMMSSZ_<scope>_<category>_<short-slug>.md`

Use lowercase for scope/category/slug. Maintain `docs/reports/INDEX.md` in both repositories. Every new report must be added to both indexes in the same work pass, with identical index content and links to the paired report copies.

## 6. Cross-tool and developer obligation

This policy binds all contributors and execution paths, including Termux, Gemini, Gemini CLI, ChatGPT, GitHub Actions, scripts, automation agents, other AI systems, contractors, and human developers. Every such tool or contributor must place reports only in the two approved `docs/reports/` directories and must create both copies. Do not treat a tool's default output location as an exception. If a tool cannot write both repositories, the report remains incomplete; state the access limitation and do not claim repository documentation is complete.

## 7. Governance and safety

This policy does not grant permission to create branches, bypass protections, merge, deploy, alter production, enable billing, run prohibited simulations, or perform any action otherwise restricted by the current Super Owner governance. Follow the latest owner-approved charter and the single-`main` rule. If a report cannot be committed under the current authorization, preserve the work safely, identify the exact blocker, and request the Super Owner's decision.

## 8. Completion rule

A repair or milestone may be reported as repository-documented only after:
1. The report file exists in both approved directories.
2. Both copies are read back and confirmed byte-for-byte identical.
3. Both `INDEX.md` files contain the same entry.
4. Both destination commits and the tested code revision(s) are recorded in the user-facing completion notice.

This policy is owner-directed and mandatory.