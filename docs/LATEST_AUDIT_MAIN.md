# Main Platform Audit and Hardening Report

- Branch: main
- Language: English
- Scope: Audited and hardened featured_ads_screen.dart, guest_session_screen.dart, gift_coins_screen.dart, coin_purchase_screen.dart, member_media_upload_service.dart, and main_user_screen.dart (_hasCompletedProfile), verified bracket balance, and synced main with origin/main.
- Guardrails: main branch only; no production or real Firebase project edits, no locked files touched, no iOS signing, and no 5,000-persona simulation.

- Verified callable exports in functions/src: getChatAttachmentUrl (index.ts:1425) and sendChatMediaAttachment (media.ts:2210) on main.
