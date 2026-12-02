# Screen to Service & Callable Traceability Matrix

| Screen (`lib/screens`) | Refs in `lib/` | Services Used | Callables (`httpsCallable`) |
| --- | --- | --- | --- |
| `ad_viewing_screen.dart` | 1 | - | - |
| `advertising_intake_screen.dart` | 2 | - | submitAdvertisingIntake |
| `auth_gate.dart` | 1 | auth_service | getPrivacyAcknowledgementStatus, recordPrivacyAcknowledgement |
| `biometric_review_screen.dart` | 1 | member_media_upload_service | - |
| `biometric_verification_screen.dart` | 1 | member_media_upload_service | - |
| `call_usage_policy_screen.dart` | 1 | - | getOwnerCallUsagePolicy, getOwnerGroupCallPricingPolicy, setOwnerCallUsagePolicy, setOwnerGroupCallPricingPolicy |
| `capacity_media_management_screen.dart` | 1 | - | getOwnerCapacityMediaManagement, setOwnerCapacityMediaManagement |
| `chat_room_screen.dart` | 2 | member_media_upload_service, super_admin_security_service | getActiveCall, respondToCall |
| `coin_purchase_screen.dart` | 2 | - | createCoinPurchaseRequest, getAvailableCoinPackages, getMyCoinPurchaseRequests, requestCoinPurchasePaymentVerification, withdrawCoinPurchaseRequest |
| `conversations_screen.dart` | 1 | - | getMyDirectChats |
| `direct_chat_screen.dart` | 4 | direct_message_page, member_media_upload_service | getActiveCall, getDirectMessages, getMyBlockedUsers, markDirectChatRead, respondToCall, sendDirectMessage, setMemberBlock |
| `discovery_screen.dart` | 2 | - | discoverMembers |
| `economy_pricing_screen.dart` | 1 | - | getOwnerEconomyPricing, setOwnerEconomyPricing |
| `featured_ads_screen.dart` | 3 | - | endFeaturedAdViewingSession, getFeaturedAdShowcase, getMyFeaturedAdRewardHistory, heartbeatFeaturedAdViewingSession, startFeaturedAdViewingSession |
| `gift_coins_screen.dart` | 1 | coin_system_service | createCoinPurchaseRequest, getAvailableCoinPackages |
| `group_call_pricing_screen.dart` | 1 | - | getOwnerGroupCallPricingPolicy, setOwnerGroupCallPricingPolicy |
| `guest_room_chat_screen.dart` | 1 | audio_wav_encoder, member_media_upload_service | getRoomMessages, sendRoomMessage |
| `guest_session_screen.dart` | 1 | auth_service | endGuestSession, getGuestSessionStatus, joinRoom, listGuestPublicRooms, startGuestSession |
| `login_screen.dart` | 1 | auth_service | recordPrivacyAcknowledgement |
| `main_user_screen.dart` | 1 | auth_service, push_notification_service | completeMemberProfile |
| `media_workspace_screen.dart` | 1 | - | submitCreatorProposal |
| `member_entitlement_history_screen.dart` | 1 | - | getMyEntitlementGrantHistory, getMyStoreGiftHistory |
| `member_gift_history_screen.dart` | 1 | - | getMyStoreGiftHistory |
| `my_contracts_screen.dart` | 1 | - | listMyContracts, signContractAsCounterparty |
| `notification_center_screen.dart` | 1 | - | getMyNotifications, markNotificationRead |
| `owner_advertising_intake_screen.dart` | 1 | - | listOwnerAdvertisingIntake, reviewOwnerAdvertisingIntake |
| `owner_advertising_rewards_screen.dart` | 2 | - | createMediaUploadIntent, finalizeMediaUpload, getOwnerAttendanceRewardPolicy, getOwnerTimedAdCampaignReport, getOwnerTimedAdCampaigns, listOwnerMediaAssets, recordFeaturedAdFinancialEvent, setAttendanceRewardPolicy, setTimedAdCampaign, setTimedAdCampaignStatus |
| `owner_biometric_review_screen.dart` | 1 | - | decideBiometricVerificationRequest, getOwnerBiometricEvidencePlayback, listOwnerBiometricVerificationRequests |
| `owner_chat_participation_screen.dart` | 2 | - | getOwnerDirectChatMessages, sendOwnerDirectChatMessage, sendOwnerLiveStream |
| `owner_coin_purchase_screen.dart` | 1 | - | approveCoinPurchaseRequest, listOwnerCoinPurchaseRequests, rejectCoinPurchaseRequest, setCoinPurchasePaymentInstructions |
| `owner_contract_center_screen.dart` | 1 | - | createOwnerContractDraft, listOwnerContracts, signContractForCompany, transitionOwnerContract |
| `owner_entitlement_grants_screen.dart` | 1 | - | bulkGrantStoreEntitlements, getOwnerStoreCatalog |
| `owner_featured_ads_dashboard_screen.dart` | 2 | - | - |
| `owner_mfa_enrollment_screen.dart` | 1 | auth_service | - |
| `owner_production_applications_screen.dart` | 1 | - | listOwnerProductionApplications, reviewOwnerProductionApplication |
| `owner_room_live_stream_screen.dart` | 1 | - | sendOwnerLiveStream |
| `owner_sticker_packs_screen.dart` | 1 | member_media_upload_service | - |
| `privacy_acknowledgement_screen.dart` | 1 | - | - |
| `production_application_screen.dart` | 1 | - | submitProductionApplication |
| `profile_gallery_screen.dart` | 1 | member_media_upload_service | - |
| `profile_screen.dart` | 2 | auth_service, coin_system_service, local_biometric_service, member_media_upload_service | completeEmailVerificationRenewal, createCoinPurchaseRequest, getAvailableCoinPackages, getMemberProfile, getMyBlockedUsers, getStoreCatalog, giftStoreEntitlement, resetMemberProfileMedia, setMemberBlock, setMemberCustomTitle, setMemberGhostMode, setMemberPinnedProfileSection, setMemberProfileSocialLinks, setMemberProfileVisibility, setMemberProfileVisitorGreeting, startEmailVerificationRenewal, updateMemberProfile |
| `reward_center_screen.dart` | 2 | - | cancelTimedAdvertisement, claimAttendanceReward, completeTimedAdvertisement, getActiveTimedAdCampaigns, getActiveTimedAdSession, getMyTimedAdRewardHistory, getRewardCenter, getTimedAdCreativeUrl, heartbeatTimedAdvertisement, startTimedAdvertisement |
| `room_events_screen.dart` | 1 | - | cancelRoomEventRsvp, createRoomEvent, listRoomEvents, rsvpRoomEvent, setRoomEventStatus |
| `room_moderation_screen.dart` | 1 | - | listRoomMembers, muteRoomMember, removeRoomMember, removeRoomModerator, setRoomModerator |
| `room_rental_pricing_screen.dart` | 1 | - | getRoomRentalPlans, setRoomRentalPlans |
| `rooms_screen.dart` | 1 | - | closeOwnedRoom, createRentedRoom, getRoomRentalPlans, joinRoom, leaveRoom, listMemberRooms, renewRoomRental, setRoomAudience, transferRoomOwnership |
| `safety_center_screen.dart` | 3 | - | getMyBlockedUsers, getMySafetyCases, setMemberBlock, submitSafetyAppeal, submitSafetyReport |
| `safety_review_screen.dart` | 1 | - | listSafetyAppeals, listSafetyCases, reviewSafetyAppeal, reviewSafetyCase |
| `shop_screen.dart` | 1 | - | getStoreCatalog, purchaseStoreItem |
| `stories_screen.dart` | 2 | member_media_upload_service | createMemberStory, getMemberStoryMediaUrl, listMemberStories |
| `super_admin_screen.dart` | 1 | push_notification_service, super_admin_security_service | - |
| `wallet_screen.dart` | 1 | - | - |
| `x_mood_call_screen.dart` | 2 | - | consentToRoomCallBilling, endCall, getActiveCall, getActiveRoomCall, getCallIceConfiguration, getCallSignals, getRoomCallJoinRequestStatus, listRoomCallJoinRequests, markCallConnected, respondToCall, respondToRoomCallJoinRequest, sendCallSignal, startCall |
