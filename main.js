const { app, BrowserWindow, Menu } = require('electron');
const serve = require('electron-serve');
const path = require('path');

const appServe = serve({ directory: 'out' });

const createWindow = () => {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
    },
    icon: path.join(__dirname, 'public/logoags-square.png')
  });

  const template = [
    {
      label: 'File',
      submenu: [
        { role: 'quit' }
      ]
    },
    {
      label: 'View',
      submenu: [
        { role: 'reload' },
        { role: 'forceReload' },
        { role: 'toggleDevTools' },
        { type: 'separator' },
        { role: 'resetZoom' },
        { role: 'zoomIn' },
        { role: 'zoomOut' },
        { type: 'separator' },
        { role: 'togglefullscreen' }
      ]
    },
    {
      label: 'Window',
      submenu: [
        {
          label: 'Open Admin Window (New Window)',
          accelerator: 'CmdOrCtrl+Shift+N',
          click: () => {
             const adminWin = new BrowserWindow({
              width: 1000,
              height: 800,
              webPreferences: {
                preload: path.join(__dirname, 'preload.js'),
                nodeIntegration: false,
                contextIsolation: true,
              },
              icon: path.join(__dirname, 'public/logoags-square.png')
            });
            if (process.env.NODE_ENV === 'development') {
              adminWin.loadURL('http://localhost:3000/custom');
            } else {
              adminWin.loadURL('app://-/custom');
            }
          }
        }
      ]
    },
    {
      label: 'Navigation',
      submenu: [
        {
          label: 'Go to Game',
          click: () => {
            win.loadURL('app://-');
          }
        },
        {
          label: 'Go to Admin/Custom',
          click: () => {
            win.loadURL('app://-/custom');
          }
        }
      ]
    }
  ];

  const menu = Menu.buildFromTemplate(template);
  Menu.setApplicationMenu(menu);

  if (process.env.NODE_ENV === 'development') {
    win.loadURL('http://localhost:3000');
    win.webContents.openDevTools();
    win.webContents.on('did-fail-load', () => {
      win.webContents.reloadIgnoringCache();
    });
  } else {
    appServe(win).then(() => {
      win.loadURL('app://-');
    });
  }
};

app.on('ready', () => {
    createWindow();
});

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
