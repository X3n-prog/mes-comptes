const { app, BrowserWindow, dialog, shell } = require('electron');
const { autoUpdater } = require('electron-updater');
const path = require('path');

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 860,
    minWidth: 400,
    title: 'Mes comptes',
    autoHideMenuBar: true,
    webPreferences: { contextIsolation: true, nodeIntegration: false, sandbox: true }
  });
  win.loadFile(path.join(__dirname, 'app', 'index.html'));
  // Liens externes: navigateur par défaut, jamais dans la fenêtre de l'appli
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('https://')) shell.openExternal(url);
    return { action: 'deny' };
  });
  // Export de sauvegarde: toujours demander où enregistrer
  win.webContents.session.on('will-download', (_e, item) => {
    item.setSaveDialogOptions({ title: 'Enregistrer la sauvegarde', defaultPath: item.getFilename() });
  });
  return win;
}

// Cherche une nouvelle version sur GitHub; rien n'est téléchargé ni installé sans accord
async function checkUpdate(win) {
  if (!app.isPackaged) return;
  const ask = (message, detail, yes) =>
    dialog.showMessageBox(win, { type: 'info', title: 'Mes comptes', message, detail, buttons: [yes, 'Plus tard'], defaultId: 0, cancelId: 1, noLink: true })
      .then(r => r.response === 0);
  autoUpdater.autoDownload = false;
  autoUpdater.on('error', () => {}); // les échecs sont traités par les try ci-dessous
  let version;
  try {
    const r = await autoUpdater.checkForUpdates();
    if (!r?.isUpdateAvailable) return;
    version = r.updateInfo.version;
  } catch { return; } // hors connexion: on réessaiera au prochain démarrage
  const head = `La version ${version} est disponible.`;
  // La version portable ne peut pas se remplacer elle-même
  if (process.env.PORTABLE_EXECUTABLE_FILE) {
    if (await ask(head, `Vous avez la version ${app.getVersion()}. Téléchargez le nouveau fichier portable, puis remplacez l'ancien. Vos données sont conservées.`, 'Ouvrir la page'))
      shell.openExternal('https://github.com/X3n-prog/mes-comptes/releases/latest');
    return;
  }
  if (!await ask(head, `Vous avez la version ${app.getVersion()}. Vos données sont conservées.`, 'Télécharger')) return;
  try {
    autoUpdater.on('download-progress', p => { if (!win.isDestroyed()) win.setProgressBar(p.percent / 100); });
    await autoUpdater.downloadUpdate();
  } catch {
    if (!win.isDestroyed()) { win.setProgressBar(-1); dialog.showMessageBox(win, { type: 'warning', title: 'Mes comptes', message: 'Le téléchargement a échoué.', detail: 'L\'appli réessaiera au prochain démarrage.' }); }
    return;
  }
  if (win.isDestroyed()) return;
  win.setProgressBar(-1);
  if (await ask('La mise à jour est prête.', 'L\'appli va se fermer puis se rouvrir. Avec « Plus tard », elle s\'installera à la fermeture.', 'Redémarrer maintenant'))
    autoUpdater.quitAndInstall(true, true);
}

// Une seule instance: évite deux fenêtres qui écrivent les mêmes données
if (!app.requestSingleInstanceLock()) app.quit();
else {
  app.on('second-instance', () => {
    const w = BrowserWindow.getAllWindows()[0];
    if (w) { if (w.isMinimized()) w.restore(); w.focus(); }
  });
  app.whenReady().then(() => checkUpdate(createWindow()));
  app.on('window-all-closed', () => app.quit());
}
