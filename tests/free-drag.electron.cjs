// Run on Windows: node_modules/.bin/electron tests/free-drag.electron.cjs
const { app, BrowserWindow, globalShortcut, ipcMain, screen } = require('electron');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { performance } = require('node:perf_hooks');
const root = path.resolve(__dirname, '..');
app.setPath('userData', fs.mkdtempSync(path.join(os.tmpdir(), 'singalong-drag-')));
app.disableHardwareAcceleration();
globalShortcut.register = () => true;
globalShortcut.unregister = () => {};
require('../src/main/playback').followSpotify = () => () => {};
const native = require('../src/main/window-position');
const move = native.moveWindow;
const resize = native.resizeWindow;
const moves = [];
let resizeCount = 0;
native.moveWindow = (...args) => { moves.push(performance.now()); return move(...args); };
native.resizeWindow = (...args) => { resizeCount++; return resize(...args); };
const wait = ms => new Promise(resolve => setTimeout(resolve, ms));
require('../src/main/main');

app.whenReady().then(async () => {
  await wait(650);
  const overlay = BrowserWindow.getAllWindows().find(window => window.webContents.getURL().endsWith('overlay.html'));
  await overlay.webContents.executeJavaScript("document.getElementById('settings-menu').click()");
  await wait(300);
  const settings = BrowserWindow.getAllWindows().find(window => window.webContents.getURL().endsWith('controls.html'));
  const sender = { sender: overlay.webContents };
  ipcMain.emit('update-overlay-setting', { sender: settings.webContents }, 'freePositioning', true);
  ipcMain.emit('toggle-overlay-move', sender);
  await wait(300);

  const koffi = require('koffi');
  const RECT = koffi.struct('DragTestRECT', { left: 'int32', top: 'int32', right: 'int32', bottom: 'int32' });
  const getRect = koffi.load('user32.dll').func('GetWindowRect', 'bool', ['void *', koffi.out(koffi.pointer(RECT))]);
  const physicalSize = () => {
    const handle = overlay.getNativeWindowHandle();
    const value = {};
    assert.ok(getRect(handle.length === 8 ? handle.readBigUInt64LE() : BigInt(handle.readUInt32LE()), value));
    return { width: value.right - value.left, height: value.bottom - value.top };
  };
  const size = physicalSize();
  const originalCursor = screen.getCursorScreenPoint;
  const originalBounds = overlay.getBounds.bind(overlay);
  let boundsReads = 0;
  overlay.getBounds = () => { boundsReads++; return originalBounds(); };
  let cursor = { x: 500, y: 400 };
  screen.getCursorScreenPoint = () => cursor;
  try {
    ipcMain.emit('start-overlay-drag', sender);
    const readsAtStart = boundsReads;
    const resizesAtStart = resizeCount;
    moves.length = 0;
    const start = performance.now();
    const motion = setInterval(() => { cursor = { x: 500 + Math.round((performance.now() - start) / 4), y: 350 }; }, 4);
    await wait(240);
    clearInterval(motion);
    const dragMoves = moves.length;
    assert.ok(dragMoves >= 10, `drag updates too sparse: ${dragMoves} in 240ms`);
    assert.equal(boundsReads, readsAtStart, 'no geometry reads in the drag loop');
    assert.equal(resizeCount, resizesAtStart, 'no resize while dragging');
    assert.deepEqual(physicalSize(), size, 'moving preserves physical size');
    ipcMain.emit('stop-overlay-drag', sender);
    await wait(50);
    const stopped = originalBounds();
    cursor = { x: 900, y: 100 };
    await wait(80);
    assert.deepEqual(originalBounds(), stopped, 'no movement after release');

    moves.length = 0;
    ipcMain.emit('start-overlay-drag', sender);
    await wait(65);
    assert.equal(moves.length, 0, 'stationary cursor does not trigger redundant native moves');
    ipcMain.emit('finish-overlay-move', sender);
    await wait(100);
    const locked = originalBounds();
    cursor = { x: 300, y: 200 };
    await wait(80);
    assert.deepEqual(originalBounds(), locked, 'Done cancels the drag timer');
    console.log(`PASS ${dragMoves} drag updates/240ms, cached geometry, physical size, release, idle cursor and Done cleanup`);
  } finally {
    screen.getCursorScreenPoint = originalCursor;
    overlay.getBounds = originalBounds;
  }
  app.quit();
}).catch(error => { console.error(error); app.exit(1); });
