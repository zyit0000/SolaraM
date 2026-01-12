const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

function createWindow() {
    const win = new BrowserWindow({
        width: 850, 
        height: 450,
        frame: false,
        resizable: true,
        transparent: true,
        backgroundColor: '#030007',
        webPreferences: {
            nodeIntegration: true,
            contextIsolation: false,
        }
    });

    win.loadFile('index.html');

    ipcMain.on('min', () => win.minimize());
    ipcMain.on('max', () => {
        if (win.isMaximized()) {
            win.restore();
        } else {
            win.maximize();
        }
        // Force a layout refresh after a tiny delay
        setTimeout(() => { win.webContents.send('resize-editor'); }, 100);
    });
    ipcMain.on('close', () => win.close());
}

app.whenReady().then(createWindow);