import "./app-check-global";
import { isStoreGiftReplayCompatible, isEligibleStoreGiftMemberRecord, isEligibleStoreGiftAuthUser, calculateStoreGiftExpiryMs } from "./store-gifting";
import { validateGroupCallEntitlementPolicy, isGroupCallBillingCollectionEnabled, projectStoreGiftHistoryEntry, projectGroupCallTestPricingSnapshot, evaluateCallParticipantEntitlements } from "./call-entitlements";
import { assertPlatformRoleCapacity, platformRoleCapacity, PLATFORM_ROLE_CAPACITY, type NumberedPlatformRole } from "./platform-role-identities";
import { initializeApp } from "firebase-admin/app";
import { validateCallRequest, validateCallSignal, canTransitionCall, isCallMemberBusyInSession, CALL_RING_TIMEOUT_MS, CALL_SIGNAL_MAX_AGE_MS, CALL_SIGNAL_MAX_PER_CALLER } from "./call-signaling";
import { validateMawddaTurnUrls } from "./mawdda-media-plane";
import { getAuth, type UserRecord } from "firebase-admin/auth";
import { getMessaging } from "firebase-admin/messaging";
import { getStorage } from "firebase-admin/storage";
import { validateMemberProfile } from "./member-profile";
import { isAllowedLegalPortalAppId } from "./legal-portal-access";
import { FieldPath, FieldValue, Timestamp, getFirestore, type DocumentReference, type Transaction } from "firebase-admin/firestore";
import { HttpsError, onCall } from "firebase-functions/v2/https";
import { onSchedule } from "firebase-functions/v2/scheduler";
import { defineString, defineSecret } from "firebase-functions/params";
import { validateMediaLegalHoldInput } from "./media-legal-hold";
import { validateMessageLegalHoldInput } from "./message-legal-hold";
import { logger } from "firebase-functions";
import { calculateTransferBreakdown } from "./coin-math";
import { reconcileWalletLedger } from "./wallet-reconciliation";
import { validateRegistrationPolicy } from "./registration-policy";
import { canViewMemberProfile, projectPublicMemberProfile, projectCoinVisibility } from "./member-profile-view";
import { validateMemberProfileUpdate } from "./member-profile-update";
import { canChangeMemberSocialLinkVisibility, projectMemberSocialLinks, validateMemberSocialLinks } from "./member-social-links";
import { validateDirectMessageInput } from "./direct-message";
import { CHAT_MEDIA_RETENTION_MS, isChatRetentionMode, resolveChatRetentionMode } from "./chat-retention-policy";
import { validateSafetyReportInput, validateSafetyAppealInput } from "./safety-cases";
import { createDirectChatId } from "./direct-chat-id";
import { encodeMemberMessagePageToken, validateMemberMessagePageRequest } from "./member-message-pagination";
import { isMessageReadByPeer, shouldAdvanceReadReceipt } from "./direct-message-receipts";
import { hasActiveBiometricVerification } from "./biometric-verification";
import { createEmailVerificationCycle, emailVerificationRewardLedgerId, EMAIL_VERIFICATION_REWARD_COINS, canRewardEmailVerificationCycle, isEmailVerificationCycleDue } from "./email-verification-cycle";
import { canEditMemberSocialLinks, canExposeMemberSocialLinks } from "./member-social-links-access";
import { isMemberAccountInGoodStanding } from "./member-access";
import { projectEconomicPaymentPolicy, validateEconomicPaymentPolicy } from "./economy-payment-policy";
import { CAPACITY_MEDIA_DEFAULTS, projectCapacityMediaPolicy, projectCapacityMediaMeasurement, validateCapacityMediaQuotaInput, type CapacityMediaPolicy } from "./capacity-media-management";
import { validateFeaturedAdFinancialEvent, applyFeaturedAdFinancialEvent, featuredAdFinancialIdempotencyId, defaultFeaturedAdFinancialSnapshot } from "./featured-ad-finance";
import { defaultFeaturedAdRewardPolicy, validateFeaturedAdRewardPolicy, decideFeaturedAdReward, featuredAdCampaignRewardPolicy, featuredAdRewardBudgetAvailable, type FeaturedAdRewardPolicy } from "./featured-ad-rewards";
import { assertMessageLinksAllowed, BIOMETRIC_APPROVED_HOSTS, canSendApprovedPlatformLinks } from "./link-policy";
import { createHash, createHmac, randomUUID } from "node:crypto";
import { audienceForAge, canJoinRoom, canJoinGuestRoom, normalizeModeratorPermissions } from "./room-policy";
import { isActiveRentedPrivateRoom, areRoomCallParticipantsMembers, areDirectCallParticipantsEligible, roomCallParticipantLimit } from "./room-call-policy";
import { callMaxDurationEnd, validateCallUsagePolicy, callModeQuotaLimit } from "./call-usage-policy";
import { isGuestSessionActive } from "./guest-sessions";
import { hasPlatformOwnerSession } from "./owner-access";
import { calculateOwnerAuditHash, verifyOwnerAuditChain } from "./owner-audit-chain";
import { OWNER_AUDIT_ARCHIVE_BATCH_SIZE, OWNER_AUDIT_ARCHIVE_MIN_AGE_MS, OWNER_AUDIT_ARCHIVE_RETENTION_SECONDS, ADDITIONAL_AUDIT_COLLECTIONS, isOwnerAuditArchiveEligible, validateLockedAuditArchiveBucket, verifyOwnerAuditArchiveChunk, ownerAuditArchiveObjectName, serializeOwnerAuditArchive, auditCollectionArchiveObjectName, serializeAuditCollectionArchive } from "./audit-archive";
import { validateOwnerAuditExportRequest, projectOwnerAuditExportValue } from "./owner-audit-export";
import { validateOwnerChatReviewRequest, validateOwnerConversationPageRequest, encodeOwnerMessagePageToken, decodeOwnerMessagePageToken, validateOwnerReviewAnnouncementRequest, validateOwnerChatParticipationRequest } from "./owner-chat-review";
import { PRIVACY_POLICY_HASH, PRIVACY_POLICY_VERSION, validatePrivacyAcknowledgement } from "./privacy-acknowledgement";
import { isStoreItemPurchasable, projectStoreCatalogItem, validateStoreCatalogItemInput } from "./store-catalog";
import { calculateStorePurchaseBalance, isStoreEntitlementActive, isStorePurchasePriceCurrent, isStorePurchaseReplayCompatible, projectStoreEntitlementFeatures } from "./store-purchase";
import { enforceChatMediaRetention, enforceProfileAlbumRetention, enforceStoryMediaRetention, enforceAvatarCoverRetention, enforceStickerMediaRetention, enforceChatTextRetention, enforceTemporaryChatRetention, enforceMediaOperationalAuditRetention, removeLateExpiredChatMediaDerivative } from "./retention";
import { deleteMediaAssetForMessage, mediaBucket } from "./media";
import { DEFAULT_ROOM_RENTAL_PLANS, validateRoomRentalPlans, roomRentalExpiry, calculateRoomRentalBalance, type RoomRentalPlan } from "./room-rental";
import { normalizeRoomEventInput, nextRoomEventStatus } from "./room-events";
import { DEFAULT_STORE_CATALOG } from "./default-store-catalog";
import { validateCoinPackages, validateAdPrices, currencyExponentForCode, EXPERIMENTAL_DEFAULT_COIN_PACKAGES, EXPERIMENTAL_DEFAULT_AD_PRICES, validateBilateralCallTariffs, defaultEmailVerificationRewardPolicy, validateEmailVerificationRewardPolicy } from "./economy-pricing";
import { validateCoinPurchaseRequestInput, validateOwnerPaymentInstructionInput, validateExternalPaymentVerification, coinGiftPackageTermsMatch, coinGiftApprovalReplayMatches } from "./coin-purchase-requests";
import { validateOwnerLiveStreamInput } from "./owner-live-stream";
import { validateCreatorProposalInput, CreatorProposalValidationError } from "./creator-proposals";
import { validateAdvertisingIntake, advertisingIntakeAuditEventId, advertisingIntakeReviewAuditEventId, AdvertisingIntakeValidationError, AD_INTAKE_GEOGRAPHIES } from "./advertising-intake";
import { validateProductionApplication, ProductionApplicationValidationError } from "./production-applications";
import { applyContractSignature, assertContractStatusTransition, canMakeContractEffective, computeContractContentHash, validateContractDraftInput, validateContractReadyForSignature, type ContractDraftInput, type ContractSignatureEvidence, type ContractSigningState, type ContractStatus } from "./contracts-workflow";
import { validateSpecializedRoleGrant, specializedRoleGrantId, applySpecializedPermissionDelta } from "./advertising-governance";
import { defaultAttendanceRewardPolicy, validateAttendanceRewardPolicy, utcRewardPeriod, validateTimedAdCampaignInput, eligibleHeartbeatDelta, timedAdMemberCounterId, TIMED_AD_MAX_CLAIMS_PER_CAMPAIGN_MEMBER, AttendanceRewardType } from "./engagement-rewards";
import { projectPublishedStickerPack } from "./sticker-catalog";
import { selectFeaturedAdShowcase, type FeaturedAdCampaignCandidate } from "./featured-advertising";
import { validateGroupCallPricingPolicy, calculateGroupCallFinalSettlement } from "./group-call-economy";

// P02_CANONICAL_GUARDS_EXPORT
export {
  MAX_LIVE_VOICE_SECONDS,
  MAX_AUDIO_UPLOAD_BYTES,
  MAX_IMAGE_UPLOAD_BYTES,
  MAX_ORIGINAL_VIDEO_BYTES,
  MAX_SAFE_VIDEO_BYTES,
  MAX_SAFE_VIDEO_SECONDS,
  MAX_OWNER_PINNED_PDF_BYTES,
  FOUR_HOURS_MS,
  requireAuthenticatedUid,
  requireOwnerOrAdmin,
  requirePositiveFiniteAmount,
  enforceCallableGuard,
  transitionRoomBookingState,
  validateAudioInputPolicy,
  executeWithIdempotency,
  assertNonResettingTempDmExpired,
  assertMediaItemExpired
} from "./shared/p02SecurityGuards";

// Canonical deployed Cloud Functions entrypoints. Keep handler implementations in
// their owning domain modules; this barrel exposes only actual trigger exports.
export {
  getMyBiometricVerificationStatus,
  getBiometricVerificationPhrase,
  startBiometricVerificationRequest,
  submitBiometricVerificationRequest,
  listOwnerBiometricVerificationRequests,
  getOwnerBiometricEvidencePlayback,
  decideBiometricVerificationRequest,
  completeBiometricVerificationCycle,
  cleanupDecidedBiometricEvidence,
} from "./biometric-lifecycle";

export {
  receiveMediaScanVerdict,
  enqueueMediaSecurityScan,
  dispatchMediaSecurityScan,
  getMyMediaUploadStatus,
  getMemberProfileMediaUrl,
  listMemberProfileGallery,
  getMemberStoryMediaUrl,
  sendChatImageAttachment,
  getChatImageAttachmentUrl,
  getMediaSaverAttachmentUrl,
  createMediaUploadIntent,
  finalizeMediaUpload,
  getTimedAdCreativeUrl,
  listOwnerMediaAssets,
  getOwnerMediaSafePreview,
  getOwnerMediaInspectionUrl,
  cleanupExpiredMediaUploadIntents,
  ownerMediaInspectionStream,
  ownerMediaPreview,
  saveStickerPack,
  getStickerAssetUrl,
  sendStickerMessage,
  sendChatMediaAttachment,
  getChatMediaAttachmentUrl,
} from "./media";

export {
  startGuestSession,
  getGuestSessionStatus,
  endGuestSession,
  listGuestPublicRooms,
  cleanupExpiredGuestSessions,
} from "./guest-sessions";

export {
  enforceTemporaryChatRetention,
  enforceChatMediaRetention,
  enforceProfileAlbumRetention,
  enforceStoryMediaRetention,
  enforceAvatarCoverRetention,
  enforceStickerMediaRetention,
  enforceChatTextRetention,
  enforceMediaOperationalAuditRetention,
} from "./retention";

