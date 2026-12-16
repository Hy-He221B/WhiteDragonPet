"use strict";
const fs = require("node:fs"),
  path = require("node:path"),
  { spawn } = require("node:child_process");
const { pipeline } = require("node:stream/promises");
const { catalog, fps } = require("./recipes/index.cjs");
const hatchling = require("./hatchling.cjs");
const svg = (s) =>
  Buffer.from(
    '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360">' +
      s +
      "</svg>",
  );
async function* frames(name, poses) {
  const sharp = require("sharp"),
    cache = new Map(),
    clip = catalog[name];
  for (let i = 0; i < Math.round(fps * clip.duration); i++) {
    let { pose, x, y, fx, bg } = clip.frame(i);
    let art;
    if (poses) {
      if (!cache.has(pose)) {
        const file = path.join(poses, pose + ".png");
        const { width, height, hasAlpha } = await sharp(file).metadata();
        if (width !== 640 || height !== 360 || !hasAlpha)
          throw Error(file + " 需要 640 × 360 透明 PNG");
        cache.set(pose, fs.readFileSync(file));
      }
      art =
        '<image x="' +
        x +
        '" y="' +
        y +
        '" width="640" height="360" href="data:image/png;base64,' +
        cache.get(pose).toString("base64") +
        '"/>';
    } else {
      art =
        '<g transform="translate(' +
        x +
        " " +
        y +
        ')">' +
        hatchling(name, i / fps, pose) +
        "</g>";
    }
    yield await sharp(svg((bg || "") + art + (fx || "")))
      .ensureAlpha()
      .raw()
      .toBuffer();
  }
}
async function render(name, poses) {
  if (!Object.hasOwn(catalog, name)) throw Error("未知动作 " + name);
  fs.mkdirSync("out", { recursive: true });
  const dest = path.join("out", name + ".webm"),
    tmp = dest + "." + process.pid + ".webm";
  const ff = spawn(
    process.env.FFMPEG || "ffmpeg",
    [
      "-hide_banner",
      "-loglevel",
      "error",
      "-f",
      "rawvideo",
      "-s",
      "640x360",
      "-pix_fmt",
      "rgba",
      "-framerate",
      String(fps),
      "-i",
      "pipe:0",
      "-an",
      "-c:v",
      "libvpx-vp9",
      "-pix_fmt",
      "yuva420p",
      "-b:v",
      "0",
      "-crf",
      "14",
      "-auto-alt-ref",
      "0",
      "-row-mt",
      "1",
      "-threads",
      "4",
      "-speed",
      "4",
      "-deadline",
      "good",
      tmp,
    ],
    { stdio: ["pipe", "ignore", "inherit"] },
  );
  const done = new Promise((res, rej) => {
    ff.once("error", rej);
    ff.once("close", (n) => (n === 0 ? res() : rej(Error("FFmpeg exit " + n))));
  });
  try {
    await Promise.all([done, pipeline(frames(name, poses), ff.stdin)]);
    fs.renameSync(tmp, dest);
    console.log(dest);
  } catch (e) {
    ff.kill();
    await done.catch(() => {});
    fs.rmSync(tmp, { force: true });
    throw e;
  }
}
if (require.main === module) {
  const [name, poses] = process.argv.slice(2);
  if (!name || name === "--list") console.log(Object.keys(catalog).join(" · "));
  else if (name === "--poses" && poses && Object.hasOwn(catalog, poses)) {
    const c = catalog[poses];
    console.log(
      [
        ...new Set(
          Array.from(
            { length: Math.round(c.duration * fps) },
            (_, i) => c.frame(i).pose,
          ),
        ),
      ].join(" "),
    );
  } else
    render(name, poses).catch((e) => {
      console.error(e.message);
      process.exitCode = 1;
    });
}
module.exports = { frames, render };
