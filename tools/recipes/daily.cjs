const fps = 60,
  { sin, cos, PI, round, max, min, abs, floor } = Math,
  T = 2 * PI;
const clips = {
  星尘: 6,
  歪头: 4,
  敲键盘: 8,
  阿巴阿巴: 4,
  呼呼: 6,
  困啦: 2,
  醒啦: 2,
  想一想: 4,
  等一下: 3,
  挥手: 2,
  接星星: 2.5,
  搞定啦: 2.5,
  晕乎乎: 2.5,
  悬空: 5,
  小跑: 2,
  回眸: 2.5,
  放克吉他: 5,
  热拿铁: 4.8,
  读论文: 5.2,
  记灵感: 4.4,
  草莓大福: 4,
  抱抱大肥鱼: 4.8,
  伸懒腰: 3.6,
  火焰喷嚏: 3.6,
  送你一颗心: 3.8,
  听放克: 5,
  打小鼓: 4,
  纸飞机: 4,
  抱星星: 4,
};

const { pose, extra } = require("./timing.cjs");
Object.assign(clips, extra);
// Cut on the beat, always using an intact drawing.
function between(a, b, v) {
  return v < 0.5 ? a : b;
}
function sequence(t, start, marks) {
  let last = start;
  for (const [end, k, dt = 0] of marks) {
    if (t < end)
      return t <= end - dt ? last : between(last, k, 1 - (end - t) / dt);
    last = k;
  }
  return last;
}
const star = (x, y, r, col = "#fff1a5", angle = 0) =>
  r < 0.5
    ? ""
    : '<path transform="translate(' +
      x +
      " " +
      y +
      ") rotate(" +
      angle +
      ") scale(" +
      r / 10 +
      ')" fill="' +
      col +
      '" stroke="#795883" stroke-width="1.5" d="M0-13 Q1-2 10 0Q1 2 0 13Q-2 2-10 0Q-2-2 0-13Z"/>';
const pt = (x, y, r, c) =>
  '<circle cx="' +
  x +
  '" cy="' +
  y +
  '" r="' +
  r +
  '" fill="' +
  c +
  '" stroke="#735578" stroke-width="1.4"/>';
const heart = (x, y, s) =>
  '<path transform="translate(' +
  x +
  " " +
  y +
  ") scale(" +
  s +
  ')" fill="#ff8d96" stroke="#783d58" stroke-width="1.6" d="M0 9C-22 -6 -7 -14 0 -6C7 -14 22 -6 0 9Z"/>';
const pop = (q, h) => (q < 0 || q > 1 ? 0 : h * 4 * q * (1 - q));
function draw(name, f) {
  const t = f / fps,
    u = t / clips[name],
    p = u * T,
    a = t * T;
  let key = "p0",
    x = 0,
    y = -2.5 * sin(p * round(clips[name] / 2)),
    fx = "",
    bg = "",
    shadow = true;
  const seq = (start, ...m) => sequence(u, start, m);
  function gleam(scale = 1) {
    for (let i = 0; i < 5; i++)
      fx += star(
        320 + (i % 2 ? -1 : 1) * (126 + 14 * sin(3 * i + p)),
        88 + 44 * i + 8 * cos(p + i),
        max(0, sin(p * 2 + i * 2.2)) ** 3 * 9 * scale,
        i % 2 ? "#b8f2ff" : "#ffe798",
        10 * sin(p),
      );
  }
  function popFX(start, duration, hearts = false) {
    for (let i = 0; i < 14; i++) {
      let q = (u - start - (i % 3) * 0.033) / duration;
      if (q <= 0 || q >= 1) continue;
      const xx = 320 + (i % 2 ? 1 : -1) * (65 + q * (63 + 10 * (i % 7))),
        yy = 187 - q * (340 + 10 * (i % 5)) + q * q * (219 + 9 * (i % 6));
      fx +=
        hearts && i % 3 === 0
          ? heart(xx, yy, sin(q * PI))
          : star(
              xx,
              yy,
              (6 + (i % 6)) * sin(q * PI),
              ["#ffde80", "#a8f7eb", "#ffb5c8"][i % 3],
              i * 18 + q * 130,
            );
    }
  }
  function dots() {
    for (let i = 0; i < 3; i++) {
      const q = max(0, sin(a - i * 1.3));
      fx += pt(435 + i * 17, 99 - 9 * q, 4 + q, "#b6e8fb");
    }
  }
  switch (name) {
    case "星尘":
      key = sequence(t % 3, "p0", [
        [1.15, "p1", 0.052],
        [1.2, "p2", 0.05],
        [1.32, "p1", 0.05],
        [1.4, "p0", 0.08],
      ]);
      gleam();
      break;
    case "歪头":
      key = seq(
        "p0",
        [0.15, "p1"],
        [0.18, "p2"],
        [0.21, "p1"],
        [0.225, "p0"],
        [0.305, "g4"],
        [0.735, "p0"],
        [0.77, "p1"],
        [0.79, "p2"],
        [0.823, "p1"],
        [0.85, "p0"],
      );
      {
        const ease = (v) => 0.5 - 0.5 * cos(PI * min(1, max(0, v)));
        x = -7 * (ease((u - 0.24) / 0.12) - ease((u - 0.68) / 0.12));
        y +=
          pop((u - 0.21) / 0.11, 4) -
          pop((u - 0.32) / 0.15, 3) +
          pop((u - 0.68) / 0.12, 3);
        if (u > 0.32 && u < 0.68)
          fx += star(
            431,
            95,
            10 * sin((PI * (u - 0.32)) / 0.36),
            "#ffe798",
            t * 55,
          );
      }
      break;
    case "回眸":
      key = seq(
        "g3",
        [0.26, "g4", 0.05],
        [0.6, "g3", 0.05],
        [0.72, "p9"],
        [0.95, "p0", 0.035],
      );
      x = 6 * sin(p);
      fx = star(449, 113, 12 * max(0, sin(p - 1)), "#ffdf81", t * 80);
      break;
    case "想一想":
      key = seq("p5", [0.18, "p7", 0.036], [0.85, "p5", 0.038]);
      if (u > 0.17 && u < 0.85) dots();
      break;
    case "等一下":
      key = seq(
        "p0",
        [0.2, "p1", 0.03],
        [0.34, "p0", 0.04],
        [0.47, "p12"],
        [0.8, "p0"],
      );
      dots();
      break;
    case "敲键盘": {
      const tick = t % 4,
        keys = [
          "p4",
          "p5",
          "p6",
          "p5",
          "p4",
          "p5",
          "p6",
          "p5",
          "p6",
          "p5",
          "p4",
          "p5",
        ];
      const beat = tick * 8,
        j = floor(beat);
      key =
        tick >= 2.875
          ? sequence(tick, "p5", [
              [3.12, "p7", 0.116],
              [3.8, "p5", 0.116],
              [4, "p4", 0.1],
            ])
          : between(keys[j % 12], keys[(j + 1) % 12], min(1, (beat - j) * 1.4));
      if (tick < 2.875) y += 1.15 * sin(a * 4);
      else y -= pop((tick - 2.875) / 0.92, 4);
      for (let i = 0; i < 3; i++) {
        let q = (t * 0.5 + i / 3) % 1;
        fx += star(
          201 - 16 * sin(q * PI),
          228 - 80 * q,
          6 * sin(q * PI),
          "#98e8db",
          20 * sin(p * 2),
        );
      }
      fx +=
        '<g transform="translate(451 ' +
        (109 + 5 * sin(a)) +
        ') rotate(9)" stroke-width="5" stroke-linecap="round" fill="none"><path stroke="#634870" stroke-width="9" d="M-12-7L-21 0L-12 7M12-7L21 0L12 7M4-12L-4 12"/><path stroke="#a0f5e7" d="M-12-7L-21 0L-12 7M12-7L21 0L12 7M4-12L-4 12"/></g>';
      break;
    }
    case "晕乎乎": {
      key = seq(
        "p12",
        [0.06, "p13"],
        [0.21, "p14", 0.12],
        [0.39, "p13", 0.135],
        [0.57, "p14", 0.125],
        [0.74, "p13", 0.145],
        [0.84, "p2"],
        [0.92, "p1", 0.046],
        [0.99, "p0", 0.06],
      );
      x = sin(p * 3) * 13 * (1 - u);
      y -= pop(u / 0.28, 14);
      if (u < 0.85) {
        const fade = min(1, u * 10, (0.85 - u) * 8);
        fx +=
          '<g opacity="' +
          fade +
          '"><ellipse cx="320" cy="58" rx="107" ry="27" stroke="#ffdc82" fill="none" stroke-width="1.7" stroke-dasharray="4 7" transform="rotate(-8 320 58)"/>';
        for (let j = 0; j < 4; j++) {
          const angle = p * 2.5 + (T * j) / 4;
          fx += star(
            320 + 106 * cos(angle),
            58 + 27 * sin(angle) - 14 * cos(angle),
            10 + 4 * sin(angle),
            j % 2 ? "#ffdb72" : "#bdf5ff",
            angle * 74,
          );
        }
        fx += "</g>";
      }
      break;
    }
    case "阿巴阿巴": {
      key = seq(
        "p0",
        [0.055, "p12"],
        [0.13, "p2"],
        [0.175, "p13"],
        [0.33, "p14", 0.085],
        [0.49, "p15", 0.108],
        [0.79, "p14", 0.08],
        [0.86, "p13", 0.07],
        [0.92, "p2"],
        [0.96, "p0"],
      );
      if (u > 0.14 && u < 0.91) {
        x = 2 * sin(p * 4);
        for (let j = 0; j < 3; j++) {
          let v = p * 2 + (T * j) / 3;
          fx += star(
            320 + 89 * cos(v),
            39 + 14 * sin(v),
            9 + 3 * sin(v),
            "#ffdf7c",
            v * 26,
          );
        }
      }
      break;
    }
    case "困啦":
    case "醒啦":
    case "呼呼": {
      key =
        name === "呼呼"
          ? seq(
              "m4",
              [0.14, "m5", 0.041],
              [0.31, "m6", 0.047],
              [0.435, "m7", 0.034],
              [0.67, "m6", 0.034],
              [0.815, "m5", 0.046],
              [0.94, "m4", 0.042],
            )
          : sequence(name === "困啦" ? u : 1 - u, "p0", [
              [0.21, "p1", 0.075],
              [0.35, "p0", 0.05],
              [0.5, "p1", 0.07],
              [0.59, "p2", 0.07],
              [0.73, "p10", 0.08],
              [0.91, "m4", 0.085],
            ]);
      if (name === "呼呼") {
        y = -3.5 * sin(a / 3);
        for (let j = 0; j < 3; j++) {
          let v = (t / 3 + j / 3) % 1;
          fx +=
            '<g opacity="' +
            sin(PI * v) +
            '" transform="translate(' +
            (192 - 24 * v + 8 * sin(T * v)) +
            " " +
            (162 - 116 * v) +
            ") rotate(" +
            (-12 + 10 * sin(v * T)) +
            ") scale(" +
            (0.5 + v) +
            ')" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M-7-8 H7L-7 8H7" stroke="#544265" stroke-width="8"/><path d="M-7-8 H7L-7 8H7" stroke="#b5f1fa" stroke-width="4"/></g>';
        }
      }
      break;
    }
    case "挥手":
      key = seq(
        "p0",
        [0.12, "m8", 0.05],
        [0.21, "m9", 0.067],
        [0.285, "m10", 0.065],
        [0.37, "m9", 0.068],
        [0.445, "m11", 0.068],
        [0.53, "m9", 0.067],
        [0.61, "m10", 0.065],
        [0.71, "m9", 0.069],
        [0.79, "m11", 0.067],
        [0.87, "m8", 0.06],
        [0.97, "p0", 0.05],
      );
      x = 4 * sin(p * 2);
      gleam();
      break;
    case "搞定啦":
    case "接星星":
      key = seq(
        "p0",
        [0.095, "p1", 0.03],
        [0.163, "p2", 0.026],
        [0.19, "p8"],
        [0.7, "p3", 0.04],
        [0.83, "p9", 0.035],
        [0.95, "p0", 0.04],
      );
      y +=
        pop((u - 0.08) / 0.1, 6) -
        pop((u - 0.18) / 0.31, 38) -
        pop((u - 0.49) / 0.19, 15) -
        pop((u - 0.68) / 0.11, 5);
      if (name === "接星星" && u < 0.31)
        fx += star(173 + u * 207, 17 + 1600 * u * u, 18, "#ffdc70", u * 330);
      popFX(name === "接星星" ? 0.31 : 0.2, 0.56);
      break;
    case "悬空": {
      const beat = f % 30;
      key =
        "m" +
        (beat < 5 ? 2 : beat < 11 ? 3 : beat < 16 ? 0 : beat < 23 ? 1 : 2);
      shadow = false;
      y = -23 + 10 * cos(p * 4 - 0.4) + 2 * sin(p * 8);
      x = 5 * sin(p);
      bg =
        '<ellipse cx="320" cy="341" rx="' +
        (72 + 0.55 * y) +
        '" ry="5" fill="#433753" opacity=".12"/>';
      for (const side of [-1, 1]) {
        const t = (beat - 5) / 22;
        if (t > 0 && t < 1)
          fx += star(
            320 + side * (130 + 25 * t),
            220 + 88 * t - 20 * t * t,
            5 * sin(PI * t),
            "#b8f2ff",
            t * 95,
          );
      }
      break;
    }
    case "小跑": {
      const phases = ["g6", "g7", "g8", "g7"],
        v = t * 8,
        k = floor(v);
      key = between(
        phases[k % 4],
        phases[(k + 1) % 4],
        min(1, max(0, (v - k - 0.22) * 1.8)),
      );
      y = -32 * abs(sin(a * 2));
      for (let j = 0; j < 4; j++) {
        let q = (t * 2 + j * 0.25) % 1;
        fx += pt(238 - 71 * q, 328 - 22 * q, q * 5, "#f7ebff");
      }
      break;
    }
    case "放克吉他": {
      const pattern = [
        12, 13, 14, 13, 12, 13, 14, 15, 12, 13, 14, 13, 14, 15, 12, 13,
      ];
      const beat = f % 75;
      key =
        "m" +
        pattern[
          [0, 6, 10, 15, 19, 25, 29, 34, 38, 44, 48, 53, 57, 62, 66, 71].filter(
            (n) => beat >= n,
          ).length - 1
        ];
      y -= 6 * max(0, sin(p * 8 - 0.35));
      x = 3 * sin(p * 4);
      for (let j = 0; j < 4; j++) {
        let q = (u * 3 + j / 4) % 1;
        fx +=
          '<g transform="translate(' +
          (320 + (j % 2 ? -1 : 1) * (126 + 22 * sin(T * q))) +
          " " +
          (218 - 154 * q) +
          ") rotate(" +
          22 * sin(T * q) +
          ')" fill="' +
          ["#86eacd", "#ffc27a"][j % 2] +
          '" stroke="#503656" stroke-width="2.2" opacity="' +
          sin(PI * q) +
          '"><path d="M-2 3V-20Q17-17 12-6L3-11V8C3 18-15 20-15 12C-15 5-7 3-2 3Z"/></g>';
      }
      break;
    }
    case "热拿铁":
      key = seq(
        "d0",
        [0.2, "d1", 0.05],
        [0.38, "d2", 0.042],
        [0.62, "d1", 0.045],
        [0.7, "d3"],
        [0.93, "d0"],
      );
      if (u < 0.29 || u > 0.7)
        for (let i = -1; i <= 1; i++) {
          let v = (t * 0.73 + i * 0.33 + 1) % 1;
          fx +=
            '<path transform="translate(' +
            (318 + i * 10 + sin(v * T) * 4) +
            " " +
            (236 - 33 * v + y - (u > 0.15 && u < 0.29 ? 22 : 0)) +
            ')" stroke="#fffcf2" opacity="' +
            0.8 * sin(PI * v) +
            '" fill="none" stroke-width="2.6" stroke-linecap="round" d="M0 0 q-5 -4 0 -9 t0 -9"/>';
        }
      if (u > 0.66) gleam();
      break;
    case "读论文":
      key = seq(
        "d4",
        [0.2, "d5", 0.043],
        [0.32, "d6", 0.03],
        [0.39, "d5", 0.04],
        [0.55, "d4", 0.04],
        [0.7, "d5", 0.03],
        [0.77, "d6", 0.03],
        [0.815, "d7", 0.03],
      );
      if (u > 0.82) dots();
      break;
    case "记灵感":
      key = seq(
        "d8",
        [0.16, "d9", 0.04],
        [0.26, "d10", 0.033],
        [0.39, "d9", 0.038],
        [0.47, "d10", 0.035],
        [0.56, "d9", 0.03],
        [0.67, "d10", 0.033],
        [0.77, "d11", 0.027],
      );
      if (u > 0.73) {
        y -= pop((u - 0.735) / 0.19, 14);
        popFX(0.76, 0.18);
      }
      break;
    case "草莓大福":
      key = seq(
        "d12",
        [0.23, "d13", 0.05],
        [0.39, "d14", 0.03],
        [0.72, "d15", 0.04],
      );
      if (u > 0.39 && u < 0.7) {
        y += abs(sin((u - 0.39) * T * 10)) * 3;
        gleam(0.8);
      }
      break;
    case "抱抱大肥鱼":
      key = seq(
        "h0",
        [0.22, "h1", 0.03],
        [0.365, "h2", 0.026],
        [0.64, "h3", 0.035],
        [0.84, "h2", 0.03],
        [0.95, "h3", 0.035],
      );
      if (u > 0.33) {
        x = 4 * sin(2 * p);
        popFX(0.34, 0.51, true);
      }
      break;
    case "伸懒腰":
      key = seq(
        "p1",
        [0.13, "h4"],
        [0.32, "h5", 0.042],
        [0.51, "h6", 0.037],
        [0.61, "h7", 0.036],
        [0.87, "h6", 0.038],
        [0.93, "p2"],
        [0.955, "p1", 0.025],
        [0.995, "p0", 0.03],
      );
      y -= pop((u - 0.49) / 0.39, 10);
      if (u > 0.56) gleam();
      break;
    case "火焰喷嚏": {
      key = seq(
        "p0",
        [0.15, "h8"],
        [0.33, "h9", 0.05],
        [0.39, "h8", 0.038],
        [0.51, "h9", 0.04],
        [0.56, "h10"],
        [0.66, "h11"],
        [0.94, "p2"],
        [0.98, "p0"],
      );
      y -= pop((u - 0.39) / 0.17, 8) + pop((u - 0.56) / 0.18, 20);
      x = pop((u - 0.56) / 0.15, 16);
      if (u > 0.56)
        for (let i = 0; i < 13; i++) {
          const q = (u - 0.56 - 0.019 * (i % 3)) / 0.24;
          if (q > 0 && q < 1)
            fx += star(
              240 + 8 * cos(i) - q * (79 + i * 6),
              241 + q * (18 * i - 108) - 59 * q * q,
              7 * sin(PI * q),
              i % 2 ? "#ffbd51" : "#ff7642",
              270 * q,
            );
        }
      break;
    }
    case "送你一颗心":
      key = seq(
        "h12",
        [0.23, "h13", 0.035],
        [0.43, "h14", 0.035],
        [0.635, "h15", 0.02],
        [0.86, "h14", 0.02],
      );
      y -= pop((u - 0.38) / 0.24, 16) + pop((u - 0.62) / 0.14, 5);
      popFX(0.4, 0.51, true);
      break;
    case "听放克": {
      key = seq(
        "s0",
        [0.145, "s1"],
        [0.255, "s2"],
        [0.37, "s3"],
        [0.46, "s2"],
        [0.56, "s3"],
        [0.66, "s2"],
        [0.76, "s3"],
        [0.86, "s2"],
        [0.965, "s1"],
      );
      if (u > 0.22 && u < 0.94) {
        const b = (u - 0.22) / 0.72;
        y -= 5 * sin(PI * b) * sin(PI * b * 8) ** 2;
        x = 4 * sin(PI * b * 8) * sin(PI * b);
        for (let j = 0; j < 4; j++) {
          const v = (b * 2 + j / 4) % 1;
          fx +=
            '<g transform="translate(' +
            (320 + (j % 2 ? 1 : -1) * (130 + 15 * sin(T * v))) +
            " " +
            (208 - v * 140) +
            ") rotate(" +
            18 * sin(T * v) +
            ')" opacity="' +
            sin(PI * v) * sin(PI * b) ** 0.4 +
            '" fill="' +
            (j % 2 ? "#9ae5d9" : "#ffd994") +
            '" stroke="#664c71" stroke-width="1.5"><path d="M0 0v-21l17-4v21a6 5 0 1 1-3-5v-10l-11 3v16a6 5 0 1 1-3-5Z"/></g>';
        }
      }
      break;
    }
    case "打小鼓": {
      const hits = [
        16, 32, 44, 49, 65, 81, 92, 97, 113, 129, 141, 146, 162, 178, 190, 195,
        201, 207, 213, 224,
      ];
      let k = hits.filter((v) => v <= f).length,
        delta = f - hits[k - 1];
      key =
        k === 0
          ? "s4"
          : delta < Math.min(6, (hits[k] - hits[k - 1]) * 0.52) ||
              k === hits.length
            ? k % 2
              ? "s5"
              : "s7"
            : k % 2
              ? "s6"
              : "s4";
      if (k) {
        const q = delta / 14;
        y += pop(q, 2.7) - pop(q - 0.42, 1.9);
        if (q < 1)
          for (let j = 0; j < 3; j++)
            fx += star(
              320 + (k % 2 ? -1 : 1) * (52 + 26 * q + j * 15),
              284 - 53 * q + 15 * q * q - 8 * j,
              (j === 1 ? 7 : 4) * sin(q * PI),
              j === 1 ? "#ffdd7b" : "#afece0",
              q * 90,
            );
      }
      break;
    }
    case "纸飞机": {
      key = seq(
        "s8",
        [0.205, "s9"],
        [0.345, "s10"],
        [0.505, "s11"],
        [0.77, "s10"],
        [0.89, "s9"],
        [0.946, "s8"],
      );
      x = pop((u - 0.18) / 0.165, 5) - pop((u - 0.345) / 0.19, 8);
      const v = (u - 0.345) / 0.545;
      if (v >= 0 && v < 1) {
        const plane = (b) => [
          223 - 115 * sin(T * b) + 213 * sin(PI * b) ** 2,
          216 - 158 * sin(PI * b) - 18 * sin(2 * T * b),
        ];
        const [xx, yy] = plane(v),
          [px, py] = plane(v - 0.002);
        const rot = (Math.atan2(yy - py, xx - px) * 180) / PI - 180;
        for (let j = 1; j < 19; j++) {
          const t = v - 0.007 * j;
          if (t <= 0) break;
          const [h, k] = plane(t);
          fx += pt(h, k, 1.8 * (1 - j / 19), "#b5eaff");
        }
        fx +=
          '<g transform="translate(' +
          xx +
          " " +
          yy +
          ") rotate(" +
          rot +
          ") scale(" +
          (1 - 0.49 * sin(PI * v)) +
          ')" stroke="#585670" stroke-linejoin="round" stroke-width="1.8"><path d="M-38 0L27-15 16 1 28 13Z" fill="#edfaff"/><path d="M-38 0L16-3 28 13Z" fill="#acd7f7"/><path d="M16-3L7 12 5 5-38 0Z" fill="#d2ecff"/></g>';
      }
      break;
    }
    case "抱星星": {
      key = seq(
        "s12",
        [0.235, "s13"],
        [0.48, "s14"],
        [0.67, "s15"],
        [0.91, "s12"],
      );
      y -= pop((u - 0.18) / 0.25, 6) + pop((u - 0.43) / 0.25, 9);
      if (u > 0.23 && u < 0.9) {
        gleam(0.9);
        popFX(0.47, 0.39, true);
      }
      break;
    }
    default:
      if (!extra[name]) throw Error(name);
  }
  if (shadow)
    bg =
      '<ellipse cx="320" cy="341" rx="' +
      (96 + 0.55 * y) +
      '" ry="8" fill="#433753" opacity=".16"/>';
  const svg = (s) =>
    Buffer.from(
      '<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360">' +
        s +
        "</svg>",
    );
  return pose(name, f, clips, { key, x, y, fx, bg, svg });
}
module.exports = { clips, draw, fps };
