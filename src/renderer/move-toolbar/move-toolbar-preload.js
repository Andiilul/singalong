const { ipcRenderer } = require('electron');

window.addEventListener('DOMContentLoaded', () => {
  document.getElementById('done').addEventListener('click', () => ipcRenderer.send('finish-overlay-move'));
  window.addEventListener('keydown', event => {
    if (event.key === 'Escape') ipcRenderer.send('finish-overlay-move');
  });
});
ipcRenderer.on('move-toolbar-state', (_event, { language, done }) => {
  document.documentElement.lang = language;
  document.querySelector('#done span').textContent = done;
});
