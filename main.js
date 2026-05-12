const { app, BrowserWindow } = require('electron')
const path = require('path')

function createWindow () {
  const win = new BrowserWindow({
    width: 1200,
    height: 800,
    title: "NEON OS 1.0",
    icon: path.join(__dirname, 'icon.ico'), // Se hai un'icona
    webPreferences: {
      nodeIntegration: true
    }
  })

  win.loadFile('index.html') // Carica il tuo sistema operativo
  win.setMenuBarVisibility(false) // Nasconde la barra dei menu classica
}

app.whenReady().then(createWindow)

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})