const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

function stripComments(source) {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/^\s*\/\/.*$/gm, "");
}

function listDartFiles(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const entryPath = path.join(directory, entry.name);
    if (entry.isDirectory()) return listDartFiles(entryPath);
    return entry.isFile() && entry.name.endsWith(".dart") ? [entryPath] : [];
  });
}

function exportedNamesFromEntrypoint(source) {
  const clean = stripComments(source);
  const names = new Set();

  for (const match of clean.matchAll(/\bexport\s+(?:async\s+)?(?:const|function)\s+([A-Za-z_$][\w$]*)\s*(?:=|\()/g)) {
    names.add(match[1]);
  }

  for (const match of clean.matchAll(/\bexport\s*\{([\s\S]*?)\}\s*(?:from\s*["'][^"']+["'])?\s*;?/g)) {
    for (const rawEntry of match[1].split(",")) {
      const entry = rawEntry.trim().replace(/^type\s+/, "");
      if (!entry) continue;
      const alias = entry.match(/^([A-Za-z_$][\w$]*)\s+as\s+([A-Za-z_$][\w$]*)$/);
      const plain = entry.match(/^([A-Za-z_$][\w$]*)$/);
      if (alias) names.add(alias[2]);
      else if (plain) names.add(plain[1]);
    }
  }

  return names;
}

test("every literal Flutter callable resolves to a Cloud Functions entrypoint", () => {
  const repositoryRoot = path.resolve(__dirname, "../..");
  const libRoot = path.join(repositoryRoot, "lib");
  const entrypointPath = path.join(repositoryRoot, "functions", "src", "index.ts");

  assert.ok(fs.existsSync(libRoot), "Flutter lib directory must exist");
  assert.ok(fs.existsSync(entrypointPath), "Cloud Functions index.ts must exist");

  const exportedNames = exportedNamesFromEntrypoint(fs.readFileSync(entrypointPath, "utf8"));
  const clientReferences = new Map();

  for (const filePath of listDartFiles(libRoot)) {
    const source = stripComments(fs.readFileSync(filePath, "utf8"));
    const callablePattern = /\bhttpsCallable(?:\s*<[^>]+>)?\s*\(\s*(['"])([A-Za-z_$][A-Za-z0-9_]*)\1/g;

    for (const match of source.matchAll(callablePattern)) {
      const line = source.slice(0, match.index).split("\n").length;
      const locations = clientReferences.get(match[2]) ?? [];
      locations.push(`${path.relative(repositoryRoot, filePath)}:${line}`);
      clientReferences.set(match[2], locations);
    }
  }

  assert.ok(clientReferences.size > 0, "the static scan must discover Flutter callable references");

  const missing = [...clientReferences.entries()]
    .filter(([name]) => !exportedNames.has(name))
    .map(([name, locations]) => `${name} (${locations.join(", ")})`)
    .sort();

  assert.deepEqual(
    missing,
    [],
    "every literal httpsCallable name used by Flutter must be exported by functions/src/index.ts",
  );
});


test("owner featured-ad reward policy form sends the complete server policy schema", () => {
  const repositoryRoot = path.resolve(__dirname, "../..");
  const screenPath = path.join(repositoryRoot, "lib", "screens", "owner_featured_ads_screen.dart");
  const source = stripComments(fs.readFileSync(screenPath, "utf8"));
  const callStart = source.indexOf("httpsCallable('setOwnerFeaturedAdRewardPolicy')");
  assert.notEqual(callStart, -1, "owner reward-policy callable must be present");
  const policyStart = source.indexOf("'policy': {", callStart);
  const policyEnd = source.indexOf("\n        },", policyStart);
  assert.ok(policyStart > callStart && policyEnd > policyStart, "owner reward-policy map must be present");
  const policyPayload = source.slice(policyStart, policyEnd);
  for (const field of [
    "enabled",
    "rewardCoinsPerView",
    "maxRewardedViewsPerUtcDay",
    "maxRewardCoinsPerUtcDay",
    "maxRewardsPerCampaignRolling24h",
    "sameCampaignWindowMs",
    "imageContinuousVisibleMs",
    "videoCompletionPercent",
  ]) {
    assert.ok(policyPayload.includes(`'${field}':`), `missing policy field: ${field}`);
  }
});
