const movie = document.querySelector("video");
let pack,
  down,
  dragging = false,
  sleeping = false;
function show(name, loop = false) {
  const clip = pack.clips.find((c) => c.name === name);
  if (!clip) return;
  movie.loop = loop;
  if (movie.src !== clip.url) movie.src = clip.url;
  else movie.currentTime = 0;
  movie.play().catch((e) => {
    if (e.name !== "AbortError") console.warn(e.message);
  });
}
function rest() {
  show(sleeping ? pack.sleep : pack.idle, true);
}
function release() {
  if (dragging) pet.request("release");
  down = null;
  dragging = false;
}
pet.on("pack", (data) => {
  release();
  pack = data;
  sleeping = false;
  rest();
});
pet.on("play", (name) => {
  sleeping = false;
  show(name);
});
pet.on("sleep", () => {
  sleeping = !sleeping;
  rest();
});
pet.on("cancel", () => {
  release();
  rest();
});
movie.onended = rest;
movie.onloadeddata = () => pet.request("loaded");
movie.onerror = () => pet.request("error");
movie.oncontextmenu = (e) => {
  e.preventDefault();
  release();
  pet.request("menu");
};
movie.onpointerdown = (e) => {
  if (!pack || e.button !== 0) return;
  movie.setPointerCapture(e.pointerId);
  down = { x: e.screenX, y: e.screenY };
};
movie.onpointermove = (e) => {
  if (
    !down ||
    dragging ||
    Math.hypot(e.screenX - down.x, e.screenY - down.y) < 4
  )
    return;
  dragging = true;
  pet.request("grab");
  show(pack.drag, true);
};
movie.onpointerup = () => {
  if (!down) return;
  if (dragging || sleeping) {
    sleeping = false;
    rest();
  } else show(pack.tap);
  release();
};
movie.onlostpointercapture = () => {
  if (down) {
    release();
    rest();
  }
};
window.onkeydown = (e) => {
  if (e.key === "Escape") pet.request("quit");
};
pet.request("ready");
