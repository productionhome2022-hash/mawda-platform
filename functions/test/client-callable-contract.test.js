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

  // Scan all Dart files under lib/, including shared services and widgets.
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


test("screen-service-callable matrix includes every literal Flutter callable", () => {
  const repositoryRoot = path.resolve(__dirname, "../..");
  const libRoot = path.join(repositoryRoot, "lib");
  const matrixPath = path.join(repositoryRoot, "docs", "traceability", "SCREEN_SERVICE_CALLABLE_MATRIX.md");
  assert.ok(fs.existsSync(matrixPath), "the screen-service-callable matrix must exist");
  const matrix = fs.readFileSync(matrixPath, "utf8");
  const clientCallables = new Set();
  const callablePattern = /\bhttpsCallable(?:\s*<[^>]+>)?\s*\(\s*(['"])([A-Za-z_$][A-Za-z0-9_]*)\1/g;

  for (const filePath of listDartFiles(libRoot)) {
    const source = stripComments(fs.readFileSync(filePath, "utf8"));
    for (const match of source.matchAll(callablePattern)) {
      clientCallables.add(match[2]);
    }
  }

  const missing = [...clientCallables]
    .filter((name) => !new RegExp("\\b" + name + "\\b").test(matrix))
    .sort();
  assert.deepEqual(
    missing,
    [],
    "every literal Flutter httpsCallable name must be listed in the screen-service-callable matrix",
  );
  const totalMatch = matrix.match(/TOTAL_LIB_CALLABLES=(\d+)/);
  assert.ok(totalMatch, "the matrix must publish TOTAL_LIB_CALLABLES");
  assert.equal(
    Number(totalMatch[1]),
    clientCallables.size,
    "TOTAL_LIB_CALLABLES must match the unique literal callables in lib/",
  );
  const missingCountMatch = matrix.match(/MISSING_IN_MATRIX=(\\d+)/);
  assert.ok(missingCountMatch, "the matrix must publish MISSING_IN_MATRIX");
  assert.equal(
    Number(missingCountMatch[1]),
    missing.length,
    "MISSING_IN_MATRIX must match the missing source-callable count",
  );
});


test("owner console fails closed for featured campaigns on the timed-ad write path", () => {
  const repositoryRoot = path.resolve(__dirname, "../..");
  const screenPath = path.join(repositoryRoot, "lib", "screens", "owner_advertising_rewards_screen.dart");
  const source = stripComments(fs.readFileSync(screenPath, "utf8"));

  assert.ok(source.includes("DropdownMenuItem(value: 'featured', enabled: false"));
  assert.ok(source.includes("لا يمكن حفظ الإعلان المميز عبر مسار الحملات العادية"));
  assert.ok(source.includes("لن يُرسل هذا النموذج طلب حفظ لهذا النوع."));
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

test("remaining legacy featured-ad dashboard route delegates to the canonical owner console", () => {
  const repositoryRoot = path.resolve(__dirname, "../..");
  const libRoot = path.join(repositoryRoot, "lib");
  const dashboardPath = path.join(libRoot, "screens", "owner_featured_ads_dashboard_screen.dart");
  const dashboardSource = stripComments(fs.readFileSync(dashboardPath, "utf8"));

  assert.ok(dashboardSource.includes("class OwnerFeaturedAdsDashboardScreen extends StatelessWidget"));
  assert.ok(dashboardSource.includes("OwnerAdvertisingRewardsScreen()"));
  assert.equal(
    dashboardSource.includes("httpsCallable("),
    false,
    "the dashboard compatibility route must not maintain a parallel API client",
  );

  // owner_featured_ads_screen.dart was intentionally removed as unreferenced duplicate UI.
  // Keep the test aligned with that canonical-tree decision and reject dangling imports/usages.
  const retiredScreenPath = path.join(libRoot, "screens", "owner_featured_ads_screen.dart");
  assert.equal(fs.existsSync(retiredScreenPath), false, "the retired duplicate owner screen must remain absent");
  const staleReferences = listDartFiles(libRoot).flatMap((filePath) => {
    const source = stripComments(fs.readFileSync(filePath, "utf8"));
    return source.includes("owner_featured_ads_screen.dart") || source.includes("OwnerFeaturedAdsScreen")
      ? [path.relative(repositoryRoot, filePath)]
      : [];
  });
  assert.deepEqual(staleReferences, [], "active Dart sources must not reference the retired owner screen");
});
