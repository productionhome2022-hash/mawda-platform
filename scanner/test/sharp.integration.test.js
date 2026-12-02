const assert = require("node:assert/strict");
const fs = require("node:fs/promises");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");
const sharp = require("sharp");

test("sharp safe-image pipeline creates a bounded WebP derivative", async () => {
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), "x-mood-sharp-"));
  const sourcePath = path.join(directory, "source.png");
  const outputPath = path.join(directory, "derivative.webp");

  try {
    await sharp({
      create: {
        width: 64,
        height: 32,
        channels: 4,
        background: { r: 25, g: 110, b: 185, alpha: 1 },
      },
    }).png().toFile(sourcePath);

    const inputOptions = {
      failOn: "error",
      limitInputPixels: 25_000_000,
    };
    const sourceMetadata = await sharp(sourcePath, inputOptions).metadata();
    assert.equal(sourceMetadata.format, "png");
    assert.equal(sourceMetadata.width, 64);
    assert.equal(sourceMetadata.height, 32);

    await sharp(sourcePath, inputOptions)
      .rotate()
      .resize({
        width: 512,
        height: 512,
        fit: "inside",
        withoutEnlargement: true,
      })
      .webp({ quality: 82, effort: 5 })
      .toFile(outputPath);

    const outputMetadata = await sharp(outputPath).metadata();
    assert.equal(outputMetadata.format, "webp");
    assert.equal(outputMetadata.width, 64);
    assert.equal(outputMetadata.height, 32);

    const outputStats = await fs.stat(outputPath);
    assert.ok(outputStats.size > 0);
    assert.ok(outputStats.size <= 2 * 1024 * 1024);
  } finally {
    await fs.rm(directory, { recursive: true, force: true });
  }
});
