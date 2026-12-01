# X-MOOD PLATFORM — Single Main Branch & Explicit Deployment Approval Policy

- **Updated:** 2026-12-01
- **Canonical product repository:** `productionhome2022-hash/x-mood-platform`
- **Supporting verification repository:** `productionhome2022-hash/x-mood-5000-simulation-lab`
- **Sole permitted branch in both repositories:** `main`
- **Protected iOS Bundle ID:** `com.mawdda.platform.app`

## Core Policies
1. **Single Product Source:** `x-mood-platform` is the one canonical, integrated product source. The simulation-lab repository is supporting verification/evidence infrastructure only and is not a parallel product implementation.
2. **Single Branch:** `main` is the only permitted branch for authorized development, builds, internal verification, and documentation. No parallel, feature, temporary, development, backup, or alternative branches may be created or used. Changes are committed directly to `main`; no PR branch integration path is authorized.
3. **Branch Protection Status:** The latest GitHub branch inventory on 2026-12-01 showed only `main` in both repositories, but GitHub returned `protected=false` for both. Therefore branch protection/ruleset enforcement is NOT VERIFIED as enabled. Repository settings must be reviewed separately; this document does not claim that protection has been configured.
4. **Explicit Approval Required for External Operations:** No deployment, release, hosting push, DNS/edge change, billing/Blaze activation, paid-resource creation, or mutation on Firebase, Google Cloud, Cloudflare, or any production environment may run automatically or without separate, explicit owner approval.
5. **No Implied Production Permission:** Authorization to develop and build on `main` does not authorize production deployment, production data mutation, live destructive retention/deletion, iOS identity/signing changes, secrets operations, or 5,000-persona simulation execution/modification.
6. **Evidence-Based Acceptance:** Every change must be tied to its exact `main` commit SHA and actual CI/test results. A successful build or CI run is not production or device acceptance.
