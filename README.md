# Portfolio Website – Brama

Boilerplate website portfolio personal yang ringan dan responsif.  
Stack: **HTML5 · CSS3 · Vanilla JS** — tanpa framework eksternal.

## Struktur Folder

```
portfolio-website/
├── index.html          ← Entry point utama
├── css/
│   └── style.css       ← Semua styling (CSS Variables, layout, animasi)
├── js/
│   └── main.js         ← Semua logika JS (modul-modular, zero dependency)
└── assets/
    ├── projects/       ← Taruh thumbnail PNG proyek di sini (< 150KB/file)
    │   ├── project1.png
    │   └── project2.png
    └── icons/          ← Ikon pendukung (SVG disarankan)
```

## Cara Memulai

1. **Clone / download** repo ini.
2. Buka `index.html` langsung di browser — tidak perlu build step atau server khusus.
3. Untuk development yang lebih nyaman, gunakan Live Server (VS Code extension).

## Yang Perlu Dikustomisasi

### `index.html`
- [ ] Ganti semua teks `Brama` dengan nama Anda.
- [ ] Update nomor WhatsApp di atribut `href` tombol WhatsApp (`wa.me/628XXXXXXXXXX`).
- [ ] Update URL LinkedIn dan GitHub.
- [ ] Isi data proyek nyata di `#projects-grid` (duplikasi card yang sudah ada).
- [ ] Isi data sertifikasi di `#credentials-list`.

### `js/main.js`
- [ ] Edit array `phrases` di `TypingAnimation` dengan tagline Anda sendiri.

### `assets/projects/`
- [ ] Tambahkan file PNG thumbnail proyek (optimal: **< 150KB**, rasio **16:9**).
- [ ] Sesuaikan atribut `src` dan `alt` pada tag `<img>` di setiap project card.

## Fitur

| Fitur | Keterangan |
|---|---|
| Dark / Light Mode | Toggle tema, preferensi disimpan di localStorage |
| Typing Animation | Rotasi teks tagline otomatis di hero |
| Scroll Reveal | Elemen muncul bertahap saat di-scroll |
| Project Filter | Filter kategori proyek tanpa reload |
| Accordion Sertifikasi | Accordion aksesibel (ARIA) untuk detail sertifikat |
| Form Validation | Validasi sisi klien sebelum submit |
| WhatsApp Dynamic Link | Teks pesan WA diisi otomatis dari field nama |
| Responsive | Mobile-first, breakpoint 768px & 480px |

## Panduan Optimasi PNG

Gunakan salah satu tool berikut sebelum menaruh gambar di `assets/projects/`:
- **Squoosh** (https://squoosh.app) — browser-based, gratis
- **TinyPNG** (https://tinypng.com) — drag & drop
- **ImageMagick** (CLI): `convert input.png -quality 85 -strip output.png`

Target: **< 150KB per file**, resolusi cukup **800×450px** untuk rasio 16:9.

## Menambahkan Proyek Baru

Salin blok `<article class="project-card">` di `index.html`, lalu:
1. Ganti `data-category` dengan `web`, `devops`, atau `tools`.
2. Ganti `src` gambar dengan nama file PNG yang sudah ditaruh di `assets/projects/`.
3. Isi judul, deskripsi, tag, dan link GitHub/Demo.

## Deployment

Website ini **static** — bisa di-deploy ke mana saja:
- **GitHub Pages**: push ke repo, aktifkan Pages dari branch `main`.
- **Netlify / Vercel**: drag & drop folder, atau connect ke repo.
- **Shared Hosting**: upload via FTP.
