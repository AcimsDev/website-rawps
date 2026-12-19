# RAWPS — Panduan untuk pengembang

**Status proyek** — Frontend statis dengan HTML, CSS, dan JavaScript ES modules. Belum ada autentikasi GrowID, database bersama, pembayaran, atau pengiriman item ke game. Profil, saldo, leaderboard, dan transaksi awal memakai data contoh. Pertahankan label demo selama integrasi belum tersedia.

## Mulai dari sini

Jalankan dari direktori yang berisi `index.html`. Tidak ada langkah build atau instalasi npm.

```sh
python -m http.server 4173 --bind 127.0.0.1
```

Buka [Home](http://127.0.0.1:4173/#/), [Shop](http://127.0.0.1:4173/#/shop), [Player](http://127.0.0.1:4173/#/player), atau [Admin](http://127.0.0.1:4173/#/owner). Gunakan HTTP agar modul dan file hosts bisa dimuat. Pakai alamat dan port yang konsisten. Browser memisahkan penyimpanan `localhost` dan `127.0.0.1`.

Di terminal kedua, jalankan tes dengan Node.js 22.18+.

```sh
node --test phase2.test.mjs
git diff --check
```

## Peta kode

| Kebutuhan | File utama |
| --- | --- |
| Rute hash, posisi scroll, event, render | [router.js](src/router.js), [main.js](src/main.js) |
| State, isi keranjang, batas stok dan jumlah per GrowID | [state.js](src/state.js) |
| Akses data, katalog, kategori, transaksi | [services.js](src/services.js), [rawData.js](src/data/rawData.js), [demo.js](src/data/demo.js) |
| Home, animasi black hole, asteroid, shader WebGL | [HomePage.js](src/pages/HomePage.js), [Intro.js](src/components/Intro.js), [Infall.js](src/components/Infall.js), [Lens.js](src/components/Lens.js) |
| Navbar, ikon, harga RawBux dan riwayat pemain | [Navbar.js](src/components/Navbar.js), [Icon.js](src/components/Icon.js), [PlayerAccount.js](src/components/PlayerAccount.js) |
| Shop, detail produk, keranjang, animasi item | [ShopPage.js](src/pages/ShopPage.js), [ShopCard.js](src/components/ShopCard.js), [ItemModal.js](src/components/ItemModal.js), [CartList.js](src/components/CartList.js), [CartFlight.js](src/components/CartFlight.js) |
| Player, admin, editor produk, hitung mundur | [Dashboard.js](src/pages/Dashboard.js), [ProductEditor.js](src/components/ProductEditor.js), [Countdown.js](src/components/Countdown.js) |
| Tema dan tata letak | [index.html](index.html) menentukan urutan CSS. Cek [glass.css](src/styles/glass.css) dan [store.css](src/styles/store.css) untuk aturan terakhir. |

## Perilaku yang perlu dijaga

- **Home** — Saat pertama membuka Home di tab baru, scroll membawa kamera dari black hole ke banner fullscreen, lalu mengecilkannya jadi kartu. Kembali lewat navbar langsung ke banner. Scroll ke atas tetap bisa menampilkan black hole. Pertahankan dukungan pengurangan gerak dan tampilan cadangan tanpa WebGL.
- **Navigasi** — Home, Shop, Quests, Community, dan Player terlihat langsung di HP. Podium dan How to Play tetap di Home. `#/leaderboard` dan `#/join` menuju bagian tersebut.
- **Shop** — Dua kolom di HP. Gunakan `rawbux(amount)` untuk menampilkan ikon [rawbux.png](public/assets/rawbux.png) dan angka. Simpan harga sebagai bilangan bulat. Beli langsung membuat simulasi di Player → Transaksi tanpa mengubah saldo atau keranjang. Animasi menuju keranjang hanya berjalan jika penambahan berhasil.
- **Admin** — Buka Produk untuk tambah, edit, atau hapus dengan konfirmasi. Gambar disesuaikan proporsional hingga 512 piksel pada sisi terpanjang. Pertahankan gambar lama jika tidak diganti. Stok kosong berarti tanpa batas, angka nol berarti habis. Waktu akhir mengikuti waktu lokal perangkat. Produk kedaluwarsa keluar dari Shop dan keranjang, tetapi tetap bisa diedit.
- **Kategori tetap** — Role, Role Quest, Title, Immortal Item, Costum Item, Obral Murah. Ejaan `Costum Item` mengikuti nilai yang tersimpan. Produk bawaan di luar daftar dipetakan ke kategori ini.

## Penyimpanan dan integrasi

| Lokasi | Isi |
| --- | --- |
| `localStorage.rawps_shop_cart_v1` | ID produk dan jumlah. Periksa kembali batas dengan `reconcileCart()` setelah perubahan katalog. |
| `localStorage["rawps.products.v1"]` | Tambahan, perubahan, dan penanda hapus produk bawaan di browser lokal. Pertahankan ID agar referensi keranjang tetap valid. |
| `sessionStorage["rawps.intro.seen"]` | Penanda pembukaan intro per sesi tab. |
| `state.purchasePreviews` | Simulasi pembelian dalam memori. Hilang saat halaman dimuat ulang. |

Admin hanya muncul di loopback. Saat menambah backend, verifikasi identitas, hak admin, harga, stok, masa berlaku, dan saldo di server. Simpan kredensial di server. Pisahkan data asli dari simulasi dan gunakan ID transaksi yang mencegah pemotongan saldo atau pengiriman ganda saat permintaan diulang.

Konfigurasi koneksi ada di [connect.js](src/data/connect.js). Pemetaan IP hanya di [RAWPS-hosts.txt](public/RAWPS-hosts.txt). Hostname dan port masih placeholder, URL profil iOS masih kosong. PowerTunnel memerlukan URL HTTPS publik yang menyajikan empat baris hosts. Uji Windows, PowerTunnel, VHost, dan iOS secara terpisah.

## Verifikasi sebelum rilis

1. Jalankan tes di atas. Tambahkan kasus regresi di [phase2.test.mjs](phase2.test.mjs) bila mengubah perilaku.
2. Cek desktop dan layar 320–390 piksel. Pastikan navbar, harga panjang, popup, dan tombol tutup tidak terpotong. Coba navigasi balik ke Home dan scroll ke atas.
3. Gunakan profil browser uji untuk perubahan katalog. Coba produk terbatas, refresh, edit stok, lalu hapus. Cek subtotal dan total keranjang setelah tiap perubahan.
4. [vercel.json](vercel.json) menyajikan root proyek dan mengatur cache aset. Gunakan nama file baru bila gambar pengganti harus segera terlihat. Tes lokal belum mengukur kapasitas pemain bersamaan.
