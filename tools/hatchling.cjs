// A tiny cloud dragon. All paths use the same 640 x 360 stage as the pose sheets.
const { sin, cos, PI, exp } = Math;
function hatchling(name, t, pose) {
  const fly = name === "悬空",
    shield = name === "过度防御";
  const p = 2 * PI * t,
    beat = sin(2 * p),
    breath = sin(p / 2);
  const recoil = shield
    ? [0.94, 2.53].reduce(
        (x, h) => x + (t < h ? 0 : sin((t - h) * 14) * exp(-6 * (t - h)) * 19),
        0,
      )
    : 0;
  const blink = t % 2 > 1.74 && t % 2 < 1.89;
  const asleep = name === "呼呼";
  const wobble = fly ? 7 * beat : 2 * breath;
  const wing = fly ? 26 * beat : 5 * sin(p / 2 - 0.7);
  const pair = (fn) =>
    [-1, 1]
      .map((dir) => '<g transform="scale(' + dir + ' 1)">' + fn(dir) + "</g>")
      .join("");
  const eye =
    blink || asleep
      ? '<path d="M34 6q12 10 24-1" fill="none"/>'
      : '<ellipse cx="46" cy="2" rx="12" ry="17" fill="#32304d"/><path d="M39 8q6 10 14 0" stroke="#65c6bb" stroke-width="4"/><circle cx="42" cy="-5" r="5" stroke="none" fill="white"/>';
  const lift = { 160: 268, 161: 229, 162: 200, 163: 163, 164: 215, 165: 294 }[
    pose
  ];
  const faceY = 158 + wobble + (pose === 163 ? 28 : 0);
  const tail = sin(p / 2 - 0.8) * 17;
  return `<defs>
    <linearGradient id="snow" x2="0" y2="1"><stop stop-color="#fff"/><stop offset=".70" stop-color="#faf8ff"/><stop offset="1" stop-color="#cdc6ed"/></linearGradient>
    <linearGradient id="fin" x2="0" y2="1"><stop stop-color="#b3ffed"/><stop offset="1" stop-color="#5cafbd"/></linearGradient>
  </defs>
  <g transform="translate(${320 + recoil} 0)" stroke="#413757" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" fill="url(#snow)">
    <path d="M38 272 Q120 325 148 ${240 + tail} Q156 ${229 + tail} 163 ${242 + tail} Q168 339 42 322Z"/>
    <path d="M140 ${259 + tail}q-23-35 13-47q9-6 14-18q21 39-10 62l-3-16Z" fill="url(#fin)"/>
    ${pair(() => `<g transform="translate(53 242) rotate(${wing})"><path d="M0 12 Q12-53 93-64 Q80-41 89-14 Q64-20 51 5 Q24-5 8 29Z" fill="url(#fin)"/><path d="M5 10Q51-48 90-60M4 16Q33-6 50 2" fill="none" stroke-width="3"/></g>`)}
    <path d="M-43 198C-130 320-45 337 0 333C45 337 130 320 43 198Z"/>
    <path d="M-39 301Q-37 247 0 243Q39 248 39 301Q0 334-39 301" fill="#ffeece" stroke="none"/>
    ${pair(() => `<g transform="translate(47 ${fly ? 304 + 5 * beat : 320}) rotate(-13)"><ellipse rx="33" ry="19"/><path d="M9 9v9M18 6v9" stroke="#8e83b4" stroke-width="3"/></g>`)}
    <g transform="translate(0 ${faceY}) rotate(${2.6 * breath})">
      ${pair(
        () => `<path d="M45-63 Q70-66 74-96Q78-128 91-108 Q117-65 80-36Z" fill="#ffd28b"/>
      <path d="M62-36Q96-65 138-51Q132-29 110-22Q136-22 133-11Q122 11 92 8Q118 16 106 26L81 36Z" fill="url(#fin)"/>`,
      )}
      <path d="M-94-6Q-93-81-24-71Q-35-81-29-89Q-24-96-7-86Q17-106 23-94L18-78 Q93-80 94-5 C133 80 33 79 0 77 C-33 79-133 80-94-6Z"/>
      ${pair(() => `<ellipse cx="67" cy="24" rx="17" ry="9" stroke="none" fill="#ffb9be"/>${eye}`)}
      <path d="M-12 24Q-5 31 0 22Q6 30 12 23" fill="none" stroke-width="4"/>
      <path d="M0-59Q3-43 16-41Q3-38 0-25Q-2-38-15-41Q-2-43 0-59" fill="#ffcc77" stroke-width="3"/>
    </g>
    <path d="M-49 224Q0 244 49 224L47 242Q0 264-47 242Z" fill="#5571a7"/>
    <circle cy="248" r="11" fill="#ffd279"/>
    ${pair(() => `<ellipse cx="54" cy="${lift ? lift + 11 : 266 + 3 * breath}" rx="18" ry="22" transform="rotate(16 54 ${lift ? lift + 11 : 266})"/>`)}
    ${lift ? `<g transform="translate(${pose === 165 ? 61 : 0} ${lift}) rotate(${pose === 165 ? 27 : 0})"><path d="M0-67L65-43Q62 45 0 76Q-62 45-65-43Z" fill="#d5e2ff"/><path d="M0-52L50-34Q45 36 0 59Q-45 36-50-34Z" fill="#8174c9" stroke-width="3"/><path d="M0-37L9-8L36 1L9 9L0 38L-9 9L-36 1L-9-8Z" fill="#ffecad" stroke-width="3"/></g>` : ""}
  </g>`;
}
module.exports = hatchling;
