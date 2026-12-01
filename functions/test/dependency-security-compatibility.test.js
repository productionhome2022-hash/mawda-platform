const assert = require("node:assert/strict");
const test = require("node:test");
const lock = require("../package-lock.json");

test("cross-spawn is patched against the command-injection advisory", () => {
  const entry = lock.packages["node_modules/cross-spawn"];
  assert.equal(entry.version, "7.1.2");
  assert.equal(entry.resolved, "https://registry.npmjs.org/cross-spawn/-/cross-spawn-7.1.2.tgz");
});
