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


test("featured ads use the unified owner advertising and reward engine", () => {
  const repositoryRoot = path.resolve(__dirname, "../..");
  const screenPath = path.join(repositoryRoot, "lib", "screens", "owner_advertising_rewards_screen.dart");
  const source = stripComments(fs.readFileSync(screenPath, "utf8"));

  for (const callable of [
    "getOwnerTimedAdCampaigns",
    "setTimedAdCampaign",
    "setTimedAdCampaignStatus",
    "recordFeaturedAdFinancialEvent",
  ]) {
    assert.ok(
      source.includes(`httpsCallable('${callable}')`),
      `canonical owner advertising screen must use ${callable}`,
    );
  }

  for (const obsolete of [
    "getOwnerFeaturedAdCampaigns",
    "setOwnerFeaturedAdCampaign",
    "saveFeaturedAdCampaign",
    "getOwnerFeaturedAdFinancialEvents",
    "recordOwnerFeaturedAdFinancialEvent",
    "getOwnerFeaturedAdRewardPolicy",
    "setOwnerFeaturedAdRewardPolicy",
  ]) {
    assert.equal(
      source.includes(`httpsCallable('${obsolete}')`),
      false,
      `canonical owner advertising screen must not call obsolete endpoint ${obsolete}`,
    );
  }
});

test("legacy featured-ad owner routes delegate to the canonical owner console", () => {
  const repositoryRoot = path.resolve(__dirname, "../..");
  for (const [file, widget] of [
    ["owner_featured_ads_screen.dart", "OwnerFeaturedAdsScreen"],
    ["owner_featured_ads_dashboard_screen.dart", "OwnerFeaturedAdsDashboardScreen"],
  ]) {
    const screenPath = path.join(repositoryRoot, "lib", "screens", file);
    const source = stripComments(fs.readFileSync(screenPath, "utf8"));
    assert.ok(source.includes(`class ${widget} extends StatelessWidget`));
    assert.ok(source.includes("OwnerAdvertisingRewardsScreen()"));
    assert.equal(source.includes("httpsCallable("), false, `${file} must not maintain a parallel API client`);
  }
});
