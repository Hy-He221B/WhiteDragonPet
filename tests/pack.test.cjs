const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const os = require("node:os");
const { getPack } = require("../app/pack.cjs");
const { catalog, fps } = require("../tools/recipes/index.cjs");
const { frames } = require("../tools/render.cjs");

test("default dragon pack supports all four mouse states", () => {
  const p = getPack(path.join(__dirname, "../assets/clips"));
  assert.deepEqual(
    p.clips.map((c) => c.name).sort(),
    Object.keys(catalog).sort(),
  );
  assert.deepEqual(
    [p.idle, p.tap, p.drag, p.sleep],
    ["星尘", "阿巴阿巴", "悬空", "呼呼"],
  );
});
test("custom folder only includes direct WebM children", (t) => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "pet-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  fs.mkdirSync(path.join(dir, "dir.webm"));
  fs.writeFileSync(path.join(dir, "secrets.json"), "");
  assert.throws(() => getPack(dir), /WebM/);
  fs.writeFileSync(path.join(dir, "小 龙.webm"), "");
  const p = getPack(dir);
  assert.equal(p.clips.length, 1);
  assert.equal(p.drag, "小 龙");
  assert.equal(p.idle, p.tap);
  assert.match(p.clips[0].url, /%20/);
});
test("all timelines produce valid poses, positions and overlays", () => {
  assert.ok(Object.keys(catalog).length >= 42);
  let total = 0;
  for (const [name, { duration, frame }] of Object.entries(catalog)) {
    for (let i = 0; i < Math.round(duration * fps); i++) {
      const { pose, x, y, bg, fx } = frame(i);
      assert.ok(Number.isInteger(pose) && pose >= 0 && pose <= 168, name);
      assert.ok(Number.isFinite(x) && Number.isFinite(y), name);
      assert.doesNotMatch(
        (bg || "") + (fx || ""),
        /NaN|undefined|Infinity/,
        name,
      );
      total++;
    }
  }
  assert.ok(total >= 10350);
  assert.notEqual(catalog.橡皮擦.frame(0).pose, catalog.重新生成.frame(0).pose);
});
test("the first frame has a transparent corner and a visible centre", async () => {
  const { value } = await frames("星尘").next();
  assert.equal(value.length, 640 * 360 * 4);
  assert.equal(value[3], 0);
  assert.ok(value[(640 * 180 + 320) * 4 + 3] > 245);
});
test("an external full pose can be used in place of the built-in artwork", async (t) => {
  const sharp = require("sharp");
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "pose-"));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const pose = catalog.星尘.frame(0).pose;
  await sharp({
    create: { width: 640, height: 360, channels: 4, background: "#ff0066ff" },
  })
    .png()
    .toFile(path.join(dir, pose + ".png"));
  const { value } = await frames("星尘", dir).next();
  const centre = (640 * 180 + 320) * 4;
  assert.deepEqual([...value.subarray(centre, centre + 4)], [255, 0, 102, 255]);
});

test("every scheduled pose is an aligned RGBA image", async () => {
  const sharp = require("sharp");
  const ids = new Set();
  for (const { duration, frame } of Object.values(catalog)) {
    for (let i = 0; i < Math.round(duration * fps); i++) ids.add(frame(i).pose);
  }
  for (const pose of ids) {
    const m = await sharp(
      path.join(__dirname, "../assets/poses", pose + ".png"),
    ).metadata();
    assert.deepEqual(
      [m.width, m.height, m.hasAlpha],
      [640, 360, true],
      String(pose),
    );
  }
});
