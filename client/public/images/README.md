# Letak Foto

Letakkan foto-foto Anda di folder-folder berikut:

## /hero/
Foto background hero banner (halaman utama).
- **hero-bg.jpg** — Foto landscape laut/pemandangan untuk background hero (ukuran besar, minimal 1920x1080)

## /slides/
Foto-foto untuk slideshow episode "Selamat Ulang Tahun".
- **slide-1.jpg** — Lilin doa & syukur ulang tahun
- **slide-2.jpg** — Cinta keluarga
- **slide-3.jpg** — Meja masa kecil
- **slide-4.jpg** — Perjalanan pengorbanan
- **slide-5.jpg** — Harapan baru

## /kenangan/
Foto-foto kenangan sepanjang masa.
- **kenangan-01.jpg** — Ayah & Sepeda Ontel (1975)
- **kenangan-02.jpg** — Pernikahan Ayah & Ibu (1988)
- **kenangan-03.jpg** — Prestasi Kerja (1998)
- **kenangan-04.jpg** — Piknik Bromo (2010)
- **kenangan-05.jpg** — Canda Tawa Cucu (2023)
- **kenangan-06.jpg** — Idul Fitri Lengkap (2025)

## /thumbnail/
Foto thumbnail untuk kartu episode.
- **thumbnail-1.jpg** — Foto thumbnail episode ulang tahun

## Tips
- Format: JPG atau PNG
- Ukuran optimal: 800x600 untuk kenangan, 1920x1080 untuk hero/slides
- Setelah menaruh foto, edit file `server/src/birthday/birthday.service.ts` untuk mengganti URL Unsplash dengan path lokal seperti `/images/hero/hero-bg.jpg`
