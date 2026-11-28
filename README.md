# nihongo lab.

Situs materi bahasa Jepang gratis untuk penutur bahasa Indonesia. Dibangun dengan [Astro](https://astro.build), menghasilkan berkas statis di `dist/`.

## Perintah

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # hasilnya di dist/
npm run preview   # melihat hasil build
```

Node.js yang dipakai: **22.23.4** atau lebih baru (lihat `.node-version`).

## Cloudflare Pages

| Pengaturan | Nilai |
| --- | --- |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node.js | `22.23.4` atau lebih baru. Set variabel `NODE_VERSION` ke `22.23.4` kalau versi bawaan proyek lebih rendah. |

Tidak ada variabel yang wajib. Kalau domain produksi sudah ada, set `SITE` saat build (misalnya `SITE=https://nihongo-lab.pages.dev`) supaya tautan kanonik dan `og:url` memakai URL absolut. Tanpa `SITE`, tag Open Graph tetap ada (judul, deskripsi, tipe, locale) dan URL kanonik tidak ditulis.

## Menambah materi

Buat berkas Markdown di `src/content/materi/`. Nama berkas menjadi alamatnya: `sapaan.md` tampil di `/materi/sapaan/`.

```yaml
title: "Judul tulisan"
description: "Satu atau dua kalimat untuk daftar materi dan meta description."
pubDate: 2026-11-28
topik: huruf # huruf | kosakata | tata-bahasa | jlpt | kerja
contoh: false
```

Tiga tulisan yang ada sekarang contoh. Frontmatter-nya `contoh: true` plus `catatan`, dan halamannya menampilkan label **Contoh konten**. Ganti berkas itu, atau tambah berkas baru dengan `contoh: false`, kalau materinya sudah yang asli.

`contoh: true` tanpa `catatan` gagal saat build.

## Font

Inter (Latin) dan Noto Sans JP dimuat dari Google Fonts. Warna: latar `#F4F1EA`, teks `#202020`, aksen `#A32D32`.
