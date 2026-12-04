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
    /- name: Install locked dependency tree\r?\n\s+run: npm ci --no-audit(?: --no-fund)?\r?\n/,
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
  assert.match(workflow, /npm-audit-preview-install\.log/);
});


test("Firebase SDK security baseline and transitive overrides remain pinned", () => {
  const expectedOverrides = {
    tar: "8.0.2",
    "@grpc/grpc-js": "1.14.7",
    "@google-cloud/pubsub": "6.4.1",
    "@opentelemetry/core": "2.12.1",
    archiver: "8.0.0",
    glob: "14.0.7",
    "google-gax": "6.17.0",
    "googleapis-common": "9.3.1",
    minimatch: "11.0.9",
    rimraf: "6.1.4",
    uuid: "11.1.1",
    "zip-stream": "7.0.5",
    "gaxios@6.7.1": "7.3.1",
    "gaxios@7.1.3": "7.3.1",
  };
  assert.equal(manifest.dependencies?.["firebase-admin"], "^14.5.1");
  assert.equal(manifest.dependencies?.["firebase-functions"], "^7.4.0");
  assert.equal(manifest.devDependencies?.["firebase-tools"], "^15.37.0");
  for (const [name, version] of Object.entries(expectedOverrides)) {
    assert.equal(manifest.overrides?.[name], version, `Missing security override: ${name}`);
  }
  for (const [name, version] of Object.entries({
    "firebase-admin": "14.5.1",
    "firebase-functions": "7.4.0",
    "firebase-tools": "15.37.0",
    tar: "8.0.2",
    "@google-cloud/pubsub": "6.4.1",
    "@opentelemetry/core": "2.12.1",
    archiver: "8.0.0",
    glob: "14.0.7",
    "google-gax": "6.17.0",
    "googleapis-common": "9.3.1",
    minimatch: "11.0.9",
    uuid: "11.1.1",
    "zip-stream": "7.0.5",
    "@grpc/grpc-js": "1.14.7",
  })) {
    assert.equal(lock.packages[`node_modules/${name}`]?.version, version, `Unexpected locked version: ${name}`);
  }
  assert.equal(manifest.engines?.node, "22");
  assert.equal(lock.packages?.["node_modules/tar"]?.engines?.node, ">=22");
});

test("dependency security workflow blocks every npm advisory severity", () => {
  const workflowPath = path.join(
    __dirname,
    "../../.github/workflows/dependency-security-audit.yml",
  );
  const workflow = fs.readFileSync(workflowPath, "utf8");
  for (const severity of ["critical", "high", "moderate", "low"]) {
    assert.ok(
      workflow.includes(`${severity}:m.${severity}||0`),
      `The dependency audit gate must include ${severity} advisories`,
    );
  }
  assert.ok(
    workflow.includes("total:(m.critical||0)+(m.high||0)+(m.moderate||0)+(m.low||0)"),
    "The dependency audit gate must aggregate all blocking severities",
  );
  assert.ok(
    workflow.includes("if(v.total>0) process.exit(1);"),
    "The dependency audit gate must fail when any npm advisory remains",
  );
});


test("dependency, candidate and scanner audit workflows preserve valid JSON paths and audit exit codes", () => {
  const workflowRoot = path.join(__dirname, "../../.github/workflows");
  const dependency = fs.readFileSync(path.join(workflowRoot, "dependency-security-audit.yml"), "utf8");
  const candidate = fs.readFileSync(path.join(workflowRoot, "dependency-remediation-candidate.yml"), "utf8");
  const scanner = fs.readFileSync(path.join(workflowRoot, "scanner-regression.yml"), "utf8");

  assert.match(dependency, /npm audit --json > npm-audit\.json(?:\r?\n)/);
    assert.ok(!dependency.includes("npm-audit.jsonn"), "dependency audit must not use a misspelled JSON evidence filename");
    assert.ok(dependency.includes("path: functions/npm-audit.json"), "uploaded dependency audit evidence must match the generated filename");
  assert.ok(dependency.includes("npm audit --json > npm-audit-remediation-preview.json"));
  assert.ok(candidate.includes("npm audit --json > npm-audit-candidate.json"));
  assert.ok(scanner.includes("npm audit --json > npm-audit.json"));

  for (const [name, workflow] of [["dependency", dependency], ["candidate", candidate], ["scanner", scanner]]) {
    assert.ok(!workflow.includes("npm-audit.json ||"), name + " workflow must not write a misspelled audit evidence path");
    assert.ok(!workflow.includes("npm-audit-candidate.jso ||"), name + " workflow must not write a misspelled candidate evidence path");
    assert.ok(!/npm audit --json > [^\n]+ \|\| true/.test(workflow), name + " workflow must not mask npm audit failures with a shell fallback");
    assert.ok(!workflow.includes("npm audit --json > npm-audit.json ||"), name + " workflow must preserve the audit command exit code");
  }

  assert.ok(dependency.includes("npm audit --json > npm-audit.json"));
  assert.ok(candidate.includes("npm audit --json > npm-audit-candidate.json"));
  assert.ok(scanner.includes("npm audit --json > npm-audit.json"));
  assert.ok(scanner.includes("counts.total > 0 || auditExit !== 0"));
});
