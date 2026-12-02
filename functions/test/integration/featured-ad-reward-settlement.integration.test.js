const test = require("node:test");
const assert = require("node:assert/strict");
const { getFirestore, Timestamp } = require("firebase-admin/firestore");
const {
  completeFeaturedAdViewingSession,
  startFeaturedAdViewingSession,
  heartbeatFeaturedAdViewingSession,
  endFeaturedAdViewingSession,
} = require("../../lib/index");

const db = getFirestore();
const memberRequest = (uid, data = {}) => ({
  data, auth: { uid, token: { firebase: { sign_in_provider: "password" } } },
});

test("featured-ad reward completion atomically commits one claim, wallet ledger, daily counter and campaign spend", async () => {
  assert.ok(process.env.FIRESTORE_EMULATOR_HOST, "Firestore emulator is required");
  const tag = `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const uid = `featured_reward_member_${tag}`;
  const campaignId = `featured_reward_campaign_${tag}`;
  const sessionId = `00000000-0000-4000-8000-${tag.replace(/[^0-9]/g, "").padEnd(12, "2").slice(0, 12)}`;
  const userRef = db.collection("users").doc(uid);
  const campaignRef = db.collection("featuredAdCampaigns").doc(campaignId);
  const sessionRef = db.collection("featuredAdViewingSessions").doc(sessionId);
  const activeRef = db.collection("activeFeaturedAdViewingSessions").doc(uid);
  const policyRef = db.doc("platformSettings/featuredAdRewardPolicy");
  const priorPolicy = await policyRef.get();
  const priorPolicyData = priorPolicy.exists ? priorPolicy.data() : null;
  const now = Date.now();
  const policy = {
    enabled: true, rewardCoinsPerView: 5,
    maxRewardedViewsPerUtcDay: 10, maxRewardCoinsPerUtcDay: 50,
    maxRewardsPerCampaignRolling24h: 5, sameCampaignWindowMs: 86400000,
    videoCompletionPercent: 90, imageContinuousVisibleMs: 10000,
  };
  await Promise.all([
    userRef.set({ profileCompleted: true, accountStatus: "active", coins: 10 }),
    campaignRef.set({
      campaignId, status: "published", ownerApproved: true, ownerWithdrawn: false,
      paymentConfirmed: true, creativeApproved: true,
      startsAtMs: now - 60000, endsAtMs: now + 3600000,
      rewardCoinsPerView: 5, rewardBudgetCoins: 100, spentRewardCoins: 0,
    }),
    sessionRef.set({
      uid, campaignId, creativeType: "image", status: "active",
      rewardClaimed: false, serverValidatedVisibility: true,
      serverValidatedPlayback: false, serverValidatedContinuousVisibleMs: 12000,
      serverValidatedProgressPercent: 100, startedAtMs: now - 15000,
      expiresAtMs: now + 15 * 60 * 1000,
    }),
    activeRef.set({ sessionId, campaignId, expiresAtMs: now + 15 * 60 * 1000 }),
    policyRef.set({ version: 1, policy }),
  ]);
  try {
    const request = memberRequest(uid, { sessionId });
    const results = await Promise.all([
      completeFeaturedAdViewingSession.run(request),
      completeFeaturedAdViewingSession.run(request),
    ]);
    assert.equal(results.filter((item) => item.rewarded && !item.idempotentReplay).length, 1);
    assert.equal(results.filter((item) => item.rewarded && item.idempotentReplay).length, 1);

    const ledgerId = `featured_ad_reward_${sessionId}`;
    const ledgerRef = userRef.collection("walletLedger").doc(ledgerId);
    const claimRef = db.collection("featuredAdRewardClaims").doc(sessionId);
    const dayRef = userRef.collection("featuredAdRewardDays").doc(new Date(now).toISOString().slice(0, 10));
    const memberRef = db.collection("featuredAdCampaignMembers").doc(uid + "_" + campaignId);
    const [user, ledger, claim, session, campaign, day, member, active] = await Promise.all([
      userRef.get(), ledgerRef.get(), claimRef.get(), sessionRef.get(),
      campaignRef.get(), dayRef.get(), memberRef.get(), activeRef.get(),
    ]);
    assert.equal(user.data().coins, 15);
    assert.equal(ledger.exists, true);
    assert.equal(ledger.data().amount, 5);
    assert.equal(ledger.data().balanceBefore, 10);
    assert.equal(ledger.data().balanceAfter, 15);
    assert.equal(claim.exists, true);
    assert.equal(claim.data().ledgerId, ledgerId);
    assert.equal(session.data().rewardClaimed, true);
    assert.equal(active.exists, false);
    assert.equal(campaign.data().spentRewardCoins, 5);
    assert.equal(day.data().rewardedViews, 1);
    assert.equal(day.data().rewardCoins, 5);
    assert.equal(member.data().rewardedViews, 1);
  } finally {
    const dayRef = userRef.collection("featuredAdRewardDays").doc(new Date(now).toISOString().slice(0, 10));
    const memberRef = db.collection("featuredAdCampaignMembers").doc(uid + "_" + campaignId);
    await Promise.all([
      userRef.delete().catch(() => undefined),
      campaignRef.delete().catch(() => undefined),
      sessionRef.delete().catch(() => undefined),
      activeRef.delete().catch(() => undefined),
      db.collection("featuredAdRewardClaims").doc(sessionId).delete().catch(() => undefined),
      userRef.collection("walletLedger").doc(`featured_ad_reward_${sessionId}`).delete().catch(() => undefined),
      dayRef.delete().catch(() => undefined),
      memberRef.delete().catch(() => undefined),
      priorPolicyData ? policyRef.set(priorPolicyData) : policyRef.delete(),
    ]);
  }
});


test("featured-ad sessions are serialized per member, recover expired locks, and never reward text creatives", async () => {
  assert.ok(process.env.FIRESTORE_EMULATOR_HOST, "Firestore emulator is required");
  const tag = `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const uid = `featured_session_lock_member_${tag}`;
  const campaignIdA = `featured_text_campaign_a_${tag}`;
  const campaignIdB = `featured_text_campaign_b_${tag}`;
  const userRef = db.collection("users").doc(uid);
  const campaignRefA = db.collection("featuredAdCampaigns").doc(campaignIdA);
  const campaignRefB = db.collection("featuredAdCampaigns").doc(campaignIdB);
  const activeRef = db.collection("activeFeaturedAdViewingSessions").doc(uid);
  const policyRef = db.doc("platformSettings/featuredAdRewardPolicy");
  const priorPolicy = await policyRef.get();
  const priorPolicyData = priorPolicy.exists ? priorPolicy.data() : null;
  const now = Date.now();
  const campaignData = (campaignId) => ({
    campaignId, status: "published", ownerApproved: true, ownerWithdrawn: false,
    paymentConfirmed: true, creativeApproved: true, creativeType: "text", mediaId: null,
    title: "حملة نصية تجريبية", sponsorLabel: "راعٍ تجريبي", body: "نص إعلان تجريبي آمن.",
    startsAtMs: now - 60_000, endsAtMs: now + 60 * 60 * 1000, version: 1,
    rewardCoinsPerView: 5, rewardBudgetCoins: 100, spentRewardCoins: 0,
  });
  const sessionIds = [];
  try {
    await Promise.all([
      userRef.set({ profileCompleted: true, accountStatus: "active", coins: 10 }),
      campaignRefA.set(campaignData(campaignIdA)),
      campaignRefB.set(campaignData(campaignIdB)),
    ]);

    const starts = await Promise.allSettled([
      startFeaturedAdViewingSession.run(memberRequest(uid, { campaignId: campaignIdA })),
      startFeaturedAdViewingSession.run(memberRequest(uid, { campaignId: campaignIdB })),
    ]);
    const successes = starts.filter((result) => result.status === "fulfilled");
    const failures = starts.filter((result) => result.status === "rejected");
    assert.equal(successes.length, 1, "only one concurrent start may acquire the member lock");
    assert.equal(failures.length, 1);
    assert.equal(failures[0].reason.code, "already-exists");
    const first = successes[0].value;
    sessionIds.push(first.sessionId);
    assert.equal(first.creativeType, "text");
    assert.equal(first.url, null);
    assert.equal(first.title, "حملة نصية تجريبية");
    assert.equal((await activeRef.get()).data().sessionId, first.sessionId);

    await assert.rejects(
      () => startFeaturedAdViewingSession.run(memberRequest(uid, { campaignId: campaignIdB })),
      (error) => error.code === "already-exists",
    );
    const ended = await endFeaturedAdViewingSession.run(memberRequest(uid, { sessionId: first.sessionId }));
    assert.equal(ended.ended, true);
    assert.equal((await activeRef.get()).exists, false);

    const stale = await startFeaturedAdViewingSession.run(memberRequest(uid, { campaignId: campaignIdA }));
    sessionIds.push(stale.sessionId);
    const staleRef = db.collection("featuredAdViewingSessions").doc(stale.sessionId);
    await staleRef.update({ startedAtMs: now - 31 * 60 * 1000, expiresAtMs: now - 1 });
    await activeRef.update({ expiresAtMs: now - 1 });
    const recovered = await startFeaturedAdViewingSession.run(memberRequest(uid, { campaignId: campaignIdB }));
    sessionIds.push(recovered.sessionId);
    assert.equal((await staleRef.get()).data().status, "expired");
    assert.equal((await activeRef.get()).data().sessionId, recovered.sessionId);
    await assert.rejects(
      () => heartbeatFeaturedAdViewingSession.run(memberRequest(uid, { sessionId: stale.sessionId })),
      (error) => error.code === "permission-denied",
    );

    await policyRef.set({
      version: 1,
      policy: {
        enabled: true, rewardCoinsPerView: 5,
        maxRewardedViewsPerUtcDay: 10, maxRewardCoinsPerUtcDay: 50,
        maxRewardsPerCampaignRolling24h: 5, sameCampaignWindowMs: 86400000,
        videoCompletionPercent: 90, imageContinuousVisibleMs: 10000,
      },
    });
    const recoveredRef = db.collection("featuredAdViewingSessions").doc(recovered.sessionId);
    await recoveredRef.update({
      serverValidatedVisibility: true,
      serverValidatedPlayback: true,
      serverValidatedContinuousVisibleMs: 12000,
      serverValidatedProgressPercent: 100,
    });
    const completion = await completeFeaturedAdViewingSession.run(
      memberRequest(uid, { sessionId: recovered.sessionId }),
    );
    assert.equal(completion.rewarded, false, "text creative must never earn a reward");
    assert.equal((await activeRef.get()).exists, false);
    const [user, ledger, claim, completedSession] = await Promise.all([
      userRef.get(),
      userRef.collection("walletLedger").doc(`featured_ad_reward_${recovered.sessionId}`).get(),
      db.collection("featuredAdRewardClaims").doc(recovered.sessionId).get(),
      recoveredRef.get(),
    ]);
    assert.equal(user.data().coins, 10);
    assert.equal(ledger.exists, false);
    assert.equal(claim.exists, false);
    assert.equal(completedSession.data().status, "completed_no_reward");
  } finally {
    const sessions = await db.collection("featuredAdViewingSessions").where("uid", "==", uid).get();
    await Promise.all([
      ...sessions.docs.map((doc) => doc.ref.delete().catch(() => undefined)),
      ...sessionIds.map((id) => Promise.all([
        userRef.collection("walletLedger").doc(`featured_ad_reward_${id}`).delete().catch(() => undefined),
        db.collection("featuredAdRewardClaims").doc(id).delete().catch(() => undefined),
      ])),
      activeRef.delete().catch(() => undefined),
      userRef.delete().catch(() => undefined),
      campaignRefA.delete().catch(() => undefined),
      campaignRefB.delete().catch(() => undefined),
    ]);
    if (priorPolicy.exists) await policyRef.set(priorPolicyData);
    else await policyRef.delete();
  }
});

test("featured-ad reward completion rejects a ledger without a matching claim receipt or completed session", async () => {
  assert.ok(process.env.FIRESTORE_EMULATOR_HOST, "Firestore emulator is required");
  const tag = `${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const uid = `featured_reward_corrupt_member_${tag}`;
  const sessionId = `00000000-0000-4000-8000-${tag.replace(/[^0-9]/g, "").padEnd(12, "3").slice(0, 12)}`;
  const userRef = db.collection("users").doc(uid);
  const sessionRef = db.collection("featuredAdViewingSessions").doc(sessionId);
  const ledgerRef = userRef.collection("walletLedger").doc(`featured_ad_reward_${sessionId}`);
  await Promise.all([
    userRef.set({ profileCompleted: true, accountStatus: "active", coins: 15 }),
    sessionRef.set({ uid, campaignId: "missing_campaign", status: "active", rewardClaimed: false }),
    ledgerRef.set({
      type: "featured_ad_reward", source: "featured_ad", amount: 5,
      campaignId: "missing_campaign", sessionId, policyVersion: 1,
      balanceBefore: 10, balanceAfter: 15,
    }),
  ]);
  try {
    await assert.rejects(
      () => completeFeaturedAdViewingSession.run(memberRequest(uid, { sessionId })),
      (error) => error && error.code === "data-loss",
    );
  } finally {
    await Promise.all([
      userRef.delete().catch(() => undefined),
      sessionRef.delete().catch(() => undefined),
      ledgerRef.delete().catch(() => undefined),
    ]);
  }
});
