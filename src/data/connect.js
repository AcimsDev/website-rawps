// The public text file is the single source for RAWPS_SERVER_IP and host mappings.
export const connection = {
  file: "./public/RAWPS-hosts.txt",
  hostname: "RAWPS_HOSTNAME",
  port: "RAWPS_SERVER_PORT",
  iosProfile: "",
};

export async function loadHosts() {
  const res = await fetch(connection.file, { cache: "no-cache" });
  if (!res.ok) throw new Error("Hosts unavailable");
  const lines = (await res.text()).trim().split(/\r?\n/);
  const ip = lines[0].split(" ")[0];
  if (!/^(?:\d{1,3}\.){3}\d{1,3}$/.test(ip) || ip.split(".").some(n => +n > 255)
    || lines.length !== 4 || new Set(lines).size !== 4
    || lines.some(line => !line.startsWith(ip + " ") || !/^\S+ (www\.)?growtopia[12]\.com$/.test(line))) {
    throw new Error("Invalid hosts");
  }
  return lines.join("\n");
}

export function publicHostsURL() {
  const url = new URL(connection.file, document.baseURI);
  if (connection.hostname !== "RAWPS_HOSTNAME") {
    url.protocol = "https:";
    url.hostname = connection.hostname;
    url.port = "";
  }
  // Game ports do not belong in a hosts file or in its download URL.
  return url.protocol === "https:" && !/^(localhost|127\.|\[::1\])/.test(url.hostname) ? url.href : "";
}

const android = ["game", "Siapkan Growtopia", "Pasang Growtopia dari Google Play, lalu tutup game. Gunakan satu aplikasi VPN lokal saja.", "Google Play", "https://play.google.com/store/apps/details?id=com.rtsoft.growtopia"];
const play = ["play", "Masuk ke RAWPS", "Buka kembali Growtopia dan pilih Play Online. Gunakan akun khusus RAWPS. Jangan masukkan sandi akun Growtopia resmi."];
const path = String.raw`C:\Windows\System32\drivers\etc\hosts`;
export const methods = [
  {
    id: "windows", name: "Windows", device: "PC", type: "hosts",
    intro: "Atur file hosts di PC dengan Notepad. Kamu perlu akses administrator.",
    steps: [
      ["game", "Siapkan Growtopia", "Pasang Growtopia versi Windows. Tutup game sebelum mengubah konfigurasi.", "Unduh Growtopia", "https://www.growtopiagame.com/"],
      ["folder", "Buka file hosts", "Simpan salinan file asli. Klik kanan Notepad, lalu pilih Run as administrator. Tekan Ctrl + O, pilih All Files, lalu buka lokasi berikut.", null, null, path],
      ["edit", "Tempel empat baris RAWPS", "Salin konfigurasi hosts di bagian ini ke akhir file. Hapus entri server lama untuk domain yang sama. Simpan dengan Ctrl + S tanpa menambah ekstensi .txt."],
      play,
    ],
    help: "Jika perubahan tidak tersimpan, cek izin Notepad dan pastikan nama file tetap hosts. Periksa juga apakah ada entri ganda.",
    reset: "Tutup game, hapus hanya empat baris RAWPS dari hosts dan simpan. Buka kembali Growtopia.",
  },
  {
    id: "powertunnel", name: "PowerTunnel", device: "Android", type: "url",
    intro: "Gunakan plugin Hosts di PowerTunnel dengan alamat file RAWPS. Siapkan koneksi internet dan izin VPN lokal.",
    steps: [
      android,
      ["download", "Pasang PowerTunnel", "Buka halaman rilis pengembang. Pilih APK di bagian Assets dan periksa sumbernya sebelum memasang.", "Unduh PowerTunnel", "https://github.com/krlvm/PowerTunnel-Android/releases"],
      ["link", "Masukkan URL hosts", "Buka menu Plugins di PowerTunnel. Pilih Hosts, lalu Settings. Aktifkan plugin Hosts dan tempel URL RAWPS di Hosts Address. Kembali ke layar utama."],
      ["power", "Aktifkan koneksi", "Ketuk Connect. Setujui permintaan VPN lokal jika kamu memercayai aplikasinya. Tunggu hingga status terhubung."],
      play,
    ],
    help: "Pastikan kolom Hosts Address berisi URL lengkap, bukan IP saja. Cek konflik VPN atau DNS pribadi, lalu sambungkan ulang.",
    reset: "Tutup game, ketuk Disconnect di PowerTunnel, lalu buka kembali game.",
  },
  {
    id: "vhost", name: "VHost", device: "Android", type: "file",
    intro: "Impor file RAWPS ke Virtual Hosts. Kamu perlu akses ke folder unduhan dan izin VPN lokal.",
    steps: [
      android,
      ["download", "Pasang Virtual Hosts", "Buka rilis pengembang dan pilih APK Virtual Hosts. Unduh juga RAWPS-hosts.txt dari bagian konfigurasi.", "Unduh Virtual Hosts", "https://github.com/x-falcon/Virtual-Hosts/releases"],
      ["folder", "Pilih file RAWPS", "Buka Virtual Hosts. Ketuk Select Hosts File, lalu buka Downloads. Pilih RAWPS-hosts.txt yang baru diunduh."],
      ["power", "Nyalakan Virtual Hosts", "Aktifkan sakelar utama. Setujui permintaan VPN lokal jika kamu memercayai aplikasinya. Biarkan Virtual Hosts aktif selama bermain."],
      play,
    ],
    help: "Jika file tidak terlihat, periksa folder Downloads dan pilih ulang file teks. Pastikan PowerTunnel tidak aktif bersamaan.",
    reset: "Tutup game, matikan sakelar Virtual Hosts, lalu buka kembali game.",
  },
  {
    id: "ios", name: "iOS", device: "iPhone & iPad", type: "profile",
    intro: "Metode ini memerlukan Safari dan profil DNS resmi RAWPS. Ikuti langkah pemasangan setelah profil tersedia.",
    steps: [
      ["game", "Siapkan Growtopia", "Unduh Growtopia dari App Store, lalu tutup game. Buka panduan ini di Safari.", "App Store", "https://apps.apple.com/app/growtopia/id590495115"],
      ["download", "Unduh profil RAWPS", "Setelah profil dirilis, ketuk Unduh profil di Safari. Pilih Izinkan dan tunggu pemberitahuan Profil Diunduh."],
      ["shield", "Periksa dan pasang profil", "Buka Pengaturan. Pilih Umum, lalu VPN & Manajemen Perangkat. Periksa penerbit dan isi profil RAWPS. Jika sesuai, pilih Instal dan konfirmasi di perangkat. Jangan aktifkan kepercayaan penuh untuk sertifikat yang tidak dikenal."],
      ["link", "Pilih DNS RAWPS", "Di VPN & Manajemen Perangkat, buka DNS. Pilih konfigurasi RAWPS jika tersedia. Jika tidak muncul, hubungi tim RAWPS sebelum melanjutkan."],
      play,
    ],
    help: "Jika profil tidak muncul, buka tautan langsung di Safari. Jangan gunakan profil server lain. Perangkat yang dikelola sekolah atau kantor mungkin membatasi pemasangan.",
    reset: "Tutup game. Di VPN & Manajemen Perangkat, pilih DNS otomatis dan hapus hanya profil RAWPS jika sudah tidak digunakan.",
  },
];
