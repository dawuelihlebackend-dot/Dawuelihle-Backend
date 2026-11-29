const e = require('electron');
console.log('exports:', Object.keys(e));
console.log('app:', typeof e.app);
console.log('BrowserWindow:', typeof e.BrowserWindow);