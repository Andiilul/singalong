# SingAlong — konteks untuk Codex

Dokumen handoff ini menjelaskan keadaan proyek dan keputusan yang sudah disepakati. Verifikasi kode, konfigurasi, dan status Git sebelum melanjutkan; informasi di sini dapat tertinggal setelah perubahan berikutnya.

## Identitas dan tujuan

- Nama aplikasi: **SingAlong**. Package: `electron-singalong`.
- Platform: **Windows**, dibangun dengan **Electron**. Tetap gunakan Electron; migrasi ke Tauri pernah dibahas dan tidak dipilih.
- Repository: https://github.com/Andiilul/SingAlong
- Workspace saat penulisan: `D:\Edu\LANG\Andiilulgit\MyRepository\electron-singalong`.
- Bahasa komunikasi pengguna: Indonesia, santai. README tetap berbahasa Inggris.
- Versi source (`package.json`): **0.4.1**. Konfigurasi installer (`build/config.json`) saat restrukturisasi: **0.4.2**, diatur pengguna. Keduanya boleh berbeda; versi paket installer diambil dari config.
- Tujuan: menampilkan overlay lirik di atas aplikasi/game agar pengguna bisa bernyanyi tanpa membuka Spotify.

## Status terakhir dan batas pekerjaan

- Implementasi 0.4.1 sudah mencakup penyimpanan pengaturan, palette, dan alur pemindahan baru.
- Build installer 0.4.1 berhasil pada **4 Desember 2026**: `build/app/0.4.1/SingAlong-0.4.1.exe`, sekitar 108,2 MiB.
- Pengecekan isi paket saat build memastikan file runtime baru ikut terkemas. Instalasi/upgrade/uninstall end-to-end belum diverifikasi dalam pekerjaan terakhir.
- Perubahan 0.4.1 masih terlihat sebagai modified/untracked ketika dokumen ini dibuat. Jangan menganggap semuanya sudah di-commit. Periksa `git status` dan pertahankan perubahan pengguna.
- Jangan build, commit, push, atau publish release otomatis tanpa permintaan pengguna. Pengguna sering meminta implementasi dulu dan melakukan commit sendiri.
- Build lokal, commit/push, GitHub Release, dan auto-update aplikasi adalah proses terpisah.
- Auto-update aplikasi sengaja ditunda sampai versi 1.0 atau setelahnya.
- Permintaan terakhir tentang `NSPDropdown` beserta screenshot **Nexspace** tampak untuk proyek berbeda dan tidak dikerjakan pada SingAlong. Jangan memasukkannya ke proyek ini tanpa klarifikasi.

## Stack dan arsitektur

File runtime berada di `src/main`, `src/renderer/{overlay,settings,confirmation,move-toolbar}`, `src/helpers`, dan `src/locales`. Font/ikon berada di `assets/fonts` dan `assets/icons`. Tooling installer tetap di `build/`, pengujian di `tests/`.

Frontend memakai HTML/CSS dan JavaScript melalui preload Electron, bukan aplikasi React. React, React DOM, dan React Icons ada sebagai dev dependencies; ikon toolbar saat ini berupa SVG inline. Jangan mengasumsikan adanya Vite atau sistem komponen React.

| File | Tanggung jawab |
| --- | --- |
| `src/main/main.js` | Window lifecycle, settings, IPC, tray, shortcut, posisi, Game Mode, mode Move, dan integrasi playback |
| `src/renderer/overlay/overlay.html`, `src/renderer/overlay/overlay.css`, `src/renderer/overlay/preload.js` | Tampilan lirik, controller, slider waktu, animasi, ikon nada, versi, dan drag zone |
| `src/renderer/settings/controls.html`, `src/renderer/settings/controls.css`, `src/renderer/settings/controls-preload.js` | Jendela settings, palette, posisi/ukuran, dan localization |
| `src/main/settings.js` | Daftar palette, validasi JSON, encode/decode, dan penulisan atomik settings |
| `src/renderer/move-toolbar/move-toolbar.html`, `src/renderer/move-toolbar/move-toolbar.css`, `src/renderer/move-toolbar/move-toolbar-preload.js` | Window toolbar Done/Selesai terpisah saat Move |
| `src/renderer/confirmation/confirm.html`, `src/renderer/confirmation/confirm.css`, `src/renderer/confirmation/confirm-preload.js` | Dialog konfirmasi keluar custom |
| `src/main/playback.js` | Helper media, pergantian lagu, pencarian lirik, publish frame, seek/playback commands |
| `src/main/playback-clock.js` | Jam playback lokal dan rekonsiliasi snapshot |
| `src/main/lyrics.js` | Pencarian LRCLIB, parsing LRC, pemilihan baris current/next, indikator instrumental |
| `src/helpers/spotify.ps1` | Membaca dan mengontrol sesi Spotify melalui Windows Media Control |
| `src/helpers/fullscreen.ps1` | Deteksi foreground fullscreen |
| `src/main/window-position.js` | Pemindahan/resize native Windows via Koffi dan SetWindowPos |
| `src/locales/en.json`, `src/locales/id.json` | Teks UI Inggris/Indonesia |
| `tests/settings.test.cjs` | Pengujian persistence, validasi, write, dan kontras palette |
| `build/installer.js`, `build/config.json` | Build installer dan versi output |
| `build/Wizard.cs`, `build/wizard.xaml`, `build/wizard.js`, `build/wizard.manifest` | Wizard WPF custom dan kompilasinya |
| `build/installer.nsh` | Kustomisasi engine instalasi NSIS |
| `BETA_TESTING.md` | Checklist pengguna dan template laporan bug dalam bahasa Indonesia |

Font lirik lokal ada di `assets/fonts/Spotify-Font.ttf`. Ikon aplikasi adalah `assets/icons/singalong-icon.png`; ikon Windows ada di `build/icon.ico`.

## Cara mendapatkan dan menyinkronkan lirik

1. Baca judul, artis, album, durasi, status, dan timeline Spotify dari sesi media Windows.
2. Cari lirik bertimestamp melalui LRCLIB menggunakan judul dan artis.
3. Saat ini hasil wajib memiliki `syncedLyrics`, judul sama setelah normalisasi NFKC/trim/lowercase, dan selisih durasi maksimal 3 detik jika durasi tersedia.
4. Pilih durasi terdekat; album cocok memberi tambahan prioritas kecil. Artis belum difilter ulang secara ketat setelah respons pencarian.
5. Parse timestamp LRC dan offset, lalu tampilkan current/next berdasarkan playback clock.

- Tidak memakai Spotify Web API untuk lirik dan tidak membaca panel lirik Spotify.
- Spotify dan LRCLIB bisa memiliki ketersediaan lirik berbeda. Lagu yang memiliki lirik di Spotify belum tentu cocok di LRCLIB, dan sebaliknya.
- Tidak ada pengenalan audio/AI atau prediksi teks lirik. Baris berikutnya berasal dari data LRC.
- Versi live, remix, slowed, sped-up, atau reverb memerlukan kecocokan rekaman/timing. Jangan sembarangan membuang kata penanda versi dari judul.
- Pencarian di-debounce sekitar 650 ms. Request lama dibatalkan; generation dan identitas lagu diperiksa agar respons lama tidak menimpa lagu baru.
- Re-sync memulai ulang deteksi dan pencarian. Playback clock menangani pause, resume, dan seek; jangan menganggap timestamp selalu bisa dihitung hanya dari elapsed wall time.
- Internet diperlukan untuk mengambil lirik. Data lagu aktif ada di memori; belum ada cache lirik permanen.
- Pesan ketika lirik sinkron tidak tersedia: **“No Lyrics Available for this song”**.
- Ikon nada muncul sebelum baris pertama atau saat baris aktif kosong dalam data LRC. Jeda instrumental tanpa penanda tidak dapat diketahui secara andal.
- Dukungan sekarang khusus **Spotify Desktop**. Spotify Web, YouTube Music, dan sumber media lain baru dibahas, belum diimplementasikan.

## Perilaku window yang harus dipertahankan

- Startup langsung menampilkan overlay, bukan launcher/settings.
- Overlay transparan, frameless, topmost. Hamburger membuka settings custom.
- Settings harus berada di atas overlay. Tombol **−** menghancurkan/menutup window settings saja; aplikasi dan overlay tetap berjalan.
- Tombol power di overlay atau Close window dari taskbar membuka dialog custom Yes/No. Yes keluar dari seluruh aplikasi dan menghentikan helper; No membatalkan.
- Exit tray dan **Ctrl+Alt+Q** keluar langsung tanpa dialog.
- Game Mode otomatis ketika foreground fullscreen terdeteksi. Playback/settings interaction dikunci untuk meneruskan klik ke game; hover fading memakai posisi cursor global.
- Fullscreen/Alt+Tab pernah membuat overlay hilang. Ada topmost watchdog dan focus recovery terjadwal. Jangan membiarkan recovery menampilkan overlay yang sengaja di-hide.
- **Ctrl+Alt+H** dan tray Hide/Show saat ini memakai `window.hide()`/show; overlay ikut hilang dari taskbar. Pengguna pernah membahas agar ikon taskbar tetap ada dan klik memulihkan overlay, tetapi meminta jangan mengubah dulu. Perilaku minimize-ke-taskbar tersebut belum diimplementasikan.
- Nomor versi overlay berasal dari versi aplikasi yang berjalan. Pastikan installer dan source yang sedang diuji memang sama; installer lama tidak otomatis mendapat fitur baru.

## Posisi, ukuran, dan riwayat bug penting

- Anchor horizontal: left/middle/right; vertikal: top/middle/bottom.
- Anchor mengacu ke **full screen bounds monitor terpilih**, termasuk area taskbar, dan ke panel yang terlihat, bukan margin transparan window.
- Padding 0 berarti tepi panel berada di tepi layar. Sumbu middle menonaktifkan padding; bila kedua sumbu middle, input padding disembunyikan.
- Pilihan monitor berupa dropdown. Jika monitor dilepas, gunakan monitor utama. Pilihan monitor tidak disimpan saat restart.
- Font utama 18–48 px; berikutnya 75% font utama. Lebar panel bisa diatur, dibatasi monitor; tinggi mengikuti konten. Tiap bagian lirik maksimal dua baris.
- **Bug historis:** drag dan pemindahan melalui API Electron tertentu membuat overlay terus membesar pada scaling Windows tertentu.
- Solusi sekarang: `src/main/window-position.js` memakai SetWindowPos dengan **SWP_NOSIZE** untuk memindahkan; resize adalah operasi terpisah dan disengaja. Jangan mengganti native move dengan setBounds/setPosition pada overlay tanpa tes regresi DPI.
- Gunakan koordinat DIP/physical dengan benar. `getBounds()` dapat menunjukkan perbedaan pembulatan 1 px saat berpindah; tes ukuran fisik native untuk memastikan tidak ada pertumbuhan sebenarnya.
- Drag bawaan Windows dan shortcut lama **Ctrl+Alt+L** sudah dihapus.
- Perbaikan source setelah build 0.4.1: drag dipisahkan dari timer hover 32 ms. Loop khusus target interval 8 ms hanya aktif selama drag, geometri dicache saat pointer-down, resize konten ditunda sampai release, dan watchdog tidak mengurutkan window selama drag. Frekuensi nyata bergantung timer OS; tes Electron mencatat 15 update/240 ms. Installer 0.4.1 yang sudah dibuat belum memuat perbaikan ini.
- Tes regresi drag Windows: jalankan `node_modules/.bin/electron tests/free-drag.electron.cjs`; tes memakai profil sementara dan memeriksa cadence, cache geometri, ukuran fisik, release, cursor diam, dan pembersihan timer saat Done.

## Alur Free positioning versi 0.4.1

1. Aktifkan switch **Free positioning / Posisi bebas** di Position. Semua anchor/padding dinonaktifkan.
2. Tombol **Move SingAlong Overlay** tersedia. Ikon empat arah juga muncul di overlay kiri atas, tepat di kanan panah controller.
3. Klik salah satu untuk masuk Move: tombol overlay berubah warna, settings sembunyi sementara, dan drag zone solid berkontras tinggi muncul.
4. Pindahkan dengan handle/drag zone. Gerakan memakai posisi cursor global dan native move; tidak mengaktifkan drag bawaan Windows.
5. Toolbar window terpisah dengan satu tombol **Done / Selesai** muncul di tengah bawah work area monitor terpilih. Toolbar tidak ikut bergerak bersama panel.
6. Done atau Esc mengunci posisi dan mengembalikan settings jika sebelumnya terbuka.

- Hover fading dihentikan sementara saat Move tanpa menimpa preferensi tersimpan.
- Drag zone memakai warna solid sendiri dan garis terang/gelap, tidak mengikuti warna/opacity palette lirik.
- Game Mode membatalkan Move; tidak boleh ada toolbar yang tertinggal.
- Posisi free dan anchor disimpan terpisah agar pergantian mode tidak menghapus posisi sebelumnya.
- Startup selalu terkunci, memulihkan layout/font sebelum menyelesaikan clamp posisi tersimpan, dan menjaga panel tetap terjangkau.

## Persistence dan palette

File pengaturan: `path.join(app.getPath('userData'), 'settings.json')`. Jangan simpan di direktori instalasi atau mengasumsikan path absolut pengguna tertentu.

```json
{
  "schemaVersion": 1,
  "position": {
    "mode": "free",
    "anchor": {
      "verticalAnchor": "bottom",
      "horizontalAnchor": "middle",
      "horizontalPadding": 40,
      "verticalPadding": 40
    },
    "free": { "x": 320, "y": 500 }
  },
  "appearance": {
    "theme": "lavender",
    "backgroundOpacity": 78,
    "textOpacity": 100,
    "fontSize": 26,
    "panelWidth": 680
  },
  "behavior": {
    "reduceOpacityOnHover": true,
    "allowClickThrough": true,
    "showPlaybackControls": true
  },
  "settingsWindow": { "x": 100, "y": 80 },
  "language": "id"
}
```

- Nilai divalidasi saat dibaca. JSON rusak/tidak tersedia memakai default; nilai individual invalid tidak mengganti default.
- Write memakai file `.tmp` lalu rename; slider/movement memakai debounce, dan shutdown melakukan flush.
- `language.json` lama masih dibaca untuk migrasi jika preferensi bahasa baru belum tersedia.
- Jangan menyimpan monitor ID, state moving, state hidden, window handle, atau data runtime lainnya.
- Palette: Midnight, Lavender, Forest, Rose, Light; pasangan warna ada di `src/main/settings.js`.
- Pemilih warna bebas sudah diganti palette. Opacity background dan teks tetap terpisah. Kontras aktual tetap dipengaruhi opacity dan konten di belakangnya.
- Background blur pernah dicoba lalu dihapus atas permintaan pengguna. Jangan mengembalikannya tanpa permintaan baru.

## Menjalankan dan memverifikasi

Jalankan dari root repo pada Windows/PowerShell:

```powershell
npm.cmd ci
npm.cmd start
npm.cmd run check
npm.cmd test
```

- `check` memeriksa sintaks JavaScript; bukan bukti integrasi Spotify atau UI benar.
- `test` menjalankan empat tes persistence/validasi/write/kontras pada `tests/settings.test.cjs`.
- Dalam pekerjaan 0.4.1, pengujian Electron terpisah juga memeriksa Move/Done/Esc, hide/restore settings, pembatalan Game Mode, ukuran fisik saat drag, dan restart persistence dengan profil uji terisolasi.
- Harness dan screenshot pengujian lokal ada di `build/.preview/` dan diabaikan Git; jangan bergantung pada folder itu tersedia di clone baru.
- Saat membuat tes Electron, gunakan userData/profil khusus tes. Jangan mengubah pengaturan pengguna sebenarnya atau menganggap nomor versi harness Electron identik dengan package aplikasi.
- Gunakan `BETA_TESTING.md` untuk pemeriksaan pada game, Spotify nyata, multi-monitor/scaling, installer, dan Alt+Tab. Jangan menyatakan instalasi end-to-end lulus hanya karena build berhasil.

## Build dan distribusi

```powershell
npm.cmd run build:installer
```

- Jalankan hanya setelah diminta. Versi output ditentukan `build/config.json`; selaraskan package.json dan root metadata lockfile jika melakukan bump versi source.
- Output: `build/app/{version}/SingAlong-{version}.exe`.
- Folder versi yang sudah ada memblokir build ulang, termasuk sisa build gagal. Jangan menghapus output lama secara otomatis; periksa `build-status.json` dan instruksi pengguna.
- UI installer **WPF custom** membungkus engine NSIS silent yang ditanam satu kali. Engine/intermediate ada di subfolder `engine/`.
- File yang dibagikan adalah EXE teratas, bukan `engine/*.exe` atau uninstaller.
- File final baru dipublikasikan namanya setelah kompilasi/payload selesai. Installer belum ditandatangani.
- `asar` sengaja nonaktif karena helper PowerShell memerlukan file nyata. Jangan mengubahnya tanpa menata ulang jalur/helper dan pengemasan.
- Jika menambahkan file runtime, tambahkan ke daftar `files` di `build/installer.js`. Seluruh `src/**/*` dan `assets/**/*` sudah disertakan; entry point package.json adalah `src/main/main.js`.
- Hasil installer besar karena membawa runtime Electron. Jangan commit installer/output build ke Git; distribusikan sebagai asset GitHub Release jika diminta.
- Jangan menganggap link README berarti release sudah diterbitkan. Status remote harus diverifikasi langsung ketika diminta; operasi publish tidak pernah implisit dari build.

## Dokumentasi dan arah berikutnya

- README berbahasa Inggris, fokus pengguna: hero, screenshot 2×2, fitur, penggunaan, sumber lirik, dan ringkasan changelog.
- Screenshot pengguna di `docs/images/screenshots/ss1.png` sampai `ss4.png`; pertahankan gambar/caption yang mereka ubah.
- Changelog README hanya fitur dan bug fix yang terasa pengguna, bukan credits atau detail internal build. `CHANGELOG.md` menampung riwayat lebih lengkap.
- Tidak perlu memasukkan command reproduksi/build kembali ke README; pengguna sengaja menghapusnya. Konteks teknis ini boleh berisi command.
- Kandidat pengembangan yang baru dibahas: pencocokan versi lagu lebih baik, pemilihan hasil lirik manual, impor LRC, cache permanen, dan pemilihan sumber media selain Spotify. Belum otomatis disetujui untuk diimplementasikan.
- 1.0 belum dianggap siap hanya karena fitur banyak. Perlu bukti stabilitas pause/seek/rapid switching, fullscreen/Alt+Tab, multi-monitor/DPI, persistence, dan instalasi/upgrade/uninstall.

## Sebelum melanjutkan pekerjaan

1. Baca permintaan terbaru dan instruksi repo yang berlaku; jangan menghidupkan kembali ide lama yang belum diminta.
2. Periksa status/diff Git, versi, dan file relevan. Jangan reset perubahan pengguna.
3. Kerjakan perubahan yang diminta, jalankan pemeriksaan yang sesuai, dan bedakan hasil tes source, paket, serta instalasi nyata.
4. Laporkan hasil, batas verifikasi, dan apakah build/commit/publish dilakukan. Jangan mengklaim tindakan remote dari ingatan percakapan saja.
