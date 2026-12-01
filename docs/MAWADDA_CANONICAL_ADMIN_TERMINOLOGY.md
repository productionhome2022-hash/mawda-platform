# X-MOOD Platform 2026 — Canonical Administrative Terminology

**Status:** Owner-approved display naming standard. This document governs terminology only; it does not grant permissions or authorize a role migration.

## Canonical role names

| Role | Canonical display name | Arabic display name | Capacity | Scope |
|---|---|---:|---|
| Platform owner | **Super Owner** | **المالك الأعلى** | Exactly one | Sole actual platform owner; sovereign authority over every platform domain, system and administrative function. No Admin or other role may become a co-owner or inherit owner sovereignty. |
| General administration | **Admin 1, Admin 2, Admin 3…** | **مسؤول 1، مسؤول 2، مسؤول 3…** | Open-ended | Appointed by Super Owner to assist with platform administration. Each Admin receives only the specific permissions explicitly delegated by Super Owner. The Admin title grants no automatic sovereign or unrestricted authority. |
| Media administration | **Admin Media 1–5** | **مسؤول الإعلام 1–5** | Exactly five | The five general administrators of the integrated Advertising Department and Media Workspace system. This is a separate role family from platform Admin and production supervisors. |
| General production supervision | **General Production Supervisor 1–5** | **مشرف إنتاج عام 1–5** | Exactly five | The five general production supervisors. They retain only their defined sending permissions and are distinct from Admin Media and Team Production Supervisors. |
| Team production supervision | **Team Production Supervisor** | **مشرف إنتاج الفريق** | Open-ended | Each supervisor is scoped to the assigned team and its specific assigned or rented room only. |

## Separation and authorization

- Super Owner is the sole platform owner and final sovereign authority across all platform domains.
- Admin N is appointed by Super Owner and receives only individually delegated permissions. Admin N is independent of Admin Media, General Production Supervisor and Team Production Supervisor.
- Admin Media is not a general platform Admin and does not inherit general production authority. Admin Media 1–5 jointly cover the Advertising Department and Media Workspace as one integrated administrative scope.
- General Production Supervisors do not inherit Admin Media authority or team-room authority. The canonical English title is **General Production Supervisor 1–5** and the capacity is exactly five seats.
- Team Production Supervisor is scoped to the assigned team and room and cannot act across other teams. Its canonical English title is **Team Production Supervisor** and its capacity is open-ended.
- Each role is deny-by-default and server-authorized. Display labels must never be parsed to make authorization decisions.
- Admin N sequence numbers are permanent and must never be reused. The reappointment and number-reuse rule for the fixed five-seat Admin Media and General Production groups remains unresolved; do not infer or implement a reuse policy until the owner explicitly approves it.
- Super Owner authority belongs exclusively to the single actual owner identity and covers the entire platform. No Admin appointment, Admin Media appointment, production assignment or delegated permission can grant, reproduce or transfer Super Owner authority.

## Compatibility

This is a user-facing naming standard, not a wholesale identifier migration. Preserve stable claims, role IDs, Firestore fields, collection names and callable names where required for compatibility. Legacy identifiers may remain internal-only and must not leak into user-visible copy.

In the inspected implementation, `SuperAdminScreen`, `SuperAdminSecurityService`, `isSuperAdmin`, and the callable display-mode key `super_admin` are legacy/internal compatibility identifiers. They are not canonical user-facing role names. Preserve them until a separately reviewed and tested migration proves all call sites and authorization contracts remain safe.

The backend owner authority is checked through the trusted `platformOwner` claim and session helpers. Never replace that check with a client-side display label or boolean.

## Required coverage

Apply the terminology consistently to Android, iOS, PWA and web; profiles, badges, chat participants, room member lists, workspaces, advertising, production screens, notifications, push messages, email templates, audit-log presentation, errors and success messages, and all supported locales.

## Acceptance gate

Before release, run a repository-wide search for legacy owner and supervisor labels, classify each match as display text, documentation, historical note or internal compatibility identifier, and verify every user-visible match. Add regression tests for role capacity, numbering, scope separation and display terminology. Do not claim global completion based only on a few screen labels.

## Super Owner — Production Home Company

- The platform-owning entity is **Production Home Company**. The company logo supplied by the owner on 19 November 2026 is the authoritative visual identity asset for X-MOOD Platform documents and electronic agreements.
- **Super Owner** is the approved functional and representative title for the platform owner in interfaces and correspondence. In contracts and agreements, identify the representing party as **Production Home Company, represented by Super Owner (platform owner), or by a duly authorized and documented delegate**. Complete and verify the registered legal name, registration details, address and signature before using any legal template.
- The title Super Owner alone does not replace the legal name of the person or entity and does not automatically confer signing authority. Templates must show the signatory capacity and the basis of delegation. Legal-party fields must remain fillable and verifiable. Do not invent registration numbers, addresses or representative names.
- This identity standard applies to employment and collaboration agreements, service providers, partnerships, advertising and commercial campaign contracts, work orders, approvals, appendices, invoices and related documents. Obtain local legal review before activating any template for signature.
- Place the Production Home Company logo in the header or letterhead of contracts and electronic agreements, and on cover or footer areas as appropriate. Preserve its proportions, colors and clarity; do not distort it. Including the logo alone does not prove signature or legal capacity.
- The logo is also an approved visual identity asset for the advertising-viewing section and Media Workspace. Future implementation must use the approved asset and background system: responsive optimized versions, a background that does not obscure content, clear button and card geometry, and accessible contrast. Do not replace or publish a modified logo before owner review and approval.
- The file supplied in the owner conversation is the initial visual reference. Adding the binary asset to the repository, creating transparent or high-resolution variants or effects, and implementing application and contract backgrounds are later asset/design tasks. This document does not claim those tasks are complete merely because the reference was approved.
- Do not use the logo in advertisements or contracts published outside the platform, or distribute it externally, without owner review and approval of the final version.
