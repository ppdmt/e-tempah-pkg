# e-Tempah PKG: aplikasi (PWA)

Rangka aplikasi bagi **e-Tempah PKG**, Sistem Tempahan Fasiliti Pusat Kegiatan Guru (PKG), Unit Sumber Teknologi Pendidikan (USTP), PPD Melaka Tengah.

Laman ini membolehkan e-Tempah PKG dipasang pada telefon Android, iPhone, iPad dan komputer dengan ikon sendiri. Sistem sebenar berjalan di Google Apps Script. Laman ini hanya membukanya dalam tetingkap aplikasi. Tiada data tempahan disimpan dalam repositori ini.

## Pautan aplikasi

https://ppdmt.github.io/e-tempah-pkg/

## Tetapan (pentadbir)

> Laman ini memerlukan Code.gs yang mempunyai fungsi `doPost`. Selepas mengemas kini Code.gs, buat **Deploy > Manage deployments > Edit > Version: New version > Deploy** supaya pautan `/exec` kekal sama.

1. Buka fail [`tetapan.js`](tetapan.js), klik ikon pensel (Edit).
2. Gantikan `https://script.google.com/macros/s/GANTI_DENGAN_ID_DEPLOYMENT/exec` dengan pautan Web App sebenar (Apps Script > Deploy > Manage deployments > Web app URL).
3. Klik **Commit changes**. Laman dikemas kini dalam 1 hingga 2 minit.
4. Dalam tab `TETAPAN` Google Sheet sistem, isi `Pautan_Aplikasi` dengan `https://ppdmt.github.io/e-tempah-pkg/`.

## Cara memasang

| Peranti | Langkah |
|---|---|
| Android (Chrome) | Buka pautan aplikasi, tekan **Pasang** pada sepanduk, atau menu ⋮ > *Pasang aplikasi* |
| iPhone / iPad (Safari) | Buka pautan dalam Safari, ketik **Kongsi**, kemudian **Tambah ke Skrin Utama** |
| Komputer (Chrome / Edge) | Klik ikon pasang di hujung kanan bar alamat |

## Kandungan

| Fail | Fungsi |
|---|---|
| `index.html` | Skrin pembuka, cadangan pasang dan mesej luar talian |
| `app.html` | Antara muka sistem. Berhubung dengan Apps Script melalui `doPost` tanpa kuki akaun Google, jadi berfungsi dengan apa-apa akaun yang sedang log masuk. Dijana oleh `node sumber/bina.js` |
| `tetapan.js` | Pautan Web App Apps Script (satu-satunya fail yang perlu diubah) |
| `manifest.webmanifest` | Nama, warna, ikon dan pintasan aplikasi |
| `sw.js` | Service worker. Naikkan `VERSI` jika ikon ditukar |
| `ikon/` | Ikon aplikasi dan fail induk `ikon-master.svg` |

Hak cipta © Unit Sumber Teknologi Pendidikan (USTP), Pejabat Pendidikan Daerah Melaka Tengah.
