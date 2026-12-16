const { contextBridge, ipcRenderer } = require("electron");
contextBridge.exposeInMainWorld("pet", {
  request: (action) => ipcRenderer.send("pet:request", action),
  on: (action, callback) =>
    ipcRenderer.on("pet:" + action, (_, data) => callback(data)),
});
