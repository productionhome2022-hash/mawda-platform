const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");

const root = path.resolve(__dirname, "..");
const html = fs.readFileSync(path.join(root, "web/index.html"), "utf8");
const prompt = fs.readFileSync(path.join(root, "web/install-prompt.js"), "utf8");
const manifest = JSON.parse(fs.readFileSync(path.join(root, "web/manifest.json"), "utf8"));

test("PWA install prompt uses valid, matching CSS and DOM class names", () => {
  const classes = [
    "x-mood-install-panel",
    "x-mood-install-copy",
    "x-mood-install-action",
    "x-mood-install-close",
    "x-mood-install-help",
  ];
  assert.match(prompt, /panel\.className = "x-mood-install-panel"/);
  for (const className of classes) {
    assert.ok(html.includes("." + className), "Missing CSS selector: " + className);
    assert.ok(prompt.includes('class="' + className + '"') ||
      prompt.includes('className = "' + className + '"'),
      "Missing DOM class: " + className);
    if (["x-mood-install-close", "x-mood-install-action", "x-mood-install-help"].includes(className)) {
      assert.ok(prompt.includes('querySelector(".' + className + '")'),
        "Missing matching DOM query: " + className);
    }
  }
  assert.doesNotMatch(html, /\.X-MOOD PLATFORM-install-/);
  assert.doesNotMatch(prompt, /(?:className = |class="|querySelector\(")X-MOOD PLATFORM-install-/);
});

test("PWA install animation uses a valid matching identifier", () => {
  assert.match(html, /@keyframes x-mood-install-in/);
  assert.match(html, /animation:x-mood-install-in/);
  assert.match(prompt, /x-mood-install-prompt-dismissed-until/);
});

test("manifest and HTML reference existing X-MOOD icon assets", () => {
  assert.ok(Array.isArray(manifest.icons) && manifest.icons.length >= 2);
  for (const icon of manifest.icons) {
    assert.match(icon.src, /^\/icons\/x-mood-(?:192|512)\.svg$/);
    const file = path.join(root, "web", icon.src.replace(/^\//, ""));
    assert.ok(fs.existsSync(file), "Missing PWA icon asset: " + icon.src);
    assert.match(fs.readFileSync(file, "utf8"), /^<svg\b/);
  }
  assert.match(html, /<link rel="icon" href="\/icons\/x-mood-192\.svg"/);
});

test("background notifications use the current PWA icon asset", () => {
  const serviceWorker = fs.readFileSync(
    path.join(root, "web/firebase-messaging-sw.js"),
    "utf8",
  );
  assert.match(serviceWorker, /icon: '\/icons\/x-mood-192\.svg'/);
});
