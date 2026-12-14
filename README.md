<div align="center">
  <img src="assets/icons/singalong-icon.png" alt="SingAlong icon" width="96" height="96">
  <h1>SingAlong</h1>
  <p><strong>Your lyrics. Above the game.</strong></p>
  <p>A customizable Spotify lyric overlay for Windows.<br>Follow every line, preview what comes next, and keep singing while you play.</p>
  <p><strong>Windows</strong> &nbsp;·&nbsp; <strong>Spotify Desktop</strong> &nbsp;·&nbsp; <strong>English & Bahasa Indonesia</strong></p>
  <p>
    <a href="https://github.com/Andiilul/SingAlong/releases">Download</a> &nbsp;·&nbsp;
    <a href="#screenshots">Screenshots</a> &nbsp;·&nbsp;
    <a href="#features">Features</a> &nbsp;·&nbsp;
    <a href="https://github.com/Andiilul/SingAlong/issues">Report a bug</a>
  </p>
  <sub>Created by <a href="https://github.com/Andiilul">Andiilul</a> · 2026</sub>
</div>

---

## Sing along without switching windows

SingAlong keeps synchronized lyrics visible above your apps, so you can follow the music while gaming, working, or browsing. It opens directly as an overlay, with settings just a click away.

SingAlong is in early development. Playback synchronization and fullscreen behavior are still being refined.

## Screenshots

<!-- Replace the four image src values below with your own screenshot paths, for example docs/images/overlay.png. -->
<table>
  <tr>
    <td width="50%" align="center">
      <img src="docs/images/screenshots/ss1.png" alt="" width="100%">
      <br><strong>Desktop overlay</strong>
    </td>
    <td width="50%" align="center">
      <img src="docs/images/screenshots/ss2.png" alt="" width="100%">
      <br><strong>In-game overlay</strong>
    </td>
  </tr>
  <tr>
    <td width="50%" align="center">
      <img src="docs/images/screenshots/ss3.png" alt="" width="100%">
      <br><strong>Make it yours</strong>
    </td>
    <td width="50%" align="center">
      <img src="docs/images/screenshots/ss4.png" alt="" width="100%">
      <br><strong>You know this part!</strong>
    </td>
  </tr>
</table>

## Features

|                        | What you get                                                                                                          |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------- |
| **Follow the song**    | Current and upcoming lyric lines, smooth transitions, and a music-note indicator during marked instrumental gaps.     |
| **Control playback**   | Play/pause, previous/next, a seek slider, and one-click re-sync. Hide the controller when you want a simpler overlay. |
| **Make it yours**      | Five paired color palettes, independent background/text opacity, and optional hover fading.                                          |
| **Choose your layout** | Monitor selection, screen anchors, padding, lyric font size, and panel width with automatic height.                   |
| **Keep playing**       | Click-through interaction and automatic Game Mode for detected fullscreen windows.                                    |
| **Keep it handy**      | Hide/show hotkey, tray controls, custom settings, and English/Indonesian localization.                                |

## Get started

1. Download a Windows installer from [GitHub Releases](https://github.com/Andiilul/SingAlong/releases) and install SingAlong.
2. Open Spotify Desktop and play a song.
3. Open SingAlong. The overlay appears and looks for synchronized lyrics.
4. Click the hamburger button to customize the overlay.

**Requirements:** Windows 10 version 1809 or later, Spotify Desktop, and internet access to fetch lyrics. Once a song's lyrics are loaded, synchronization uses local playback information. There is currently no permanent lyric cache.

## Make it yours

- **Palette:** choose Midnight, Lavender, Forest, Rose, or Light for matched background/text colors. Adjust background and text opacity independently below.
- **Position:** select a monitor, choose horizontal and vertical anchors, and set padding from the screen edges. Zero padding places the panel at the selected edge; centered axes do not use padding.
- **Free positioning:** enable the switch under Position, then click **Move SingAlong Overlay** or the four-arrow move button beside the controller toggle in the overlay. Settings hide temporarily while a solid, high-contrast drag zone appears. Drag to reposition, then click **Done** on the separate toolbar at the bottom center of the selected monitor, or press **Esc**. Settings reappear if they were open. Hover fading is temporarily suspended while moving; anchors and padding are disabled in free mode. Moving is unavailable in Game Mode.
- **Size:** adjust the main lyric font from 18–48 px and change panel width. The upcoming line uses a smaller font, and height follows the content. Reset sizes restores the defaults.
- **Language:** switch between English and Bahasa Indonesia. Lyrics retain their original language.
- **Remember your setup:** language, palette, opacity, size, click-through, hover fading, controller visibility, settings-window position, and separate free/anchor positions are saved automatically in `settings.json` inside the app’s user data folder. On Windows the app’s user data folder is under `%APPDATA%`. Existing language preferences are migrated automatically. Monitor selection and moving/hidden state are not saved: startup uses the primary display, locks movement, and keeps restored positions within the screen.

If a selected monitor is disconnected, the overlay falls back to the primary display. Settings appear above the overlay.

## Controls

| Control                     | Action                                              |
| --------------------------- | --------------------------------------------------- |
| Hamburger button            | Open settings                                       |
| Re-sync button              | Reload Spotify detection, timing, and lyrics        |
| Chevron beside re-sync      | Hide or show playback controls                      |
| Playback buttons & timeline | Previous/next, play/pause, and seek                 |
| Ctrl + Alt + H              | Hide or show the overlay; synchronization continues |
| Ctrl + Alt + Q              | Exit SingAlong immediately                          |
| Tray menu                   | Open settings, hide/show, restore position, or exit |

The **−** button closes settings while the overlay keeps running. The overlay power button and the taskbar's **Close window** command ask for confirmation before exiting the whole app. Exit from the tray or Ctrl + Alt + Q closes it immediately.

Game Mode activates when a fullscreen window is detected in the foreground and locks overlay playback/settings interaction so clicks pass through to the game. Leave fullscreen focus to use those controls. Global shortcuts may be unavailable if another app uses them; tray actions remain available.

## Where do the lyrics come from?

SingAlong reads the current song and playback position from Spotify's Windows media session, then searches [LRCLIB](https://lrclib.net) for timestamped lyrics. It does not retrieve lyrics from Spotify's lyric panel or use Spotify's Web API.

**Spotify and SingAlong can show different lyric availability.** A song may have lyrics in one service and not the other. Availability and timing depend on LRCLIB and the matching recording; live, remix, slowed, and other versions may not have a suitable match. If synchronized lyrics cannot be found, the overlay displays **“No Lyrics Available for this song.”**

Current playback detection targets **Spotify Desktop**. Browser players and other music apps are not officially supported yet. Fullscreen visibility and Alt+Tab behavior can vary by game and still need testing.

## Help test SingAlong

Found incorrect lyrics, a timing issue, or an overlay problem? [Open an issue](https://github.com/Andiilul/SingAlong/issues) with your app version, Windows version, and steps to reproduce. For lyric issues, include the song title and artist. Screenshots or a short recording help.

The [beta testing checklist (Indonesian)](BETA_TESTING.md) includes test scenarios, expected results, and a bug-report template.

## Changelog

### Unreleased

- Smoother free-position dragging with less window-management work during movement and deferred content resizing until release.

### 0.4.1 — December 3, 2026

- Automatically remember appearance, behavior, free/anchor positions, language, and the settings-window position across restarts.
- Replace unrestricted color pickers with five paired palettes and independent opacity controls.
- Hide settings while moving and provide a separate Done toolbar at the bottom center of the selected monitor.
- Add a four-arrow move shortcut beside the controller toggle when free positioning is enabled; highlight it while moving.
- Use a solid, high-contrast drag zone and temporarily suspend hover fading during movement.
- Preserve free and anchor positions separately; always start with movement locked and fall back to the primary display.

### 0.4.0 — December 3, 2026

- Free positioning: unlock movement from settings, drag the dedicated handle, then lock it with Done or Esc. Anchors and padding are disabled while free positioning is enabled.
- Monitor selection with fallback to the primary display when disconnected.
- Lyric font size and panel width controls, automatic height, and size reset.
- Ctrl + Alt + H and tray actions to hide or show the overlay without stopping synchronization.
- Music-note indicator during intros and marked instrumental gaps.
- App version displayed on the overlay.

### 0.3.1 — November 28, 2026

- Custom installer with SingAlong's dark/lavender palette, a frameless header, and custom navigation and dialogs.
- Installation scope and folder selection, progress, and a finish page with an option to launch SingAlong.
- Sharper installer text and icons on displays with scaling enabled.
- Exit button moved to the overlay with a custom, localized confirmation dialog.
- Fixed installer generation failures caused by the previous NSIS theme.

### 0.1.0 — November 18, 2026

- Spotify lyric overlay with current and next lines, a local font, and lyric transitions.
- Timeline slider and previous, play/pause, and next controls.
- Local playback clock for pause, resume, seeking, and track changes.
- Automatic Game Mode, click-through, hover fading, and focus recovery.
- Independent background and text color and opacity settings.
- Custom toolbar, tray integration, shortcuts, and exit confirmation.

See [CHANGELOG.md](CHANGELOG.md) for the full development history.
