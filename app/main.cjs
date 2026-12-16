const {
  app,
  BrowserWindow,
  ipcMain,
  Menu,
  screen,
  dialog,
  session,
} = require("electron");
const path = require("node:path");
const { getPack } = require("./pack.cjs");
const defaults = path.join(__dirname, "../assets/clips");
const folder = process.argv.find((x) => x.startsWith("--pack="))?.slice(7);
const smoke = process.argv.includes("--smoke-test");
let win,
  pack,
  drag,
  timer,
  tested = 0;
function send(event, value) {
  win.webContents.send("pet:" + event, value);
}
function setPack(dir) {
  pack = getPack(dir);
  send("pack", pack);
}
async function choose() {
  const { canceled, filePaths } = await dialog.showOpenDialog(win, {
    properties: ["openDirectory"],
  });
  if (!canceled) {
    try {
      setPack(filePaths[0]);
    } catch (e) {
      dialog.showErrorBox("无法打开角色包", e.message);
    }
  }
}
function menu() {
  const submenu = pack.clips.map(({ name }) => ({
    label: name,
    click: () => send("play", name),
  }));
  Menu.buildFromTemplate([
    { label: "动作", submenu },
    { label: "睡觉 / 叫醒", click: () => send("sleep") },
    { label: "加载本地角色包…", click: choose },
    { label: "恢复 GPT 小龙娘", click: () => setPack(defaults) },
    { type: "separator" },
    { label: "退出", click: () => app.quit() },
  ]).popup({ window: win });
}
function stopDrag() {
  clearInterval(timer);
  drag = null;
}
function startDrag() {
  stopDrag();
  const p = screen.getCursorScreenPoint(),
    [x, y] = win.getPosition();
  drag = { dx: p.x - x, dy: p.y - y };
  timer = setInterval(() => {
    const c = screen.getCursorScreenPoint();
    const r = screen.getDisplayNearestPoint(c).workArea;
    const { width, height } = win.getBounds();
    const clamp = (v, a, b) => Math.max(a, Math.min(v, b));
    win.setPosition(
      clamp(c.x - drag.dx, r.x - width / 4, r.x + r.width - (3 * width) / 4),
      clamp(c.y - drag.dy, r.y, r.y + r.height - height),
    );
  }, 16);
}
app
  .whenReady()
  .then(() => {
    pack = getPack(folder || defaults);
    const r = screen.getPrimaryDisplay().workArea;
    win = new BrowserWindow({
      width: 352,
      height: 198,
      x: r.x + r.width - 366,
      y: r.y + r.height - 216,
      frame: false,
      transparent: true,
      hasShadow: false,
      resizable: false,
      alwaysOnTop: true,
      show: false,
      webPreferences: {
        preload: path.join(__dirname, "preload.cjs"),
        contextIsolation: true,
        sandbox: true,
        nodeIntegration: false,
      },
    });
    session.defaultSession.setPermissionRequestHandler(
      (_wc, _permission, done) => done(false),
    );
    win.webContents.setWindowOpenHandler(() => ({ action: "deny" }));
    win.webContents.on("will-navigate", (e) => e.preventDefault());
    win.on("blur", () => {
      if (drag) {
        stopDrag();
        send("cancel");
      }
    });
    win.on("closed", () => {
      stopDrag();
      app.quit();
    });
    ipcMain.on("pet:request", (e, action) => {
      if (e.sender !== win.webContents) return;
      switch (action) {
        case "ready":
          send("pack", pack);
          break;
        case "menu":
          menu();
          break;
        case "grab":
          startDrag();
          break;
        case "release":
          stopDrag();
          break;
        case "quit":
          app.quit();
          break;
        case "loaded":
          if (smoke) {
            tested++;
            if (tested === pack.clips.length) {
              console.log("Decoded first frames:", tested);
              app.exit(0);
            } else
              send(
                "play",
                pack.clips.filter((c) => c.name !== pack.idle)[tested - 1].name,
              );
          } else if (!win.isVisible()) win.showInactive();
          break;
        case "error":
          if (smoke) app.exit(1);
          else {
            dialog.showErrorBox(
              "播放失败",
              "请检查视频是否为可播放的 WebM 文件。",
            );
            if (!win.isVisible()) app.quit();
          }
      }
    });
    if (smoke) setTimeout(() => app.exit(2), 30000);
    return win.loadFile(path.join(__dirname, "pet.html"));
  })
  .catch((e) => {
    console.error(e.message);
    app.exit(1);
  });
