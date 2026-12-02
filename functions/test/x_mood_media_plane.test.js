const test = require("node:test");
const assert = require("node:assert/strict");
const {
  validatex_moodMediaPlaneConfig,
  validatex_moodTurnUrls,
  evaluatex_moodMediaPlaneReadiness,
} = require("../lib/x_mood_media_plane");

const config = {
  owner: "X-Mood-Platform",
  deploymentId: "x_mood_sfu_2026",
  sfuEndpoint: "wss://media.x-mood-platform.example/sfu",
  turnUrls: ["turns:turn.x-mood-platform.example:5349"],
  turnCredentialSecretRef: "secret-manager/x-mood-platform-turn",
  enabled: true,
};
const health = {
  deploymentId: config.deploymentId,
  checkedAtMs: 100_000,
  sfuReachable: true,
  turnReachable: true,
  certificateValid: true,
  capacityAvailable: true,
};

test("accepts only X-Mood-Platform-owned secure SFU/TURN configuration with secret references", () => {
  assert.equal(validatex_moodMediaPlaneConfig(config).owner, "X-Mood-Platform");
  assert.throws(() => validatex_moodMediaPlaneConfig({
    ...config, sfuEndpoint: "http://media.example/sfu",
  }), /x_mood_MEDIA_PLANE_CONFIG_INVALID/);
  assert.throws(() => validatex_moodMediaPlaneConfig({
    ...config, turnUrls: ["turn:turn.example:3478"],
  }), /x_mood_MEDIA_PLANE_CONFIG_INVALID/);
  assert.throws(() => validatex_moodMediaPlaneConfig({
    ...config, turnUrls: ["turns:turn.example:0"],
  }), /x_mood_MEDIA_PLANE_CONFIG_INVALID/);
  assert.throws(() => validatex_moodMediaPlaneConfig({
    ...config, turnUrls: ["turns:turn.example:65536"],
  }), /x_mood_MEDIA_PLANE_CONFIG_INVALID/);
  assert.throws(() => validatex_moodMediaPlaneConfig({
    ...config, turnUrls: ["turns:bad..example:5349"],
  }), /x_mood_MEDIA_PLANE_CONFIG_INVALID/);
  assert.equal(validatex_moodMediaPlaneConfig({
    ...config, turnUrls: ["turns:turn.example:65535?transport=tcp"],
  }).turnUrls[0], "turns:turn.example:65535?transport=tcp");
  assert.throws(() => validatex_moodMediaPlaneConfig({
    ...config, sfuEndpoint: "wss://user:password@media.example/sfu",
  }), /x_mood_MEDIA_PLANE_CONFIG_INVALID/);
  assert.throws(() => validatex_moodMediaPlaneConfig({
    ...config, turnCredentialSecretRef: "plain-secret-value",
  }), /x_mood_MEDIA_PLANE_CONFIG_INVALID/);
  for (const secretRef of [
    "/secret-manager/x-mood-platform-turn",
    "secret-manager/x-mood-platform-turn/",
    "secret-manager//x-mood-platform-turn",
    "secret-manager/../x-mood-platform-turn",
    "secret-manager/./x-mood-platform-turn",
  ]) {
    assert.throws(() => validatex_moodMediaPlaneConfig({
      ...config, turnCredentialSecretRef: secretRef,
    }), /x_mood_MEDIA_PLANE_CONFIG_INVALID/);
  }
  assert.throws(() => validatex_moodMediaPlaneConfig({
    ...config, turnUrls: [config.turnUrls[0], config.turnUrls[0]],
  }), /x_mood_MEDIA_PLANE_CONFIG_INVALID/);
  assert.throws(() => validatex_moodMediaPlaneConfig({
    ...config, turnUrls: [config.turnUrls[0], "TURNS:TURN.X-Mood-Platform.EXAMPLE:5349"],
  }), /x_mood_MEDIA_PLANE_CONFIG_INVALID/);
});

test("accepts the previously persisted owner marker while returning the current label", () => {
  const legacy = validatex_moodMediaPlaneConfig({ ...config, owner: "X-MOOD PLATFORM" });
  assert.equal(legacy.owner, "X-Mood-Platform");
});

test("validates TURN ICE URLs without accepting whitespace, malformed endpoints or silent fallback", () => {
  assert.deepEqual(validatex_moodTurnUrls("turn:turn.example:3478?transport=udp, turns:us-east.turn.example:5349?transport=tcp"), [
    "turn:turn.example:3478?transport=udp",
    "turns:us-east.turn.example:5349?transport=tcp",
  ]);
  assert.deepEqual(validatex_moodTurnUrls(""), []);
  for (const value of [
    "turn:turn.example:0",
    "turn:turn.example:65536",
    "turn:turn.example:3478 path",
    "turn:bad..example:3478",
    "turns:turn.example:5349?transport=udp",
    "turn:turn.example:3478,",
    "turn:turn.example:3478,turn:turn.example:3478",
  ]) {
    assert.throws(() => validatex_moodTurnUrls(value), /x_mood_TURN_URLS_INVALID/);
  }
});

test("does not declare readiness from configuration without live health evidence", () => {
  const result = evaluatex_moodMediaPlaneReadiness({
    config, health: null, nowMs: 100_000,
  });
  assert.equal(result.ready, false);
  assert.ok(result.reasons.includes("missing_health"));
});

test("requires fresh deployment-bound SFU, TURN, TLS and capacity health", () => {
  assert.deepEqual(evaluatex_moodMediaPlaneReadiness({
    config, health, nowMs: 110_000,
  }), {
    ready: true, deploymentId: config.deploymentId, checkedAtMs: 100_000,
  });
  const failed = evaluatex_moodMediaPlaneReadiness({
    config,
    health: { ...health, turnReachable: false, certificateValid: false },
    nowMs: 110_000,
  });
  assert.equal(failed.ready, false);
  assert.ok(failed.reasons.includes("turn_unreachable"));
  assert.ok(failed.reasons.includes("certificate_invalid"));
});

test("rejects stale, future-dated and cross-deployment health evidence", () => {
  for (const altered of [
    { ...health, checkedAtMs: 1 },
    { ...health, checkedAtMs: 100_001 },
    { ...health, deploymentId: "another_sfu_2026" },
  ]) {
    const result = evaluatex_moodMediaPlaneReadiness({
      config, health: altered, nowMs: 100_000,
    });
    assert.equal(result.ready, false);
  }
});

test("disabled media plane remains unavailable even when every health check passes", () => {
  const result = evaluatex_moodMediaPlaneReadiness({
    config: { ...config, enabled: false }, health, nowMs: 100_000,
  });
  assert.equal(result.ready, false);
  assert.ok(result.reasons.includes("disabled"));
});
