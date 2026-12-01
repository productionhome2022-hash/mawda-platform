const assert = require("node:assert/strict");
const test = require("node:test");
const lock = require("../package-lock.json");
const manifest = require("../package.json");

test("cross-spawn is patched against the command-injection advisory", () => {
  const entry = lock.packages["node_modules/cross-spawn"];
  assert.equal(entry.version, "7.1.2");
  assert.equal(
    entry.resolved,
    "https://registry.npmjs.org/cross-spawn/-/cross-spawn-7.1.2.tgz",
  );
});

test("Firebase Emulator project identifiers are valid and whitespace-free", () => {
  const projectIds = Object.values(manifest.scripts ?? {}).flatMap((script) =>
    [...script.matchAll(/--project(?:=|\s+)(?:"([^"]+)"|'([^']+)'|([^\s]+))/g)]
      .map((match) => match[1] ?? match[2] ?? match[3]),
  );

  assert.ok(projectIds.length > 0, "Expected emulator project IDs in npm scripts");
  for (const projectId of projectIds) {
    assert.match(
      projectId,
      /^[a-z][a-z0-9-]*$/,
      `Invalid Firebase Emulator project identifier: ${JSON.stringify(projectId)}`,
    );
  }
});
