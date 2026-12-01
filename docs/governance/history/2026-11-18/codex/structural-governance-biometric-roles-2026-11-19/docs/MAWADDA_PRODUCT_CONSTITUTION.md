# دستور X-MOOD PLATFORM | X-MOOD PLATFORM Product Constitution

**Status:** Approved product baseline; implementation and release readiness are tracked separately.
**Product name:** X-MOOD PLATFORM | X-MOOD PLATFORM
**Primary tagline:** حين تلتقي القلوب… تبدأ الحكايات.
**English tagline:** Where Hearts Find Their Story.

This document is the highest-level product and engineering reference for X-MOOD PLATFORM. Every feature, UI flow, backend service, data model, security rule, test, operational procedure, and release decision must align with this constitution and the approved amendments recorded in the project. If an implementation conflicts with it, stop and reconcile the conflict before shipping. A documented requirement is not proof of implementation.

The companion [Comprehensive Product Vision](MAWADDA_COMPREHENSIVE_PRODUCT_VISION_2026.md) describes the complete product experience and system scope. The [Approved Decisions and Traceability Register](MAWADDA_APPROVED_DECISIONS_AND_TRACEABILITY.md) records the source decision, current implementation state, and acceptance gate for each major requirement. The [Brand and Product Experience Specification](MAWADDA_BRAND_AND_PRODUCT_EXPERIENCE.md) governs visual identity and experience. These documents are complementary and must be reconciled together whenever an approved decision changes. The constitution prevails for binding policy; the latest explicit owner-approved amendment prevails over superseded draft wording.

## 1. Mission and product principles

## Owner identity and authority model

- X-MOOD PLATFORM has one human platform owner: the same person is both **Owner** and **Super Owner**. These are two descriptive names for one trusted identity, not two people, two independent accounts, or two separate owner profiles.
- The platform must maintain one canonical owner UID. Any internal `platformOwner` / `superAdmin` role labels or legacy claims are aliases of that same verified owner identity, never independent ways to create a second owner.
- All privileged owner actions, audit records, payment approvals, room broadcasts, pricing changes and recovery operations resolve to that canonical owner identity and are protected by server-side authorization, recent MFA/step-up and immutable audit evidence.
- The owner may delegate narrowly scoped moderator/operator tasks where explicitly supported, but delegation never grants or transfers the unique owner identity.

## Owner-configurable coin purchase channels

- Coin acquisition supports two separately controlled channels: (1) direct/manual purchase requests handled personally by the owner, and (2) optional automated checkout through a future payment-provider integration.
- Manual contact is the default supported channel. Members may choose an owner-configured package or request a custom quantity. Custom-quantity requests are always handled through the member's direct conversation with the single owner; the owner may send payment instructions and agree a price/quantity there.
- Automated payment is a future capability, not enabled merely by configuring a bank account or displaying payment details. It requires a selected and contracted provider, verified server-to-server payment events, signature validation, idempotency, refunds/chargebacks, reconciliation, fraud controls, tax/legal review and explicit owner activation.
- The owner can enable/disable each payment channel and configure which packages are available. Automated checkout may be enabled for selected fixed packages only. Custom quantities remain owner-negotiated/manual unless a separately approved future specification explicitly changes that rule.
- No coins are issued until either the owner manually approves an externally verified payment or a fully integrated, owner-enabled provider confirms a valid payment server-to-server. Client redirects, screenshots, member declarations, browser callbacks and unverified webhooks never mint coins.
- Never store raw bank credentials or payment-card data in X-MOOD PLATFORM. Provider secrets belong in managed secrets storage, not Firestore documents or client apps.


X-MOOD PLATFORM is a multilingual, cross-platform social community for friendship, purposeful connection, and serious relationships, including dating and marriage goals where lawful and age-appropriate. Build a distinctive, trustworthy, elegant, accessible, and culturally respectful experience.

Priorities, in order:
1. Safety, privacy, dignity, consent, and legal compliance.
2. Correctness of identity, authorization, financial records, and data lifecycle.
3. Reliability, accessibility, performance, and understandable UX.
4. Coherent product experience and visual quality.
5. Growth and monetization only when transparent and non-manipulative.

Never fake functionality, balances, purchases, verification, availability, analytics, or completion. Do not use dark patterns, deceptive boosts, undisclosed surveillance, plaintext passwords, or client-controlled authority.

## 2. Languages, platforms, and adaptive experience

- Arabic, English, French, and Spanish; full RTL/LTR handling including mixed-direction text, dates, numbers, and accessibility labels.
- Target Android phones/tablets, iPhone/iPad, Windows, macOS, Linux, and modern web browsers.
- Design adaptively for screen size, aspect ratio, orientation, input method, and platform conventions; do not merely scale a phone layout.
- Verify touch, mouse, keyboard, portrait/landscape, screen readers, contrast, reduced motion, network failure, and low-performance devices.
- Do not claim platform support until that platform has a successful build and meaningful smoke tests.

## 3. Brand and visual identity

- Arabic brand: X-MOOD PLATFORM; Latin brand: X-MOOD PLATFORM.
- Core palette: deep burgundy and champagne gold, supported by pink, crystal cyan, and royal blue.
- Visual language: refined, warm, cinematic, balanced glassmorphism; maintain readability and performance.
- Logo concept: sculptural intertwined flowing paths forming a heart-like meeting symbol, not a flat generic heart; provide simplified vector/app-icon variants and high-quality hero artwork.
- Intro motion: paths meet, form the symbol, pulse, then reveal name/tagline; provide skip and reduced-motion behavior.
- Shared themes: Romantic, Modern, Classic; available without gender stereotyping.
- Shared background library may include Moonlight & Silk, Rose & Heart-light, Royal Terrace at Sunset, and Crystal Cyan/Blue Moonlight.
- One-to-one chats and rented public/private rooms retain their own independent backgrounds; general romantic backgrounds must not overwrite them.

## 4. Launch background and background management

- The exact approved launch background must be bundled locally and serve as the stable fallback whenever a remotely managed background fails, is unavailable, invalid, or offline.
- No blank surface and no unrelated silent substitution on failure.
- A replacement fallback requires explicit owner approval and publication through the reviewed, versioned workflow.
- Owner background management must support approved placement targeting, upload/replace/select, previews for phone/tablet/desktop and portrait/landscape, crop/focal point, contrast overlays, reduced motion, optimized responsive assets, fallback verification, draft/preview/publish/disable/rollback, and audit history.
- Restrict storage paths, file types, dimensions, sizes, ownership, and publication. No arbitrary remote URLs or client-side privileged writes.
- Global backgrounds never override private-chat or rented-room backgrounds.

## 5. Accounts, registration, and member profiles

- Support registration, sign-in, sign-out, guest/onboarding flows where approved, email verification, password reset, and secure account recovery.

- **Real email ownership verification:** registration must send a genuine, single-use, time-limited email action link to the exact address supplied by the member. The account remains `emailVerified === false` and profile completion/reward gates remain closed until the trusted authentication provider confirms the link was successfully redeemed. Do not trust a client-side success flag or a manually edited profile field.
- The pending-verification screen must explicitly tell the member to check Inbox and also Spam/Junk, because the activation message may be filtered there. Ask them to mark the message as important / move it to Inbox / add the sender to trusted contacts where their mail provider supports it; do not promise that this guarantees delivery.
- After successful verification, return the member through a validated app link/deep link to the X-MOOD PLATFORM continuation screen to complete profile data. Handle expired/used links safely and offer a rate-limited resend flow without revealing whether arbitrary email addresses have accounts. Verification status and the recurring 500-coin reward for each eligible 90-day email verification cycle are granted atomically/server-side only after provider confirmation; each cycle can be rewarded once only.
- Configure the official sender domain, SPF, DKIM, and DMARC; use a recognizable X-MOOD PLATFORM sender and tested deliverability. Never include passwords, access tokens, or reusable secrets in email links. Do not log raw action codes.
- A verified identity is not automatically a completed member profile.
- Profile fields: full name, unique username, age, profession, Arab country, region, gender, marital status, bio (maximum 500 characters), interests, and structured goals.
- Profile editing, privacy, visibility, media, and username reservation must be server-validated and tested.

- **Verified-member personal social links:** a member with currently active, server-confirmed biometric verification may add optional personal profile links for Instagram, X/Twitter, Facebook, and WhatsApp. Show the selected links as clearly labeled external-profile icons/links on that member's public profile wall when another member visits it, subject to the profile's visibility/privacy settings. This is a free verification benefit, not a paid feature.

- **External account connection is ownership verification, not URL entry:** Instagram, Facebook, and X/Twitter profile badges may show “Connected and verified” only after the member completes the provider's official authorization flow and X-MOOD PLATFORM's trusted backend validates the returned identity/account ID. Store provider subject ID, normalized public profile URL/handle, scopes, connection status, timestamps, and revocation/expiry metadata; never store provider passwords. Use authorization-code flows with transaction-bound state and PKCE where supported, least-privilege scopes, server-side token exchange, encrypted token storage only when needed, and disconnect/revocation handling. Revalidate connections periodically and hide the verified badge/link when revoked, invalid, or no longer eligible.
- **Instagram limitation:** official Instagram API access is limited to eligible Professional (Business/Creator) accounts; do not claim OAuth ownership verification for ordinary personal Instagram accounts where Meta's supported API does not provide it. Explain the eligibility requirement and keep the account unverified rather than falling back to a pasted URL. Meta's current API collection documents this Professional-account limitation. <https://www.postman.com/meta/instagram/documentation/6yqw8pt/instagram-api>
- **Facebook and X:** use each provider's current official OAuth/API product and approved permissions; verify the provider-returned account identifier on the backend, subject to provider app review, access tier, rate limits, and policy. Do not infer identity from a public URL or username alone.
- **WhatsApp distinction:** WhatsApp consumer accounts do not offer a general-purpose consumer OAuth identity-link flow equivalent to Facebook/X. For an individual's WhatsApp contact, verify control of the phone number using a one-time code delivered through an approved SMS/voice verification provider (or an officially supported WhatsApp verification route where available), then let the member explicitly publish the resulting wa.me contact link. Label this “Phone number verified” rather than falsely claiming “WhatsApp OAuth connected.” WhatsApp Business accounts may use Meta's official WhatsApp Business Platform onboarding/Embedded Signup where the product actually needs a Business account integration; do not represent that as verification of an ordinary personal account.
- Members may disconnect any provider at any time. Disconnecting, provider revocation, or failed revalidation removes the connected badge and hides the public link immediately. Profile visibility and member consent still apply. Request only identity/profile scopes needed to prove account control; do not request message, contacts, posting, or analytics permissions for a simple profile badge.

- Store only the profile URL/handle returned or validated against the connected provider identity; do not accept a different pasted URL and mark it verified. Reject unsafe schemes, credentials, deceptive subdomains, malformed URLs, and shorteners. The member explicitly chooses what to publish.
- The member can add, edit, remove, and hide each link independently. Do not publish a link until the member explicitly saves it. Expiry, revocation, or loss of active biometric status hides/disables these links from other visitors and prevents new edits until eligibility is restored; preserve the member's saved values privately so they can decide whether to republish after re-verification. Enforce this on the trusted backend and profile read path, not only in the UI.
- Approved email-verification reward: 500 coins for every successfully completed eligible 90-day email verification cycle, atomically linked to that cycle and ledger; one credit maximum per cycle.
- Registration is fail-closed until explicitly enabled by the owner. Minimum registration age cannot be below 16; romantic dating/marriage goals are 18+.
- Self-declared age is not robust age assurance. Stronger age assurance, minor safety, market-specific legal review, and safeguarding are launch gates.
- Initial device-authentication option: Android BiometricPrompt and Apple LocalAuthentication may be used for optional device-local user presence. X-MOOD PLATFORM receives only the local OS result and must not collect or upload biometric images, samples, or templates for this local-auth path. These APIs do not prove civil identity, liveness, or a cryptographically verifiable server assertion. **Security decision:** a local prompt result or client-reported success must not grant the 1,500-coin reward, biometric verification badge, verified-link entitlement, or any other server-trusted biometric privilege. The 1,500-coin reward remains disabled fail-closed until challenge-bound cryptographic device proof, fresh nonce, UID/platform/key binding, signature verification, replay protection, revocation/expiry, atomic idempotent ledger credit, and physical-device acceptance are implemented. A specialist verification provider may be evaluated after security/privacy/legal review. Never infer gender or other sensitive traits from voice.

### 5.3 Mandatory privacy-policy notice and pre-entry acknowledgement (approved requirement)

- A current, versioned X-MOOD PLATFORM Privacy Policy must be accessible in the selected language and presented for review before a person creates a member account or enters the service as a guest. A person must affirmatively acknowledge the applicable policy before registration submission, guest-session issuance, joining a room, opening a direct conversation, or accessing member/guest content. Do not treat continued browsing, a preselected checkbox, or silence as acknowledgement.
- The public landing page may expose the policy, help, and registration/guest entry controls, but no protected member or guest content or interactive service is available until the required acknowledgement is recorded. If a guest later converts to a registered account, carry forward the guest acknowledgement only if the policy version and notice scope are identical and the record can be reliably bound to the new account; otherwise request acknowledgement again.
- Store a durable acknowledgement record containing the policy/notice version and content hash, locale, timestamp from the server, actor type (registered member or guest), authenticated UID or pseudonymous guest-session ID, app/build version, and the acceptance event. Record subsequent policy-version changes and require renewed acknowledgement when materially changed terms or applicable law require it. Collect no unnecessary device fingerprint or location data merely to prove acknowledgement.
- The notice must clearly explain the owner-only silent review capability in Section 7.1, including that the owner may access direct conversations (including active and ended conversations) and member/guest files, that individual review events do not trigger a real-time participant notification, and that internal audit evidence is retained. Explain the available owner participation display modes: “إدارة منصة X-MOOD PLATFORM”, “Super Owner”, and “مجهول”.
- The privacy policy must separately identify data categories, processing purposes, retention periods/criteria, recipients/processors, international transfers where relevant, security controls, member/guest rights, complaint/contact routes, and any applicable legal bases. Do not claim that a click-to-accept alone legalizes processing that otherwise lacks a valid legal basis. Obtain separate, freely given consent for optional biometric processing where required; never bundle biometric consent into general privacy acknowledgement.
- Guests receive a guest-specific notice and acknowledgement before a guest session or access to any guest/member content. Explain guest data collection, session lifetime, storage, moderation, review, deletion, and conversion to a registered account. A guest must not be treated as having accepted the policy merely by opening the public landing page.
- If a person declines or withdraws acknowledgement where withdrawal is legally available, do not create a member account or issue/continue a guest session for processing that requires the acknowledgement; provide a clear exit and applicable data-rights route. Preserve only records that must lawfully be retained, with access restricted.
- **Implementation status:** a versioned member acknowledgement is now implemented in Flutter and Cloud Functions: a pre-signup affirmative checkbox, a server-stored version/hash/locale/app-version record, a post-login gate, and a server check before member profile completion. The current Arabic notice is explicitly a technical draft, not the complete legally reviewed policy. Guest-session/content gating, full localized policy text, policy migration/re-acknowledgement workflow, processor/transfer/retention/contact particulars, DPIA, jurisdictional legal review, and additional negative tests remain open. Do not treat this partial acknowledgement flow as launch approval.

## 6. Social content and discovery

- Profiles, posts, photos, videos, albums, comments, reactions, sharing, saving, stories (24 hours), followers/friends, visitor analytics, and privacy controls.
- Discovery should use transparent, explainable signals and user controls; compatibility summaries must not claim scientific certainty.
- Boosted discovery must be clearly labeled as paid promotion.
- Add icebreakers, daily prompts, interest-based discovery, events, and creator tools without manipulative engagement patterns.
- Media access, visibility, moderation, reporting, retention, and deletion are enforced server-side.
- The member inbox is a bounded, recent-first projection of eligible one-to-one chats. It includes peer identity, safe last-message preview, timestamp and unread state; the server enforces participant membership, account standing, two-sided block restrictions and read-receipt authorization on every request.
- If either participant blocks the other, neither party can retrieve the conversation through the inbox, read messages, or update read receipts. Unblocking restores access only after all other account and membership checks pass.


## 7. Messaging, notifications, and safety

- Direct messages and group/room messaging with participant authorization, request/accept controls where applicable, pagination, delivery/read receipts, notification preferences, and push notifications.
- Text, voice messages, stickers, sounds, images, GIFs, and video according to role, room policy, and validated limits.
- No message body in notification previews by default.
- Free link permission for successfully biometrically verified members: they may share YouTube, Facebook, Instagram, and X (Twitter) links in one-to-one private chats, public-room chats, and rented private-room chats. This is an entitlement of verified status, not a paid subscription.
- The same verified-member permission applies only to direct HTTPS destinations on YouTube, Facebook, Instagram, and X/Twitter official domains (including youtu.be and youtube-nocookie.com); shorteners such as t.co remain blocked until safe redirect verification is implemented. Unsafe schemes, credentials, deceptive hosts, and obfuscated links remain blocked.
- Biometric verification status must be written and maintained only by the trusted verification backend. A status of `verified` is eligible only with a valid future `expiresAt` timestamp and no `revokedAt`; clients cannot self-assign or retain a verified status after expiry, revocation, or failed re-check.
- Members without successful biometric verification cannot send links. Room owners and authorized room moderators retain their existing room-scoped Facebook/Instagram/YouTube permissions; the platform Super Owner retains the separately defined server-verified HTTP/HTTPS any-domain exception.
- Blocks, reports, appeals, moderation cases, and safety workflows must be usable and auditable.
- Adult/minor private-contact safeguards must be enforced on the server, not only hidden in UI.
- The sole platform owner has a separately defined, owner-only content-review capability described in Section 7.1. It is disclosed in the privacy policy before any member or guest enters the service. The capability is not delegated to moderators, support agents, AI characters, or ordinary staff.
- A silent owner review does not emit a real-time notice to the conversation participants, alter message read receipts/read state, or send a push notification. This is not undisclosed processing: the general privacy notice must plainly describe the owner's ability to review conversations and member/guest files, the categories of data involved, purposes, safeguards, retention, and applicable rights.
- Product authorization to open the review console without a report or case does not itself establish a lawful basis for every access or make blanket monitoring lawful in every jurisdiction. Actual processing remains subject to mandatory law, necessity/proportionality, data-protection principles, and jurisdiction-specific legal review before launch. Do not present user acknowledgement as a substitute for a valid legal basis.
- The owner must not impersonate a real member. Anonymous participation means only that the member-facing display label is “مجهول”; the authenticated owner identity remains known to the backend and is recorded in tamper-evident audit evidence.

### 7.1 Sole-owner conversation and member/guest-file review authority (approved requirement)

**Authority and scope**
- The sole platform owner is the only Super Owner and the only principal permitted to use this capability. The owner may open the review workspace at any time without requiring a member report, safety ticket, court order, or case reference as a product-level precondition. This product permission does not override mandatory legal limits or establish a lawful basis by itself.
- Review scope includes any one-to-one direct conversation, whether active or ended, and member/guest files and media stored or processed by X-MOOD PLATFORM, subject to technical availability, retention/deletion state, legal holds, and applicable law. The console must distinguish available, expired, deleted, legally held, and inaccessible records; it must never fabricate or restore content that no longer exists.
- Reading is read-only by default. It must not send messages, alter content, change conversation membership, mark messages as read, modify read receipts, trigger typing/presence indicators, or send an immediate notification to participants.
- A separate announced-review action may display an explicit administrative notice/message to the affected participants. The owner chooses silent review or announced review for each review session; the UI must show the selected mode before opening the content.
- The silent mode suppresses per-event real-time notice only. It must not be described as invisible or undisclosed processing: the published privacy policy and pre-entry acknowledgement must explain the capability in advance.

**Owner participation and visible identity**
- The owner may participate in a conversation using one of three member-facing labels: “إدارة منصة X-MOOD PLATFORM” (X-MOOD PLATFORM Management), “Super Owner” (Super Owner), or “مجهول” (Anonymous).
- In anonymous mode, participants see the sender label “مجهول” and no owner profile identity is displayed to them. The backend must still bind the message to the authenticated owner UID and the platform-owner claim, and the internal audit record must preserve the true actor identity.
- Anonymous mode is not impersonation: the owner must not select, copy, or speak through another member's account, avatar, username, or identity. The message must be internally attributed to the owner even when the member-facing label is anonymous.
- The owner identity and message provenance must remain recoverable to the owner through protected audit records. Moderators and ordinary support roles must not gain access to the true identity or the review workspace.

**Authorization, audit, and safeguards**
- Enforce owner identity through the trusted backend using the server-managed `platformOwner` claim, recent authentication and fresh MFA/step-up for sensitive review sessions. Never rely on Flutter route visibility, client booleans, role strings, or client-supplied UIDs as authorization.
- Create an append-only, tamper-evident audit event for every attempt and action, including denied/failed access, review start/end, conversation/file identifier, data category, selected mode, actor UID, session/authentication assurance, server timestamp, outcome, and policy version. A case/reason field may be recorded when voluntarily supplied but is not a product-level prerequisite for the owner's ability to open a review session.
- Audit logs must be inaccessible for alteration/deletion by moderators and ordinary administrators. Protect them from generic cleanup jobs and retain them according to a documented lawful retention schedule. Alert the owner to anomalous access patterns and possible owner-account compromise.
- Keep review reads isolated from ordinary member read-state and notification pipelines. Test that silent review cannot increment unread/read markers, emit push notifications, reveal presence, or mutate message/file data.
- File review must use scoped, short-lived server-authorized access; prevent public URL leakage, uncontrolled bulk export, and access by any other role. Log previews, downloads, exports, and failed access separately. Apply malware scanning and safe rendering to uploaded files.
- The review console must provide filters for conversation/member/guest, date, file category, active/ended state, and review mode, with pagination and access-denied/expired/deleted states. Bulk access/export requires separate risk controls and must not be enabled merely because individual review is permitted.
- The capability must be covered by a data-protection impact assessment and jurisdiction-specific legal review before production use. Where applicable law requires additional limits, notices, rights, or restrictions, enforce them in policy and backend; do not use acknowledgement as a waiver of non-waivable rights.

**Implementation status:** partial technical foundation only. The backend now validates owner-only silent one-to-one conversation review requests without requiring a case reason, discovers a member's bounded direct-conversation list, and returns up to 50 messages through a read-only callable. The Flutter owner console exposes this limited flow. Owner review MFA is revalidated; authenticated denials and review/list access attempts are recorded server-side. The owner can now send administrative messages into an existing two-member conversation using the three approved labels; the backend stores the true owner UID and appends an audit record, while member chat displays only the selected label. The full conversation/file/guest review scope, exhaustive pagination, announced mode, comprehensive no-side-effect tests, tamper-evident audit chain, and legal/DPIA approval remain open. Do not expose the feature as production-ready until every release gate passes.

## 8. Rooms, events, and communities

### Guest Preview participation policy (approved amendment — 14 November 2026)

- A guest receives **60 minutes of access in each rolling 24-hour window**, measured and enforced by trusted server time and bound to the anonymous Firebase Auth identity. Sign-out, app restart, reinstall, a second device, or changing the client clock must not extend or reset the allowance.
- During the active guest window, the guest may browse public discovery/catalog/ads and join **public rooms only**. In those public rooms the guest may **send and receive text messages and audio/voice messages**.
- Guest room participation is limited to text and audio. Images, GIFs, video, PDFs, documents, arbitrary files, stickers and other media are not available to guests.
- Guest in-app microphone capture and uploaded room audio are capped at 60 seconds and must match the server/scanner limit. The same 60-second ceiling applies to all direct conversations and member rooms; no role or room receives a longer recording allowance.
- Guests may not open or send direct/private messages, join private rooms, rent rooms, moderate rooms, send/receive gifts, read or write a wallet, transfer/top up coins, claim rewards, purchase items, or use member-only features.
- The server must check guest-session validity and room/message permissions on every join, send, read, and media-finalization operation. UI-only restrictions are insufficient. Session expiry must immediately deny protected guest content/actions; it must not delete the guest's privacy acknowledgement or unrelated audit evidence.
- Guest age is unknown and must remain unknown: guest onboarding collects no age, date of birth, or age band. Guests may join only public rooms explicitly approved and actively moderated as `all_ages` / `general-audience`; they must never enter adult-only or age-restricted rooms. This supersedes any earlier proposal to ask guests for a minimum age band.
- Emulator tests may advance/reset the guest-session clock by changing emulator fixture data or using an isolated test clock. No production client, callable, or administrative UI may accept a client-supplied time override.
- **Implementation status — 14 November 2026:** the guest preview runtime is implemented in the development branch: age-free guest profile setup, server-authoritative 60-minute/24-hour session lifecycle, public-room discovery restricted to approved general-audience rooms, join/send/read/audio authorization, text/audio room UI, in-app microphone recording and playback, and emulator integration coverage for guest/member interaction and prohibited operations. This is CI/emulator evidence, not physical-device acceptance. Cross-device/recreated-anonymous-identity abuse resistance, App Check/device attestation, and native UI-to-callable device smoke tests remain release blockers.

- Owner-created public rooms and rented private rooms with capacities 5, 10, 25, 100, and up to 1,000 where infrastructure and moderation capacity justify it.
- Configurable rental price/duration, scoped moderators, invitations, member controls, room-specific backgrounds, and room-specific finance.
- Public-room media permissions: members may use text, voice messages, stickers, and sounds; moderators may use approved static/animated images; owners have broader approved media permissions.
- Private-room media may include voice/audio/image/GIF/video subject to validation and safety controls.
- All live microphone recordings and chat/room audio messages are capped at 60 seconds per recording in direct member conversations, public rooms, and rented private rooms, for members and guests subject to their role permissions. No direct-chat or room exception exists. The trusted scanner and backend enforce the same 60-second maximum; the client timer is usability only. Video, image and GIF limits remain governed by the economic media policy and server-side caps documented in the comprehensive vision.
- Events, polls, contributions, statistics, supporter rankings, and room leaderboards.
- Room rank derives from authentic activity and coin contribution, not undisclosed paid ranking manipulation.
- Rental billing, moderator assignment/revocation, mute/remove, event controls, and financial records require trusted backend authorization and audit.

## 9. Wallet, coins, transfers, and rewards

- All balances and financial mutations are server-authoritative. Never trust client balances, prices, commissions, eligibility, or purchase claims.
- Coin transfer uses a quote and atomic transaction: sender gross debit, recipient net credit, platform fee, and immutable ledger records linked by one transfer ID.
- Sender history shows gross amount, fee, recipient identifier, and net delivered. Recipient history shows net received, sender identifier, transfer ID, and timestamp.
- Example configurable commission: 20%; a 1,000-coin transfer yields 800 to recipient and 200 platform fee. This is an example, not a hardcoded rate.
- Idempotency, stale-quote rejection, replay safety, reconciliation, and auditability are mandatory.
- Coin packs and custom coin requests require owner-configured offers and verified payment before credit. Purchases must use platform-compliant payment verification.
- Rewards include daily attendance, hourly community-density rewards, six-hour level progression, seven consecutive-day streaks, and clearly disclosed ad rewards. Every reward is configurable, anti-fraud protected, and exactly-once.
- Ads must disclose conditions and time requirements; merely opening an ad must not count as completion.
- No real-money purchase or production balance until payment, fraud, refund, reconciliation, and legal controls are tested.


### 9.1 Super Owner financial controls and exceptional coin actions

- The platform Super Owner must have server-enforced emergency controls to pause/resume each financial operation independently and a global financial freeze: coin top-ups/purchases and crediting, coin transfers, wallet refunds/redemptions/withdrawals where supported, rewards/bonuses, and administrative balance adjustments. A freeze must stop new requests at the trusted backend, including requests from already-open clients; UI disabling alone is insufficient. Define safe handling for in-flight payments/transfers and reconcile provider callbacks before resuming.
- Provide member-level restrictions as well as platform-wide switches. A member-level restriction may block sending, receiving, purchasing/top-up, refund/redemption, or all wallet activity independently, with a reason, start time, optional expiry/review date, and authorized restoration.
- The Super Owner may order a documented coin adjustment, partial forfeiture, or full coin-balance forfeiture to the platform treasury/forfeiture ledger where a substantiated fraud, exploit, chargeback abuse, or serious policy violation justifies it. A suspicion alone should normally trigger a temporary hold/freeze and investigation, not irreversible confiscation.
- Every hold, freeze, release, deduction, forfeiture, and zero-balance action requires fresh step-up/MFA, a specific target UID, explicit operation type and amount, a mandatory reason/case reference, a pre-action balance/impact preview, and a separate final confirmation. High-impact actions must be protected against accidental repeat with idempotency keys.
- Execute balance changes atomically on the server and record immutable, double-entry ledger postings linked to a unique adjustment ID: member debit, platform treasury/forfeiture credit, actor UID, target UID, amount, currency/coin type, reason/case, timestamp, prior and resulting balances, and any related transaction/payment IDs. Never edit or delete historical transactions, silently overwrite balances, create negative balances, or treat a ledger adjustment as a payment-provider refund.
- Preserve purchase/refund-provider reconciliation and applicable consumer/payment law. Do not confiscate cash or claim a cash refund merely by changing a virtual coin balance. Show the affected member a clear notice and a review/appeal route unless disclosure is temporarily restricted by a lawful, documented investigation requirement.
- Audit records must be append-only and reviewable; log failed attempts and reversals as well as successful actions. Reversal is a new compensating ledger transaction, never deletion. Add operational alerts for global freezes, unusual deductions, bulk actions, and owner-account compromise.
- These controls are owner-only; no room owner, moderator, support agent, AI assistant, or client-supplied role may invoke them. The platform must remain able to restore service safely after investigation and reconciliation.

## 10. Stores, premium, and entitlements

- Stores: profile features, coin packs, titles/badges, premium benefits, and biometric elite features where approved and lawful.
- Owner-configurable prices, durations, limits, categories, availability, and entitlement rules.
- Approved premium features: animated avatar frames; colored/animated usernames; advanced profile analytics; professional profile layout and pinned sections; boosted discovery with clear labeling; profile themes/backgrounds; visitor greeting; VIP memberships/badges/tiers; hide coins; controlled ghost mode with audited identity access.
- Entitlements must be server-verified, time-bounded where applicable, revocable, and consistent across devices. UI visibility alone never grants a paid benefit.

## 11. Media retention and storage

- Proposed lifecycle: chat/room media deleted after 4 hours; profile/album images after 7 days; avatar/cover images after 30 days; stories after 24 hours.
- Retention jobs must be server-side, observable, retryable, and tested. Communicate clearly that downloaded or externally copied media cannot be guaranteed to disappear.
- Validate MIME, actual file content, size, dimensions, ownership, malware/content policy, access, and retention. Default-deny Storage until secure upload/download flows exist.

## 12. Super Owner and platform governance

- The platform owner requires server-verified `platformOwner` claim, MFA/step-up verification, session freshness, secure recovery, least privilege, and immutable audit records.
- Owner console roadmap: member lookup and account controls; registration and age policy; wallet/coin commission and reconciliation; coin packs and stores; premium entitlements; rooms and rentals; moderation, reports, appeals, blocks; platform settings and feature flags; notifications; advertising; analytics and health; backups/recovery; incidents; localization; brand/content/identity; backgrounds and visual assets.
- Account recovery must use secure reset or temporary credentials with forced change; never expose existing passwords.
- Emergency freeze, session revocation, audit review, and recovery procedures must be designed and tested.
- Administrative authority is absolute only within lawful, disclosed, secure, auditable platform governance—not unrestricted covert access.


### 12.1 Sovereign Cloud Operations and Data Lifecycle Center

- Add a dedicated **Cloud Operations & Data Lifecycle Center** to the platform Super Owner console. It is an owner-only operations area for controlled maintenance, cleanup, retention enforcement, storage reconciliation, cache/index refresh, and recovery—not a generic destructive “reset everything” button.
- Provide separately scoped operations with previewable counts/bytes/date ranges and explicit targets:
  1. **Chat cleanup/reset:** purge selected direct-chat or room-message history by selected conversation/room, date range, or approved global scope. Clearly state that this removes server-held message history and may affect participants. Never delete member accounts, blocks/reports/appeals, moderation/safety evidence under hold, or financial/audit records as a side effect.
  2. **Cloud media cleanup:** identify and remove expired, orphaned, rejected, duplicate, or owner-selected media objects in Firebase Storage and their corresponding metadata/references. Include images, videos, audio, GIFs, temporary uploads, generated thumbnails, and obsolete media derivatives. Reconcile Firestore references, Storage objects, CDN/cache copies, and lifecycle queues; do not assume deleting a Firestore document deletes the underlying object.
  3. **Obsolete advertising cleanup:** archive or purge ended/expired campaigns and their obsolete creative assets, while preserving campaign billing, impressions/clicks needed for accounting, consent/legal evidence, dispute records, and any active or scheduled campaigns. Never remove current ads merely because they are old by upload date.
  4. **Platform maintenance/refresh:** run health checks, retry failed retention jobs, reconcile storage metadata, refresh derived indexes/caches/configuration, and enter/exit maintenance mode. Firebase-managed infrastructure must not be described as “restarted” unless the relevant service actually supports and confirms that operation; prefer safe supported maintenance actions over destructive recreation.
  5. **Storage and database hygiene:** report usage, orphan candidates, expired records, failed deletions, stuck jobs, and estimated reclaimed bytes before action; support scoped cleanup by category and time window.
- **Preview-first execution:** every destructive job must first create a dry-run report showing exact collections/buckets/paths, item counts, estimated bytes, date range, exclusions, affected members/conversations/campaigns, expected effects, and whether recovery is available. The preview must be generated server-side from current data and expire after a short period; execution must bind to that exact preview/version so changed scope requires a new preview.
- **Strong owner confirmation:** require server-verified platformOwner, fresh MFA/step-up authentication, a typed confirmation phrase naming the operation/scope, a reason/ticket, and a second explicit confirmation for global or irreversible purges. Recheck authorization and scope immediately before execution. UI flags are never authority.
- **Safe execution:** enqueue idempotent, resumable, rate-limited background jobs; process bounded batches; checkpoint progress; handle partial failure and retries; expose pause/cancel where safe; prevent concurrent overlapping purges; and provide completion/failure summaries. Never run an unbounded delete from a mobile client or one long callable request.
- **Quarantine and recovery:** where legally and technically appropriate, move candidates to a time-limited quarantine/soft-delete stage before permanent purge. Verify backups and restore points before high-impact operations. Provide restore/rollback for reversible actions; clearly mark permanent object deletion and provider/CDN propagation as potentially irreversible. A backup is not considered valid until restore drills succeed.
- **Protected records (never bulk-purged by this center):** wallet balances and immutable financial ledgers; coin transfers, purchases, refunds, payment and tax/accounting evidence; admin/security audit logs; authentication and account recovery evidence; consent and privacy-rights records; verification/revocation records required for security or law; abuse reports, appeals, moderation cases, legal holds, and records subject to retention obligations. Any exceptional lawful deletion must use a separate reviewed privacy/legal workflow with scoped evidence and auditable approvals, not a generic reset.
- **No account/data wipe by implication:** clearing chats or media must not delete member accounts, profiles, friendships/blocks, room ownership, wallet balances, entitlements, or unrelated content unless each data class is explicitly included in a separately approved operation and legally eligible for deletion.
- **Immutable audit and transparency:** record requester UID, MFA freshness, reason/ticket, preview ID/hash, exact scope/exclusions, counts/bytes, job ID, timestamps, each batch outcome, failures/retries, recovery status, and final result. Log denied and cancelled attempts too. Notify the owner on completion/failure and retain a human-readable operation history.
- **Safety controls:** emergency stop, global maintenance lock, concurrency limits, budget/cost estimate, anomaly alerts, retention/legal-hold checks, environment/project identity checks, and hard prohibition on running production cleanup from development/test credentials. No operation may silently target a different Firebase project.
- **Release gate:** this capability is not live until the backend job engine, IAM/owner/MFA checks, dry-run binding, quarantine/restore, storage reconciliation, legal-hold exclusions, emulator/integration tests, backup restore drills, and production runbook are independently reviewed. The Flutter panel must clearly distinguish available, preview-only, and not-yet-enabled operations.

## 13. Owner-managed brand and content

- Dedicated owner console section for platform identity and approved public content.
- Edit approved descriptions/about text in Arabic, English, French, and Spanish.
- Manage logo variants and approved visual assets; support drafts, preview, publish, rollback, and audit.
- Manage official Facebook, Instagram, WhatsApp, and X links. Links remain hidden/disabled until real official URLs are supplied and explicitly approved. Never invent URLs.
- Legal/copyright notice currently approved for display:
  "© 2026 جميع الحقوق القانونية والتجارية والتقنية محفوظة لصالح مجموعة Production Home Company 2022. يُمنع نسخ أو إعادة استخدام أو استغلال أو تعديل أي جزء من المنصة أو هويتها أو محتواها دون إذن كتابي مسبق من أصحاب الحقوق."
- A notice is not a substitute for trademark registration, legal advice, or proof of ownership.

## 14. Security and engineering rules
- Enforce active account standing server-side for coin transfers as well as messaging and room access; suspended/banned members cannot initiate or receive new transfers.
- Recheck server-side account standing on every sensitive social action: suspended, banned, disabled, or unknown explicit account states cannot join rooms or send direct/room messages.

- Default-deny Firestore/Storage rules; privileged writes through trusted backend.
- No client-controlled admin/room-owner flags, coin arithmetic, pricing, commission, reward eligibility, or purchase verification.
- Validate inputs, enforce authorization at every callable/service boundary, rate-limit abuse, protect idempotency, and audit sensitive operations.
- Never commit credentials, private keys, service-account files, tokens, or production secrets.
- Use dependency lockfiles, reproducible toolchains, code review, static analysis, unit/integration/emulator tests, security scanning, monitoring, backups, and recovery drills.
- Keep production and test environments separated. Never run owner bootstrap or deploy without explicit authorization and independently verified target.

## 15. Release and quality gates

- A green CI run proves only the checks included in that run and commit; it does not prove production readiness.
- Test Android/iOS/tablets/Windows/macOS/Linux/web, portrait/landscape, RTL/LTR, accessibility, network failures, performance, privacy, and security.
- Verify Firebase project/app configuration, auth providers, domains, Firestore, Storage, Functions, Hosting, owner claim, and MFA in a non-production environment first.
- Complete age assurance/minor safety, reporting/blocking/appeals, moderation, legal review, monitoring, backups, and incident response before public launch.
- Merge to `main` and deploy to production only after separate explicit owner approvals.

## 16. Current known implementation blockers (living section)

The current `.firebaserc` and Web, Android, and iOS entries in `lib/firebase_options.dart` target `mawda-app-2026`. On 14 November 2026, the native bootstrap workflow used FlutterFire CLI to register/find the Android app `com.X-MOOD PLATFORM.platform.app`, the iOS app `com.X-MOOD PLATFORM.platform.app`, and the Web app in that Firebase project, then regenerated `lib/firebase_options.dart`; the workflow verified non-placeholder Android/iOS/Web app IDs. The generated Android debug APK and unsigned iOS build both passed in run `43603789539`. macOS, Windows, and Linux entries remain placeholders and are not supported release targets. Physical-device Auth, push, microphone, app-integrity and signed-release acceptance remain open.

The root `pubspec.lock` and `functions/package-lock.json` are now committed, and CI installs dependencies with lockfile enforcement. Keep both lockfiles reviewed and synchronized with their manifests.

The real `platformOwner` claim has not been provisioned and the production MFA flow has not been verified. The owner bootstrap script is prepared but has not been run against Firebase.

Several product areas remain partial or unimplemented: member-to-member in-app audio recording/playback, full DM and notification UX, some media workflows and physical-device acceptance, full room lifecycle and in-app voice/video calling, room rental billing acceptance, automated real-money payment verification/top-ups/refunds, full owner console and service-health observability, identity/background management UI, monitoring and recovery drills. The twelve current premium store SKUs have server purchase/entitlement and emulator coverage with profile consumers; privacy add-ons remain fail-closed. Custom-title editing is implemented and has emulator coverage. Android/iOS/Web Firebase app registration and FlutterFire configuration have now been generated and validated by the native workflow; Android debug APK and unsigned iOS builds passed, but no physical-device acceptance or signed store release has been completed.

The launch fallback background is an approved requirement but the final launch artwork has not yet been selected/bundled and verified.

This section must be updated with evidence as work progresses; never convert a planned requirement into a completed claim without implementation and test evidence.

## 17. X-MOOD PLATFORM AI — intelligent assistance and social characters

**Status:** Owner-approved product direction; specified, not yet implemented or production-authorized.

X-MOOD PLATFORM AI is a modular platform capability with separate trust boundaries:

1. **Technical Support Assistant:** helps members with account and app-control problems, explains approved workflows, triages errors, and prepares support cases. It may inspect only the minimum account, diagnostic, and conversation context needed for the active support case. The owner may grant additional technical-administration permissions individually. High-impact actions (account suspension, data deletion, wallet changes, refunds, permission changes, production configuration, merges, and deployments) require explicit confirmation, server-side authorization, and immutable audit records. It must never expose passwords, authentication secrets, or private keys.
2. **AI Social Characters:** owner-configured characters with distinct names, biographies, styles, dialects, languages, interests, sticker sets, activity schedules, approved placements, and interaction limits. They may host events, welcome members, join permitted public discussions, and participate in adult-only private conversations. They must not impersonate real people, claim to be human, fabricate human endorsements, or manufacture fake member counts, testimonials, reactions, relationships, or popularity metrics. Every AI social-character profile must carry a small, consistently placed AI identity badge on its avatar or cover. The badge is a concise visual AI marker only: it has no explanatory pop-up, no extra disclosure text, and no repeated AI announcements in direct chats, public rooms, or rented private rooms. AI character profiles and platform-level AI information remain identifiable as AI; AI activity and popularity metrics must remain separate from human-member metrics.
3. **Events and Engagement:** prompts, games, icebreakers, competitions, themed events, and community activities. Participation and rankings must be authentic and distinguish AI participation from member participation.

### 17.1 Privacy, data use, and oversight

- No blanket or covert access to all private messages or rooms for model training. Access to private content is limited to a specific, authorized support or safety purpose, with least privilege, case scope, access logging, retention limits, and member-facing privacy disclosures and consent where required.
- Public-room content may be processed for moderation and service operation under published rules. Private conversations must not be repurposed as general training data without a separate valid legal basis and meaningful consent. Prefer synthetic, public, or de-identified examples for improvement.
- Do not expose one member's private content to another member or to an AI character outside the authorized conversation context.
- The owner console must show which AI module accessed which data category, why, under which authorization, and when; sensitive access must be reviewable and revocable.

### 17.2 Age and interaction boundaries

- Social-character interaction and romantic features are restricted to adults (18+) whose age eligibility has been established through the platform's approved age-assurance process. A self-entered birthdate alone is not proof.
- If an account is confirmed under 18, social-character interaction is blocked. A separate, limited technical-support/reporting route remains available and must not contain romantic or social-character engagement.
- Characters may be warm, playful, affectionate, and romantically expressive with eligible adults, but must not use dependency, jealousy, exclusivity, guilt, threats, or emotional pressure to drive engagement or purchases.
- Characters must not imply that gifts, coins, subscriptions, or premium purchases buy genuine love, exclusivity, human affection, or a real-world relationship.
- Sexual content must follow applicable law and platform policy; prohibit coercion, exploitation, non-consensual intimate content, sexualization of minors, and any sexual interaction involving minors. Age gating is not permission to disregard these boundaries.

### 17.3 Monetization and authenticity

- Characters may neutrally explain available gifts, coin packs, subscriptions, and premium features, and may participate in clearly labeled promotional events.
- No fabricated scarcity, false claims of human demand, deceptive purchase prompts, hidden paid ranking, or emotionally coercive upselling.
- All purchases, gifts, entitlements, and balances remain server-authoritative, verified, auditable, and subject to the wallet/store constitution.

### 17.4 Link policy

- **Ordinary members without active biometric verification in public chats, public rooms, rented private rooms, and one-to-one private chats:** block all URLs.
- **Members with active server-confirmed biometric verification:** receive the free entitlement to send direct HTTPS YouTube (including youtu.be and youtube-nocookie.com), Facebook, Instagram, and X/Twitter links in one-to-one private chats, public rooms, and rented private rooms. Eligibility requires a future `expiresAt` and no `revokedAt`; this is not a paid feature.
- **Room owners and explicitly authorized room moderators:** allow only validated YouTube, Instagram (including Reels), and Facebook URLs in the public or rented private room they manage.
- **Platform Super Owner:** may send links to any domain in direct chats, public rooms, and rented private rooms. This exception is granted only after server verification of the platformOwner claim and fresh step-up/MFA session; it is never inferred from a client flag or room moderator role.
- The Super Owner exception permits ordinary web destinations over HTTP/HTTPS, but never executable or dangerous/non-web schemes (for example javascript:, data:, file:, ftp:), credential-bearing URLs, malformed links, or known URL shorteners (including t.co) until safe redirect verification exists. All links remain subject to malware/phishing scanning and safe preview handling where available.
- Enforce all roles and destinations server-side across text, captions, previews, stickers, and rich-content surfaces. Moderator revocation must take effect immediately.

### 17.5 Owner controls, safety, and cost

- The Super Owner can enable/disable the complete X-MOOD PLATFORM AI service, each module, and each individual character independently; emergency kill switches must stop new generation and revoke active character sessions promptly.
- Configure per-module and per-character permissions, data scopes, supported languages/dialects, style boundaries, allowed placements, schedules, rate limits, and moderation settings.
- Configure daily and monthly budgets, per-module/per-character quotas, model limits, alerts, hard spending caps, and automatic fail-closed shutdown at configured limits.
- Log prompts/actions at an appropriately minimized level, moderation decisions, tool calls, permission grants, data access, cost, and shutdown events. Do not retain unnecessary private message content in operational logs.
- AI tools must use a trusted backend gateway, never direct client access to Firestore or privileged credentials. The assistant may prepare code changes and run approved development checks, but cannot merge to main, deploy production, or perform destructive/high-impact operations without separate explicit owner authorization.
- Human review, appeals, incident response, abuse reporting, and rollback remain available. A kill switch does not replace these controls.

### 17.6 Delivery order and release gates

- Stage A: technical support assistant with narrowly scoped support access, safe diagnostics, audited owner-granted tools, budgets, and emergency disable.
- Stage B: social characters and event engagement after age assurance, privacy disclosures/consent, data-scope enforcement, link filtering, moderation, monetization safeguards, and cost controls are tested.
- Before release, test prompt injection, data exfiltration, cross-member isolation, unauthorized tool use, link bypasses, minor-account restrictions, emotional manipulation, purchase pressure, budget exhaustion, shutdown latency, and audit completeness.
- This section defines approved direction only. No AI capability is considered implemented, safe, or production-ready until code, tests, privacy/legal review, and release evidence exist.


## 5.1 High-assurance biometric identity verification (approved requirement)

Biometric verification is a high-assurance identity and liveness process, not a photo upload, voice recording, device unlock, or self-declared profile attribute. Implement it only after privacy/legal review and selection of a qualified verification provider or independently validated verification stack.

- **Explicit consent and transparency:** before capture, explain purpose, data categories, provider/processor, retention/deletion, consequences of approval/denial, appeal route, and the separate purposes of identity verification, anti-fraud, the recurring 1,500-coin reward for each eligible 30-day verification cycle, and verification-gated entitlements. Obtain legally valid, freely given explicit consent where required. Provide an accessible alternative review route where feasible; do not silently downgrade its assurance or label it biometric verification.
- **Identity proofing:** where the product promises that a real person is verified, require a trustworthy identity-proofing method appropriate to the launch jurisdiction (for example, a qualified provider checking an accepted identity document and matching its portrait to a live capture). A moving selfie or voice challenge alone proves neither legal identity nor uniqueness. Do not claim government-ID verification unless that exact check was completed.
- **Live capture and presentation-attack detection:** use randomized, session-bound challenges and validated presentation-attack detection for printed photos, screen replays, prerecorded video/audio, masks, face swaps, deepfakes, synthetic media, virtual cameras, injected media streams, and replayed capture sessions. Require camera/microphone provenance and integrity signals where supported; treat device integrity as a risk signal, never as sole proof.
- **Face matching and voice:** match the live face to the verified identity reference through the trusted provider where the chosen assurance level requires it. The previously proposed moving selfie (approximately 3–5 seconds) and voice liveness challenge (approximately 20 seconds) may be supporting signals only; voice must not be used to infer gender, ethnicity, health, or other sensitive traits, and voice similarity alone must not establish identity.
- **Anti-duplication and account binding:** bind each approved verification result to one authenticated X-MOOD PLATFORM UID, a unique provider transaction/reference, capture session nonce, timestamps, assurance level, and expiry. Detect attempts to reuse another member's result, replay a completed session, create multiple accounts to farm rewards, or transfer a verified status between accounts. Use provider-supported privacy-preserving duplicate/fraud signals; do not build an unrestricted cross-platform biometric database.
- **Server-authoritative decision:** clients may start capture and display progress only. The trusted backend must verify provider-signed/webhook results or retrieve results through authenticated server-to-server APIs, validate transaction/session binding, account UID, status, assurance level, expiry, and revocation, and then atomically write the verification state. Never accept a client boolean, uploaded file, screenshot, local biometric-unlock result, or client-supplied expiry as proof.
- **Risk and review:** fail closed on missing, malformed, stale, mismatched, replayed, or unverifiable provider responses. Use rate limits, abuse monitoring, risk-based retries, and a documented human-review/appeal path for false rejects. Do not permanently label a member fraudulent based only on an automated score.
- **Reward and entitlements:** the 1,500-coin biometric-verification reward is granted after each successfully completed eligible 30-day verification cycle, only after final server-confirmed approval at the required assurance level. Grant it atomically with a unique cycle/reward/ledger ID and idempotency protection; pending, failed, expired, revoked, or merely submitted attempts receive no reward. Verification badge, free social-link publishing, and link-sharing permissions are separate server-derived entitlements that become active only after approval and remain active only while verification is valid.
- **Expiry, renewal, and revocation:** store server-owned verifiedAt, expiresAt, revokedAt, provider reference, assurance level, and policy version. Define a documented validity period and re-check triggers. Reverification is required after expiry and may be required after account recovery, suspected account takeover, provider revocation, material identity mismatch, or substantiated abuse. Revocation/expiry immediately removes the badge and dependent entitlements from backend authorization and public reads; stale client caches must not preserve them.
- **Biometric data protection:** complete a data-protection impact assessment and jurisdiction-specific legal review (including GDPR special-category requirements where applicable) before launch. Minimize capture and retention; prefer provider-side processing and short-lived encrypted transfer. Do not retain raw face/voice media or biometric templates unless strictly necessary, legally justified, explicitly disclosed, access-restricted, and covered by a deletion schedule. Encrypt in transit/at rest, isolate keys, restrict staff access, audit every access, prohibit secondary use/advertising/model training, and honor access/deletion/withdrawal rights subject to lawful retention duties.
- **No false assurance:** describe exactly what was checked (for example, “identity document and live-face match verified” versus “liveness check passed”). Never promise absolute immunity from spoofing. A verification badge indicates a completed, time-bounded check under a stated assurance policy, not a guarantee of a member's conduct or permanent identity.
- **Testing:** cover printed-photo and screen replay attacks, prerecorded media, deepfake/face-swap, masks, virtual camera and stream injection, voice replay/synthesis, challenge expiry/replay, nonce/session mismatch, provider webhook forgery, wrong UID/provider reference, duplicate-account reward farming, retries/rate limits, account recovery, expiry, revocation, stale caches, provider outage, false rejection/appeal, deletion/retention, unauthorized staff access, and ledger exactly-once behavior.



## 5.2 Recurring email and biometric verification periods + member notices (approved)

- **Email ownership verification lease:** a successful email verification is valid for 90 days (three calendar months operationally represented as 90 days from the server-confirmed verification timestamp). At expiry, email ownership must be reconfirmed through a fresh single-use, expiring email action link. A changed email address requires verification of the new address before it is treated as verified. Do not rely indefinitely on a provider's historical `emailVerified` flag: X-MOOD PLATFORM maintains a server-authoritative `emailVerifiedAt` and `emailVerificationExpiresAt` lease.
- **Biometric verification lease:** a successful high-assurance biometric/identity verification is valid for 30 days from final server-confirmed approval. To retain all permissions and features that require current biometric verification, the member must complete a fresh verification before expiry. On expiry or revocation, all biometric-gated permissions, badge visibility, and dependent link-publishing/sharing entitlements are disabled immediately until a new verification succeeds. Do not imply that unrelated basic account access or member data is deleted.
- **Server time is authoritative:** calculate expiry from trusted server timestamps, not device clocks. Store verification policy/version, status, verifiedAt, expiresAt, and renewal/revocation history. Backend authorization and public profile projections must enforce expiry; client timers and cached badges are display-only.
- **Registration notice:** before the user submits registration, show a concise, prominent notice in the selected language explaining both cycles: email must be reconfirmed every 90 days; optional biometric verification must be renewed every 30 days to keep biometric-gated permissions active. Explain what happens on expiry, what data is processed for biometrics, the provider/retention/rights, and that the 500-coin email reward recurs after each successful eligible 90-day email verification cycle and the 1,500-coin biometric reward recurs after each successful eligible 30-day biometric verification cycle; each cycle is rewarded once only. Require acknowledgement of the schedule; obtain separate legally valid explicit biometric consent at the biometric capture step where required. Do not bundle biometric consent into general terms or make optional biometric participation a condition of basic registration.
- **Just-in-time notices:** repeat a short notice immediately before starting email verification, biometric capture, and each renewal, stating the relevant expiry period and consequences. Show the exact expiry date/time after success.
- **Reminders:** send in-app reminders and, where appropriate and consented, email reminders 7 days, 3 days, and 1 day before expiry, plus an expiry notice. Deduplicate reminders per verification cycle, respect notification preferences and quiet hours where configured, and provide a direct secure route to renew. If a provider is unavailable, explain the issue and preserve safe retry/appeal paths; never silently extend an expired biometric entitlement.
- **Expiry behavior:** at 90-day email lease expiry, mark X-MOOD PLATFORM email ownership verification as requiring renewal and gate only actions/features explicitly requiring a current verified email; do not silently claim the address is currently verified. At 30-day biometric expiry, remove all biometric-dependent permissions until renewed. Do not claw back any legitimately earned verification-cycle reward solely because that verification lease later expires or is revoked.
- **Renewal rewards:** the 500-coin email reward and 1,500-coin biometric reward are granted after every successfully completed eligible verification cycle (90 days and 30 days respectively). The first successful verification is the first rewarded cycle. Each cycle may be rewarded exactly once; duplicate requests, replayed links/callbacks, repeated attempts within the same validity cycle, or client-side claims never create extra credits. A new reward requires expiry or a server-authorized renewal window and a fresh server-confirmed verification result. Ledger idempotency and anti-abuse controls remain mandatory.
- **Accessibility and localization:** registration and renewal notices must be available in Arabic, English, French, and Spanish, with correct RTL/LTR layout, readable dates/time zones, accessible text, and clear actions. Do not hide expiry terms in a tooltip or long legal document only.


## Amendment history

### 12 November 2026 — Sole-owner review authority, anonymous participation, and pre-entry privacy acknowledgement
- Approved the sole owner's product-level ability to review any available direct conversation (active or ended) and member/guest files without a report or case being a product-level prerequisite.
- Defined silent review (no immediate participant notice and no read-state/notification side effects) separately from announced review.
- Approved owner participation labels “إدارة منصة X-MOOD PLATFORM”, “Super Owner”, and “مجهول”; anonymous display never hides the true owner identity from the backend audit and never permits impersonation.
- Required versioned privacy-policy acknowledgement before member registration or guest session/content access.
- This amendment is a specification, not evidence of completed implementation or blanket legal authorization. Jurisdiction-specific privacy review and release gates remain mandatory.


### 14 November 2026 — Guest entry profile without age collection

- The guest-entry form collects only a guest-chosen username, country, and gender selection (male/female), subject to normal input validation and privacy notice. It must not display, request, infer, default, or store a guest age, date of birth, or age band. Guest age is unknown; never fabricate an age such as 18.
- Guest entry does not require email, phone, biometric verification, identity verification, or member-profile completion. The guest may enter public rooms and participate using text and audio/voice only, within the server-authoritative guest session allowance.
- Guest access does not grant member status or member capabilities. Direct/private messages, private rooms, wallet, transfers, top-ups, rewards, gifts, purchases, store, room rental, member profile features, and all non-text/non-audio media remain unavailable to guests.
- A guest who chooses to become a member enters the normal member registration/profile-completion flow. Only then are the member fields and applicable age/date-of-birth or age-band selection, email verification, optional biometric verification, privacy notices, and other member onboarding steps presented as required by the member policy. The member's age is collected only in that member flow and is never backfilled onto the earlier guest record without an explicit, validated member submission.
- Guest public-room access must be restricted to rooms explicitly classified and moderated as suitable for a general audience. Because guest age is unknown, guests must not be routed into age-restricted/adult-only rooms or use guest access to bypass room-audience controls. This is a room eligibility rule, not an age field or age question in guest onboarding.
- Server authorization remains authoritative for guest identity, guest session expiry/cooldown, room eligibility, membership, and text/audio-only message types. Username, country, and gender supplied by the client are profile inputs, not proof of identity, age, or elevated permissions.
- This amendment supersedes any earlier guest-flow requirement to ask for a minimum age band before entry. It does not remove age/audience controls for registered members or the general-audience requirement for rooms available to guests.

## Approved amendment — paid voice and video calling, included quotas and metered continuation (2026-11-15)

Voice and video are separate premium entitlements. Neither is included automatically in the other, VIP, or unrelated purchases. Each has owner-configurable packages with validity periods of 24 hours, 7 days, and 30 days. Seeded prices are test defaults only; all commercial prices, availability and entitlement settings are controlled by the authenticated platform owner. Default seeding must never overwrite owner-edited catalog values.

### Included allowance and quota

- An active voice entitlement allows the holder to initiate up to **5 standard voice-call sessions per rolling 24 hours**.
- An active video entitlement allows the holder to initiate up to **3 standard video-call sessions per rolling 24 hours**.
- Voice and video quotas are independent. Package validity determines how long the entitlement remains active; the rolling 24-hour quota determines the included initiation allowance during that validity period.
- The quota belongs to the initiating member. The recipient does not consume their own quota merely by receiving a call.
- A session consumes one initiation attempt only when the trusted server accepts the request and creates the call session. A request rejected before session creation consumes nothing. A created session counts even if the recipient does not answer or the call ends early.
- Quota reservation and session creation must be atomic and idempotent. Reconnects, rejoining, reinstalling, changing devices, renewing the package, or changing the device clock must not reset or multiply quota. The server owns quota timestamps and next-reset calculation.
- The interface displays remaining included calls and the server-calculated next eligible reset time.

### Individual call duration and session authority

- Every individual voice or video call, including a metered open call, is capped at **5 minutes (300 seconds)** from the server-authoritative connected/start timestamp.
- Package validity never extends the duration of one call. Reconnection, network handoff, app backgrounding, participant rejoining, or repeated signaling cannot reset the original call timer.
- Both participants must hold the same currently active entitlement for the requested call type. Voice entitlement does not authorize video, and video entitlement does not authorize voice. VIP alone grants neither unless a later approved amendment explicitly defines a transparent bundle.
- The trusted server rechecks both participants' entitlement, account standing, block/report state, incoming-call consent/preferences, age/guest/room restrictions and quota state at session creation and join. Client flags and cached entitlement state are never authority.
- Session creation, quota reservation, call signaling authorization and billing-session identity must be idempotent and auditable. No call media content is written to operational audit logs.
- A call engine must enforce automatic server-side termination at 300 seconds. A client countdown is informational only.

### Metered continuation after quota exhaustion

- **Open calling is the metered continuation of the same active voice/video package after the initiator exhausts their included quota. It is not a separate package or subscription and does not bypass the requirement to purchase the matching entitlement.**
- Open voice is eligible only after the initiator has used the five included voice sessions in the rolling 24-hour window. Open video is eligible only after the initiator has used the three included video sessions.
- Both participants must still hold the matching active entitlement. The recipient's remaining quota does not block the initiator from using open calling; it determines whether the recipient is chargeable.
- The published combined price is **120 coins per connected minute for voice** and **400 coins per connected minute for video**. These are combined prices, not automatically the amount charged to each participant.
- If both participants have exhausted their matching included quotas, the combined price is split equally: **60 coins/minute from each participant for voice**, and **200 coins/minute from each participant for video**.
- If the initiator has exhausted their quota but the recipient still has included calls remaining, **the initiator alone pays the entire combined price**: 120 coins/minute for voice or 400 coins/minute for video. The recipient pays nothing and their remaining included calls are not consumed.
- The server independently derives both participants' quota states and calculates the allocation atomically at session creation and at every billing interval. The client must never choose who pays or submit trusted quota state.
- Before package purchase, the store explains package validity, included quota and metered continuation. Before every open call, show the exact allocation for that pair and require explicit confirmation from each chargeable participant. Repeat disclosures whenever owner-configured prices or material billing terms change.
- The member sees the available balance and rate before connection, accrued connected time/cost during the call, a warning before funds become insufficient, and a final duration/debit summary and linked wallet-ledger entries after the call.
- Metering is based only on connected call time. Billing granularity and rounding must be explicitly decided, disclosed in all supported languages and tested before activation; never silently round partial minutes upward.
- If any chargeable participant cannot cover the next billable unit, the server safely terminates the call. No debt, overdraft or negative balance is permitted. The recipient in the asymmetric case is not charged and does not need a coin balance for that metered interval.
- Every billing debit is idempotent and references the call-session ID and unique billing-period ID. Wallet entries for all chargeable participants reconcile exactly to the combined published price. Reconnects/retries must never double-charge.
- Open calling does not extend package validity or reset included quotas. The quota replenishes only as its rolling 24-hour window naturally advances.

### Required localized disclosure

The store and pre-purchase confirmation must disclose the following rule in Arabic, English, French and Spanish:

“بعد استنفاد حصتك اليومية، يمكنك متابعة المكالمات المفتوحة ما دام اشتراك الميزة سارياً لدى الطرفين. السعر الإجمالي للدقيقة هو 120 كوينز للصوت و400 كوينز للمرئي. إذا استنفد الطرفان حصتيهما، يُخصم 60 كوينز للصوت أو 200 كوينز للمرئي من كل طرف. أما إذا استنفد المتصل حصته وكان المستقبل لا يزال يملك محاولات يومية، فيتحمل المتصل وحده السعر الإجمالي كاملاً، ولا يُخصم من المستقبل شيء ولا تُستهلك محاولاته. تُحتسب التكلفة وفق وقت الاتصال الفعلي وقاعدة التقريب المعلنة، وتنتهي المكالمة عند عدم كفاية رصيد الطرف أو الأطراف الملزمة بالدفع أو بلوغ الحد الأقصى لمدة المكالمة.”


**English:** “After you use all included daily calls, you may continue with metered open calls while both participants have an active subscription for the same call type. The combined rate is 120 coins per minute for voice and 400 coins per minute for video. If both participants have exhausted their quotas, each pays 60 coins per minute for voice or 200 coins per minute for video. If the caller has exhausted their quota but the recipient still has included attempts, the caller alone pays the full combined rate; the recipient pays nothing and keeps their remaining attempts. Charges are based on actual connected time and the disclosed billing/rounding rule. The call ends if a required payer cannot cover the next billing unit or the five-minute call limit is reached.”

**French:** « Après épuisement de vos appels quotidiens inclus, vous pouvez continuer avec des appels ouverts facturés à l’usage tant que les deux participants disposent d’un abonnement actif pour le même type d’appel. Le tarif total est de 120 pièces par minute pour la voix et de 400 pièces par minute pour la vidéo. Si les deux participants ont épuisé leur quota, chacun paie 60 pièces par minute pour la voix ou 200 pièces par minute pour la vidéo. Si l’appelant a épuisé son quota mais que le destinataire dispose encore d’appels inclus, l’appelant paie seul le tarif total ; le destinataire ne paie rien et conserve ses tentatives restantes. La facturation repose sur la durée réellement connectée et sur la règle d’arrondi annoncée. L’appel prend fin si un participant tenu de payer ne peut pas couvrir la prochaine unité de facturation ou lorsque la limite de cinq minutes est atteinte. »

**Spanish:** « Después de agotar las llamadas diarias incluidas, puedes continuar con llamadas abiertas de pago por uso mientras ambos participantes tengan una suscripción activa del mismo tipo de llamada. La tarifa total es de 120 monedas por minuto para voz y 400 monedas por minuto para vídeo. Si ambos participantes han agotado sus cuotas, cada uno paga 60 monedas por minuto para voz o 200 monedas por minuto para vídeo. Si quien llama ha agotado su cuota pero la persona que recibe aún conserva intentos incluidos, quien llama paga por sí solo la tarifa total; la persona que recibe no paga nada y conserva sus intentos restantes. El cobro se basa en el tiempo real de conexión y en la regla de facturación/redondeo comunicada. La llamada termina si una persona obligada a pagar no puede cubrir la siguiente unidad de facturación o al alcanzar el límite de cinco minutos. »

Immediately before an open call, replace the generic disclosure with the exact participant-specific amount each person will pay and require explicit acknowledgement before starting.

### Product identifiers and release gates

- Voice products: `voice_call_24h`, `voice_call_7d`, `voice_call_30d`.
- Video products: `video_call_24h`, `video_call_7d`, `video_call_30d`.
- The six catalog prices currently seeded for testing are not final commercial prices and must remain owner-editable.
- The feature remains unavailable and must not be advertised as operational until WebRTC/signaling/TURN-STUN, native permissions, both-participant entitlement checks, rolling quota reservation, 300-second server enforcement, metered connected-time billing, asymmetric allocation, explicit consent, idempotent wallet ledgers, balance checks, reconnect handling, localized disclosures, physical-device acceptance and emulator/integration tests are complete.
- This consolidated amendment supersedes earlier inconsistent draft rates and descriptions in the 15 November call discussion. The single canonical rule is 120/400 combined; split 60/200 each only when both participants have exhausted their quotas; initiator alone pays 120/400 when only the initiator has exhausted quota.



## Approved amendment — Firebase environment and cost boundary (2026-11-15)

- The approved Android/iOS application identifier is com.X-MOOD PLATFORM.platform.app.
- Development and ordinary CI default to the isolated mawda-platform-nonprod-2026 Firebase project. The production project mawda-app-2026 must never become the default for ordinary builds, tests or simulations.
- Keep development Emulator-first and within the current Firebase Spark/no-cost plan. Do not upgrade to Blaze, enable billing, create billable Firebase/GCP resources, deploy Cloud Run, create paid storage/egress services, or change live project settings without a separate explicit owner approval.
- CI is restricted to build, analysis, unit/integration/security tests and native build validation. It must not deploy Firebase Hosting, Cloud Functions, scanner services, rules or infrastructure, and must not register or mutate Firebase apps/settings.
- The 24-month immutable audit archive/WORM module is deferred. Source code may remain documented, but no bucket creation, retention policy activation, retention lock or Terraform apply is authorized until a separate cost/legal review and explicit owner approval.


## Approved amendment — unified commercial controls, retention modes, Media Saver, rewards and owner grants (2026-11-15)

This amendment is part of the binding constitution and supersedes inconsistent older draft wording. It is also consolidated in [Master Development Charter](MAWADDA_MASTER_DEVELOPMENT_CHARTER_2026.md).

### A. Global duration and pricing engine
- Every current and future store, product, paid feature, membership, title, badge, medal, avatar frame, animated/colored name, theme, profile enhancement, room rental and other purchasable entitlement must use one central owner-configurable commercial/catalog engine.
- The engine must support 24 hours, one week and one month as duration options. Each duration has its own price set by the owner in Super Owner. The owner can enable/disable each duration, edit prices, set quantities and purchase limits, enable/disable products, configure renewal where applicable, and inspect sales, buyers and entitlements.
- Do not hardcode commercial prices or validity periods in client code. Test seed values are not production prices. Existing receipts and entitlements retain the price and duration snapshot with which they were purchased; later price changes do not rewrite historical purchases.
- Permanent entitlements are supported where the owner defines an item as permanent. A time limit must not be imposed on a permanent item.
- Every future SKU must connect to this shared engine and a real entitlement consumer before it can be offered for sale.

### B. X-MOOD PLATFORM Media Saver
- Media Saver is one paid product, usable in direct chats, public rooms and rented private rooms. It supports normal images, GIFs, videos and audio recordings.
- An active entitlement is required and must be checked by the trusted backend on every save request. Hiding the UI button alone is not authorization.
- Local saving does not pause, reset or extend server-side media deletion. The local copy is outside X-MOOD PLATFORM's control.
- It uses the shared 24-hour / one-week / one-month duration and owner-set per-duration prices. The initial one-week / 200-coin value is a test-only baseline, not a binding commercial price.

### C. Three chat-retention modes
- Temporary direct chat: delete the entire conversation, including text and media, after four hours of server-recorded inactivity. Each new activity resets the inactivity deadline. App closure or network disconnection alone is not inactivity evidence. Both participants must be told the mode and retention rule.
- Normal chat: media expires four hours after each media item is sent; text expires seven days after each text message is sent.
- Important chat: media expires four hours after each media item is sent; text expires thirty days after each text message is sent.
- This three-mode policy is the latest approved owner direction. Seven-day text retention is the normal-chat rule, not a universal rule for every chat mode. Deletion must cover originals and deletable derivatives/references and be enforced by trusted server jobs. External copies and screenshots cannot be promised deleted.

### D. Central rewards system
- Super Owner controls daily attendance, hourly attendance and weekly attendance rewards, including eligibility, schedule/window, value, quantity, limits, enable/disable and audit.
- Rewards are calculated and granted server-side, once per eligible cycle, with idempotency and wallet ledger records for coin awards.
- The existing 500-coin eligible 90-day email-verification reward remains governed by its existing trusted-verification rule.
- The 1,500-coin biometric reward remains fail-closed until challenge-bound cryptographic server proof, device/account binding, signature validation, replay protection, revocation/expiry and physical-device acceptance exist. A client-reported local OS prompt success is insufficient.

### E. Ad-view rewards
- The owner may upload and manage first-party ads; future third-party ad providers may be integrated through approved adapters.
- The owner configures required ad duration, campaign schedule/placement, reward amount, eligibility and repetition limits.
- A reward is granted only after the required viewing duration is completed and server-side evidence/heartbeats establish actual foreground viewing and valid completion. A client timer or merely opening the ad is insufficient.
- Incomplete, interrupted or unverifiable views receive no reward. Campaign views and grants are audited and idempotent; the owner can pause or disable a campaign.

### F. Owner grant and room-reward center
- Super Owner must have a dedicated free-grant center to award coins, paid features, store products, memberships, titles, badges, medals, VIP, avatar frames, themes and other grant-capable current/future items without requiring recipient purchase or deducting recipient coins.
- Recipients may be one user selected by UID, a selected group/list, all users currently connected to a selected public room using a server-side attendance snapshot at execution time, or a room/group as a collective reward recipient.
- Room rewards include coin contribution/support chests and other owner-defined group rewards.
- Each grant requires reward type, quantity/value, duration if temporary, reason and optional message; show recipient count and impact preview and require confirmation.
- Grants are server-authorized to the canonical owner with recent MFA, idempotent, auditable, and recorded in each recipient's grant history. Coin grants create correct wallet ledger entries and are not purchases. Partial failures must be resumable without duplicate awards. Moderators cannot self-grant owner powers.

### G. Global owner control
- The owner controls all stores, products, features, titles, badges, coins, rewards, advertising campaigns, room products, quantities, durations, prices, limits and enable/disable settings from Super Owner, subject to server-enforced security and audit.
- These are binding product requirements. Their addition here does not claim that implementation, tests or release acceptance are complete; status must be tracked with code and evidence.



## Governance amendment GOV-003 — Technical development responsibility and owner authorization

**Owner-approved amendment — 15 November 2026**

### Technical development responsibility
- The designated technical and software-development collaborators for X-MOOD PLATFORM are **ChatGPT (OpenAI) and Gemini (Google)**. They are jointly responsible, within their respective available tools, permissions, and capabilities, for technical analysis, architecture, programming, design implementation, defect diagnosis and correction, security-gap identification, testing, documentation, and development follow-through.
- The human owner remains the sole product authority and final decision-maker. ChatGPT and Gemini are technical collaborators, not owners, legal representatives, or independent approvers. Neither may invent owner consent, commercial decisions, credentials, product requirements, or acceptance evidence.
- Work must be recorded in the relevant project's approved source repository, with traceable changes, test evidence, and an honest status. A plan, suggestion, generated patch, or passing isolated test is not proof that a feature is complete.
- When both assistants are involved, they must coordinate through shared project documentation and Git history, avoid conflicting edits, review each other's assumptions where possible, and preserve a single source of truth. Neither may claim that the other performed or verified work without evidence.

### Owner-only authorization for secrets and credentials
- No assistant, developer, agent, script, workflow, or collaborator may create, request, reveal, retrieve, read, copy, transmit, store, configure, rotate, revoke, or use any password, API key, access token, PAT, private key, signing key, certificate, recovery code, webhook secret, cloud credential, or other secret unless the owner has given **prior, explicit, personal approval** for that specific action and scope.
- Approval must identify the intended credential/action, project, environment, purpose, and permitted scope. Approval for one credential or task does not authorize another. Least privilege, shortest practical lifetime, secure secret-management facilities, and auditability are mandatory.
- Secrets must never be pasted into chat, committed to Git, placed in source code, client applications, ordinary documents, logs, or Firestore. Assistants must not ask the owner to disclose a secret value in conversation. Where possible, guide the owner to enter it directly into the official provider's secure settings page.
- Existing credentials are not blanket authorization. A credential being present in an account, repository, environment, or prior conversation does not grant permission to use it.

### Owner-only approval for consequential and external operations
- No deployment, release, merge to a protected/default branch, production change, live Firebase or cloud mutation, billing/plan upgrade, paid-resource activation, payment or purchase, data migration affecting live data, destructive deletion, irreversible retention/legal-hold change, external message or publication, third-party account authorization, or other consequential action may be initiated without the owner's prior, explicit, personal approval for that specific operation.
- Approval must be obtained immediately before the operation and must state its target, environment, scope, and expected effect. Silence, general enthusiasm, earlier approval, a draft plan, or approval of code development is not approval for a consequential operation.
- Routine code editing, commits to an isolated development branch, static analysis, and tests confined to local/emulator/sandbox environments may proceed under the owner's standing development mandate only when they do not require secrets, incur charges, contact or mutate live external systems, publish content, or affect real users/data. If any such boundary is uncertain, stop and ask the owner first.
- CI workflows must be build/test/validation-only by default. Workflows must not silently deploy, publish, spend money, access production credentials, or mutate live services.

### Mandatory pre-action and reporting rules
- Before an approval-gated action, present a concise explanation of what will be done, why it is needed, the exact target/environment, risks, cost (if any), and whether it is reversible; wait for the owner's explicit approval.
- After an approved action, report exactly what was performed, the resulting commit/run/transaction identifier where applicable, verification evidence, and any remaining risk. If the action was not performed or could not be verified, say so plainly.
- The owner may revoke or narrow any standing development permission at any time. When approval is absent or ambiguous, the default is **do not proceed**.


## Governance reference — owner-control master agreement
The project adopts `docs/OWNER_CONTROL_MASTER_AGREEMENT.md` (OCA-001) as the cross-project governance baseline, subject to applicable law and third-party platform terms. It supplements GOV-003 and does not itself claim that every clause is a signed third-party contract.

## GOV-005 — Financial and employment status of AI assistants

The project adopts GOV-005 as recorded in `docs/MAWADDA_APPROVED_DECISIONS_AND_TRACEABILITY.md` and OCA-001 section 26. Use of ChatGPT or Gemini through a free or paid subscription does not, by itself, make either assistant an employee or contractor of the owner or create a salary, wage, commission, profit-share, equity, or employment-benefit obligation owed by the owner. Subscription fees are payable to the relevant provider. Human workers require separate agreements. This internal project rule does not bind or release OpenAI, Google, or any other third party from its own legal or contractual obligations.

## Implementation-aligned product amendments — 15 November 2026

### CHAT-002 — Member inbox and blocked-conversation privacy
The member-facing inbox lists recent eligible direct conversations with unread state and a safe last-message preview. The server, not the client, decides whether a conversation is visible/readable. A block by either participant hides the conversation for both sides and denies message reads and receipt updates. Unblocking removes only the block restriction; membership standing and all other authorization checks remain in force.

### STORE-004 — Purchase receipt and profile fulfillment
A client must not announce a successful store purchase until it receives and validates the server receipt fields (purchase ID, confirmed item/SKU, and resulting wallet balance). Purchase acceptance covers the atomic debit, immutable purchase receipt, wallet ledger, entitlement grant, idempotent replay, expiry, and the profile consumer for the purchased feature. A receipt is evidence of the purchase transaction, not proof that every unrelated SKU consumer is complete.

### MEDIA-004 — Purpose-bound voice-message duration
All direct-chat and room audio recordings are capped at 60 seconds per recording, regardless of public/private rented room or member/guest role. The scanner request and signed verdict bind the server-owned purpose, and the backend rejects a purpose mismatch. Voice/video calls are a separate product with their own call-session limits; do not confuse voice messages with calls.

### TEST-001 — Emulator Test Center and synthetic personas
The Test Center is an emulator-only workflow with seeded synthetic personas and a feature coverage matrix. It must refuse production targets and must not seed real user identities or real balances. The separate 5,000-persona load lab remains isolated and must test a pinned platform SHA; it does not replace the platform's unit, integration, rules, scanner, or native-device acceptance suites.

Implementation evidence: the above source/test coverage is present on development head 5f35606bdda7f173622f628619d282ef97d82bfd and passed exact-head GitHub Actions run 43720025420. This is automated development evidence only, not live-cloud, physical-device, independent security, or production-release acceptance.




## 19. Owner-approved amendments — media units, commercial month and retention decision boundary (15 November 2026)

This section records explicit owner approvals and supersedes any conflicting earlier draft wording in companion documents. It changes product policy documentation only; implementation and release acceptance remain separate.

### 19.1 Canonical media size limits

Use MiB (1 MiB = 1,048,576 bytes) as the canonical unit and enforce exact inclusive byte ceilings consistently in clients, trusted backend/scanners, storage validation and tests:

| Media type | Maximum bytes | Human-readable limit |
|---|---:|---:|
| Images | 3,145,728 | 3 MiB |
| GIF files | 3,145,728 | 3 MiB |
| Uploaded audio | 5,242,880 | 5 MiB |
| Original video ingress | 26,214,400 | 25 MiB |
| Safe video derivative | 15,728,640 | 15 MiB |
| Owner-verified PDF | 20,971,520 | 20 MiB |

Existing independent GIF limits (20 seconds, 50 frames and the documented complexity ceiling), audio duration limit (60 seconds), video derivative duration limit (90 seconds), and PDF owner-only restriction remain unchanged. These are technical ceilings, not member quotas or commercial entitlements. This amendment supersedes earlier ambiguous MB wording and must not be interpreted as decimal MB limits.

### 19.2 Canonical commercial month

For all owner-controlled commercial products, entitlements and duration choices, “one month” means exactly 30 days (720 hours), not a calendar month. Existing 24-hour and 7-day durations remain unchanged. Historical purchases and entitlements are not rewritten by this clarification.

### 19.3 Retention choice remains unresolved

The owner has expressly deferred the decision on who selects a direct-chat retention mode and whether both participants must consent. Until a later explicit owner decision defines selection authority, participant consent/notices, server-recorded activity and complete deletion semantics:
- treat the selection/consent policy as unresolved;
- keep destructive production deletion that depends on this unresolved policy disabled;
- do not infer consent from silence, app presence, connection state or client-only flags;
- continue only isolated development/emulator work that cannot delete real-user data;
- record any future decision as a new traceable amendment.

These approvals do not authorize merge to `main`, deployment, production Firebase changes, paid infrastructure, or destructive live data operations.


## 20. Owner-approved amendment — phased experimental launch, direct payments, and multi-channel app distribution (17 November 2026)

This amendment records the owner's explicit launch decision and is binding over any conflicting draft launch assumptions. The detailed operating and acceptance requirements are in [MAWADDA_PHASED_LAUNCH_AND_DISTRIBUTION_PLAN_2026.md](MAWADDA_PHASED_LAUNCH_AND_DISTRIBUTION_PLAN_2026.md).

- **Phase 1 payments:** no integrated payment gateway, card checkout, or automated collection. A member contacts the single Owner/Super Owner directly; price, quantity and payment method are agreed individually. Coins or entitlements are issued only after the owner verifies the external payment and performs an audited server-side manual approval. No screenshot or member declaration is sufficient.
- **Android distribution:** the official X-MOOD PLATFORM website is the primary and recommended APK download channel, but it is not exclusive. Additional trusted distribution channels are permitted when explicitly approved and allow-listed. Every channel must distribute the same official application identity and compatible owner-controlled signing certificate/key lineage. No debug, unsigned, or differently signed APK may be presented as official.
- **PWA installation:** Phase 1 includes installable web/PWA experience where supported on Android, iOS Safari (Add to Home Screen), and supported desktop browsers. PWA installation is not represented as a native iOS app or as a native desktop installer. Any platform-specific native installer requires its own build and acceptance evidence.
- **Deferred stores:** Google Play Console registration/submission and Apple Developer/App Store registration/submission are deferred until the owner approves transition after a successful pilot and the relevant technical, legal, country-eligibility, privacy and store-policy gates pass. No store membership fee is due in Phase 1. For a future Google Play release, prepare the currently required store package (normally AAB for new apps) separately from the sideloadable APK and verify signing/update compatibility.
- **Cloud and spending:** no Blaze activation, paid cloud service, paid domain, new subscription, production Firebase mutation, or deployment without a separate explicit owner approval after cost/eligibility review. Do not use fictitious offices, addresses, billing countries or proxy identities.
- **Release status:** this amendment and source-level URL allow-list checks do not constitute a public release. Signed build, owner-key backup, CI, physical-device install/update, PWA browser, security, rollback and explicit publication gates remain mandatory.



## 21. ملحق Android — تجهيز APK وAAB وتوافق مفتاح Google Play (اعتماد المالك، 17 نوفمبر 2026)

- يجب تجهيز APK للتوزيع المباشر وAAB لمسار Google Play معاً منذ الآن، وبناء الحزم من الالتزام نفسه وبـ Application ID `com.X-MOOD PLATFORM.platform.app` وهوية توقيع X-MOOD PLATFORM الأصلية.
- ينتج خط الإصدار Universal APK سهلة التنزيل وملفات ABI اختيارية وAAB موقّعة. AAB مخصصة للرفع إلى Google Play وليست بديلاً عن APK للتثبيت الجانبي.
- يجب التحقق من توقيع كل APK بـ `apksigner`، وتوقيع AAB وشهادتها، ومطابقة بصمة الشهادة المتوقعة، وتسجيل SHA-256 وبيانات الإصدار قبل اعتماد أي حزمة.
- لضمان تحديث نسخ APK المثبتة من الموقع/المرايا إلى نسخة Google Play، يجب اختيار مفتاح X-MOOD PLATFORM الأصلي نفسه كمفتاح App signing key عند إعداد Play App Signing. لا يكفي استخدامه كمفتاح Upload key إذا كان Play سيوقع APK الموزعة بمفتاح آخر. أي اختيار مختلف يتطلب خطة ترحيل واختبارات توافق وموافقة المالك قبل النشر.
- لا يجوز توزيع APK غير موقعة أو Debug أو موقعة بمفتاح بديل على أنها إصدار رسمي. يجب أن تنشر المرايا المعتمدة الملف نفسه تماماً وبـ SHA-256 نفسه.
- تظل أسرار JKS وكلمات المرور تحت سيطرة المالك ولا توضع في Git أو المحادثة أو artifacts عامة. خط البناء اليدوي لا يرفع إلى Google Play أو الموقع ولا ينفذ نشراً إنتاجياً.
- تجهيز AAB أو نجاح CI لا يعني التسجيل في Play Console أو دفع رسومه أو رفع الحزمة أو إرسالها للمراجعة أو نشرها؛ كل ذلك يحتاج موافقة مستقلة. تظل أهلية الكيان والبلد ومتطلبات Play Console وسياساته بوابة منفصلة.
- مرجع الإجراءات والقبول: [دليل بناء Android والتوقيع وGoogle Play](ANDROID_RELEASE_AND_GOOGLE_PLAY_SIGNING_2026.md).


## 22. بوابة Firebase الإنتاجية لحزم Android (اعتماد تنفيذي، 17 نوفمبر 2026)

- إعداد Firebase الافتراضي `nonprod` مخصص للتطوير والمحاكيات، ولا يجوز استخدامه في APK/AAB العامة.
- يجب أن يمرر بناء Release `MAWDDA_FIREBASE_ENV=production` صراحة، ويحقن ملف Android `google-services.json` الإنتاجي الذي يقدمه المالك عبر سر GitHub Actions.
- يجب التحقق آلياً من project ID ورقم المشروع وAndroid App ID وPackage ID وAPI key وStorage bucket مقابل إعدادات FlutterFire الإنتاجية. أي نقص أو اختلاف يوقف البناء.
- لا يُعدل Firebase production ولا تُفعّل الفوترة ولا تُنشر الموارد نتيجة هذا التحقق؛ إنه شرط قبول للحزمة فقط.


## معيار المصطلحات والهوية الإدارية الموحد — إلزامي على مستوى المنصة والوثائق

هذا القسم مرجع موحد ملزم، ويُقرأ مع بقية قرارات المنتج دون أن يغيّر مفاتيح الصلاحيات أو هويات البيانات الداخلية:

- **Super Owner**: المسمى الإنجليزي الرسمي الوحيد لمالك المنصة في جميع النصوص والواجهات والوثائق. التسمية العربية التفسيرية الموحدة: **مالك المنصة**. لا تُعرض تسميات بديلة أو قديمة للمالك.
- **Admin 1, Admin 2, Admin 3, ...**: فريق الإدارة العامة المفتوح العدد، بتسلسل دائم متزايد لا يعاد استخدامه ولا يعاد ترقيمه.
- **Admin Media 1–5**: خمسة مقاعد مستقلة حصراً لإدارة الإعلام/الإعلانات وMedia Workspace.
- **مشرف إنتاج عام 1–5**: خمسة مقاعد مستقلة للإشراف على الإنتاج العام.
- **مشرف إنتاج الفريق** / **Team Production Supervisor**: فئة مستقلة مفتوحة العدد، ونطاقها الفريق/الغرفة المخصصة أو المستأجرة فقط.

يجب تطبيق هذه المسميات حرفياً وباتساق في دستور المنتج، والرؤية الشاملة، وسجل القرارات، ومواصفات العلامة وتجربة المنتج، وخطط التنفيذ، ومصفوفات التتبع، وأدلة التشغيل والهندسة والاختبار، وREADME، وكل وثائق GitHub ذات الصلة. كما يجب أن تتطابق مع جميع واجهات Android وiOS وPWA والويب، والملفات الشخصية والشارات والقوائم والغرف والمحادثات وWorkspace والإعلانات ولوحات الإدارة، ورسائل النظام والإشعارات الفورية وسجلات العرض الموجهة للمستخدم.

أي ذكر تاريخي لمسمى قديم داخل سجل ترحيل أو وصف توافق تقني يجب أن يكون موسوماً بوضوح بأنه legacy/internal-only، وألا يظهر كخيار أو لقب أو نص للمستخدم. تُحفظ مفاتيح التفويض والـclaims وأسماء المجموعات والحقول وواجهات callable القديمة عند الحاجة للتوافق، ولا يجوز استبدالها آلياً لمجرد تشابه الاسم.

بوابة القبول: فحص شامل متعدد اللغات لكل ملفات الوثائق ومصادر النصوص والواجهات والإشعارات والرسائل، مع قائمة نتائج قابلة للمراجعة واختبارات تمنع إعادة إدخال المسميات القديمة في النصوص الظاهرة. يجب تدقيق مواضع الظهور الديناميكية ومخرجات الخادم وبيانات الإشعار، وليس ملفات Flutter وحدها. لا يُعلن اكتمال التوحيد ولا يُرفع طلب الدمج من Draft قبل إغلاق نتائج الفحص والاختبارات على SHA النهائي.


## هوية الجهة المالكة والعلامة المؤسسية — Production Home Company

- الجهة المالكة للمنصة وفق اعتماد مالك المشروع: **Production Home Company**. ويُعتمد شعار الشركة الذي زوّد به المالك بتاريخ 19 نوفمبر 2026 بوصفه أصل الهوية البصرية المؤسسية المرجعي في مستندات X-MOOD PLATFORM واتفاقياتها الإلكترونية.
- **Super Owner** هو المسمى الوظيفي/التمثيلي المعتمد لمالك المنصة في الواجهات والمراسلات. وفي العقود والاتفاقيات تكون صياغة الطرف الممثل: **Production Home Company، ممثلةً بواسطة Super Owner (مالك المنصة)، أو من يفوضه تفويضاً صحيحاً وموثقاً**، مع استكمال الاسم القانوني المسجل وبيانات التسجيل والعنوان والتوقيع بحسب ما يقدمه المالك ويعتمده قبل استخدام أي قالب قانوني.
- لا يُفترض أن عبارة Super Owner وحدها تحل محل الاسم القانوني للشخص أو الكيان أو تمنح سلطة توقيع تلقائية. يجب أن تُظهر النماذج صفة الموقّع وسند تفويضه، وأن تظل حقول بيانات الطرف القانونية قابلة للاستكمال والتحقق. لا تُخترع أرقام تسجيل أو عناوين أو أسماء ممثلين.
- يسري معيار الهوية هذا على اتفاقيات التوظيف والتعاون ومقدمي الخدمات والشراكات، وعقود الإعلانات والحملات التجارية، وأوامر العمل والموافقات والملاحق والفواتير/المستندات المرتبطة بها، مع مراجعة قانونية محلية قبل تفعيل أي نموذج للتوقيع.
- يوضع شعار Production Home Company في رأس/ترويسة العقود والاتفاقيات الإلكترونية وفي صفحات الغلاف أو التذييل بحسب تصميم القالب، مع الحفاظ على نسبه وألوانه ووضوحه وعدم تشويهه. لا يُعد إدراج الشعار وحده إثباتاً للتوقيع أو الصفة القانونية.
- يُعتمد الشعار أيضاً كأصل خلفية/هوية مرئي ضمن قسم مشاهدة الإعلانات وMedia Workspace، على أن يكون التنفيذ اللاحق عبر نظام الأصول والخلفيات المعتمد: نسخة محسّنة ومهيأة للأحجام المختلفة، خلفية لا تحجب المحتوى، وتوزيع هندسي واضح للأزرار والبطاقات مع تباين وإتاحة جيدين. لا يُستبدل الشعار أو يُنشر أصل معدل قبل مراجعة واعتماد المالك.
- الملف المرفق في محادثة المالك هو المرجع البصري الأولي. إدراجه الفعلي كملف binary داخل المستودع، وإنشاء نسخ شفافة/عالية الدقة أو مؤثرات بصرية، وتنفيذ خلفيات التطبيق والعقود هي أعمال أصول وتصميم وتنفيذ لاحقة؛ لا تدّعي هذه الوثيقة أنها أُنجزت بمجرد اعتماد المرجع.
- لا يُسمح باستخدام الشعار في إعلانات أو عقود منشورة خارج المنصة أو توزيعها فعلياً دون مراجعة المالك وموافقته على النسخة النهائية.
