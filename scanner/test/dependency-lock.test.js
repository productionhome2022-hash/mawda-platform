const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');

const scannerRoot = path.resolve(__dirname, '..');
const manifest = JSON.parse(
  fs.readFileSync(path.join(scannerRoot, 'package.json'), 'utf8'),
);
const lock = JSON.parse(
  fs.readFileSync(path.join(scannerRoot, 'package-lock.json'), 'utf8'),
);
const dockerfile = fs.readFileSync(path.join(scannerRoot, 'Dockerfile'), 'utf8');

test('scanner lockfile preserves the compatible Google client tree and security overrides', () => {
  assert.equal(lock.lockfileVersion, 3);
  const root = lock.packages[''];
  assert.equal(root.name, manifest.name);
  assert.equal(root.version, manifest.version);
  assert.deepEqual(root.dependencies, manifest.dependencies);
  assert.equal(manifest.overrides['gaxios@6.7.1'], undefined);
  assert.equal(lock.packages['node_modules/gaxios']?.version, '6.7.1');
  assert.equal(
    lock.packages['node_modules/uuid']?.version,
    manifest.overrides.uuid,
  );
});

test('scanner image installs production dependencies from the committed lockfile', () => {
  assert.match(
    dockerfile,
    /COPY package\.json package-lock\.json \.\/\s*RUN npm ci --omit=dev --no-audit --no-fund/,
  );
  assert.doesNotMatch(dockerfile, /\bnpm install\b/);
});
