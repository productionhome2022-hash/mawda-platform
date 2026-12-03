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
const functionsEntry = fs.readFileSync(path.join(root, "functions/src/index.ts"), "utf8");
const mediaPlaneSourcePath = path.join(root, "functions/src/x_mood_media_plane.ts");
const mediaPlaneTest = fs.readFileSync(
  path.join(root, "functions/test/x_mood_media_plane.test.js"),
  "utf8",
);

test("media integration uses the same valid demo project as the locked local Firebase CLI", () => {
  const command = packageJson.scripts["test:media-integration"];
  const project = command.match(/--project\s+(\S+)/)?.[1];
  assert.equal(project, "demo-x-mood-platform-media");
  assert.match(command, /npx --no-install firebase emulators:exec/);
  assert.match(command, /--only firestore,storage/);
  assert.match(integration, /const MEDIA_TEST_PROJECT_ID = "demo-x-mood-platform-media"/);
  assert.match(integration, /project_id:\s*MEDIA_TEST_PROJECT_ID/);
  assert.match(integration, /initializeApp\(\{ projectId: MEDIA_TEST_PROJECT_ID/);
  assert.doesNotMatch(integration, /demo-[A-Za-z0-9_-]*[ \t]+[A-Za-z0-9_-]+/);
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
  assert.match(header, /^[a-z0-9-]+$/);
  for (const source of [backend, gateway, liveProbe, integration]) {
    assert.ok(source.includes(header), "missing canonical scanner signature header");
    assert.doesNotMatch(source, /x-X-MOOD PLATFORM-scanner-signature/);
  }
});

test("all Firebase Emulator package scripts use isolated valid demo project IDs and supported CLI options", () => {
  const scripts = Object.entries(packageJson.scripts)
    .filter(([, command]) => /firebase emulators:(?:exec|start)/.test(command));
  assert.ok(scripts.length > 0, "at least one isolated emulator script must exist");
  for (const [name, command] of scripts) {
    const projects = [...command.matchAll(/--project\s+([^\s"']+)/g)].map((match) => match[1]);
    assert.equal(projects.length, 1, name + " must specify exactly one emulator project");
    assert.match(
      projects[0],
      /^demo-x-mood-platform-[a-z0-9]+(?:-[a-z0-9]+)*$/,
      name + " must use a lowercase isolated demo project ID",
    );
    assert.doesNotMatch(
      command,
      /(?:^|\s)--(?:cwd|dir)(?:\s|=|$)/,
      name + " must not use unsupported --cwd/--dir flags",
    );
    assert.match(
      command,
      /--config\s+\.\.\/firebase\.json/,
      name + " must use the repository Firebase emulator configuration",
    );
    assert.match(command, /--only\s+[a-z,]+/, name + " must explicitly select emulator services");
  }
});

test("Functions entrypoint and media regression use the canonical normalized media-plane module", () => {
  assert.ok(fs.existsSync(mediaPlaneSourcePath), "canonical media-plane source must exist");
  assert.match(functionsEntry, /from ["']\.\/x_mood_media_plane["']/);
  assert.doesNotMatch(functionsEntry, /X-Mood-Platform-media-plane|mawdda-media-plane/);
  assert.match(mediaPlaneTest, /require\(["']\.\.\/lib\/x_mood_media_plane["']\)/);
  assert.doesNotMatch(mediaPlaneTest, /X-Mood-Platform-media-plane|mawdda-media-plane/);
});


test("storage-backed emulator integrations configure the Storage Emulator before Admin/media imports", () => {
  const integrationPaths = [
    "chat-retention.integration.test.js",
    "member-profile-media.integration.test.js",
    "direct-message-deletion.integration.test.js",
    "media-callables.integration.test.js",
    "media-legal-hold.integration.test.js",
    "biometric-verification.integration.test.js",
  ];
  for (const filename of integrationPaths) {
    const source = fs.readFileSync(
      path.join(root, "functions/test/integration", filename),
      "utf8",
    );
    const emulatorHost = source.indexOf("process.env.STORAGE_EMULATOR_HOST");
    const imports = [
      source.indexOf('require("firebase-admin/app")'),
      source.indexOf('require("firebase-admin/firestore")'),
      source.indexOf('require("firebase-admin/storage")'),
      source.indexOf('require("../../lib/index")'),
      source.indexOf('require("../../lib/media")'),
    ].filter((index) => index >= 0);
    assert.ok(emulatorHost >= 0, filename + " must configure STORAGE_EMULATOR_HOST");
    assert.ok(imports.length > 0, filename + " must import its Firebase Admin/media dependencies");
    assert.ok(emulatorHost < Math.min(...imports),
      filename + " must configure the Storage Emulator before Admin/media imports");
    assert.doesNotMatch(source, /demo-[A-Z][A-Za-z0-9 -]*-/,
      filename + " must not use a malformed Firebase demo project ID");
  }
});

test("emulator backup/restore smoke script uses a valid isolated demo project", () => {
  const source = fs.readFileSync(
    path.join(root, "functions/scripts/test-emulator-backup-restore.cjs"),
    "utf8",
  );
  const projectId = source.match(/const projectId = ["']([^"']+)["'];/)?.[1];
  assert.ok(projectId, "backup/restore script must declare its emulator project ID");
  assert.match(projectId, /^demo-x-mood-platform-[a-z0-9]+(?:-[a-z0-9]+)*$/);
  assert.match(source, /"emulators:start"/);
  assert.match(source, /"firestore,storage"/);
  assert.match(source, /"--config", "\.\.\/firebase\.json"/);
});


function listSourceFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) return listSourceFiles(file);
    return /\.(?:js|cjs|mjs)$/.test(entry.name) ? [file] : [];
  });
}

test("all Functions test and script demo project IDs are lowercase, valid isolated identifiers", () => {
  const projectPrefix = ["demo", "x", "mood", "platform"].join("-") + "-";
  const demoProjectPattern = new RegExp(
    "^" + projectPrefix + "[a-z0-9]+(?:-[a-z0-9]+)*$",
  );
  for (const directory of ["functions/test", "functions/scripts"]) {
    for (const file of listSourceFiles(path.join(root, directory))) {
      const source = fs.readFileSync(file, "utf8");
      for (const match of source.matchAll(/["'](demo-[^"']+)["']/g)) {
        const candidate = match[1];
        // Ignore regex examples and prefixes; validate only concrete project ID literals.
        if (/[\[\]()*+?|^$]/.test(candidate) || candidate.endsWith("-")) continue;
        assert.match(
          candidate,
          demoProjectPattern,
          "Invalid Firebase Emulator project ID in " + file + ": " + candidate,
        );
      }
    }
  }
});

test("Storage-backed integration suites configure Emulator targets before Firebase Admin imports", () => {
  const paths = [
    "functions/test/integration/media-legal-hold.integration.test.js",
    "functions/test/integration/chat-retention.integration.test.js",
    "functions/test/integration/direct-message-deletion.integration.test.js",
    "functions/test/integration/member-profile-media.integration.test.js",
  ];
  for (const relative of paths) {
    const source = fs.readFileSync(path.join(root, relative), "utf8");
    const storageTarget = source.indexOf("process.env.STORAGE_EMULATOR_HOST");
    const firebaseConfig = source.indexOf("process.env.FIREBASE_CONFIG");
    const adminImport = source.search(/require\(["']firebase-admin\//);
    assert.ok(storageTarget >= 0 && firebaseConfig >= 0 && adminImport >= 0,
      relative + " must explicitly configure its emulator before importing Firebase Admin");
    assert.ok(storageTarget < adminImport && firebaseConfig < adminImport,
      relative + " initializes Firebase Admin before selecting the emulator");
  }
});


test("emulator backup/restore smoke test invokes the repository-pinned Firebase CLI", () => {
  const source = fs.readFileSync(
    path.join(root, "functions/scripts/test-emulator-backup-restore.cjs"),
    "utf8",
  );
  assert.ok(source.includes('const executable = firebaseCli || process.execPath;'));
  assert.ok(source.includes('require.resolve("firebase-tools/lib/bin/firebase.js")'));
  assert.ok(source.includes("spawn(executable, cliArgs, {"));
  assert.ok(!source.includes('spawn(process.env.FIREBASE_CLI || "firebase"'));
});
}
}
}
