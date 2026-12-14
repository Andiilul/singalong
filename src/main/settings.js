const fs = require('node:fs');

const palettes = {
  midnight: { backgroundColor: '#0e0f16', textColor: '#ffffff' },
  lavender: { backgroundColor: '#211b35', textColor: '#f1eaff' },
  forest: { backgroundColor: '#12271f', textColor: '#e6fff0' },
  rose: { backgroundColor: '#301a25', textColor: '#ffeaf2' },
  light: { backgroundColor: '#f3f0fa', textColor: '#211b35' },
};

function point(value) {
  return value && Number.isFinite(value.x) && Number.isFinite(value.y) &&
    Math.abs(value.x) <= 100000 && Math.abs(value.y) <= 100000
    ? { x: Math.round(value.x), y: Math.round(value.y) } : null;
}

function decodeSettings(value) {
  const data = value && typeof value === 'object' ? value : {};
  const position = data.position ?? {};
  const appearance = data.appearance ?? {};
  const behavior = data.behavior ?? {};
  const overlay = {};
  if (['free', 'anchor'].includes(position.mode)) overlay.freePositioning = position.mode === 'free';
  for (const [name, options] of Object.entries({ horizontalAnchor: ['left', 'middle', 'right'], verticalAnchor: ['top', 'middle', 'bottom'] })) {
    if (options.includes(position.anchor?.[name])) overlay[name] = position.anchor[name];
  }
  for (const [name, section, min, max] of [
    ['horizontalPadding', position.anchor, 0, 10000], ['verticalPadding', position.anchor, 0, 10000],
    ['backgroundOpacity', appearance, 0, 100], ['textOpacity', appearance, 0, 100],
    ['fontSize', appearance, 18, 48], ['panelWidth', appearance, 1, 10000],
  ]) {
    const number = section?.[name];
    if (Number.isInteger(number) && number >= min && number <= max) overlay[name] = number;
  }
  if (Object.hasOwn(palettes, appearance.theme)) overlay.theme = appearance.theme;
  for (const name of ['reduceOpacityOnHover', 'allowClickThrough', 'showPlaybackControls']) {
    if (typeof behavior[name] === 'boolean') overlay[name] = behavior[name];
  }
  return { overlay, freePosition: point(position.free), settingsWindow: point(data.settingsWindow),
    language: ['en', 'id'].includes(data.language) ? data.language : undefined };
}

function encodeSettings(overlay, freePosition, settingsWindow, language) {
  return {
    schemaVersion: 1,
    position: {
      mode: overlay.freePositioning ? 'free' : 'anchor',
      anchor: {
        verticalAnchor: overlay.verticalAnchor, horizontalAnchor: overlay.horizontalAnchor,
        horizontalPadding: overlay.horizontalPadding, verticalPadding: overlay.verticalPadding,
      },
      free: point(freePosition),
    },
    appearance: {
      theme: overlay.theme, backgroundOpacity: overlay.backgroundOpacity, textOpacity: overlay.textOpacity,
      fontSize: overlay.fontSize, panelWidth: overlay.panelWidth,
    },
    behavior: {
      reduceOpacityOnHover: overlay.reduceOpacityOnHover, allowClickThrough: overlay.allowClickThrough,
      showPlaybackControls: overlay.showPlaybackControls,
    },
    settingsWindow: point(settingsWindow), language,
  };
}

function writeSettings(file, data) {
  fs.mkdirSync(require('node:path').dirname(file), { recursive: true });
  fs.writeFileSync(file + '.tmp', JSON.stringify(data, null, 2) + '\n');
  fs.renameSync(file + '.tmp', file);
}

module.exports = { palettes, decodeSettings, encodeSettings, writeSettings };
