# X-MOOD PLATFORM 2026 — Master Dependency Registry

- **Baseline SHA:** abc32f77
- **Firebase Project:** `mawda-app-2026` (`697303475139`)
- **iOS Bundle ID:** `com.X-MOOD PLATFORM.platform.app`

## Cross-Feature & Subsystem Relationships
- `F01-platform-architecture` underpins client and backend configuration across `F02`–`F33`.
- `F09-rented-rooms-lifecycle`, `F10-room-billing-reservations-refunds`, and `F11-wallet-and-coin-ledger` share room-rental and wallet domain contracts and tests.
- `F14-media-uploads-and-processing`, `F15-media-format-and-size-restrictions`, `F16-X-MOOD PLATFORM-media-saver`, and `F17-retention-expiry-access-blocking-deletion` share media storage, capacity, and retention policies.
- `F19-firebase-auth-firestore-storage`, `F20-cloud-functions-server-logic`, and `F21-firestore-and-storage-security-rules` form the backend security and execution foundation.
- `F25-cicd-and-github-actions`, `F26-dependency-and-supply-chain-security`, and `F27-testing-infrastructure-and-emulator-integration` govern CI, dependencies, and emulator test execution.
