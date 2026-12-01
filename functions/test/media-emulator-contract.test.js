const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "../..");
const packageJson = JSON.parse(fs.readFileSync(path.join(root, "functions/package.json"), "utf8"));
const firebase = JSON.parse(fs.readFileSync(path.join(root, "firebase.json"), "utf8"));
const integration = fs.readFileSync(
  path.join(root, "functions/test/integration/media-callables.integration.test.js"),
  "utf8",
);
const mediaSource = fs.readFileSync(path.join(root, "functions/src/media.ts"), "utf8");

test("media integration uses the same valid demo project as the locked local Firebase CLI", () => {
  const command = packageJson.scripts["test:media-integration"];
  const project = command.match(/--project\s+(\S+)/)?.[1];
  assert.equal(project, "demo-x-mood-platform-media");
  assert.match(command, /npx --no-install firebase emulators:exec/);
  assert.match(command, /--only firestore,storage/);
  assert.match(integration, /const MEDIA_TEST_PROJECT_ID = "demo-x-mood-platform-media"/);
  assert.match(integration, /project_id:\s*MEDIA_TEST_PROJECT_ID/);
  assert.match(integration, /initializeApp\(\{ projectId: MEDIA_TEST_PROJECT_ID/);
  assert.doesNotMatch(integration, /demo-[A-Za-z0-9_-]*\s+[A-Za-z0-9 _-]*/);
  assert.ok(firebase.emulators?.firestore?.port);
  assert.ok(firebase.emulators?.storage?.port);
});

test("media module remains safe to import before Firebase Admin initialization", () => {
  assert.match(mediaSource, /const mediaDb = \(\) => getFirestore\(\)/);
  assert.match(mediaSource, /export const mediaBucket = \(\) => \{/);
  assert.match(integration, /require\("\.\.\/\.\.\/lib\/media"\)/);
  assert.ok(
    integration.indexOf('require("../../lib/media")') <
      integration.indexOf('require("firebase-admin/app")'),
    "media module must be imported before initializeApp is imported or called",
  );
});


test("scanner callback uses one valid HTTP header token across gateway, backend and emulator fixture", () => {
  const backend = fs.readFileSync(path.join(root, "functions/src/media.ts"), "utf8");
  const gateway = fs.readFileSync(path.join(root, "scanner/server.js"), "utf8");
  const liveProbe = fs.readFileSync(
    path.join(root, "functions/scripts/test-live-media-scanner-e2e.cjs"),
    "utf8",
  );
  const header = "x-x-mood-platform-scanner-signature";
  assert.match(header, /^[!#$%&'*+.^_`|~0-9a-z-]+$/);
  for (const source of [backend, gateway, liveProbe, integration]) {
    assert.ok(source.includes(header), "missing canonical scanner signature header");
    assert.doesNotMatch(source, /x-X-MOOD PLATFORM-scanner-signature/);
  }
});
