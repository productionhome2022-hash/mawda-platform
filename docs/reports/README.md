# Reports and Execution Evidence

This directory is the exclusive repository destination for operational and engineering reports.

## Required paired repositories

Every report stored here must have an identical, byte-for-byte copy at the same path in both:

- [X-MOOD PLATFORM reports](https://github.com/productionhome2022-hash/x-mood-platform/tree/main/docs/reports)
- [X-MOOD 5000 Simulation Lab reports](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/tree/main/docs/reports)

The dual-copy rule applies even when a report concerns only one repository. A report is incomplete until both copies and both indexes are verified.

## Contents

- `INDEX.md` — mirrored register of all reports.
- `YYYY-MM-DDTHHMMSSZ_<scope>_<category>_<short-slug>.md` — individual reports.

Allowed scopes: `platform`, `lab`, `cross-repo`.

## Required evidence

Reports must identify the applicable repository revisions, actual changes, root cause, tests actually executed and their results, GitHub Actions/log/artifact links, remaining work, and any owner decision required. Never report an unexecuted test or an unverified success.

## Mandatory policy

All human developers, AI agents, CLIs, scripts, workflows, and automation tools must follow [Dual-Repository Reporting and Evidence Policy](../governance/DUAL_REPOSITORY_REPORTING_POLICY.md). No report may be stored in an alternate path.