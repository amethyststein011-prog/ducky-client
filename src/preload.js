const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('electronAPI', {
  onToggleOverlay: (cb) => ipcRenderer.on('toggle-overlay', cb)
});
