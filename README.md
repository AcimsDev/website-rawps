# RAW Private Server — Website Redesign

Website resmi **RAW Private Server** yang menggabungkan karakteristik UI **Quest (`quest.growtopia.id`)** dan **Shop (`shop.growtopia.id`)** dengan 100% konten, identitas, dan data asli dari **RAW Private (`rawprivate.vercel.app`)** serta aset PNG dari `asset-web.zip` di `public/assets/`.

## Arsitektur & Struktur File

- `index.html` — Entry point HTML5 & Google Fonts (`Nunito`, `Luckiest Guy`, `Inter`, `IBM Plex Mono`).
- `public/assets/` — 52 aset PNG asli dari `asset-web.zip` (resolusi & transparansi 32-bit terjaga).
- `src/styles/`
  - `tokens.css` — Palet warna sky/window Quest UI, kartu neo-brutalist `#03AFEF` Shop UI, tombol `.cosmic-button` & `.gbtn`, serta skala tipografi.
  - `base.css` — Reset, background langit bergradasi, awan & balon melayang, heading `Luckiest Guy`, dan animasi.
  - `components.css` — Sticky masthead, grass-and-dirt navigation bar, `.window`, `.gbar`, `.slot`, `.store-card`, `.store-modal`, `.notices` toast, parallax hills footer, dan mobile bottom `.hotbar`.
  - `pages.css` — Layout Hero, 5 Feature Tabs, 2-column Quest Journal (`.chest` + `.qrow`), Shop subgrid & filter bar, Hosts guide, dan Staff/Rules grid.
- `src/data/rawData.js` — Konten terverifikasi RAW Private (server IP `159.195.91.17`, 5 fitur in-house, 3 trek quest & 7-day Daily Rewards, 16 Limited Items, panduan koneksi 4 OS, 1 Founder + 8 Staff, 5 House Rules, dan link Discord).
- `src/router.js` — Client-side hash router (`#/`, `#/quests`, `#/shop`, `#/join`, `#/community`).
- `src/state.js` — State reaktif & notifikasi toast.
- `src/components/` — `Navbar.js`, `Footer.js`, `ShopCard.js`, `HostsGuide.js`, `ItemModal.js`, `Toast.js`.
- `src/pages/` — `HomePage.js`, `QuestPage.js`, `ShopPage.js`, `JoinPage.js`, `CommunityPage.js`.
- `src/main.js` — Bootstrap aplikasi, event delegation, dan polling `/api/status`.

## Menjalankan Secara Lokal

Karena aplikasi dibangun menggunakan **Vanilla ES Modules + CSS3** tanpa ketergantungan build tool, jalankan langsung dengan Python:

```bash
python -m http.server 4173 --bind 127.0.0.1
```

Lalu buka `http://127.0.0.1:4173/` di browser.
