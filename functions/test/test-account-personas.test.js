const test = require("node:test");
const assert = require("node:assert/strict");
const personas = require("./fixtures/test-account-personas.json");
const fs = require("node:fs");
const path = require("node:path");
const packageManifest = require("../package.json");

test("test persona catalogue has unique stable IDs and complete profile requirements", () => {
  const ids = personas.personas.map((persona) => persona.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const field of personas.profileFixtureRequirements) assert.ok(field.length > 0);
  for (const persona of personas.personas) {
    assert.ok(persona.displayName);
    assert.ok(Array.isArray(persona.capabilities));
    assert.ok(Array.isArray(persona.deniedCapabilities));
    assert.equal(persona.capabilities.some((capability) => persona.deniedCapabilities.includes(capability)), false);
  }
});

test("guest persona has one hour per rolling 24 hours and limited public-room participation", () => {
  const guest = personas.personas.find((persona) => persona.id === "guest-preview");
  assert.ok(guest);
  assert.deepEqual(guest.guestWindow, { durationSeconds: 3600, rollingWindowSeconds: 86400, emulatorClockOverrideOnly: true });
  assert.deepEqual(guest.capabilities, [
    "rooms.public.join", "chat.publicRooms.text.send", "chat.publicRooms.text.receive",
    "chat.publicRooms.audio.send", "chat.publicRooms.audio.receive"
  ]);
  assert.equal(Object.hasOwn(personas.profileFixtures["guest-preview"], "age"), false);
  assert.equal(Object.hasOwn(personas.profileFixtures["guest-preview"], "dateOfBirth"), false);
  assert.equal(personas.profileFixtures["guest-preview"].gender, "female");
  assert.deepEqual(personas.guestPolicy, {
    durationSeconds: 3600,
    rollingWindowSeconds: 86400,
    allowedRoomTypes: ["public"],
    allowedRoomActions: ["join", "sendTextMessage", "sendAudioMessage", "receiveTextMessage", "receiveAudioMessage"],
    deniedRoomActions: ["joinPrivateRoom", "rentRoom", "moderateRoom", "sendGift"],
    allowedMessageTypes: ["text", "audio"],
    deniedMessageTypes: ["image", "gif", "video", "pdf", "document", "file"],
    directMessagesAllowed: false,
    emulatorClockOverrideOnly: true
  });
  assert.ok(guest.deniedCapabilities.includes("wallet.write"));
  assert.ok(guest.deniedCapabilities.includes("store.purchase"));
  assert.ok(guest.deniedCapabilities.includes("chat.direct.send"));
  assert.ok(guest.deniedCapabilities.includes("chat.privateRooms.join"));
  assert.ok(guest.deniedCapabilities.includes("media.image"));
  assert.ok(guest.deniedCapabilities.includes("media.gif"));
  assert.ok(guest.deniedCapabilities.includes("media.video"));
  assert.ok(guest.deniedCapabilities.includes("media.documents"));
});

test("email and biometric member personas cannot inherit owner authority", () => {
  for (const id of ["email-member", "biometric-member"]) {
    const persona = personas.personas.find((item) => item.id === id);
    assert.ok(persona);
    assert.equal(persona.emailVerified, true);
    assert.equal(persona.ownerAccess, false);
    assert.ok(persona.deniedCapabilities.includes("owner.console"));
  }
});

test("owner test persona requires MFA and cannot mutate production", () => {
  const owner = personas.personas.find((persona) => persona.id === "owner-operator");
  assert.ok(owner);
  assert.equal(owner.ownerAccess, "mfa-required-no-bypass");
  assert.ok(owner.deniedCapabilities.includes("owner.actionWithoutMfa"));
  assert.ok(owner.deniedCapabilities.includes("productionOwnerMutation"));
});

test("member media policy denies documents while preserving owner-only document exchange", () => {
  assert.deepEqual(personas.mediaPolicy.memberDenied, ["pdf", "documents"]);
  assert.ok(personas.mediaPolicy.ownerAllowed.includes("pdf"));
});

test("payments remain sandbox-only and biometric fixture is not hardware proof", () => {
  assert.equal(personas.paymentPolicy.liveChargesAllowed, false);
  assert.equal(personas.biometricPolicy.emulatorFixtureIsNotHardwareProof, true);
  assert.equal(personas.biometricPolicy.grantRewardsOnlyAfterAuthoritativeServerVerification, true);
});
test("every persona has a complete, age-safe isolated profile fixture", () => {
  const handles = [];
  for (const persona of personas.personas) {
    const profile = personas.profileFixtures[persona.id];
    assert.ok(profile, `missing profile fixture for ${persona.id}`);
    assert.ok(profile.biography.length >= 20);
    assert.equal(profile.locale, "ar");
    assert.ok(profile.country);
    assert.ok(profile.region);
    if (persona.id !== "guest-preview") {
      assert.ok(profile.age >= 18, `member fixture ${persona.id} must be adult-scoped`);
      assert.ok(profile.profession);
      assert.ok(profile.interests.length >= 2);
    }
    if (persona.id === "owner-operator") assert.equal(profile.profileVisibility, "private");
    handles.push(`${persona.id.replace(/[^a-z0-9]/g, "_")}_x_mood_test`);
  }
  assert.equal(new Set(handles).size, handles.length);
});


test("emulator project IDs and seeded test identities use valid X-MOOD identifiers", () => {
  const prefix = personas.environmentPolicy.allowedProjectIdPrefix;
  assert.equal(prefix, ["demo", "x", "mood", "platform", ""].join("-"));
  assert.match(prefix, /^demo-[a-z0-9-]+-$/);

  for (const [scriptName, command] of Object.entries(packageManifest.scripts || {})) {
    for (const [, projectId] of command.matchAll(/--project\s+([^\s]+)/g)) {
      assert.match(projectId, /^demo-x-mood-platform-[a-z0-9-]+$/, scriptName + " must use a valid isolated Firebase demo project ID");
    }
    assert.doesNotMatch(command, /demo-[A-Z][A-Za-z0-9 -]*-/, scriptName + " contains a non-canonical Firebase Emulator project ID");
  }

  const seedSource = fs.readFileSync(path.join(__dirname, "../scripts/seed-test-accounts.cjs"), "utf8");
  assert.match(seedSource, /const testEmailDomain = "test\.x-mood-platform\.invalid";/);

  const gitignore = fs.readFileSync(path.join(__dirname, "../../.gitignore"), "utf8").split(/\r?\n/);
  assert.ok(gitignore.includes("functions/.X-MOOD PLATFORM-test-credentials.local.json"));
  assert.ok(gitignore.includes("functions/X-MOOD PLATFORM-load-artifacts/"));
});


function listSourceFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) return listSourceFiles(file);
    return /\.(?:js|cjs|mjs)$/i.test(entry.name) ? [file] : [];
  });
}

test("all active Functions tests and scripts reject legacy malformed Firebase demo project IDs", () => {
  const sourceFiles = [
    ...listSourceFiles(path.join(__dirname)),
    ...listSourceFiles(path.join(__dirname, "../scripts")),
  ];
  const malformedProjectId = /demo-[A-Z][A-Za-z0-9 -]*-[a-z0-9-]+/;
  for (const file of sourceFiles) {
    const source = fs.readFileSync(file, "utf8");
    assert.doesNotMatch(source, malformedProjectId,
      path.relative(path.join(__dirname, ".."), file) + " contains a malformed Firebase demo project ID");
  }
});
