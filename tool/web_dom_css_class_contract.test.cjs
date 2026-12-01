const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const root = path.resolve(__dirname, "..");
const sourceRoots = ["web", "functions/src", "scanner", "android/app/src/main/assets"]
  .map((relative) => path.join(root, relative))
  .filter((directory) => fs.existsSync(directory));
const ignoredDirectories = new Set([
  ".git", ".dart_tool", ".firebase", "build", "coverage", "dist",
  "node_modules", "Pods", "vendor",
]);

function walk(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    if (entry.isDirectory() && ignoredDirectories.has(entry.name)) return [];
    const file = path.join(directory, entry.name);
    if (entry.isDirectory()) return walk(file);
    return /\.(?:html|css|js|cjs|mjs|ts|tsx)$/i.test(entry.name) ? [file] : [];
  });
}

function collectMatches(source, expression, project) {
  const values = [];
  for (const match of source.matchAll(expression)) values.push(...project(match));
  return values;
}

test("application runtime DOM class names are valid CSS tokens with declared selectors", () => {
  const files = sourceRoots.flatMap(walk);
  const css = files.map((file) => {
    const source = fs.readFileSync(file, "utf8");
    if (/\.css$/i.test(file)) return source;
    if (/\.html$/i.test(file)) {
      return [...source.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)]
        .map((match) => match[1]).join("\n");
    }
    return "";
  }).join("\n");
  const cssClasses = new Set(
    [...css.matchAll(/\.([A-Za-z_-][A-Za-z0-9_-]*)/g)].map((match) => match[1]),
  );
  const classTokenPattern = /^[A-Za-z_-][A-Za-z0-9_-]*$/;
  const references = [];

  for (const file of files.filter((file) => /\.(?:html|js|cjs|mjs|ts|tsx)$/i.test(file))) {
    const source = fs.readFileSync(file, "utf8");
    references.push(...collectMatches(
      source,
      /\bclass\s*=\s*["'\x60]([^"'\x60]*)["'\x60]/g,
      (match) => match[1].split(/\s+/).filter(Boolean)
        .map((value) => ({ value, file, kind: "class attribute" })),
    ));
    references.push(...collectMatches(
      source,
      /\bclassName\s*=\s*["'\x60]([^"'\x60]*)["'\x60]/g,
      (match) => match[1].split(/\s+/).filter(Boolean)
        .map((value) => ({ value, file, kind: "className assignment" })),
    ));
    references.push(...collectMatches(
      source,
      /classList\.(?:add|remove|toggle|contains)\(\s*["'\x60]([^"'\x60]*)["'\x60]/g,
      (match) => [{ value: match[1], file, kind: "classList token" }],
    ));
    references.push(...collectMatches(
      source,
      /querySelector(?:All)?\(\s*["'\x60]([^"'\x60]*)["'\x60]/g,
      (match) => [...match[1].matchAll(/\.([A-Za-z_-][A-Za-z0-9_-]*)/g)]
        .map((item) => ({ value: item[1], file, kind: "DOM selector" })),
    ));
    references.push(...collectMatches(
      source,
      /setAttribute\(\s*["']class["']\s*,\s*["']([^"']*)["']/g,
      (match) => match[1].split(/\s+/).filter(Boolean)
        .map((value) => ({ value, file, kind: "setAttribute class" })),
    ));
  }

  for (const reference of references) {
    assert.match(
      reference.value,
      classTokenPattern,
      "Invalid class token \"" + reference.value + "\" in " +
        path.relative(root, reference.file) + " (" + reference.kind + ")",
    );
    assert.ok(
      cssClasses.has(reference.value),
      "DOM class \"" + reference.value + "\" has no matching CSS selector in " +
        path.relative(root, reference.file),
    );
  }
});
