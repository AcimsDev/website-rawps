# RAWPS — Pratinjau frontend

Mulai dari [panduan pengembang](AGENTS.md) untuk peta kode, alur Shop dan admin, penyimpanan lokal, serta pemeriksaan sebelum rilis.

Panduan How to Play dan podium ada di beranda. Tautan `#/join` dan `#/leaderboard` langsung menuju bagian terkait. Ubah pemetaan IP hanya di `public/RAWPS-hosts.txt`. Pengaturan hostname publik, port game dan URL profil iOS ada di `src/data/connect.js`. PowerTunnel memakai URL HTTPS file tersebut saat situs dipublikasikan. Periksa bahwa URL menyajikan empat baris teks tanpa login atau redirect. Jangan gunakan URL preview privat.

Jumlah pemain adalah demo. Keranjang lokal tetap tersedia. Pembayaran dinonaktifkan.

Rute demo pemain tersedia di `#/player`. Pratinjau `#/owner` hanya muncul di localhost dan tidak memiliki izin atau operasi backend. Seluruh angka contoh berasal dari `src/data/demo.js` dan `src/services.js`. Kategori tanpa produk tidak mengubah SKU lama.

## Menjalankan Secara Lokal

```bash
python -m http.server 4173 --bind 127.0.0.1
```

Lalu buka `http://127.0.0.1:4173/` di browser.

## Pemeriksaan frontend

Jalankan `node --test phase2.test.mjs` dari direktori ini dengan Node.js 22.18+ atau versi yang mendukung modul ES secara otomatis. Tes menggunakan data demo lokal.
