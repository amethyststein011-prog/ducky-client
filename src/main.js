const { app, BrowserWindow, globalShortcut, ipcMain } = require('electron');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1100,
    height: 700,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  win.loadFile(path.join(__dirname, '..', 'renderer', 'index.html'));
  // win.webContents.openDevTools();
}

app.whenReady().then(() => {
  createWindow();

  // NOTE: registering a placeholder accelerator 'Shift+R' as proof-of-concept.
  // For true Right-Shift detection you may integrate iohook or a native key-capture later.
  const ok = globalShortcut.register('Shift+R', () => {
    const w = BrowserWindow.getAllWindows()[0];
    if (w) w.webContents.send('toggle-overlay');
  });

  app.on('activate', function () {
    if (BrowserWindow.getAllWindows().length === 0) createWindow();
  });
});

app.on('will-quit', () => {
  globalShortcut.unregisterAll();
});
