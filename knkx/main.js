const { app, BrowserWindow, Menu, ipcMain, shell } = require('electron');
const path = require('path');
const { pathToFileURL } = require('url');

let mainWindow;

ipcMain.handle('open-external', async (event, target) => {
  if (event.sender !== mainWindow?.webContents || event.senderFrame !== event.sender.mainFrame) {
    throw new Error('External links can only be opened by the main application window.');
  }

  let url;
  try {
    url = new URL(target);
  } catch {
    throw new Error('Invalid external URL.');
  }

  if (url.protocol !== 'https:' || url.hostname !== 'knkx.org' || url.port || url.username || url.password) {
    throw new Error('Only KNKX website links can be opened.');
  }

  await shell.openExternal(url.href);
});

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 600,
    height: 1100,
    minWidth: 500,
    minHeight: 1000,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: true
    },
    backgroundColor: '#667eea',
    title: 'KNKX Player',
    titleBarStyle: 'hiddenInset',
    show: false
  });

  mainWindow.webContents.setWindowOpenHandler(() => ({ action: 'deny' }));
  const appPageURL = pathToFileURL(path.join(__dirname, 'index.html')).href;
  mainWindow.webContents.on('will-navigate', (event, navigationURL) => {
    if (navigationURL !== appPageURL) {
      event.preventDefault();
    }
  });

  mainWindow.loadFile('index.html');

  mainWindow.once('ready-to-show', () => {
    mainWindow.show();
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  // Create application menu
  const template = [
    {
      label: 'File',
      submenu: [
        { role: 'quit' }
      ]
    },
    {
      label: 'Edit',
      submenu: [
        { role: 'copy' },
        { role: 'paste' },
        { role: 'selectAll' }
      ]
    },
    {
      label: 'View',
      submenu: [
        { role: 'reload' },
        { role: 'toggleDevTools' },
        { type: 'separator' },
        { role: 'resetZoom' },
        { role: 'zoomIn' },
        { role: 'zoomOut' }
      ]
    },
    {
      label: 'Window',
      submenu: [
        { role: 'minimize' },
        { role: 'close' }
      ]
    }
  ];

  const menu = Menu.buildFromTemplate(template);
  Menu.setApplicationMenu(menu);
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

app.on('activate', () => {
  if (BrowserWindow.getAllWindows().length === 0) {
    createWindow();
  }
});
