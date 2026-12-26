---
name: kinetik-ucapan-3d
description: Membuat video ucapan atau kutipan landscape dengan kamera 3D yang terbang menelusuri kalimat, memakai Remotion. Dipakai untuk teks karangan pengguna sendiri, teks berlisensi, atau domain publik.
---

# Kinetik Ucapan 3D

Turunan gaya lyric Kinetik Forge © 2026 Farel Alfareza. Sertakan `template/LICENSE.md` saat dibagikan.

## Alur
1. Minta teks milik pengguna, musik yang boleh dipakai, judul, dan nama. Jangan menyalin lirik lagu berhak cipta.
2. Salin `template/` ke folder kerja, lalu `npm install`.
3. Taruh musik di `public/`. Isi `src/config.ts`: `title`, `artist`, `music`, `songLength`, `end`, `textStart`, `textEnd`.
4. Isi `src/teks.json` (satu string per kalimat, maksimal 8 kata; `*kata*` menjadi sorotan). Sediakan minimal 3 detik per kalimat.
5. Cek: `npx remotion still src/index.tsx Lyric169 cek.png --frame=300`.
6. Render: `npx remotion render src/index.tsx Lyric169 out.mp4`.

Bila render berhenti karena batas waktu, render per bagian dengan `--frames=a-b --muted`, render audio ke `.wav`, lalu gabungkan dengan ffmpeg.
Bila unduhan browser gagal, tambahkan `--browser-executable=<path chrome-headless-shell>`.
