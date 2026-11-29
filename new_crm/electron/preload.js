const { contextBridge, ipcRenderer } = require('electron');

/* ──────────────────────────────────────────────────────────
   ELECTRON PRELOAD SCRIPT
   
   Exposes a safe API to the renderer process via 
   contextBridge. The CRM webapp can use window.electronAPI
   to access desktop-specific features.
────────────────────────────────────────────────────────── */

contextBridge.exposeInMainWorld('electronAPI', {
  // Platform info
  platform: process.platform,
  isElectron: true,

  // App version
  getVersion: () => ipcRenderer.invoke('get-version'),

  // Window controls (for future frameless window support)
  minimize: () => ipcRenderer.send('window-minimize'),
  maximize: () => ipcRenderer.send('window-maximize'),
  close: () => ipcRenderer.send('window-close'),

  // Notifications
  showNotification: (title, body) => {
    new Notification(title, { body });
  },
  
  // Security: report CSP violations
  reportCSPViolation: (details) => {
    ipcRenderer.send('csp-violation', details);
  }
});

/* ──────────────────────────────────────────────────────────
   DETECT ELECTRON IN RENDERER
   
   Sets a flag so the CRM webapp can detect it's running
   inside Electron and adjust behavior accordingly
   (e.g., skip service worker registration, hide PWA 
   install prompts, etc.)
────────────────────────────────────────────────────────── */
window.addEventListener('DOMContentLoaded', () => {
  // Add electron class to html element for CSS targeting
  document.documentElement.classList.add('electron');
  
  // Report CSP violations to main process for logging
  document.addEventListener('securitypolicyviolation', (e) => {
    window.electronAPI.reportCSPViolation({
      blockedURI: e.blockedURI,
      violatedDirective: e.violatedDirective,
      originalPolicy: e.originalPolicy,
      sourceFile: e.sourceFile,
      lineNumber: e.lineNumber,
      columnNumber: e.columnNumber
    });
  });
});
