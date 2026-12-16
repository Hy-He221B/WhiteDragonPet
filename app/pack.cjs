const fs = require("node:fs");
const path = require("node:path");
const { pathToFileURL } = require("node:url");

function getPack(dir) {
  const clips = fs
    .readdirSync(dir, { withFileTypes: true })
    .filter(
      (item) =>
        item.isFile() && /^[\p{L}\p{N}_ -]{1,64}\.webm$/u.test(item.name),
    )
    .map((item) => ({
      name: path.parse(item.name).name,
      url: pathToFileURL(path.resolve(dir, item.name)).href,
    }))
    .sort((a, b) => a.name.localeCompare(b.name, "zh"));
  if (!clips.length) throw new Error("请选择含有 WebM 动画的目录");
  const names = new Set(clips.map((c) => c.name));
  const idle = names.has("星尘") ? "星尘" : clips[0].name;
  const role = (name, fallback = idle) => (names.has(name) ? name : fallback);
  return {
    clips,
    idle,
    drag: role("悬空"),
    sleep: role("呼呼"),
    tap: role("阿巴阿巴", role("过度防御", clips.at(-1).name)),
  };
}
module.exports = { getPack };
