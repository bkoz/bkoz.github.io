const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('knkx', {
  openExternal: (url) => ipcRenderer.invoke('open-external', url)
});
