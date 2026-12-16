// 按整个角色切换原画，独立绘制道具的轨迹。
module.exports = function createActions({
  g,
  light,
  burst,
  clamp,
  ramp,
  ease,
  pop,
  pose,
}) {
  const { sin, cos, PI, exp, pow } = Math,
    T = 2 * PI;
  const between = (t, a, b, s = 0.16) =>
    pop(ramp(t, a, a + s)) * (1 - ease(ramp(t, b - s, b)));
  const mint = "#9aebff";
  function idle(t) {
    // 一口气吹出鼻涕泡，破了也没回过神。首尾都是同一张静止原画。
    let fx = "";
    const radius =
      (0.86 + 0.14 * cos((T * (t - 2.6)) / 1.62)) * ease(ramp(t, 0.48, 2.33));
    if (t < 4.21) {
      const r = radius * (1 + 0.12 * ramp(t, 4.1, 4.21));
      fx = g(
        331 + 13 * r,
        198 + 10 * r + 1.7 * sin(t * 3) * r,
        r,
        0,
        '<circle r="17" fill="#a7f2ff" fill-opacity=".67" stroke="#538bb6" stroke-width="1.6"/><path d="M-12 -3Q-11 -9 -4 -11" stroke="white" stroke-linecap="round" stroke-width="3.8" fill="none"/><circle cx="7" cy="8" r="2.2" fill="#fff"/>',
      );
    }
    fx += burst(346, 209, t - 4.21, 32, mint);
    for (let i = 0; i < 3; i++) {
      const u = ramp(t, 4.22 + i * 0.035, 4.82 + i * 0.07);
      fx += g(
        350 + u * (18 + i * 11),
        210 - 35 * sin(PI * u) + u * u * (i * 20 + 8),
        sin(PI * u),
        0,
        '<circle r="3.2" fill="#bcf6ff" stroke="#6596bf"/>',
      );
    }
    return {
      k: pose(t, [
        [0, 166],
        [1.18, 167],
        [3.77, 166],
        [4.21, 167],
        [4.68, 166],
      ]),
      fx,
    };
  }
  function retry(t) {
    const k = pose(t, [
      [0, 0],
      [0.27, 148],
      [0.55, 149],
      [1.45, 150],
      [1.77, 149],
      [2.37, 151],
      [3.58, 166],
    ]);
    const s = between(t, 0.55, 2.35);
    let fx = g(
      322,
      47,
      s,
      360 * ease(ramp(t, 0.61, 2.3)) * 2,
      '<g stroke-linejoin="round" stroke-linecap="round" fill="none"><path d="M-15-2A15 15 0 1 1-10 12M-22-9L-15 0L-6-8" stroke="#635480" stroke-width="10"/><path d="M-15-2A15 15 0 1 1-10 12M-22-9L-15 0L-6-8" stroke="#c6fbf1" stroke-width="5"/></g>',
    );
    fx += burst(322, 52, t - 2.36, 48, "#cbf8fa");
    return { k, fx };
  }
  function defense(t) {
    const k = pose(t, [
      [0, 166],
      [0.23, 160],
      [0.6, 161],
      [0.84, 162],
      [1.06, 163],
      [1.62, 164],
      [2.51, 163],
      [2.99, 164],
      [3.5, 165],
      [4.01, 166],
    ]);
    let fx = "";
    // 哈希、关门、对齐。一颗爱心就触发整套防御。
    const glyphs = [
      "M-5-11L-9 11M9-11L5 11M-12-5H12M-12 5H12",
      "M-12 10V-10H12V10M-7-8V5M0-8V5M7-8V5M-11 5H11",
      "M-12 0H12M-6-9V-5H6V-9ZM-6 9V5H6V9Z",
    ];
    for (let i = 0; i < 3; i++) {
      const s = between(t, 0.21 + i * 0.48, 2.61 + i * 0.15, 0.21);
      fx += g(
        249 + i * 71,
        29,
        s,
        0,
        '<rect x="-25" y="-20" width="50" height="40" rx="13" fill="#fffbff" stroke="#594476" stroke-width="2.6"/><path d="' +
          glyphs[i] +
          '" stroke="#71559b" stroke-width="4.2" stroke-linejoin="round" stroke-linecap="round" fill="none"/>',
      );
    }
    for (let i = 0; i < 12; i++) {
      const q = ramp(t, 1.53 + i * 0.134, 2.37 + i * 0.134);
      fx += g(
        320 + (i % 2 ? 1 : -1) * (81 + 57 * q + 6 * sin(T * q)),
        134 - 108 * q,
        sin(PI * q) * (0.53 + 0.063 * i),
        q * 42,
        '<path d="M-10 7C-26 0-11-12-6-8C-4-24 14-15 11-5C22-1 12 11 6 8Q0 14-10 7Z" fill="#fff9f5" stroke="#b7a6bb" stroke-width="1.8"/>',
      );
    }
    for (const [start, y0] of [
      [0.17, 98],
      [1.76, 130],
    ]) {
      const u = t - start;
      if (u < 0 || u >= 1.44) continue;
      const f = ramp(u, 0, 0.77),
        b = ramp(u, 0.77, 1.44);
      const x = 127 + 148 * f - 106 * b,
        y = y0 + (189 - y0) * f * f - 70 * sin(PI * b) + 74 * b * b;
      fx += g(
        x,
        y,
        between(u, 0, 1.44, 0.17),
        -18 + 26 * f - 132 * b,
        '<path d="M0 14C-35-6-11-22 0-11C11-22 35-6 0 14Z" fill="#ff94ae" stroke="#774059" stroke-width="2.2"/><path d="M-12-5Q-12-9-8-9" fill="none" stroke="white" stroke-width="3" stroke-linecap="round"/>',
      );
      fx += burst(275, 189, u - 0.77, 39, "#ffe599");
    }
    return { k, fx };
  }
  function timeout(t) {
    const k = pose(t, [
      [0, 29],
      [0.39, 30],
      [0.93, 156],
      [2.58, 168],
      [3.99, 166],
    ]);
    let fx = "";
    // 小钟越跑越快，过热后只剩几缕烟。
    const n = ramp(t, 0.3, 2.54);
    fx += g(
      451,
      111,
      between(t, 0.32, 2.61),
      0,
      '<circle r="24" fill="#fff6f9" stroke="#5a4776" stroke-width="3"/><circle r="19" fill="none" stroke="#f98e93" stroke-width="4" stroke-dasharray="' +
        119 * n +
        ' 130" transform="rotate(-90)"/>' +
        g(
          0,
          0,
          1,
          1080 * n * n,
          '<path d="M0 -14V0L8 4" stroke="#5e496a" stroke-linecap="round" stroke-width="4" fill="none"/>',
        ),
    );
    for (let i = 0; i < 11; i++) {
      const u = ramp(t, 0.88 + i * 0.174, 1.63 + i * 0.174),
        x = 320 + (i % 2 ? 1 : -1) * (86 + 44 * u + 8 * sin(T * u)),
        y = 133 - 103 * u;
      fx += g(
        x,
        y,
        sin(PI * u) * (0.55 + 0.05 * i),
        u * 42,
        '<path d="M-10 7C-26 0-11-12-6-8C-4-24 14-15 11-5C22-1 12 11 6 8Q0 14-10 7Z" fill="#fff9f5" stroke="#b7a6bb" stroke-width="1.6"/>',
      );
    }
    fx += burst(451, 111, t - 2.58, 48, "#ffaf82");
    return { k, fx };
  }
  function overflow(t) {
    const k = pose(t, [
      [0, 0],
      [0.28, 158],
      [0.94, 159],
      [2.17, 166],
    ]);
    const shapes = [
      "M-8 10L0-10L8 10M-5 4H5",
      "M-7-10H1C12-10 11 0 1 0H-7H2C13 0 13 10 2 10H-7Z",
      "M8-9Q0-15-6-7Q-12 4-5 9Q2 14 9 7",
      "M-8-10L8 10M8-10L-8 10",
      "M-8-10H8L-8 10H8",
      "M-5-9L5 0L-5 9",
    ];
    let fx = "";
    for (let i = 0; i < 13; i++) {
      const u = ramp(t, 0.95 + i * 0.087, 1.96 + i * 0.087);
      if (!u || u === 1) continue;
      const xx = 359 + (181 + 13 * sin(i * 4)) * u,
        yy = 165 - (62 + 19 * (i % 5)) * 4 * u * (1 - u) + 105 * u * u;
      const d = shapes[i % 6],
        col = ["#ffadca", "#ffe58b", "#b0f8f4", "#f8edff"][i % 4];
      fx += g(
        xx,
        yy,
        1.25 * between(u, 0, 1, 0.17),
        (-27 + 385 * u) * (i % 2 ? 1 : -1),
        '<g fill="none" stroke-linejoin="round" stroke-linecap="round"><path stroke="#583e6e" stroke-width="8" d="' +
          d +
          '"/><path stroke="' +
          col +
          '" stroke-width="4" d="' +
          d +
          '"/></g>',
      );
    }
    return { k, fx };
  }
  function crown(t) {
    const k = pose(t, [
      [0, 0],
      [0.46, 40],
      [0.94, 152],
      [1.68, 153],
      [2.44, 154],
      [3.1, 155],
      [4.53, 166],
    ]);
    const art =
      '<path d="M-18 12L-23-10L-10-2L0-16L10-2L23-10L18 12Z" stroke-linejoin="round" fill="#ffd359" stroke="#633953" stroke-width="2.6"/><path d="M0-4L5 2 0 8-5 2Z" fill="#ac72ec" stroke="#724a94" stroke-width="1.8"/>' +
      [-1, 0, 1]
        .map(
          (i) =>
            '<circle cx="' +
            i * 23 +
            '" cy="' +
            (i ? -10 : -16) +
            '" r="4.8" fill="#ffdf6d" stroke="#67364f" stroke-width="2"/>',
        )
        .join("");
    let fx = "";
    if (t < 0.94) {
      const u = ramp(t, 0.38, 0.94);
      fx = g(
        320 + 98 * sin(PI * u),
        92 + 230 * u * u - 55 * sin(PI * u),
        1,
        -12 * sin(16 * t) + 360 * u,
        art,
      );
    }
    if (t >= 4.53) {
      const u = ramp(t, 4.53, 5.07);
      fx = g(
        320 - 142 * u,
        118 + 205 * u * u - 61 * sin(PI * u),
        1 - ease(ramp(u, 0.73, 1)),
        180 - 327 * u,
        art,
      );
    }
    fx +=
      burst(320, 315, t - 0.94, 43, "#ffe188") +
      burst(319, 111, t - 3.1, 49, "#ffde7c");
    for (const side of [-1, 1])
      fx += light(
        321 + side * 112,
        94,
        between(t, 3.31, 4.43, 0.28) * (0.74 + 0.21 * cos(t * 12)),
        t * 45,
      );
    return { k, fx };
  }
  return {
    阿巴待机: [6, idle],
    过度防御: [4.3, defense],
    推理超时: [4.3, timeout],
    上下文溢出: [3.6, overflow],
    重新生成: [4, retry],
    模型降级: [5.3, crown],
  };
};
