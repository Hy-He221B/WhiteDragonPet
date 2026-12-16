const names = [
  "星尘",
  "歪头",
  "挥手",
  "回眸",
  "敲键盘",
  "读论文",
  "记灵感",
  "想一想",
  "等一下",
  "搞定啦",
  "晕乎乎",
  "接星星",
  "悬空",
  "小跑",
  "伸懒腰",
  "火焰喷嚏",
  "放克吉他",
  "听放克",
  "打小鼓",
  "纸飞机",
  "热拿铁",
  "草莓大福",
  "抱抱大肥鱼",
  "送你一颗心",
  "阿巴阿巴",
  "困啦",
  "呼呼",
  "醒啦",
  "抱星星",
  "上下文满了",
  "草莓有几个R",
  "推理过热",
  "Token见底",
  "幻觉蘑菇",
  "递归小龙",
  "重新生成",
];
const extra = {
  上下文满了: 4.2,
  草莓有几个R: 4.6,
  推理过热: 4.2,
  Token见底: 4.4,
  幻觉蘑菇: 4.4,
  递归小龙: 4.8,
  重新生成: 4.2,
};
const { sin, cos, PI, round, abs, floor, max } = Math,
  T = 2 * PI;
function pose(name, f, clips, old) {
  const u = f / (clips[name] * 60),
    p = T * u,
    t = f / 60;
  let { x, y, fx, bg, svg } = old;
  const ph = (...ends) => 1 + ends.filter((a) => u >= a).length;
  const beat = (s, n = 1) => +s[floor(u * n * s.length) % s.length];
  const pat = (s, ...ends) => +s[ph(...ends) - 1];
  let k = ph(0.21, 0.43, 0.65);
  switch (name) {
    case "星尘":
      k = pat(
        "12321412321",
        0.178,
        0.188,
        0.203,
        0.215,
        0.422,
        0.55,
        0.726,
        0.736,
        0.758,
        0.77,
      );
      y = -1.55 * (1 - cos(2 * p));
      break;
    case "歪头":
      k = pat("123241", 0.19, 0.26, 0.58, 0.68, 0.86);
      break;
    case "挥手":
      k = pat(
        "12323232421",
        0.11,
        0.19,
        0.26,
        0.34,
        0.41,
        0.49,
        0.57,
        0.63,
        0.84,
        0.91,
      );
      break;
    case "回眸":
      k = pat("1234321", 0.16, 0.25, 0.4, 0.69, 0.81, 0.89);
      break;
    case "敲键盘": {
      const j = f % 240;
      k =
        j < 164
          ? +"1213121312131213213121"[floor(j / 7.5)]
          : j < 186
            ? 1
            : j < 220
              ? 4
              : 1;
      y = -(1 - cos(p * 4)) * 0.9 + (j < 164 ? 1.1 * sin(t * 4 * T) : 0);
      break;
    }
    case "读论文":
      k = pat("12321234", 0.19, 0.31, 0.41, 0.53, 0.67, 0.77, 0.82);
      break;
    case "记灵感":
      k = pat("121232124", 0.16, 0.24, 0.33, 0.4, 0.49, 0.58, 0.65, 0.76);
      break;
    case "想一想":
      k = pat("123234", 0.16, 0.36, 0.49, 0.57, 0.74);
      if (u > 0.74) fx = "";
      break;
    case "等一下":
      k = ph(0.19, 0.56, 0.74);
      if (u > 0.54) fx = "";
      break;
    case "搞定啦":
      k = ph(0.19, 0.44, 0.72);
      y =
        4 * sin(p * 2) - 23 * max(0, sin((PI * (u - 0.16)) / 0.32)) * (u < 0.5);
      break;
    case "晕乎乎":
      k = pat("12323234", 0.11, 0.21, 0.33, 0.45, 0.56, 0.67, 0.79);
      break;
    case "接星星":
      k = ph(0.29, 0.43, 0.7);
      y = 4 * sin(p * 2);
      break;
    case "悬空":
      k = beat("123432", 4);
      y = -19 + 10 * cos(p * 4);
      break;
    case "小跑":
      k = beat("1234", 4);
      y = -14 * (0.5 - 0.5 * cos(p * 8 + PI));
      break;
    case "伸懒腰":
      k = pat("123432", 0.26, 0.4, 0.58, 0.86, 0.93);
      break;
    case "火焰喷嚏":
      k = pat("121234", 0.27, 0.38, 0.48, 0.56, 0.68);
      break;
    case "放克吉他":
      k = u < 0.875 ? beat("1213212312321232", 2) : 4;
      break;
    case "听放克":
      k = pat(
        "12343234321",
        0.12,
        0.22,
        0.31,
        0.41,
        0.5,
        0.59,
        0.68,
        0.77,
        0.86,
        0.95,
      );
      break;
    case "打小鼓":
      k = Number(old.key.slice(1)) - 3;
      break;
    case "纸飞机":
      k = ph(0.2, 0.35, 0.52);
      fx = "";
      x = 6 * sin(p * 2) * sin(p / 2);
      break;
    case "热拿铁":
      k = pat("123241", 0.17, 0.35, 0.62, 0.68, 0.92);
      fx = u < 0.66 ? "" : fx;
      break;
    case "草莓大福":
      k = ph(0.23, 0.39, 0.67);
      break;
    case "抱抱大肥鱼":
      k = pat("123434", 0.22, 0.36, 0.62, 0.76, 0.9);
      break;
    case "送你一颗心":
      k = ph(0.2, 0.4, 0.64);
      break;
    case "阿巴阿巴":
      k = pat("12324321", 0.16, 0.29, 0.43, 0.49, 0.67, 0.79, 0.9);
      break;
    case "困啦":
      k = ph(0.3, 0.52, 0.77);
      break;
    case "呼呼":
      k = pat("121312141", 0.13, 0.24, 0.38, 0.43, 0.61, 0.73, 0.79, 0.92);
      break;
    case "醒啦":
      k = ph(0.2, 0.45, 0.81);
      break;
    case "抱星星":
      k = pat("123432", 0.23, 0.44, 0.65, 0.84, 0.93);
      break;
    default: {
      y = -1.6 * (1 - cos(2 * p));
      x = 0;
      if (name === "推理过热" && k === 2) x = 2.2 * sin(p * 29);
      if (name === "上下文满了" && k === 2) x = 4 * sin(p * 6);
      if (name === "重新生成" && k === 4)
        x = 9 * sin(p * 19) * sin(((u - 0.65) * PI) / 0.35);
      if (name === "Token见底" && k === 4)
        y -= 7 * abs(sin(p * 8)) * sin(((u - 0.65) * PI) / 0.35);
      if (name === "幻觉蘑菇" || name === "递归小龙")
        for (let j = 0; j < 3; j++) {
          const q = (u - [0.21, 0.43, 0.65][j]) / 0.17;
          if (q >= 0 && q <= 1) y -= 9 * sin(PI * q);
        }
      if (name === "草莓有几个R") {
        const n = u < 0.21 ? 0 : u < 0.43 ? 1 : u < 0.65 ? 2 : 3;
        for (let i = 0; i < n; i++)
          fx +=
            '<g transform="translate(' +
            (446 + 31 * i) +
            " " +
            (112 + 6 * sin(p * 2 + i)) +
            ')"><rect x="-14" y="-20" width="28" height="36" rx="9" stroke="#65364f" stroke-width="2" fill="#ff7c8e"/><path fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round" stroke-linecap="round" d="M-5 7V-11H1C10 -11 10 0 1 0H-5M0 0L6 7"/></g>';
      }
      if (name === "推理过热" && k === 2)
        for (let i = 0; i < 4; i++) {
          let q = (u * 6 + i / 4) % 1;
          fx +=
            '<circle cx="' +
            (320 + (i % 2 ? 1 : -1) * (124 + 10 * sin(q * 6))) +
            '" cy="' +
            (130 - 102 * q) +
            '" r="' +
            (5 + 7 * q) +
            '" fill="#fff" stroke="#9985ad" opacity="' +
            sin(q * PI) +
            '"/>';
        }
    }
  }
  if (!k || k > 4) throw Error(name + f);
  return { key: "z" + (names.indexOf(name) * 4 + k - 1), x, y, fx, bg, svg };
}
module.exports = { pose, extra, names };
