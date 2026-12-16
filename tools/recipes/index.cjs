// Resolve the old and new actions named 重新生成 without overwriting either.
const { clips, draw, fps } = require("./daily.cjs");
const skits = require("./skits.cjs");
const catalog = Object.fromEntries(
  Object.entries(clips).map(([name, duration]) => {
    const label = name === "重新生成" ? "橡皮擦" : name;
    return [
      label,
      {
        duration,
        frame(i) {
          const { key, x, y, fx, bg } = draw(name, i);
          return { pose: Number(key.slice(1)), x, y, fx, bg };
        },
      },
    ];
  }),
);
for (const [name, [duration, skit]] of Object.entries(skits)) {
  catalog[name] = {
    duration,
    frame(i) {
      const { k, fx } = skit(i / fps);
      return {
        pose: k,
        x: 0,
        y: 0,
        fx,
        bg: '<ellipse cx="320" cy="341" rx="96" ry="8" fill="#433753" opacity=".16"/>',
      };
    },
  };
}
module.exports = { catalog, fps };
