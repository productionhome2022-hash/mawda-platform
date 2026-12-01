const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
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

test("dependency audit suppresses npm ci's implicit audit and retains one explicit JSON audit", () => {
  const workflowPath = path.join(
    __dirname,
    "../../.github/workflows/dependency-security-audit.yml",
  );
  const workflow = fs.readFileSync(workflowPath, "utf8");

  assert.match(
    workflow,
    /- name: Install locked dependency tree\r?\n\s+run: npm ci --no-audit\r?\n/,
  );
  assert.match(workflow, /npm audit --json > npm-audit\.json/);
});

test("dependency remediation preview audits the installed candidate lockfile", () => {
  const workflowPath = path.join(
    __dirname,
    "../../.github/workflows/dependency-security-audit.yml",
  );
  const workflow = fs.readFileSync(workflowPath, "utf8");
  const fix = workflow.indexOf("npm audit fix --package-lock-only --ignore-scripts");
  const install = workflow.indexOf(
    "npm ci --ignore-scripts --no-audit --no-fund --no-progress",
    fix,
  );
  const audit = workflow.indexOf(
    "npm audit --json > npm-audit-remediation-preview.json",
    install,
  );

  assert.ok(
    fix >= 0 && install > fix && audit > install,
    "The remediation preview must install the candidate lockfile before auditing it",
  );
  assert.match(workflow, /npm-audit-preview-install\\.log/);
});
