# Changelog

Perubahan SingAlong dicatat di file ini. Versi **0.x** menandai tahap pengembangan awal, dengan perilaku dan fitur yang masih dapat berubah.

## [Unreleased]

### Diubah

- File aplikasi dirapikan ke src/main, src/renderer, src/helpers, src/locales, dan assets; jalur development, preload, font/ikon, helper PowerShell, test, dan packaging disesuaikan.

### Diperbaiki

- Pergerakan Posisi bebas memakai loop drag khusus dengan target interval 8 ms (frekuensi nyata mengikuti timer OS), geometri dicache saat mulai drag, dan resize konten ditunda sampai dilepas. Pembaruan drag tidak lagi bergantung pada timer hover 32 ms.
- Watchdog topmost/focus recovery tidak mengurutkan ulang window di tengah drag.

## [0.4.1] - 2026-12-03

### Ditambahkan

- Penyimpanan otomatis di settings.json pada direktori data pengguna: mode/posisi free, anchor/padding, posisi jendela pengaturan, palette, opacity, ukuran, bahasa, click-through, hover fading, dan visibilitas controller.
- Shortcut move dengan ikon panah empat arah di sebelah kanan tombol controller overlay; hanya muncul ketika Posisi bebas aktif.
- Toolbar Done/Selesai terpisah di tengah bawah monitor terpilih, tetap diam saat panel dipindahkan.
- Lima pasangan warna Midnight, Lavender, Forest, Rose, dan Light dengan preview serta indikator pilihan.

### Diubah

- Settings disembunyikan sementara selama Move dan kembali setelah Done/Esc jika sebelumnya terbuka.
- Tombol Move berubah warna saat aktif; pemilih warna bebas diganti palette dengan opacity background/teks tetap terpisah.
- Pilihan monitor dan state moving/hidden tidak disimpan; startup memakai monitor utama, posisi dijaga tetap terjangkau, dan mode pindah selalu terkunci.
- Preferensi bahasa dari language.json versi sebelumnya dibaca sebagai migrasi ke settings.json.

### Diperbaiki

- Area drag tidak lagi tertutup settings dan tombol Done tidak lagi berada di panel lirik yang ikut berpindah.
- Hover fading dinonaktifkan sementara saat moving tanpa menimpa preferensi pengguna.
- Drag zone memakai warna solid sendiri serta garis terang/gelap agar tidak menyatu dengan palette panel.
- Posisi bebas tetap diingat saat beralih ke anchor dan kembali; pengaturan invalid di JSON diabaikan tanpa mengganti default dengan nilai yang tidak aman.

## [0.4.0] - 2026-12-03

### Ditambahkan

- Mode Posisi bebas melalui pengaturan dengan tombol Pindahkan, handle geser, dan Selesai/Esc untuk mengunci; anchor dan padding dinonaktifkan saat posisi bebas aktif.
- Nomor versi aplikasi pada overlay.
- Ikon nada saat intro atau jeda musik yang ditandai baris kosong dalam lirik tersinkronisasi.
- Dropdown monitor dengan fallback ke monitor utama ketika monitor dilepas.
- Ctrl+Alt+H dan menu tray untuk menyembunyikan/menampilkan overlay tanpa menghentikan playback.
- Slider dan input ukuran font 18–48 px serta lebar panel, tinggi otomatis, dan reset ukuran. Anchor mengikuti ukuran panel pada monitor terpilih.

## [0.3.1] - 2026-11-18

### Ditambahkan

- UI installer WPF custom dengan palet gelap/lavender yang mengikuti pengaturan SingAlong.
- Header tanpa frame Windows, tombol minimize/close, navigasi Back/Install, pilihan instalasi per pengguna atau seluruh komputer, dan input folder instalasi.
- Halaman progress, halaman selesai dengan tombol membuka SingAlong, serta dialog pembatalan custom.
- Kredit Created by Andiilul 2026 dan tautan GitHub @Andiilul pada installer dan pengaturan aplikasi.
- Pencegahan beberapa instance wizard berjalan bersamaan.

### Diubah

- NSIS menjadi engine instalasi silent yang dibungkus UI WPF. Payload aplikasi disertakan satu kali dalam installer akhir.
- Teks dan ikon wizard dirender langsung dengan deklarasi DPI per monitor, menggantikan sidebar bitmap dan kontrol wizard standar.
- Build menghasilkan engine di subfolder engine dan installer distributable di folder versi utama. Nama final installer baru tersedia setelah kompilasi dan pemeriksaan payload berhasil.
- Tombol keluar dipindahkan dari pengaturan ke overlay dengan ikon power.
- Konfirmasi keluar memakai dialog custom berpalet SingAlong dan mengikuti pilihan bahasa. No membatalkan, sedangkan Yes menghentikan seluruh aplikasi.

### Diperbaiki

- Menghapus implementasi tema NSIS lama yang memicu warning 6020 karena fungsi uninstaller masuk ke tahap kompilasi installer biasa.
- Menghindari file sementara hasil kompilasi wizard tampil sebagai installer final saat build belum selesai.

### Verifikasi

- Kompilasi UI WPF, navigasi halaman, pilihan scope, dan render preview telah diperiksa terpisah dari build aplikasi.
- Instalasi end-to-end melalui wrapper WPF dan NSIS masih perlu diuji setelah build installer lengkap.
- Uninstaller tetap memakai antarmuka standar NSIS.

## [0.3.0] - 2026-11-18

### Ditambahkan

- Pengaturan Position dengan anchor horizontal Left/Middle/Right dan vertikal Top/Middle/Bottom.
- Slider dan input angka padding per sumbu yang tersinkron dan langsung diterapkan.

### Diubah

- Padding nonaktif pada sumbu dengan anchor Middle. Kedua kontrol padding tersembunyi saat kedua sumbu Middle.
- Shortcut Ctrl + Alt + L dan mode drag dihapus.

### Dihapus

- Opsi background blur beserta integrasi Acrylic dan pembatasan region jendela.

### Diperbaiki

- Anchor mengacu ke batas layar penuh dan panel yang terlihat, sehingga padding nol menempel ke tepi layar. Padding angka diterapkan langsung saat diketik.
- Pemindahan overlay di Windows memakai SetWindowPos dengan SWP_NOSIZE untuk menghindari pertambahan ukuran saat drag berulang.
- Ukuran overlay dikunci dan penyesuaian ukuran otomatis dihapus agar proses drag tidak memperbesar jendela.
- Ikon sync, hide controller, dan menu menggunakan SVG dari React Icons dengan ukuran dan posisi tengah yang seragam.
- Jendela pengaturan diprioritaskan di atas overlay saat dibuka.

## [0.2.2] - 2026-11-18

### Diperbaiki

- Ikon SingAlong ditanamkan ke executable, installer, uninstaller, dan shortcut Windows melalui resource ikon multiukuran.

## [0.2.1] - 2026-11-18

### Diperbaiki

- Background jendela overlay dibuat transparan secara eksplisit dan tinggi jendela mengikuti isi agar tidak meninggalkan area kosong di bawah panel.
- Efek Acrylic hanya diubah saat opsi blur berubah, dengan pemulihan background transparan saat dimatikan.

## [0.2.0] - 2026-11-18

Localization English dan Indonesia.

### Ditambahkan

- Pilihan bahasa English dan Indonesia untuk overlay, pengaturan, tray, dan dialog keluar. Pilihan bahasa disimpan antar sesi.
- Paket bahasa runtime Electron untuk build berikutnya dibatasi ke English dan Indonesia.
- Build installer Windows melalui `npm run build:installer`, versi dari `build/config.json`, output per versi, dan pencegahan build duplikat.
- Opsi Background blur melalui efek Acrylic pada Windows 11 build 22621 atau lebih baru.
- Tombol di samping re-sync untuk menyembunyikan dan menampilkan kembali kontrol playback.
- Tombol sinkronisasi ulang di kiri atas overlay untuk memulai ulang pembaca Spotify, jam playback, dan pencarian lirik.

### Diperbaiki

- Pemeriksaan ulang metadata dan timeline Windows untuk membuang snapshot yang melintasi pergantian lagu.
- Penundaan pencarian lirik saat skip cepat serta validasi generasi permintaan sebelum hasil ditampilkan.
- Pergantian durasi lagu ikut mereset lirik dan kandidat dengan perbedaan durasi lebih dari tiga detik diabaikan.

## [0.1.0] - 2026-11-18

Rilis pengembangan awal yang merangkum implementasi pertama SingAlong.

### Ditambahkan

- Overlay Electron transparan dengan lirik aktif dan baris berikutnya.
- Deteksi lagu Spotify Desktop melalui sesi media Windows.
- Pencarian lirik bertimestamp melalui LRCLIB.
- Jam playback lokal untuk pause, resume, seek maju dan mundur, serta pergantian lagu.
- Slider timestamp dan tombol previous, play/pause, serta next.
- Mode geser dengan hotkey Ctrl + Alt + L dan pembatasan posisi ke area layar.
- Efek redup saat hover menggunakan posisi kursor Windows.
- Mode Game otomatis dengan notifikasi singkat ketika jendela fullscreen mendapat fokus.
- Pengaturan terpisah untuk warna dan opacity background serta teks.
- Toolbar pengaturan custom dengan tombol sembunyikan dan close.
- Ikon system tray, pemulihan posisi overlay, dan menu keluar.
- Konfirmasi keluar melalui tombol close pengaturan dan taskbar.
- Font lirik lokal serta animasi pergantian baris selama 200 ms.
- README dan pemeriksaan sintaks melalui npm.

### Disempurnakan

- Pemulihan always-on-top dan render overlay setelah perpindahan fokus fullscreen.
- Jendela pengaturan benar-benar ditutup melalui tombol sembunyikan, sementara indikator aplikasi tetap tersedia di taskbar.
- Pembatalan permintaan lirik lama saat lagu berganti dan penghentian helper saat aplikasi keluar.
- Pesan “No Lyrics Available for this song” ketika lirik sinkron tidak tersedia.

### Masih perlu pengujian

- Sinkronisasi langsung saat pause, resume, dan seek pada berbagai lagu.
- Kontrol playback Spotify melalui overlay.
- Visibilitas overlay selama Alt+Tab pada berbagai game fullscreen.
