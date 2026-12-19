import { rawbux, transactionHistory } from "../components/PlayerAccount.js";
import { productList, productEditor } from "../components/ProductEditor.js";
import { bi } from "../components/Icon.js";
import { services, metrics, categories } from "../services.js";
import { formatRB, SERVER_INFO } from "../data/rawData.js";
import { esc } from "../utils/html.js";

function table(headers, rows) {
  if (!rows?.length) return '<p role="status">Belum ada data.</p>';
  return `<div class="records" tabindex="0"><table><thead><tr>${headers.map(h=>`<th scope="col">${esc(h)}</th>`).join("")}</tr></thead>
    <tbody>${rows.map(row=>`<tr>${row.map(v=>`<td>${esc(v)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
}

export function renderRanking(index=0) {
  const rows = services.leaderboard(index);
  const portraits = ["profile1", "profile2", "profil3"];
  const units = ["WL","Gems","Points"];
  return `<section class="rankings" tabindex="-1" id="leaderboard" aria-label="Leaderboard">
    <small>TOP 10 · DEMO</small><h2>Player Leaderboard</h2>
    <div class="switches">${metrics.map((label,i)=>`<button data-rank="${i}" aria-pressed="${i===index}">${label}</button>`).join("")}</div>
    <div class="podium">${rows.slice(0,3).map(([rank,name,score])=>`
      <div class="winner place-${rank}">
        <img loading="lazy" src="./public/assets/${portraits[rank-1]}.png" alt="">
        <div><b>#${rank}</b><strong>${esc(name)}</strong><span>${number(score)} ${units[index]}</span></div>
      </div>`).join("")}</div>
    ${table(["Rank","GrowID",["World Lock","Gems","Growpass Points"][index]],rows.slice(3).map(([rank,name,value])=>["#"+rank,name,value.toLocaleString("id-ID")]))}
  </section>`;
}

const playerSections = ["Profil","Dompet","Transaksi"];
const ownerSections = ["Ringkasan","Produk","Kategori","Stok","Pemain","Dompet","Penyesuaian","Transaksi","Pengiriman","Refund","Audit"];
const number = value => value.toLocaleString("id-ID");

function content(section, player = false, previews) {
  const profile = services.profile();
  const wallet = services.wallet();
  const orders = services.orders();
  const items = services.catalog();
  const owner = services.owner();
  const purchases = table(["Referensi","Tanggal","Produk","Total","Pembayaran","Pengiriman"],
    orders.map(([ref,date,item,price,status])=>[ref,date,item,formatRB(price),"Lunas",status]));
  const transactions = table(["Referensi","Tanggal","Keterangan","Perubahan RB"],
    wallet.ledger.map(([ref,date,title,amount])=>[ref,date,title,number(amount)]));
  switch(section) {
    case "Profil": return table(["GrowID","Bergabung","Status"],[[profile.growID,profile.joined,profile.account]])+
      '<p>Login GrowID · Coming Soon</p>';
    case "Dompet": return `<h3>${rawbux(wallet.balance)}</h3><p>1 RB = Rp1. Top-up manual melalui Owner. RB hanya untuk belanja.</p>${transactions}`;
    case "Transaksi": return player ? transactionHistory(previews)+`<p>Untuk refund, sertakan referensi pesanan dan bukti pembelian di <a href="${SERVER_INFO.discordUrl}">${bi("discord")} tiket Discord</a>.</p>` : transactions+purchases;
    case "Pengiriman": return table(["Referensi","Produk","Status","Catatan"],services.delivery());
    case "Ringkasan": return table(["Metrik","Total"],[
      ["Pengguna",1],["Pesanan",orders.length],["Terkirim",orders.filter(o=>o[4]==="DELIVERED").length],
      ["Menunggu",orders.filter(o=>o[4]==="PENDING").length],["Sirkulasi",formatRB(wallet.balance)]])+"<h3>Transaksi terbaru</h3>"+transactions;
    case "Produk": return productList();
    case "Kategori": return table(["Kategori","Produk"],categories.map(c=>[c,services.catalog("",c).length]));
    case "Stok": return table(["Produk","Sisa","Batas per GrowID"],items.map(p=>[p.name,p.stock??"Tanpa batas",p.limit]));
    case "Pemain": return table(["GrowID","Saldo","Pesanan"],[[profile.growID,formatRB(wallet.balance),orders.length]])+purchases;
    case "Penyesuaian": return `<fieldset disabled><legend>Kredit / debit · Coming Soon</legend>
      <label>GrowID<input value="${esc(profile.growID)}"></label><label>Jenis<select><option>Kredit</option><option>Debit</option></select></label>
      <label>Jumlah RB<input type="number" min="1"></label><label>Alasan<input required></label><button>Simpan</button></fieldset>`;
    case "Refund": return table(["Referensi","GrowID","Keputusan","Alasan"],owner.refunds);
    case "Audit": return table(["Tanggal","Pelaku","Referensi","Aktivitas"],owner.audit);
  }
}

export function renderDashboard(state) {
  const owner = state.route === "/owner";
  if (owner && !services.owner()) return "<p>Akses tidak tersedia.</p>";
  const sections = owner ? ownerSections : playerSections;
  const section = sections.includes(state.panel) || (owner && ["Tambah produk","Edit produk"].includes(state.panel)) ? state.panel : sections[0];
  if (owner) {
    const editing = section==="Tambah produk" || section==="Edit produk";
    const items = services.catalog();
    const stats = [["Produk tayang",items.length],["Kategori",categories.length],["Stok habis",items.filter(p=>p.stock===0).length],["Penawaran terbatas",items.filter(p=>p.endsAt).length]];
    return `<div class="container-quest dashboard admin">
      <header class="admin-top"><div><small>RAWPS · DEMO LOKAL</small><h1>Panel admin</h1></div>
      ${editing?"":'<button class="store-primary" data-panel="Tambah produk">+ Tambah produk</button>'}</header>
      <p>Perubahan katalog tersimpan di browser ini. Data transaksi dan pemain adalah contoh.</p>
      <div class="admin-shell">
        <nav class="switches admin-menu" aria-label="Panel admin">${sections.map(s=>`<button data-panel="${s}" aria-pressed="${s===(editing?"Produk":section)}">${s}</button>`).join("")}</nav>
        <div class="admin-content">
          <select aria-label="Bagian admin" id="admin-section">${sections.map(s=>`<option ${section===s?"selected":""}>${s}</option>`).join("")}</select>
          <h2>${section}</h2>
          ${section==="Ringkasan"?`<div class="admin-stats">${stats.map(([label,n])=>`<div class="frost"><small>${label}</small><strong>${n}</strong></div>`).join("")}</div>`:""}
          ${editing?productEditor(section==="Edit produk"?state.editId:null):content(section)}
        </div>
      </div></div>`;
  }
  return `<div class="container-quest dashboard">
    <small>DEMO · DATA CONTOH</small>
    <h1>${esc(services.profile().growID)}</h1>
    <p>Saldo · ${rawbux(services.wallet().balance)}</p>
    <div class="switches">${sections.map(s=>`<button data-panel="${s}" aria-pressed="${s===section}">${s}</button>`).join("")}</div>
    <h2>${section}</h2>${content(section,true,state.purchasePreviews)}
    ${services.owner()?`<a href="#/${owner?"player":"owner"}" data-route="/${owner?"player":"owner"}">${bi(owner?"person-circle":"shield-lock")} ${owner?"Dashboard pemain":"Pratinjau Owner lokal"}</a>`:""}
  </div>`;
}
