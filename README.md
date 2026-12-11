# RAW Private Server — Website Redesign

Website resmi **RAW Private Server** yang menggabungkan karakteristik UI **Quest (`quest.growtopia.id`)** dan **Shop (`shop.growtopia.id`)** dengan konten asli **RAW Private**, aset grafis dari `public/assets/`, serta sistem Shop dengan **Keranjang** dan **QRIS Checkout**.

## Fitur Utama

- **Home:** Hero floating island, 5 tab sistem in-house (*Black Card Bank*, *Daily Rewards*, *Rental Station*, *Recipe Book*, *Quests*), preview Shop, dan panduan koneksi.
- **Quests:** Sidebar *Daily Rewards* (7-Day Streak) + *Quest Journal* dengan tab `Available`, `Weekly`, `Story`, dan `In-House Systems`.
- **Shop + Keranjang + QRIS:**
  - Featured **Growpass** (`Rp 129.999`) + 5 kategori katalog (**Gems Pack**, **Title**, **Role**, **Immortal Item**, **Item Buff**) dengan total **33 item** (tanpa spesifikasi buff item).
  - Tombol **BUY** langsung membuka modal pembayaran **QRIS** (`public/assets/shop/QRIS.jpg`), disertai tombol **+ Keranjang** tepat di bawahnya.
  - **List Keranjang** tersedia baik secara inline di halaman Shop maupun melalui tombol **Keranjang** di header (qty stepper `−`/`+`, hapus, total IDR, dan checkout **Bayar via QRIS**).
  - Konfirmasi pesanan diarahkan ke Discord resmi: `https://discord.gg/rawps`.
- **How to Join & Community:** Panduan hosts (`159.195.91.17`) untuk Windows, macOS, dan Android, daftar Founder & Staff, serta House Rules.

## Menjalankan Secara Lokal

```bash
python -m http.server 4173 --bind 127.0.0.1
```

Lalu buka `http://127.0.0.1:4173/` di browser.
