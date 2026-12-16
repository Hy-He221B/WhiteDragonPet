const { PI, sin, cos, round, min, max, exp } = Math,
  tau = 2 * PI,
  fps = 60;
const clamp = (x) => min(1, max(0, x)),
  ramp = (x, a, b) => clamp((x - a) / (b - a));
const ease = (x) => x * x * (3 - 2 * x);
const pop = (x) => 1 + 2.6 * (x - 1) ** 3 + 1.6 * (x - 1) ** 2;
const pose = (t, keys) => keys.filter(([s]) => s <= t).at(-1)[1];
const g = (x, y, scale, rot, inner) =>
  scale < 0.001
    ? ""
    : `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${scale})">${inner}</g>`;
function light(x, y, size, angle = 0, color = "#ffe891") {
  return g(
    x,
    y,
    size,
    angle,
    `<circle r="21" fill="${color}" opacity=".14"/><path d="M0-16Q2-3 13 0Q2 2 0 16Q-2 2-13 0Q-2-3 0-16Z" fill="${color}" stroke="#704967" stroke-width="1.9" stroke-linejoin="round"/><path d="M0-8L2-1 6 0 1 2 0 7 -2 1 -6 0 -1-2Z" fill="#fffef5"/>`,
  );
}
function burst(x, y, t, distance, color) {
  if (t < 0 || t > 0.32) return "";
  const q = t / 0.32;
  let s = "";
  for (let j = 0; j < 7; j++) {
    const a = (j * tau) / 7 + 0.23,
      r = distance * (1 - (1 - q) ** 2) * (0.83 + 0.12 * (j % 3));
    s += g(
      x + r * cos(a),
      y + r * sin(a) + 9 * q * q,
      (1 - q) * 1.1,
      (a * 180) / PI,
      `<rect x="-6" y="-2.6" width="12" height="5.2" rx="2.6" fill="${color}" stroke="#74577e" stroke-width="1.3"/>`,
    );
  }
  return s;
}
// 对话框突然破掉，三个省略号保留各自的速度，依次落地、反弹、滚远。
function aba(t) {
  const k = pose(t, [
    [0, 0],
    [0.12, 29],
    [0.51, 31],
    [1.45, 96],
    [3.16, 2],
    [3.33, 1],
    [3.45, 0],
    [3.63, 2],
    [3.71, 1],
    [3.77, 0],
  ]);
  const bx = 468,
    by = 93,
    fall = 1.45;
  let fx = "";
  const size = pop(ramp(t, 0.57, 0.81)) * (1 - ease(ramp(t, 1.38, fall)));
  fx += g(
    bx,
    by,
    size,
    0,
    '<path d="M-21 24L-45 36L-38 17C-64-2-47-28-16-28H16C61-28 63 24 15 24Z" fill="#fffaff" stroke="#604869" stroke-width="3.6" stroke-linejoin="round"/>',
  );
  fx += burst(bx, by, t - fall, 61, "#ffe390");
  for (let j = 0; j < 3; j++) {
    const v = t - fall,
      dir = 1 - j,
      start = 0.65 + j * 0.16;
    let x = bx - dir * 22,
      y = by - 1,
      scale = pop(ramp(t, start, start + 0.15));
    if (v < 0) y -= 5 * sin(PI * ramp(t, start, start + 0.25));
    else {
      const flight = 0.48 + j * 0.075,
        dt = v - flight,
        height = 335 - y;
      x += (12 + j * 16) * v * (1 - 0.17 * min(2, v));
      if (dt < 0) y += height * (v / flight) ** 2;
      else {
        let rem = dt,
          amp = 49 + 11 * j,
          period = 0.36 + 0.025 * j;
        y = 335;
        for (let b = 0; b < 3; b++) {
          if (rem < period) {
            const q = rem / period;
            y -= 4 * amp * q * (1 - q);
            break;
          }
          rem -= period;
          period *= 0.52;
          amp *= 0.27;
        }
      }
      scale *= 1 - ease(ramp(dt, 0.68, 0.88));
    }
    fx += g(
      x,
      y,
      scale,
      0,
      '<circle r="7.2" fill="#68517b" stroke="#f6eaff" stroke-width="2"/><circle cx="-2" cy="-2.2" r="1.7" fill="white"/>',
    );
  }
  return { k, fx };
}
// 一只小星星飞进视线，落到角尖，停稳后才起飞。
function curious(t) {
  const k = pose(t, [
    [0, 0],
    [0.47, 5],
    [0.65, 6],
    [2.54, 5],
    [2.74, 4],
    [2.89, 2],
    [3.01, 1],
    [3.09, 0],
  ]);
  function at(t) {
    if (t < 1.49) {
      const q = ease(ramp(t, 0.06, 1.49));
      return [
        133 + 93 * q + 27 * sin(q * tau),
        179 - 92 * q + 32 * sin(q * tau) - 39 * sin(PI * q),
      ];
    }
    const q = ramp(t, 2.04, 2.88);
    return [
      226 - 110 * q * q,
      87 -
        42 * q * q -
        34 * sin(PI * q) -
        5 * max(0, sin((PI * (t - 1.49)) / 0.18)) * exp(-7 * (t - 1.49)),
    ];
  }
  const [x, y] = at(t),
    s = pop(ramp(t, 0.07, 0.31)) * (1 - ease(ramp(t, 2.56, 2.85)));
  let fx = "";
  for (let i = 1; i <= 4; i++) {
    const [p, q] = at(t - 0.06 * i);
    if (Math.hypot(x - p, y - q) > 15)
      fx += g(
        p,
        q,
        s * (1 - i / 5),
        0,
        '<circle r="4.4" fill="#fff0aa" stroke="#795778" stroke-width="1.5"/>',
      );
  }
  fx += light(x, y, s * (0.93 + 0.1 * cos(t * 13)), 15 * sin(5 * t));
  return { k, fx };
}
// 撞到边缘只踉跄一次。三颗星从头顶飞走，最后揉揉额头。
function dizzy(t) {
  const k = pose(t, [
    [0, 40],
    [0.2, 41],
    [1.15, 43],
    [2.01, 2],
    [2.18, 1],
    [2.28, 0],
  ]);
  let fx = "";
  for (let i = 0; i < 3; i++) {
    const v = t - 0.07 - i * 0.14,
      q = clamp(v / 1.03),
      a = PI + tau * q * 0.83;
    const x = 320 + 107 * cos(a) + 80 * q ** 5,
      y = 57 + 23 * sin(a) - 31 * q ** 4;
    fx += light(
      x,
      y,
      pop(clamp(v / 0.16)) *
        (1 - ease(ramp(v, 0.7, 1.02))) *
        (0.71 + 0.13 * sin(a)),
      q * 145,
      i === 1 ? "#97eeff" : "#ffe891",
    );
  }
  return { k, fx };
}
const cuts = {
  阿巴阿巴: [4, aba],
  ...require("./aba.cjs")({ g, light, burst, clamp, ramp, ease, pop, pose }),
  歪头: [4, curious],
  晕乎乎: [2.5, dizzy],
};
module.exports = cuts;
