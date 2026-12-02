# — X-MOOD PLATFORM 2026

Super Owner . . « » .

** NOM-001:** ** / BetaCoins**. API .

## GOV-OWNER-002 NOM-001 — 2026-11-21

|---|---|---|---|
| GOV-OWNER-002 | Super Owner | Super Owner 3 1 | |
| NOM-001 | Super Owner Admin 1…Admin N Super Owner Admin Media 1–5 / BetaCoins | Super Owner | |

## Owner amendment — comprehensive economic phase (2026-11-18)

- **ECON-004 — Currency naming:** Technical `coins` identifiers remain stable unless a separate migration is approved. The visible spelling in this record follows the newer NOM-001 decision dated 2026-11-21: **BetaCoins / **; it supersedes the older spaced spelling in this 2026-11-18 amendment.
- **ECON-005 — Coin privacy authority:** Owner and Super Owner are the same sole sovereign identity. Only the profile owner and sole Owner/Super Owner may see a member's balance value; ordinary members, friends, non-friends and General Moderators must not receive the balance value. Hide Coins may render a lock instead.\n- **ECON-005 implementation constraint:** Because the baseline already hides every member's balance from all non-owner viewers, the current `hide_coins_30d` SKU has no distinct user-visible effect and is not fulfillment-ready or purchasable. Keep it fail-closed until a distinct owner-approved behavior with independent value is defined; never weaken baseline privacy to make the SKU saleable.
- **AD-002 — Featured player layout:** The responsive player/context split is 60% player and 40% contextual information. This supersedes older 75/25 wording.
- **ECON-006 — Development commercial values:** Engineering may choose centrally configurable test/development prices, durations, quotas and billing units needed to exercise lifecycle paths. These values are not launch prices and must remain isolated from production configuration.

- ** :** SHA .
- ** / :** non-production .
- ** :** Super Owner . CI.

1. [ ](MAWADDA_COMPREHENSIVE_PRODUCT_VISION_2026.md) — .
2. [ ](MAWADDA_PRODUCT_CONSTITUTION.md) — .
3. [ ](MAWADDA_BRAND_AND_PRODUCT_EXPERIENCE.md) — .
4. [ ](SEVEN_PHASE_EXECUTION_PLAN.md) — .
5. [ ](IMPLEMENTATION_TRACEABILITY.md) — .
6. [ ](RELEASE_READINESS_CHECKLIST.md) — .
7. [ ](DEVELOPMENT_AND_SIMULATION_BOUNDARY.md) — 5000 .

|---|---|---|---|
| GOV-001 | UID Super Owner Super Owner . Admin 1..N . Admin Media « » « » / . | GOV-001 MFA/ Super Owner HEAD | Super Owner MFA / / deny-by-default audit session revoke non-production |
| ID-001 | | | Auth |
| GST-001 | : 60 24 all_ages / / | | abuse/App Check |
| PROF-001 | / | OAuth | provider ownership |
| CHAT-001 | | callable Flutter / | |
| MEDIA-001 | : /GIF/ / PDF Super Owner | GCS/Cloud Run | signed URL scanner live MIME deletion |
| MEDIA-002 | / 4 | / GCS/CDN | non-production generation delete restore proof |
| ROOM-001 | / RSVP | . RSVP idempotency emulator . HEAD / | lifecycle + notifications + devices + reconciliation + concurrency/seat-capacity tests |
| CALL-001 | 24h/7d/30d 5 3 24h 5 | ** :** signaling/session lifecycle 5/3 300 . fulfillment / 24h/7d/30d . / . / TURN . | / quota consent/preferences TURN/STUN signaling |
| CALL-002 | 120 /400 60/200 120/400 | ** :** metering allocation ledger . / open calling. | allocation quota Super Owner disclosures idempotent ledger / / |
| WAL-001 | | backend emulator | reconciliation non-prod |
| STORE-001 | fulfillment | purchaseId itemId newBalance emulator SKU | SKU consumer end-to-end |
| STORE-002 | / boosts VIP | | entitlement / |\n| ECON-007 | / / | `giftStoreItem` Auth/ ledger / / | / idempotency Auth/guest Firestore Emulator Super Owner |
| GIFT-001 | BetaCoins : Super Owner Super Owner | / quote Functions/Firestore Emulator Flutter | / idempotency Push commit |
| GIFT-002 | | UID giftStoreItem lookup endpoint | server-side sender/recipient / replay Flutter/Emulator |
| REWARD-001 | 500 90 | / backend Auth | Auth/device exactly-once |
| REWARD-002 | 1,500 BetaCoins | ** SHA `d7b3f7fb`:** `creditMemberWalletInTransaction` `functions/src/wallet-ledger.ts` walletLedger idempotency. 20 /5 MiB callable 3–5 . | `Validate X-MOOD PLATFORM #44844354033` `Biometric cross-platform smoke #44844354091` Web/PWA Android Debug iOS no-codesign Android Debug APK AAB packaging native workflow . non-production 5000
| AD-001 | : Super Owner | ** :** timed-ad / / / Super Owner heartbeats claim wallet ledger emulator . featured showcase/reward Firestore/Cloud Functions `FeaturedAdsScreen` . . | API / policy owner-configured / idempotent emulator / |
| OWNER-001 | Super Owner: | | owner MFA backend audit restore |
| AI-001 | AI 18+ kill switches | | gateway isolation consent, moderation, safety, budget tests |

| TEST-001 | | Workflow seed demo personas 5000 SHA | exact-head 5000 |
| SIM-5000 | | GOV-SIM-5000-001 21 2026 / / 5000 | Super Owner |
| CI-001 | CI deploy Firebase | 15 workflow Validate #44894069999 SHA `2009bb02e035b932a58de006b2fa9117657f2174` (Functions compile/unit server evidence/authorization/biometric integration Flutter analyze/tests/web build comprehensive backend emulator integration ClamAV scanner tests/image build). Economic phase verification #44894265987 SHA `ab4c0a459f10539dcd4e7568ac5b3ac783c822f4` Test Center #44894857440 SHA `bbc677d025078448ecb68fc67c04adbedef83d4e` SHA `d1a1bfa488ad5677bbe3aa69fe49f43b4b880304` pending. Hosting main . 5,000 | SHA HEAD Test Center/economic . Firebase |
| COST-001 | Firebase Spark/Emulator-first Blaze WORM/retention lock | WORM Terraform apply | / |
| REL-001 | main | PR #2 Draft | exact-head green 5000 lab pass review release checklist |

## Super Owner — 2026-11-20

### CALL-003 —
- Firestore .
- PR #76 `roomCallParticipantLimit` 4 5 .
- metering .

### Owner amendment — group calls in rented private rooms (2026-11-18)

- Group audio/video calls are permitted only inside active rented private chat rooms. Public rooms do not support calls of either mode.
- Group audio pricing is 1,000 BetaCoins total per connected call-minute. This is the total call price, not a per-member price, and is divided equally among the members actually connected during the billed interval.
- Group video pricing is 2,000 BetaCoins total per connected call-minute. This is the total call price, not a per-member price, and is divided equally among the members actually connected during the billed interval.
- A group video call is limited to four members total, including the initiator. A fifth member must be rejected server-side. Group audio has no new fixed participant cap in this amendment; its participant count follows the active rented room's approved capacity.
- Every member, including the initiator, must independently satisfy the applicable audio/video entitlement or open-subscription eligibility before joining. Membership in the room alone is insufficient.
- Billing must follow actual connected participation, exclude ringing/unconnected time, handle joins/leaves and reconnects without duplicate charges, disclose each participant's share before consent, and settle through server-authoritative atomic/idempotent wallet-ledger operations. No client-reported duration or participant list is authoritative.
- This amendment does not change direct one-to-one call pricing or quota policy. Existing room-call signaling is not evidence that the above access, metering, allocation, or settlement controls are implemented; those remain implementation and test requirements.

### CALL-004 — (2026-11-18)

- BetaCoins .
- idempotency Ledger .
- : 1,000 BetaCoins 7 142 148 9 111 112 . 2,000 BetaCoins 500 .

### BIO-003 — (2026-11-21)

- ** :** **20 ** **5 MiB**.
- / . 20,000ms .
- 60 .
- BIO-001/BIO-002 : 3–5 Super Owner 1,500 BetaCoins .

### BIO-001 —
- ** :** Super Owner PR #77 attestation .
- fail-closed : Super Owner MFA / idempotency 1,500 .
- . / Super Owner .

## Canonical administrative hierarchy — owner confirmation 2026-11-19

- **Super Owner:** one actual owner only; sole sovereign authority across every platform domain and system.
- **Admin 1..N:** open-ended appointments by Super Owner; each Admin receives only explicitly delegated permissions. The title itself grants no implicit privilege.
- **Admin Media 1..5:** exactly five administrators for the integrated Advertising Department and Media Workspace.
- ** 1..5:** exactly five general production supervisors; preserve this exact Arabic title and their defined sending permissions.
- ** :** open-ended capacity; each supervisor is limited to the assigned team and its assigned/rented room.
- These are separate role families. Authorization must use stable server-side role identifiers and explicit scope checks, never display labels. Do not migrate claims/IDs or change owner identity as part of a naming-only change.

1. ** :** 15 60 /200 120/400. : 120/400 60/200 120/400 . .
2. ** — 2026-11-20:** `docs/phase1/BIOMETRIC_FINAL_OWNER_POLICY_2026-11-20.md` PR #82. Super Owner 20 (5 MiB ) 3 5 . . 1,500 BetaCoins . . Play Integrity App Attest . 20 60 . fail-closed .
3. ** 5000:** Firebase scanner . commit .
4. ** :** UI callable test . end-to-end / .

. / commit commits . « » « » « ».

## Approved owner amendments — 15 November 2026

The following decisions are binding and are also specified in [the Master Development Charter](MAWADDA_MASTER_DEVELOPMENT_CHARTER_2026.md). They must be linked to code, tests and evidence before their implementation status can be raised.

| ID | Approved decision | Required implementation / acceptance gate | Status |
|---|---|---|---|
| STORE-003 | One central commercial engine for every current/future store, feature, title, badge, medal, membership and product; durations 24 hours, one week, one month; separate owner-set price for each; configurable quantities, limits, renewal and enable/disable; permanent items supported | Shared catalog schema, owner settings UI/API, price snapshots, entitlement fulfillment and expiry, future-SKU contract tests | Approved — implementation to be reconciled and extended |
| MEDIA-003 | X-MOOD PLATFORM Media Saver is one paid product across direct chats, public rooms and rented private rooms; saves images/GIF/video/audio locally; does not extend server retention | Backend entitlement check on every save; local save flow; expiry and retention tests; no server timer reset | Approved — implementation not yet evidenced as complete |
| ECON-001 | Initial financial planning baseline: 1,000 monthly active members; target no more than USD 10/month in Google/Firebase billable charges after applicable no-cost usage. Operate to an estimated USD 7.50 ceiling and retain USD 2.50 contingency. This is not a provider-guaranteed hard cap. | Added `functions/src/platform-economic-policy.ts` with project-level no-cost planning baselines and thresholds; added tests; documented protect-mode design and provider billing limitations. | Planning policy and tests committed on development branch only; not connected to live billing or usage enforcement. | Must verify actual bucket region/SKUs, enable billing export only with owner approval, implement measured storage/egress/processing ledger and project-wide quotas, wire alerts/circuit-breakers, run 1,000-MAU profile in isolated 5,000-persona lab, and reconcile actual invoices. Preserve core text chat and safety flows during protect mode. |
| MEDIA-004 | Owner-approved technical ceilings: images 3 MiB; GIF 3 MiB/20 seconds/50 frames (40MP aggregate frame-pixel ceiling); chat/room audio 5 MiB/60 seconds; video source 25 MiB and safe derivative 15 MiB/90 seconds; owner-verified PDF 20 MiB only. Live microphone recordings remain hard-capped at 60 seconds across direct/public/rented rooms. | Updated backend MIME ceilings for every supported image/audio type; client-side file-length preflight; scanner source-download cap 25 MiB; GIF/audio/video/PDF derivative contracts and delivery checks; scanner and backend test assertions aligned. | Partial implementation committed on development branch; exact-head validation is running and has not yet passed. | Still required: end-to-end picker/composer audit, exact-head CI success, versioned owner-configurable role/category/entitlement budgets, global system budget, verified storage byte-hours/egress/processing accounting, quota reconciliation and 5,000-persona cost/load evidence. Existing per-user reservations (5 concurrent, 150 MiB reserved active bytes, 500 MiB daily upload bytes, 100 uploads/day) are admission controls, not a storage/egress cost ledger. No prices or new entitlements are inferred. |
| RET-003 | Temporary direct chat deletes all text/media after 4h server inactivity; normal chat media 4h/text 7d; important chat media 4h/text 30d | Server activity timestamps, immutable mode selection at conversation start, participant notice, mode-aware text expiry, scheduled full-conversation deletion with legal-hold protection, and integration tests for boundaries/retries/derivatives | Partial implementation on development branch: text worker now applies persisted `retentionMode` (legacy/default normal = 7d; important = 30d), scans the full 30-day window, preserves temporary-mode messages for the separate full-chat sweep, and fails closed on corrupt modes. Emulator coverage added; exact-head CI pending. Still open: trusted immutable mode assignment at conversation start, participant notices, server activity writes, consent/selection semantics, and full temporary-chat deletion of text + media + derivatives. No destructive lifecycle has been enabled. |
| REWARD-003 | Owner-configurable daily, hourly and weekly attendance rewards | Server eligibility/cycle calculation, exactly-once grant, owner configuration, ledger and abuse tests | Approved — implementation to be verified |
| REWARD-004 | Ad-view rewards only after owner-defined duration and trusted server evidence of actual foreground viewing; owner-uploaded ads and future provider adapters | Campaign console, signed/validated provider events or trusted heartbeat protocol, fraud/idempotency tests and audit | Approved — implementation to be verified |
| OWNER-002 | Owner grant center for free BetaCoins, features, products, memberships, titles, badges and group/room rewards; target one UID, selected group, all connected users in a selected public room, or collective room/group | Owner-only server operations, attendance snapshot, recipient preview/confirmation, idempotency, recipient histories, wallet ledger and partial retry tests | Partial implementation: single/bulk free store-entitlement grants now have owner MFA authorization, 24h/7d/30d duration, expiry extension, per-target idempotency, ledger/audit, partial failures and a UID-based Super Owner screen. Still open: free BetaCoins grants, group/room audience snapshots, collective prizes, recipient history/notifications and exact-head CI. No production action enabled |
| GOV-002 | All future commercial items must integrate with central owner controls; no hardcoded prices/durations/limits in client code | Catalog/entitlement extension contract and CI checks for new SKU integration | Approved — ongoing invariant |

### Clarifications
- The one-week / 200-BetaCoins Media Saver value is a provisional test baseline only, not a production price.
- A free administrative grant is not a purchase and must not debit the recipient.
- Existing price changes do not rewrite historic receipts or entitlements.
- The 1,500 BetaCoins biometric reward is governed by the final human-review policy: the Super Owner's personal review and explicit approval of the submitted evidence are sufficient; no Play Integrity, App Attest, device attestation, cryptographic device proof, or automated biometric score is a prerequisite. The reward is issued only after that approval, once per eligible verification cycle, through the central server-authoritative economy ledger. The feature remains fail-closed until the complete secure workflow and tests are implemented.
- These decisions do not authorize merge to main, production deployment, paid infrastructure or real-money payment activation.

## GOV-003 — Technical collaborators and owner authorization (approved 15 November 2026)

| Decision | Binding rule | Status / evidence required |
|---|---|---|
| GOV-003 | ChatGPT and Gemini are the designated technical/software-development collaborators; the human owner remains the sole product and operational authority. No secret/credential access or use, deployment, protected-branch merge, production/live-system change, paid action, destructive operation, external publication/message, or third-party authorization without prior explicit personal approval for that exact action and scope. Routine isolated-branch coding and local/emulator tests may proceed under the standing development mandate only when no secrets, charges, live external effects, or real-user data are involved. | Approved governance rule. Apply to all future work; each approval-gated action must have an explicit approval record and evidence of execution or non-execution. |

## GOV-004 — Cross-project owner-control agreement
**Owner direction — 15 November 2026**
- Establish `docs/OWNER_CONTROL_MASTER_AGREEMENT.md` (OCA-001) as the reusable governance baseline for X-MOOD PLATFORM and future owner-controlled projects.
- Extend owner protections beyond coding and credentials to ownership/IP, account and asset control, data/privacy, finance, third parties, vendor lock-in, security, auditability, handover, and revocation of permissions.
- New projects must copy and tailor OCA-001 before substantive development; each repository must record project-specific acceptance and implementation evidence.
- This repository change is a governance document, not proof that external parties have signed it or that legal enforceability is guaranteed. Obtain appropriate signed IP/confidentiality/data-processing agreements and local legal review where needed.
- No broad blanket authorization is created: approval remains specific to each consequential action.

## GOV-005 — AI assistants' financial and employment status

**Decision:** ChatGPT and Gemini are provider-operated AI services, not employees or contractors hired by the project owner merely through free or paid subscriptions. Subscription fees are payable to the service provider, not as wages to the assistants. The owner incurs no salary, wage, bonus, commission, profit-share, equity, or employment-benefit obligation to either assistant solely by using those services or receiving their technical outputs. Any human contractor or employee requires a separate agreement. This internal rule does not waive or determine the legal obligations of OpenAI, Google, or any other third party.

**Authority and scope:** Owner-approved on 15 November 2026. Applies to X-MOOD PLATFORM governance and is incorporated into OCA-001 section 26. It is an internal project rule, not a contract binding a third party.

**Implementation evidence:** OCA-001 updated in the development branch; project constitution and master charter cross-reference this decision. No external provider terms or legal relationship has been modified.

## MEDIA-005 — Universal 60-second live audio recording cap and economic media enforcement

**Owner clarification — 15 November 2026 (supersedes any earlier 10-minute direct-chat voice-note wording):**
- Every live microphone recording/chat-room audio message is limited to 60 seconds per recording in direct conversations, public rooms and rented private rooms. The limit applies to members and guests according to their permissions. No direct-chat exception and no 10-minute allowance.
- Backend and trusted scanner enforce the same maximum; the client timer is only a usability layer. Current chat/room scanner enforcement also caps uploaded audio files at 60 seconds until a distinct uploaded-audio purpose is explicitly designed and approved.
- Media cost controls include atomic upload quota reservations, per-user concurrent/active/daily byte budgets, actual content/type/size/duration/dimension validation, safe transcoded derivatives, retention enforcement, and quota release on rejected/abandoned/deleted media.
- Owner-approved technical ceilings: image 3MB; GIF 3MB/20 seconds/50 frames (40MP complexity ceiling retained); uploaded chat/room audio 5MB/60 seconds; video ingress 25MB and safe derivative 15MB/90 seconds; owner-verified PDF 20MB only. Live microphone recordings remain 60 seconds maximum. These are technical safeguards, not commercial entitlements or daily/monthly quotas; economic entitlement budgets remain owner-configurable and require a separate cost-accounted catalogue.

**Implementation evidence required:** scanner unit tests for both chat and room purposes; emulator integration tests for member direct chat, public room, rented private room and guest room; client recording timers set to 60 seconds; exact-head Flutter, Functions, scanner and rules CI. Physical-device and live non-production media tests remain separate release gates.

## Approved owner amendment — cross-platform access and launch download choices (15 November 2026)

| ID | Approved decision | Required implementation / acceptance gate | Status |
|---|---|---|---|
| PLAT-001 | X-MOOD PLATFORM is one unified platform accessible across supported operating systems, browsers, device classes and screen sizes. One identity and shared backend govern web, installed web app and native clients; platform differences must not create separate wallets, entitlements, prices or authorization rules. | Responsive/adaptive layouts, RTL/LTR and breakpoint coverage; shared authenticated backend; documented per-platform capability matrix; security and accessibility review. | Approved — existing foundations require end-to-end reconciliation and platform acceptance. |
| DIST-001 | The public landing experience, before registration/login, must clearly present three access choices: (1) Android APK download/install; (2) install X-MOOD PLATFORM as a desktop web app where supported; (3) iOS native app marked “coming soon / in preparation” until the owner funds and approves Apple distribution. Do not expose a fake or unavailable download link. | APK button is enabled only for a verified, release-signed artifact whose signing certificate matches the owner's established Android upload/release key; desktop button uses native browser install prompt where available and accurate browser-specific fallback guidance; iOS card is explicitly informational and has no download action. | Approved — UI and release artifact acceptance remain open. |
| PWA-001 | Explain that browser menus may offer “Install app”, “Add to Home Screen”, or “Add to Dock”; on iOS, guide users through Share → Add to Home Screen. Distinguish an installed standalone PWA from a bookmark/shortcut that opens a browser tab. Never claim the prompt can be forced: browser/OS controls eligibility and presentation. | Test Chrome/Edge desktop install, Safari macOS Add to Dock where supported, iOS Safari home-screen installation, and fallback browsers; verify standalone display, app identity/icons, launch URL, updates, accessibility and offline behavior. | Approved — existing manifest and install guidance are partial foundations, not proof of acceptance. |
| ANDROID-REL-001 | Launch Android distribution must use the owner's existing Android keystore identity; do not generate a replacement key or sign public release APKs with the debug key. Private key and passwords must never enter source control or chat. | Secure secret delivery, reproducible release signing, apksigner verification, certificate SHA-256 comparison to the owner's preserved certificate, version/build metadata, clean-device install/update test and archived artifact checksum. If key bytes or credentials are not securely available, block public APK release and request secure owner-side provisioning. | Approved — local keystore creation was previously verified, but secure GitHub secret provisioning and a matching signed release artifact are not yet evidenced. |

### Landing-page presentation requirements

- Present the Android, desktop-install and iOS-coming-soon choices before registration/login, in Arabic and all supported launch languages.
- Android download must point to the exact verified signed release artifact or approved distribution URL; never point to a debug APK.
- Desktop install must call the browser's install prompt only after the browser exposes it. If unavailable, show contextual instructions for the browser menu. Avoid falsely labeling a shortcut as a standalone app.
- iPhone/iPad guidance must explain Share → Add to Home Screen; mention that some browser versions may offer “Add to Home Screen” or a shortcut rather than a native iOS app.
- Keep the native iOS card visible but explicitly “ — iOS ” until Apple signing/distribution is separately funded and approved.
- Keep the landing experience responsive, keyboard accessible, screen-reader labelled, localized, and consistent with the approved X-MOOD PLATFORM brand.
- The PWA cache must not expose private messages, wallet data, credentials, or account-specific sensitive content after logout/account switching. Test logout, account switching, stale cache, service-worker update and offline states.
- Every requirement above must link to concrete source files, automated tests, platform/device acceptance evidence, and a release checklist entry. A manifest, install prompt, successful web build, or debug APK alone is not acceptance.
- These decisions do not authorize deployment, Firebase/production changes, paid services, Apple enrollment, or merging to main.

## ANDROID-REL-002 — Android release signing custody and iOS deferral (owner clarification, 15 November 2026)

- Android upload/signing identity remains the owner's existing keystore: `X-MOOD PLATFORM-identity-key.jks`, alias `X-MOOD PLATFORM-identity`, RSA-2048, certificate SHA-256 `21:F9:E6:01:80:E2:03:8D:DD:57:4E:DC:F1:2A:63:4B:C6:25:D9:BA:3F:65:53:B2:9D:61:70:62:C6:36:84:56`. The previously verified entry type was `PrivateKeyEntry`; do not generate a replacement key.
- The owner reports having created and transferred the key material previously. Repository review does not establish that the JKS bytes and passwords were provisioned to GitHub Actions Secrets. The key must never be committed, pasted into chat, or placed in an ordinary workflow artifact.
- Current Gradle configuration fails closed for Release when local `android/key.properties`/keystore configuration is absent. The current native workflow builds **Debug** only; it is not a signed Release APK workflow. No signed Release artifact or signature-match verification is evidenced.
- Future signing gate: provision the existing keystore and its passwords through an approved encrypted secret channel (for example, repository Actions Secrets), build Release without exposing credentials, verify the resulting APK with `apksigner`, and compare its signer certificate SHA-256 with the fingerprint above. Then verify install/update compatibility on a physical Android device. Do not publish the APK until every check passes.
- iOS native app work is deferred by owner direction. Do not build, sign, distribute, or link an iOS native app for the current experimental launch. On the public pre-authentication landing/portal, the iOS option opens a small localized notice explaining that the native iOS app is currently being prepared/tested; users may use the web version meanwhile. This is a UI notice, not an iOS download link or a claim of App Store availability.
- This decision does not authorize GitHub secret mutation, key transfer, signing, merge to `main`, production deployment, or paid infrastructure. The Android signing workflow and the iOS portal notice remain implementation/acceptance tasks.

## PLAT-002 — Cross-platform install portal implementation status (15 November 2026)

The owner reaffirmed that desktop PWA installation and usable experiences across conventional operating systems, screen sizes and input methods are foundational launch requirements, equivalent in priority to Android APK availability.

- Public pre-authentication login portal: `lib/widgets/x_mood_app_downloads.dart` now exposes Android release status, desktop/mobile web install guidance, and an iOS coming-soon dialog with a web fallback. Android remains disabled unless a release URL is explicitly configured.
- Browser install experience: `web/install-prompt.js` captures `beforeinstallprompt`, defers the native prompt until a user click, detects standalone mode, hides after `appinstalled`, and supplies platform-specific fallback guidance for desktop browsers, Android and iOS Safari.
- PWA shell: `web/manifest.json` declares standalone display, 192/512 SVG icons and display fallbacks; `web/index.html` carries PWA metadata and iOS home-screen metadata. These source declarations are not yet proof of installability on every target browser.
- iOS native app: explicitly deferred for the current experimental launch. The portal must not expose an iOS download URL; pressing iOS opens the coming-soon/web-fallback notice.
- Tests added: `test/widgets/x_mood_app_downloads_test.dart` covers the Android disabled state, iOS notice and web-install guidance. These tests have not yet been executed on the current head.
- Remaining acceptance: exact-head Flutter CI; built Web artifact inspection; Chrome/Edge/Firefox/Safari installability matrix; Windows/macOS/Linux PWA install smoke tests; Android Chrome install smoke test; iPhone/iPad Safari Add to Home Screen smoke test; icon validation; service-worker/offline/update checks; private-data cache isolation; responsive, touch, keyboard, accessibility and localization acceptance.
- Android signing: `.github/workflows/android-signed-release.yml` provides a manual, development-branch-only signed Release build that expects the owner's existing JKS and passwords as GitHub Actions secrets and checks the APK signer fingerprint. It has not been run and no signed APK is currently evidenced. The keystore remains local to the owner's Termux environment; only verification output was shared. The owner-required encrypted backups and explicit secret-provisioning approval remain prerequisites. No keystore or password is committed or modified.

These tasks do not authorize merge, publication, deployment, production Firebase changes, paid infrastructure, or mutation of GitHub secrets.

## IOS-FB-001 — Preserve the existing Firebase iOS app registration and configuration (owner clarification, 15 November 2026)

**Owner decision — mandatory preservation rule:** deferring the native iOS application from the current launch does not authorize deleting, disabling, recreating, renaming, or casually changing its Firebase registration or configuration. The already-created Firebase iOS app is a retained platform asset and must remain intact for the future iOS release.

Known identity to preserve:
- Firebase project: `mawda-app-2026` (project number `697303475139`).
- iOS Firebase App ID: `1:697303475139:ios:7be58cfe1ac9c4c23ed376`.
- iOS Bundle ID: `com.X-MOOD PLATFORM.platform.app`.
- The iOS `GoogleService-Info.plist` was downloaded by the owner to the local Termux workspace at `~/X-MOOD PLATFORM-firebase-check/GoogleService-Info.plist` during the registration/configuration work.
- The current committed `lib/firebase_options.dart` contains the matching iOS App ID, project ID and bundle ID. Preserve these values; do not replace them with placeholders or values from another Firebase project.

Safeguards:
1. Do not delete or recreate the Firebase iOS app registration.
2. Do not change its App ID, Bundle ID, project association, API key, or associated Firebase settings merely because native iOS signing/build is deferred.
3. Keep the downloaded `GoogleService-Info.plist` as a protected configuration artifact under the owner's custody. Do not commit it or expose its contents in chat/logs. Maintain an owner-controlled encrypted backup before any future migration or credential-handling operation.
4. Do not overwrite the iOS section of `lib/firebase_options.dart` with experimental/placeholders. Any necessary future change requires an explicit owner-approved change plan and independent verification against Firebase Console.
5. Native iOS build, signing and store distribution remain deferred. This is a release-scope deferral only; it is not permission to remove the Firebase registration or its configuration.
6. No Firebase Console mutation, app deletion, settings change, or credential rotation was performed as part of this decision.

Current evidence boundary: repository source confirms the iOS FirebaseOptions identity values listed above. The owner previously confirmed the app registration already existed (Firebase returned `409 ALREADY_EXISTS`) and downloaded the plist. The repository does not prove the present availability or integrity of the owner's local plist/backup, nor does this documentation perform a live Firebase Console audit. Verify those custody facts before any future iOS release work.

## GOV-006 / MEDIA-006 / COM-001 / RET-004 — Owner-approved policy clarifications (15 November 2026)

**Authority:** Explicit owner approval in the project governance conversation on 15 November 2026. These entries are binding product-policy clarifications. They do not claim implementation or test completion.

### MEDIA-006 — Canonical binary media ceilings

- Canonical unit: MiB, where 1 MiB = 1,048,576 bytes.
- Images: 3,145,728 bytes.
- GIF: 3,145,728 bytes.
- Uploaded audio: 5,242,880 bytes.
- Original video ingress: 26,214,400 bytes.
- Safe video derivative: 15,728,640 bytes.
- Owner-verified PDF: 20,971,520 bytes.
- Existing independent duration/frame/owner restrictions remain in force: GIF 20 seconds and 50 frames (plus existing complexity ceiling); audio 60 seconds; safe video derivative up to 90 seconds; PDF owner-only.
- These values are technical maximums, not member quotas or purchasable entitlements. Enforce exact byte counts in the client, backend/scanner, storage checks and tests.
- **Supersedes:** ambiguous decimal “MB” labels for these ceilings in earlier wording. Do not silently treat MB and MiB as equivalent.
- **Status:** Owner-approved policy; implementation reconciliation and exact-head test evidence remain pending.

### COM-001 — Fixed 30-day commercial month

- All owner-controlled commercial products, memberships, features and entitlements that offer “one month” use exactly 30 days (720 hours), not a calendar month.
- Existing 24-hour and 7-day durations remain unchanged.
- Historical purchases and entitlements are not recalculated or rewritten.
- **Status:** Owner-approved policy; catalog/backend/client/test reconciliation remains pending.

### RET-004 — Retention selection and consent intentionally unresolved

- The owner deferred deciding who selects a direct-chat retention mode and whether both participants must consent.
- Until a later explicit owner decision defines selection authority, participant consent and notices, server-recorded activity, and complete deletion semantics, this policy remains unresolved.
- Destructive production deletion dependent on this unresolved policy must remain disabled. Isolated development/emulator testing may continue only where no real-user data can be deleted.
- Do not infer consent from silence, app presence, network state or client-only flags.
- **Status:** Explicitly deferred by owner; no production deletion authorization.

### Governance boundary

This amendment records policy approval only. It does not establish that code, tests, scanners, catalog entries or production services already enforce these rules. No merge to `main`, deployment, production Firebase mutation, paid infrastructure activation, or destructive live operation is authorized by this entry.

## CREATOR-001 — Fifth Media Workspace route: Creator Content & Influencer Proposals (16 November 2026)

**Authority:** Explicit owner approval in the X-MOOD PLATFORM HQ conversation on 16 November 2026. This is a binding product-scope decision, not evidence of implementation or legal clearance.

- Add a fifth peer-level Media Workspace destination named **Creator Content & Influencer Proposals** for influencers, YouTubers, public-page owners, video creators, photographers and advertising-content producers.
- Creators may submit a public channel/account/post/portfolio URL, supported media uploaded through the secure media pipeline, or a written proposal with optional attachments. The platform/source name and a substantive proposal description are required.
- Capture creator identity/category, audience/content focus, target geography from the existing Owner-controlled taxonomy, proposed duration, proposed price/budget or request for an administration quote, and a rights/permission declaration.
- Create a unique request and private request-bound conversation. Access is limited to the submitter, Owner and explicitly authorized assignees. Review, assignment, discussion and commercial offers are versioned and audited.
- The Owner may handle the proposal or assign an authorized reviewer. Offers preserve price, duration, geography, placement and terms; amended terms require renewed explicit acceptance.
- This route is distinct from **Advertise Directly**. It does not automatically create a campaign, reserve inventory, publish content, grant featured priority, create representative commission rights or qualify the creator for Watch Ads rewards.
- Any accepted proposal that becomes an advertising campaign must pass the existing campaign lifecycle, Owner commercial approval, rights/media safety checks, actual-payment confirmation and publication gates. Preserve the creator request ID and audit linkage through handoff.
- Do not invent creator rates, guaranteed reach, legal classification, payment terms or usage rights. No real-money checkout, payout, or production activation is authorized.
- **Implementation status:** Requirements documented and traceability row added. UI, data model, server authorization, media/link integration, negotiation workflow and tests remain open until implemented and verified on an identified commit.

## ADS-FEATURED-ENTRY-001 — Direct featured-ad home entry and dedicated reward-history route (Owner approval, 16 November 2026)

**Decision:** Add a prominent **Featured Ads + Rewards / ** button to the authenticated member home screen. It opens the featured-ad discovery/viewing experience directly. Add a sixth Media Workspace option **Featured Ad Viewing Rewards / ** for eligibility guidance and the authenticated member's own qualified-view/reward history.

**Reward rule:** Neither button press nor opening either screen, preview, carousel, category or card earns BetaCoins. BetaCoins are credited only after a full selected-ad player session is validated server-side. Featured-ad credits carry a distinct ledger source/type (e.g. `featured_ad_reward`) but use the already approved experimental ad reward limits: 2 BetaCoins per eligible view, max 10 views / 20 BetaCoins per UTC day, and same campaign once per rolling 24 hours. No second reward or duplicate credit is created for the same qualified view. The Owner may adjust settings through the central versioned server configuration.

**Layout:** The 75% / 25% player/context split applies to the selected full-ad player using usable application viewport and safe responsive constraints. The discovery page and Media Workspace history page are not forced into that split. Preserve existing chat/room state in the lower activity area.

**Commercial separation:** Advertiser placement payments, platform-funded reward budget and member BetaCoins ledger are separate accounting domains. Priority placement is subject to geography, schedule, creative safety, Owner approval and emergency withdrawal. No payment or publication gate is bypassed.

**Implementation status:** Approved requirement only. The existing timed-ad reward center is not yet a featured-ad serving system; its current reward-center placement and completion path must not be relabelled as featured ads. Backend serving, campaign geography/featured placement integration, daily and rolling-frequency reward enforcement, dedicated ledger classification, member UI/history, owner controls and exact-head tests remain required. This decision does not authorize real-money payment, production mutation, deployment or merge to main.

## — 16 2026

|---|---|---|
| ADS-GOV-001 | | callable deny-by-default |
| ADS-GEO-001 | versioned IP/ | geo resolver |
| PROD-ROOM-001 | privileged observers roster | validator |
| PROD-PUB-001 | | predicate workflow |
| CONTRACT-001 | / | |
| CONTRACT-002 | / | |
| ADS-REWARD-001 | 2 / 10 20 UTC / 24 10 90% | guard 10/20 UTC / . : 24 ADS-FEATURED-ENTRY-001 3 ADS-REWARD-001 | unit/Functions/Emulator Super Owner once-vs-3/24h |

## — 17 2026

| | Super Owner | / |
|---|---|---|
| LAUNCH-PAY-001 | checkout Super Owner | MFA Super Owner |
| LAUNCH-APK-001 | X-MOOD PLATFORM APK Super Owner | exact-host HTTPS Release |
| LAUNCH-SIGN-001 | X-MOOD PLATFORM APK Debug | workflow |
| LAUNCH-PWA-001 | PWA Android Safari iOS | manifest installability / |
| LAUNCH-IOS-001 | Apple Safari PWA iOS | |
| LAUNCH-PLAY-001 | Google Play Play Console Super Owner | (AAB ) |
| ANDROID-REL-003 | APK AAB X-MOOD PLATFORM Play App Signing APK | workflow Universal/ABI APK AAB SHA-256 Super Owner artifact |
| LAUNCH-CLOUD-001 | Blaze / / | |

** :** [ ](MAWADDA_PHASED_LAUNCH_AND_DISTRIBUTION_PLAN_2026.md) [ Android Google Play](ANDROID_RELEASE_AND_GOOGLE_PLAY_SIGNING_2026.md). CI .

## ANDROID-REL-004 — Android Firebase (17 2026)

- Flutter `x_mood_FIREBASE_ENV=nonprod` .
- APK/AAB `x_mood_FIREBASE_ENV=production` .
- workflow `google-services.json` `x_mood_PRODUCTION_GOOGLE_SERVICES_JSON_B64` project ID App ID API Storage bucket FlutterFire production options.
- Android iOS `functions/scripts/validate-firebase-config.cjs` . Google Services .
- Super Owner Google Services workflow Release.

## ECON-PHASE-001 — (19 2026)

- ** Super Owner:** .
- commits . .
- Media Saver Super Owner .
- / / SHA .
- GitHub Actions Firebase Emulator Flutter analysis/tests/build 5,000 / . .
- `main` Firebase Billing/Blaze .
- ** :** `docs/ECONOMIC_PHASE_EXECUTION_AND_INTEGRATION_PLAN_2026-11-19.md`.
- ** :** `docs/LEGAL_GOVERNANCE_DOCUMENT_CONTROL_AUDIT_2026-11-19.md`.
- ** :** Super Owner . .

## ECON-PHASE-002 — (19 2026)

- ** Super Owner:** .
- / . commits SHA .
- [ ](ECONOMIC_PHASE_EXECUTION_CHECKLIST_AND_STAGE_CLOSURE_2026-11-19.md).
- ** :** 1 ( commits ) PR35 PR38. .
- ** :** `main` Firebase Billing/Blaze . .

## ECON-PHASE-003 — (19 2026)

- ** Super Owner:** GitHub .
- : diff static analysis/lint/format/type-check/build unit/component/integration/API/contract/E2E/regression/emulator negative/authz/concurrency/idempotency/replay/migration/backup-restore security/code scanning/dependency/SCA/secret scanning/dependency review rules tests performance/load/resilience accessibility/localization/platform validation .
- SHA . workflow .
- . GitHub .
- ** :** 0 1 14.
- ** :** 1 ( ). .
- ** :** [ ](ECONOMIC_PHASE_EXECUTION_CHECKLIST_AND_STAGE_CLOSURE_2026-11-19.md).

## RET-005 — Owner confirmation of important-chat text retention (19 November 2026)

- **Owner decision:** important-chat text retention is exactly **30 days (720 hours)** from the server-authoritative message creation timestamp. The 90-day alternative is rejected for this policy.
- Important-chat media remains subject to the existing four-hour media-retention rule; this decision changes text retention only.
- Normal-chat text remains seven days; normal/important chat media remains four hours; temporary direct-chat mode remains a full-conversation deletion after four hours of server-recorded inactivity, subject to the unresolved selection/consent and complete lifecycle gates in RET-004.
- This entry resolves any earlier documentation conflict between 30 and 90 days for important-chat text. The unified constitution, vision, decision register, implementation traceability, backend policy constants, scheduled worker and boundary tests must all remain aligned to 30 days.
- **Implementation status:** policy value is already represented as 30 days in the inspected constitution, RET-003, backend constant and unit/integration boundary tests. This approval does not certify full temporary-chat deletion, production activation, exact-head CI success, or release readiness.
- **Authority:** explicit owner confirmation in the project conversation dated 19 November 2026.

## ROLE-001 — Canonical administrative role separation and fixed-seat limits (19 November 2026)

- One Super Owner identity; Admin N is an open-ended general-administration sequence with permanent, never-reused ordinals.
- Admin Media is exactly five seats; General Production Supervisor is exactly five independent seats; Team Production Supervisor is open-ended and scoped only to its assigned team/room.
- Role families are mutually separate; no role inherits another family's permissions or owner authority.
- Fixed-seat ordinal reuse after revocation/removal remains unresolved and must fail closed; no reuse/renumbering policy is inferred.
- Implementation status: canonical terminology and transactional five-seat enforcement are represented in PR #42. Persistent Admin N appointment/revocation/ordinal allocation, complete role projections/localization, and protected-operation authorization integration remain open.
- Source of authority: unified constitution §4 and the canonical administrative terminology appendix.

## Owner clarification — 19 November 2026

The owner has explicitly clarified the following binding implementation requirements in the HQ project conversation. This amendment records the decision; it does not claim the related features are implemented or tested.

| ID | Owner-approved clarification | Required implementation / acceptance gate | Status |
|---|---|---|---|
| GOV-002 | The owner selects and assigns multiple explicit permissions to each staff member from options constrained to that member's approved job title and operational scope. The owner may edit or revoke grants. No staff role inherits owner/Super Owner authority, financial authority, or permissions outside its role/resource scope. | Define a reviewed permission catalogue per canonical role; validate role-to-permission compatibility server-side; bind grants to exact resource/team/campaign scopes; enforce permissions at every protected callable and data path; versioned grants, revocation, audit, expiry and deny-by-default tests. | Approved requirement — implementation incomplete; current generic permission list is not sufficient evidence of role-scoped enforcement. |
| ROOM-002 | Rental cancellation and refunds are discretionary owner decisions. The owner decides case by case whether to issue a refund, its amount, and whether/when to reverse a previously issued refund. No automatic refund percentage or automatic eligibility rule is authorized. | Owner-only, MFA/step-up protected cancellation/refund/reversal workflow; exact amount and reason supplied by owner; atomic wallet + ledger + rental/room state + audit; idempotency and optimistic versioning; reversal must never silently create a negative balance or erase historical entries. | Approved requirement — implementation incomplete; no automatic refund policy is authorized. |
| MEDIA-003A | X-MOOD PLATFORM Media Saver is one paid product for local saving of eligible images, GIFs, video and audio from direct chats, public rooms and rented private rooms. The server must revalidate the active entitlement on every save. Local saving must not extend or reset server retention, and must preserve the member's access/privacy rights and the platform's economic limits. | Server-issued, short-lived, single-asset save authorization after checking authenticated member, active entitlement, source access/participation, media status and security approval, safe derivative, exact Storage generation, retention deadline and media-type limits; audit each decision; never expose raw bucket paths or quarantine originals; client performs local save only from the authorized safe artifact; enforce replay/rate/quota controls without inventing prices or quotas. | Approved requirement — implementation incomplete; upload/scanner/delivery infrastructure exists but does not establish a complete Media Saver entitlement/save lifecycle. |

## LEGAL-DOCS-ACCESS-LIFECYCLE-2026-11-19

**Super Owner/ :** Super Owner
** :** `docs/LEGAL_CONTRACT_ACCESS_AND_LIFECYCLE_GOVERNANCE_2026.md`
** :** main .

## GOV-DEV-001 — (20 2026)

** Super Owner:** `codex/X-MOOD PLATFORM-full-platform-implementation` X-MOOD PLATFORM . . `main` .

** :** `codex/X-MOOD PLATFORM-phase1-unified-2026-11-19` SHA `e12897ad7dc5f383501d997117fb1211c67632e7` PR #47 . .

** :** refs PRs exact SHA force-push. .

** :** SHA workflow/run IDs . CI . .

** :** [ ](MAWADDA_SINGLE_DEVELOPMENT_BRANCH_POLICY_2026-11-20.md).

## GOV-QA-001 — GitHub (20 2026)

** :** . GitHub — Actions runners workflows matrices logs artifacts — .

** :** static analysis/format/lint/type/compile unit/widget/UI/contract/regression integration Firebase emulators builds toolchain security/dependency/secret/license checks diff jobs steps logs artifacts. job exact SHA . SHA .

** :** . billing /runner . CI .

** :** GOV-DEV-001 `codex/X-MOOD PLATFORM-full-platform-implementation`. : `docs/MAWADDA_SINGLE_DEVELOPMENT_BRANCH_POLICY_2026-11-20.md` 11.

## GOV-DEV-001 / GOV-QA-001 — (20 2026)

- 82 ref 78 . 61 17 commits ancestry .
- SHA . .
- CI Validate X-MOOD PLATFORM PRs #26 #30 #34 #35 #55 / .
- PR #85 Draft SHA scanner callback test biometric emulator test. .
- PR #31 PRs #32/#33 PR #39 / .
- SHA `3d4c3d7d0c2a239fa9fab47e8aadee26f349f154` Validate X-MOOD PLATFORM run `44795349191` x_mood domain regression run `44795349255`. exact-head SHA .
- `main` Firebase . force-push.
- ** :** `codex/X-MOOD PLATFORM-full-platform-implementation`. 12 `MAWADDA_SINGLE_DEVELOPMENT_BRANCH_POLICY_2026-11-20.md`.

### BIO-002 — Owner reaffirmation and supersession of biometric proof conflicts (2026-11-20)
- **Direct owner decision, reaffirmed in this conversation:** Super Owner's personal review of the submitted evidence and explicit approval alone are sufficient to accept biometric verification. No independent cryptographic device proof, Play Integrity, App Attest, provider/device attestation, automated face/voice matching score, or automated classification is required as a condition of approval.
- **Reward:** immediately after the Super Owner approves the member's verification request, grant the member **1,500 BetaCoins** through the central economy ledger. Grant once for the accepted verification cycle; renewal follows the approved one-calendar-month biometric cycle, independently of the 90-day email-verification cycle.
- **Authority and integrity controls remain mandatory:** only the canonical Super Owner may decide, enforced server-side with owner identity/claim and MFA/session checks; the evidence and decision must be private, versioned and audited; approval/status/reward must commit atomically; idempotency must prevent replay/double credit; retries, expiry, revocation and deletion must follow the final owner policy.
- **Supersession:** this decision overrides every older clause in this repository or source branch that conditions biometric approval, verified status, entitlements, or the 1,500 BetaCoins reward on cryptographic device proof, Play Integrity, App Attest, provider attestation, or automated biometric scoring. Local device authentication may remain an optional local sign-in convenience only; it is not the biometric-verification approval criterion.
- **Implementation status is separate:** this is an approved policy, not a claim that the complete submission/review/reward/renewal lifecycle is implemented or enabled. Keep it fail-closed until server authorization, private evidence handling, audit, atomic ledger grant, idempotency and the required tests pass.

## BUILD-001 — Workflows ( Super Owner 2026-11-20)

** X-MOOD PLATFORM :** :

1. ** :** / ( CI ) commit . commits.
2. **CLI :** / CLI . GitHub Actions runner CLI .
3. ** :** Firestore/Storage .
4. **Flutter :** Flutter Analyze Unit/Widget Tests / .
5. ** :** SHA SHA job/step.
6. ** :** job . workflow . runner/ .
7. ** :** workflows . Android Flutter PWA Android Flutter workflow . .
8. ** :** commit .

. CI .

- ** 2026-11-21:** / SHA `b7565fcb818410de1ee6702c54e6d18a80303ea0`. `Validate X-MOOD PLATFORM #44843265892` `Biometric cross-platform smoke #44843265818`. BIO-003: 20 .

- ** :** `Biometric cross-platform smoke #44844354091` SHA `d7b3f7fb007f48c942159624be304e523ab13285` Web/PWA Android Debug iOS no-codesign. Release .

## OPS-001 — ( Super Owner 2026-11-21)

** X-MOOD PLATFORM :**

1. ** :** . .
2. ** :** . .
3. ** :** CI BUILD-001. Super Owner.
4. ** :** ( ) ( ) SHA /Workflow ( ) ( ) ( ) . .
5. ** :** . Workflow .
6. ** Super Owner:** Super Owner GitHub . Super Owner . Termux .
7. ** :** . .
8. ** :** . CI .
9. ** :** Super Owner main Firebase .

** :** . Super Owner . X-MOOD PLATFORM .

## DOC-GOV-002 — (2026-11-21)

- [ X-MOOD PLATFORM ](MAWADDA_UNIFIED_CONSTITUTION_2026.md) 2.0 .
- [ ](MAWADDA_UNIFIED_PLATFORM_VISION_2026.md) 2.0 .
- [ ](MAWADDA_CONSTITUTION_VISION_CHANGE_REGISTER_2026.md) .
- [ ](MAWADDA_DOCUMENTATION_GOVERNANCE_CONTRACTS_CONSTITUTION_VISION/README.md) .

** :** 2.0 Super Owner. .

## DOC-RECON-001 — (2026-11-21)

- ** :** `MAWADDA_SINGLE_DEVELOPMENT_BRANCH_POLICY_2026-11-20.md` `MAWADDA_MASTER_DEVELOPMENT_CHARTER_2026.md` `IMPLEMENTATION_TRACEABILITY.md` `DEVELOPMENT_AND_SIMULATION_BOUNDARY.md` `RELEASE_READINESS_CHECKLIST.md` `SEVEN_PHASE_EXECUTION_PLAN.md` .
- ** :** `docs/x_mood_DOCUMENTATION_GOVERNANCE_CONTRACTS_CONSTITUTION_VISION/SEMANTIC_RECONCILIATION_REGISTER_2026.md` `MASTER_SOURCE_RECONCILIATION.tsv` 1,133 .
- ** :** `main` /Firebase . 2.0 Super Owner.

## GOV-OWNER-001 — Super Owner (2026-11-21)

- ** :** Super Owner 2026-11-21.
- ** :** Super Owner Super Owner X-MOOD PLATFORM .
- ** :** Super Owner Super Owner . .
- ** :** . MFA Super Owner. / Super Owner.
- ** :** Super Owner Super Owner .

## GOV-SIM-5000-001 — 5000

** :** 2026-11-21 (UTC+03:00).
** :** Workflow.

Super Owner 00:00 . Super Owner .

1. ** :** 5,000 / productionhome2022-hash/x-mood-platform.
2. Workflows jobs steps reusable workflows composite actions package scripts .
3. Workflow .
4. productionhome2022-hash/X-MOOD PLATFORM-5000-simulation-lab. Workflows Super Owner.
5. harness 5,000 .
6. Workflows Workflow .
7. SHA Workflow/Run . .
8. . Super Owner.

** :** Workflow . .

** GOV-SIM-5000-001 — 2026-11-21:** HEAD `81a0ade1086fddbcb11490d5348b6eadb428587d` `test:persona-load` 5,000 Workflow Test Center `test:all`. . . . exact-HEAD CI.

## AD-VIEW-002 — Super Owner — 2026-11-22

- ** :** « » «Media Workspace» .
- ** :** 8/12/16 60% 40% .
- ** :** / Super Owner 60/40. . .
- ** :** Super Owner / . 10 .
- ** :** Super Owner X-MOOD PLATFORM Media Workspace . .
- ** :** Emulator/ . / .
- ** :** . idempotent .
- ** :** `docs/AD_VIEWING_AND_OWNER_SOVEREIGN_ECONOMY_POLICY_2026-11-22.md`. E522 GitHub Actions .

## GOV-OWNER-004 — Full Platform (2026-11-24)

** :** X-MOOD PLATFORM 2026.

- Full Platform / : .
- Recovery SHA . Full Platform.
- Full Platform . .
- Recovery . Full Platform . Full Platform 5000 .
- Recovery Full Platform.
- main .

** :** Recovery Full Platform .

## GOV-REPO-001 / GOV-REPO-002 —

GitHub Full Platform `main` :

[`MAWDDA_SINGLE_SOURCE_OF_TRUTH_AND_CONSOLIDATION_POLICY_2026.md`](MAWDDA_SINGLE_SOURCE_OF_TRUTH_AND_CONSOLIDATION_POLICY_2026.md).

## GOV-OWNER-003 — Final Super Owner sovereignty and implementation alignment (2026-11-27)

| Field | Approved rule |
|---|---|
| Authority | Super Owner is the single canonical owner identity with complete platform-wide operational authority across all current and future domains. |
| Actions | Create, inspect, approve, reject, modify, suspend, cancel, reverse, restore, refund, settle, grant, revoke, assign, remove, delegate, revoke delegation, audit and request reports. |
| Delegation | Admin 1..N and specialist roles are assigned and revoked only by Super Owner; scopes are explicit, bounded, revocable and audited. |
| Enforcement | Every sensitive action is authorized server-side against canonical owner identity; client role flags are never trusted. |
| Private content | Owner access/intervention is purpose-bound, step-up authenticated, legally/privacy-notice compliant and immutably audited. |
| Credential recovery | Owner may initiate secure recovery/reset; existing passwords, hashes, MFA secrets, recovery codes and tokens are never exposed in plaintext. |
| Control console | Every owner capability must be represented by a functional console action or documented emergency backend operation. |
| Verification | Every requirement maps to implementation, rules, tests and GitHub run/SHA evidence. |
| Status | Governance approved; complete code-level implementation and test coverage remain to be audited and proven. |

Source of authority: `docs/governance/FULL_PLATFORM_FINAL_CONSTITUTION_LOCK.md`, effective 2026-11-27 11:09:33 UTC. This record does not claim that the features are already implemented.

### RET-006 — Owner clarification: no bilateral retention consent; sender deletion controls and recipient save right (28 November 2026)

**Authority:** Explicit owner clarification in X-MOOD PLATFORM 2026 — HQ, 2026-11-28. This entry supersedes the bilateral-consent portion of RET-004. RET-004 remains historical only where it records the prior deferral; it is no longer an active open decision about requiring both chat participants to consent.

- No bilateral consent, second-participant approval, veto or consent workflow is required for the platform retention policy or for the sender to exercise the authorized deletion controls.
- The recipient may locally save eligible received media subject to entitlement and server-side security/access checks. The sender cannot veto the recipient's save. Local saving does not extend server retention.
- The sender has two separate controls: **Delete for me** (hide only for the sender) and **Delete for everyone** (server-side removal/revocation of the sender's own sent message/media for both participants, subject to authorization, audit, legal holds and safe deletion). A recipient cannot delete another sender's content through the sender-only control.
- Delete for everyone cannot erase a recipient's previously saved local copy or other independent copy outside X-MOOD PLATFORM's server control.
- Retention durations remain unchanged: temporary private conversation full deletion after 4 hours from last server-recorded activity; normal media 4 hours/text 7 days; important media 4 hours/text 30 days. Both parties receive the applicable notice.
- Retention mode remains a platform policy state; no bilateral negotiation or consent gate is introduced. This entry does not create a new mode selector or change the existing mode classification.
- **Policy status:** APPROVED / CLOSED as to bilateral consent and sender/recipient authority.
- **Implementation status:** must be verified in code, emulator tests, rules and deletion/retention races. Approval is not evidence of full implementation.
- **Production boundary:** no live deletion worker/schedule activation, production Firebase mutation, deployment, billing or production data deletion is authorized. Real-device and production acceptance remain deferred to experimental pilot launch.

Arabic owner clarification: .
