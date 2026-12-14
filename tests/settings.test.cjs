const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { palettes, encodeSettings, decodeSettings, writeSettings } = require('../src/main/settings');

const preferences = {
  freePositioning: true, horizontalAnchor: 'right', verticalAnchor: 'top',
  horizontalPadding: 25, verticalPadding: 60, theme: 'forest',
  backgroundOpacity: 75, textOpacity: 92, fontSize: 32, panelWidth: 600,
  reduceOpacityOnHover: true, allowClickThrough: false, showPlaybackControls: false,
};

test('round trip preserves both positioning modes and preferences, excludes runtime state', () => {
  const encoded = encodeSettings({ ...preferences, monitorId: '123', moveMode: true, overlayHidden: true },
    { x: -100, y: 250 }, { x: 120, y: 50 }, 'id');
  const decoded = decodeSettings(JSON.parse(JSON.stringify(encoded)));
  assert.deepEqual(decoded.overlay, preferences);
  assert.deepEqual(decoded.freePosition, { x: -100, y: 250 });
  assert.deepEqual(decoded.settingsWindow, { x: 120, y: 50 });
  assert.equal(decoded.language, 'id');
  const text = JSON.stringify(encoded);
  for (const name of ['monitorId', 'moveMode', 'overlayHidden']) assert.ok(!text.includes(name));
});

test('invalid or partial persisted values cannot replace valid defaults', () => {
  const decoded = decodeSettings({
    position: { mode: 'moving', free: { x: Infinity, y: 0 }, anchor: { horizontalAnchor: 'bad', verticalPadding: -50 } },
    appearance: { theme: '__proto__', fontSize: 1000, backgroundOpacity: null, textOpacity: 90 },
    behavior: { allowClickThrough: 'false' }, language: 'xx', settingsWindow: { x: 0, y: NaN },
    monitorId: '123', moveMode: true,
  });
  assert.deepEqual(decoded.overlay, { textOpacity: 90 });
  assert.equal(decoded.freePosition, null);
  assert.equal(decoded.settingsWindow, null);
  assert.equal(decoded.language, undefined);
  for (const empty of [null, [], {}, 42]) assert.doesNotThrow(() => decodeSettings(empty));
});

test('writes valid JSON atomically and replaces previous preferences', () => {
  const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'singalong-settings-'));
  try {
    const file = path.join(directory, 'settings.json');
    writeSettings(file, encodeSettings(preferences, null, null, 'en'));
    writeSettings(file, encodeSettings({ ...preferences, freePositioning: false, theme: 'rose' }, { x: 20, y: 30 }, null, 'id'));
    const result = decodeSettings(JSON.parse(fs.readFileSync(file, 'utf8')));
    assert.equal(result.overlay.freePositioning, false);
    assert.equal(result.overlay.theme, 'rose');
    assert.deepEqual(result.freePosition, { x: 20, y: 30 });
    assert.equal(fs.existsSync(file + '.tmp'), false);
  } finally {
    fs.rmSync(directory, { recursive: true, force: true });
  }
});

test('every supplied palette has readable text against its solid background', () => {
  const luminance = hex => {
    const channels = hex.slice(1).match(/../g).map(value => parseInt(value, 16) / 255)
      .map(value => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4);
    return channels[0] * 0.2126 + channels[1] * 0.7152 + channels[2] * 0.0722;
  };
  for (const [name, palette] of Object.entries(palettes)) {
    const [dark, light] = [luminance(palette.backgroundColor), luminance(palette.textColor)].sort((a, b) => a - b);
    assert.ok((light + 0.05) / (dark + 0.05) >= 4.5, name);
  }
});
