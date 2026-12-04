# Screen to Service & Callable Traceability Matrix

| Screen (`lib/screens`) | Refs in `lib/` | Services Used | Callables (`httpsCallable`) | Index Parity |
| --- | --- | --- | --- | --- |
| `ad_viewing_screen.dart` | 1 | - | - | N/A |
| `advertising_intake_screen.dart` | 2 | - | submitAdvertisingIntake | OK (100%) |
| `auth_gate.dart` | 1 | auth_service | getPrivacyAcknowledgementStatus, recordPrivacyAcknowledgement | OK (100%) |
| `biometric_review_screen.dart` | 1 | member_media_upload_service | - | N/A |
| `biometric_verification_screen.dart` | 1 | member_media_upload_service | - | N/A |
| `call_usage_policy_screen.dart` | 1 | - | getOwnerCallUsagePolicy, getOwnerGroupCallPricingPolicy, setOwnerCallUsagePolicy, setOwnerGroupCallPricingPolicy | OK (100%) |
| `capacity_media_management_screen.dart` | 1 | - | getOwnerCapacityMediaManagement, setOwnerCapacityMediaManagement | OK (100%) |
| `chat_room_screen.dart` | 2 | member_media_upload_service, super_admin_security_service | getActiveCall, respondToCall | OK (100%) |
| `coin_purchase_screen.dart` | 2 | - | createCoinPurchaseRequest, getAvailableCoinPackages, getMyCoinPurchaseRequests, requestCoinPurchasePaymentVerification, withdrawCoinPurchaseRequest | OK (100%) |
| `conversations_screen.dart` | 1 | - | getMyDirectChats | OK (100%) |
| `direct_chat_screen.dart` | 4 | direct_message_page, member_media_upload_service | getActiveCall, getDirectMessages, getMyBlockedUsers, markDirectChatRead, respondToCall, sendDirectMessage, setMemberBlock | OK (100%) |
| `discovery_screen.dart` | 2 | - | discoverMembers | OK (100%) |
| `economy_pricing_screen.dart` | 1 | - | getOwnerEconomyPricing, setOwnerEconomyPricing | OK (100%) |
| `featured_ads_screen.dart` | 3 | - | completeFeaturedAdViewingSession, endFeaturedAdViewingSession, getFeaturedAdShowcase, getMyFeaturedAdRewardHistory, heartbeatFeaturedAdViewingSession, startFeaturedAdViewingSession | OK (100%) |
| `gift_coins_screen.dart` | 1 | coin_system_service | createCoinPurchaseRequest, getAvailableCoinPackages | OK (100%) |
| `group_call_pricing_screen.dart` | 1 | - | getOwnerGroupCallPricingPolicy, setOwnerGroupCallPricingPolicy | OK (100%) |
| `guest_room_chat_screen.dart` | 1 | audio_wav_encoder, member_media_upload_service | getRoomMessages, sendRoomMessage | OK (100%) |
| `guest_session_screen.dart` | 1 | auth_service | endGuestSession, getGuestSessionStatus, joinRoom, listGuestPublicRooms, startGuestSession | OK (100%) |
| `login_screen.dart` | 1 | auth_service | recordPrivacyAcknowledgement | OK (100%) |
| `main_user_screen.dart` | 1 | auth_service, push_notification_service | completeMemberProfile | OK (100%) |
| `media_workspace_screen.dart` | 1 | - | submitCreatorProposal | OK (100%) |
| `member_entitlement_history_screen.dart` | 1 | - | getMyEntitlementGrantHistory, getMyStoreGiftHistory | OK (100%) |
| `member_gift_history_screen.dart` | 1 | - | getMyStoreGiftHistory | OK (100%) |
| `my_contracts_screen.dart` | 1 | - | listMyContracts, signContractAsCounterparty | OK (100%) |
| `notification_center_screen.dart` | 1 | - | getMyNotifications, markNotificationRead | OK (100%) |
| `owner_advertising_intake_screen.dart` | 1 | - | listOwnerAdvertisingIntake, reviewOwnerAdvertisingIntake | OK (100%) |
| `owner_advertising_rewards_screen.dart` | 2 | - | createMediaUploadIntent, finalizeMediaUpload, getOwnerAttendanceRewardPolicy, getOwnerTimedAdCampaignReport, getOwnerTimedAdCampaigns, listOwnerMediaAssets, recordFeaturedAdFinancialEvent, setAttendanceRewardPolicy, setTimedAdCampaign, setTimedAdCampaignStatus | OK (100%) |
| `owner_biometric_review_screen.dart` | 1 | - | decideBiometricVerificationRequest, getOwnerBiometricEvidencePlayback, listOwnerBiometricVerificationRequests | OK (100%) |
| `owner_chat_participation_screen.dart` | 2 | - | getOwnerDirectChatMessages, sendOwnerDirectChatMessage, sendOwnerLiveStream | OK (100%) |
| `owner_coin_purchase_screen.dart` | 1 | - | approveCoinPurchaseRequest, listOwnerCoinPurchaseRequests, rejectCoinPurchaseRequest, setCoinPurchasePaymentInstructions | OK (100%) |
| `owner_contract_center_screen.dart` | 1 | - | createOwnerContractDraft, listOwnerContracts, signContractForCompany, transitionOwnerContract | OK (100%) |
| `owner_entitlement_grants_screen.dart` | 1 | - | bulkGrantStoreEntitlements, getOwnerStoreCatalog | OK (100%) |
| `owner_featured_ads_dashboard_screen.dart` | 2 | - | - | N/A |
| `owner_mfa_enrollment_screen.dart` | 1 | auth_service | - | N/A |
| `owner_production_applications_screen.dart` | 1 | - | listOwnerProductionApplications, reviewOwnerProductionApplication | OK (100%) |
| `owner_room_live_stream_screen.dart` | 1 | - | sendOwnerLiveStream | OK (100%) |
| `owner_sticker_packs_screen.dart` | 1 | member_media_upload_service | - | N/A |
| `privacy_acknowledgement_screen.dart` | 1 | - | - | N/A |
| `production_application_screen.dart` | 1 | - | submitProductionApplication | OK (100%) |
| `profile_gallery_screen.dart` | 1 | member_media_upload_service | - | N/A |
| `profile_screen.dart` | 2 | auth_service, coin_system_service, local_biometric_service, member_media_upload_service | completeEmailVerificationRenewal, createCoinPurchaseRequest, getAvailableCoinPackages, getMemberProfile, getMyBlockedUsers, getStoreCatalog, giftStoreEntitlement, resetMemberProfileMedia, setMemberBlock, setMemberCustomTitle, setMemberGhostMode, setMemberPinnedProfileSection, setMemberProfileSocialLinkVisibility, setMemberProfileSocialLinks, setMemberProfileVisibility, setMemberProfileVisitorGreeting, startEmailVerificationRenewal, updateMemberProfile | OK (100%) |
| `reward_center_screen.dart` | 2 | - | cancelTimedAdvertisement, claimAttendanceReward, completeTimedAdvertisement, getActiveTimedAdCampaigns, getActiveTimedAdSession, getMyTimedAdRewardHistory, getRewardCenter, getTimedAdCreativeUrl, heartbeatTimedAdvertisement, startTimedAdvertisement | OK (100%) |
| `room_events_screen.dart` | 1 | - | cancelRoomEventRsvp, createRoomEvent, listRoomEvents, rsvpRoomEvent, setRoomEventStatus | OK (100%) |
| `room_moderation_screen.dart` | 1 | - | listRoomMembers, muteRoomMember, removeRoomMember, removeRoomModerator, setRoomModerator | OK (100%) |
| `room_rental_pricing_screen.dart` | 1 | - | getRoomRentalPlans, setRoomRentalPlans | OK (100%) |
| `rooms_screen.dart` | 1 | - | closeOwnedRoom, createRentedRoom, getRoomRentalPlans, joinRoom, leaveRoom, listMemberRooms, renewRoomRental, setRoomAudience, transferRoomOwnership | OK (100%) |
| `safety_center_screen.dart` | 3 | - | getMyBlockedUsers, getMySafetyCases, setMemberBlock, submitSafetyAppeal, submitSafetyReport | OK (100%) |
| `safety_review_screen.dart` | 1 | - | listSafetyAppeals, listSafetyCases, reviewSafetyAppeal, reviewSafetyCase | OK (100%) |
| `shop_screen.dart` | 1 | - | getStoreCatalog, purchaseStoreItem | OK (100%) |
| `stories_screen.dart` | 2 | member_media_upload_service | createMemberStory, getMemberStoryMediaUrl, listMemberStories | OK (100%) |
| `super_admin_screen.dart` | 1 | push_notification_service, super_admin_security_service | - | N/A |
| `wallet_screen.dart` | 1 | - | - | N/A |
| `x_mood_call_screen.dart` | 2 | - | consentToRoomCallBilling, endCall, getActiveCall, getActiveRoomCall, getCallIceConfiguration, getCallSignals, getRoomCallJoinRequestStatus, listRoomCallJoinRequests, markCallConnected, respondToCall, respondToRoomCallJoinRequest, sendCallSignal, startCall | OK (100%) |

 
## Shared service and widget callable inventory

The screen rows above capture direct screen-level callable references. This inventory closes the service/widget indirection by listing every additional literal `httpsCallable` name defined under `lib/`. The callable contract test checks that every literal name in the Flutter/Dart client appears in this matrix and that the summary count matches the source inventory.

| Shared source | Screen consumers recorded in this matrix | Literal callable names |
| --- | --- | --- |
| `lib/services/super_admin_security_service.dart` | `chat_room_screen.dart`, `super_admin_screen.dart` | announceOwnerDirectChatReview, createRoom, deleteDirectMessageForMe, deleteRoomMessage, deleteRoomMessageForMe, exportOwnerReviewAuditPage, getOwnerMediaSafePreview, getOwnerMemberDirectChats, getOwnerMemberSummary, getOwnerOperationsOverview, listActiveMediaLegalHolds, placeMediaLegalHold, reconcileMemberWallet, releaseMediaLegalHold, reviewMediaLegalHold, setMemberAccessStatus, setRegistrationPolicy, setStoreCatalogItem, setTransferCommission, verifyOwnerReviewAuditChain |
| `lib/services/member_media_upload_service.dart` | `biometric_review_screen.dart`, `biometric_verification_screen.dart`, `chat_room_screen.dart`, `direct_chat_screen.dart`, `guest_room_chat_screen.dart`, `owner_sticker_packs_screen.dart`, `profile_gallery_screen.dart`, `profile_screen.dart`, `stories_screen.dart` | getBiometricVerificationPhrase, getChatImageAttachmentUrl, getChatMediaAttachmentUrl, getMediaSaverAttachmentUrl, getMemberProfileMediaUrl, getMyBiometricVerificationStatus, getMyMediaUploadStatus, getStickerAssetUrl, getStickerCatalog, listMemberProfileGallery, saveStickerPack, sendChatImageAttachment, sendChatMediaAttachment, sendStickerMessage, setMemberProfileMedia, startBiometricVerificationRequest, submitBiometricVerificationRequest |
| `lib/services/coin_system_service.dart` | `gift_coins_screen.dart`, `profile_screen.dart` | getTransferQuote, transferCoins |
| `lib/services/push_notification_service.dart` | `main_user_screen.dart`, `super_admin_screen.dart` | registerPushToken, unregisterPushToken |
| `lib/widgets/member_activity_meter.dart` | `auth_gate.dart` | recordMemberActivity |

**Source inventory summary:** `TOTAL_LIB_CALLABLES=184`; `MISSING_IN_MATRIX=0`; `MISSING_IN_INDEX=0`.
