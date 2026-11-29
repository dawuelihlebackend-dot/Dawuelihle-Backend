const { app, BrowserWindow, Menu, Tray, shell, nativeImage, dialog } = require('electron');
const path = require('path');

// Keep references to prevent garbage collection
let mainWindow = null;
let tray = null;

/* ──────────────────────────────────────────────────────────
   SINGLE INSTANCE LOCK
   Prevents multiple instances of the app from running
────────────────────────────────────────────────────────── */
const gotLock = app.requestSingleInstanceLock();

if (!gotLock) {
  app.quit();
} else {
  app.on('second-instance', () => {
    if (mainWindow) {
      if (mainWindow.isMinimized()) mainWindow.restore();
      mainWindow.focus();
    }
  });
}

/* ──────────────────────────────────────────────────────────
   CREATE MAIN WINDOW
────────────────────────────────────────────────────────── */
function createWindow() {
  // Window state defaults
  const windowConfig = {
    width: 1400,
    height: 900,
    minWidth: 900,
    minHeight: 600,
    title: 'Dawuelihle CRM',
    icon: getIconPath(),
    backgroundColor: '#070d1a',
    show: false, // Show after ready-to-show to avoid flash
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      nodeIntegration: false,
      contextIsolation: true,
      sandbox: false,
      // Allow loading Firebase & Google Fonts from CDN
      webSecurity: true,
    },
    // Frameless with custom title bar could be enabled later
    // frame: false,
    // titleBarStyle: 'hiddenInset',
    autoHideMenuBar: true,
  };

  mainWindow = new BrowserWindow(windowConfig);

  // Load the CRM index.html
  mainWindow.loadFile(path.join(appRoot, 'index.html'));

  // Show window when ready (prevents white flash)
  mainWindow.once('ready-to-show', () => {
    mainWindow.show();

    // Open DevTools in dev mode
    if (isDev) {
      mainWindow.webContents.openDevTools({ mode: 'detach' });
    }
  });

  // Handle external links - open in default browser
  mainWindow.webContents.setWindowOpenHandler(({ url }) => {
    // Allow Firebase auth popups
    if (url.includes('accounts.google.com') || url.includes('firebaseapp.com')) {
      return { action: 'allow' };
    }
    // Open other external links in default browser
    shell.openExternal(url);
    return { action: 'deny' };
  });

  // Navigate external links in default browser
  mainWindow.webContents.on('will-navigate', (event, url) => {
    const appUrl = `file://${path.join(__dirname, '..', 'index.html')}`;
    if (!url.startsWith('file://')) {
      // Allow Firebase/Google CDN requests
      if (url.includes('gstatic.com') || 
          url.includes('googleapis.com') || 
          url.includes('firebaseio.com') ||
          url.includes('cloudflare.com') ||
          url.includes('fonts.google')) {
        return;
      }
      event.preventDefault();
      shell.openExternal(url);
    }
  });

  // Minimize to tray on close (optional — can be toggled)
  mainWindow.on('close', (event) => {
    // Just close the app normally
    mainWindow = null;
  });

  mainWindow.on('closed', () => {
    mainWindow = null;
  });

  // Build the application menu
  buildMenu();
}

/* ──────────────────────────────────────────────────────────
   APPLICATION MENU
────────────────────────────────────────────────────────── */
function buildMenu() {
  const template = [
    {
      label: 'File',
      submenu: [
        {
          label: 'Reload',
          accelerator: 'CmdOrCtrl+R',
          click: () => {
            if (mainWindow) mainWindow.reload();
          }
        },
        { type: 'separator' },
        {
          label: 'Quit',
          accelerator: process.platform === 'darwin' ? 'Cmd+Q' : 'Alt+F4',
          click: () => {
            app.quit();
          }
        }
      ]
    },
    {
      label: 'Edit',
      submenu: [
        { role: 'undo' },
        { role: 'redo' },
        { type: 'separator' },
        { role: 'cut' },
        { role: 'copy' },
        { role: 'paste' },
        { role: 'selectAll' }
      ]
    },
    {
      label: 'View',
      submenu: [
        { role: 'resetZoom' },
        { role: 'zoomIn' },
        { role: 'zoomOut' },
        { type: 'separator' },
        { role: 'togglefullscreen' },
        ...(isDev ? [
          { type: 'separator' },
          { role: 'toggleDevTools' }
        ] : [])
      ]
    },
    {
      label: 'Window',
      submenu: [
        { role: 'minimize' },
        { role: 'close' }
      ]
    },
    {
      label: 'Help',
      submenu: [
        {
          label: 'About Dawuelihle CRM',
          click: () => {
            dialog.showMessageBox(mainWindow, {
              type: 'info',
              title: 'About Dawuelihle CRM',
              message: 'Dawuelihle CRM',
              detail: `Version ${app.getVersion()}\n\nOperational CRM for HVAC & Refrigeration\nInvoices, Quotes, Job Cards, Payslips, Deal Tracking\n\n© ${new Date().getFullYear()} Dawuelihle Refrigeration & HVAC`,
              buttons: ['OK']
            });
          }
        }
      ]
    }
  ];

  // macOS specific menu adjustments
  if (process.platform === 'darwin') {
    template.unshift({
      label: app.getName(),
      submenu: [
        { role: 'about' },
        { type: 'separator' },
        { role: 'hide' },
        { role: 'hideOthers' },
        { role: 'unhide' },
        { type: 'separator' },
        { role: 'quit' }
      ]
    });
  }

  const menu = Menu.buildFromTemplate(template);
  Menu.setApplicationMenu(menu);
}

/* ──────────────────────────────────────────────────────────
   SYSTEM TRAY (optional — creates a tray icon)
────────────────────────────────────────────────────────── */
function createTray() {
  const iconPath = getIconPath();
  if (!iconPath) return;

  try {
    const trayIcon = nativeImage.createFromPath(iconPath).resize({ width: 16, height: 16 });
    tray = new Tray(trayIcon);
    tray.setToolTip('Dawuelihle CRM');

    const contextMenu = Menu.buildFromTemplate([
      {
        label: 'Open Dawuelihle CRM',
        click: () => {
          if (mainWindow) {
            mainWindow.show();
            mainWindow.focus();
          }
        }
      },
      { type: 'separator' },
      {
        label: 'Quit',
        click: () => {
          app.quit();
        }
      }
    ]);

    tray.setContextMenu(contextMenu);
    tray.on('click', () => {
      if (mainWindow) {
        if (mainWindow.isVisible()) {
          mainWindow.focus();
        } else {
          mainWindow.show();
        }
      }
    });
  } catch (err) {
    console.log('Tray icon not available:', err.message);
  }
}

/* ──────────────────────────────────────────────────────────
   ICON HELPER
────────────────────────────────────────────────────────── */
function getIconPath() {
  const ext = process.platform === 'win32' ? 'ico' : 'png';
  const iconName = process.platform === 'win32' ? 'icon.ico' : 'icon.png';
  
  // Try electron/icons first, then fall back to root favicon
  const electronIcon = path.join(__dirname, 'icons', iconName);
  const rootIcon = path.join(appRoot, process.platform === 'win32' ? 'favicon.ico' : 'favicon-96x96.png');
  
  try {
    require('fs').accessSync(electronIcon);
    return electronIcon;
  } catch {
    try {
      require('fs').accessSync(rootIcon);
      return rootIcon;
    } catch {
      return null;
    }
  }
}

/* ──────────────────────────────────────────────────────────
   CONTENT SECURITY POLICY FOR ELECTRON
────────────────────────────────────────────────────────── */
const CSP = [
  "default-src 'self' https://fonts.googleapis.com https://fonts.gstatic.com https://www.gstatic.com;",
  "script-src 'self' https://www.gstatic.com;",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com;",
  "img-src 'self' data: https:;",
  "font-src 'self' https://fonts.gstatic.com;",
  "connect-src 'self' https://identitytoolkit.googleapis.com https://securetoken.googleapis.com https://firestore.googleapis.com https://dawuelihle-crm-default-rtdb.europe-west1.firebasedatabase.app https://dawuelihle-crm.firebaseapp.com https://dawuelihle-crm.web.app wss://dawuelihle-crm.firebaseio.com https://us-central1-dawuelihle-crm.cloudfunctions.net;",
  "frame-ancestors 'none';",
  "base-uri 'self';",
  "form-action 'self';",
  "object-src 'none';"
].join(' ');

/* ──────────────────────────────────────────────────────────
   APP LIFECYCLE
────────────────────────────────────────────────────────── */
app.whenReady().then(() => {
  createWindow();
  createTray();

  // Set CSP header for all requests
  const { session } = require('electron');
  session.defaultSession.webRequest.onHeadersReceived((details, callback) => {
    callback({
      responseHeaders: {
        ...details.responseHeaders,
        'Content-Security-Policy': [CSP]
      }
    });
  });

  // macOS: re-create window when dock icon clicked
  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});

// Security: Prevent new webview creation
app.on('web-contents-created', (event, contents) => {
  contents.on('will-attach-webview', (event) => {
    event.preventDefault();
  });
});

// Handle CSP violation reports from renderer
const { ipcMain } = require('electron');
ipcMain.on('csp-violation', (event, details) => {
  console.warn('[CSP Violation]', JSON.stringify(details, null, 2));
  // In production, you could send this to a logging service
});
