import { services } from "../services.js";
import { esc } from "../utils/html.js";
import { bi } from "./Icon.js";

const amountFormat = new Intl.NumberFormat("id-ID");
export function rawbux(amount) {
  return `<span class="rb-amount"><img src="./public/assets/rawbux.png" width="26" height="26" alt="RawBux">${amountFormat.format(amount)}</span>`;
}

export function shopAccount() {
  return `<a class="shop-account frost" href="#/player" data-route="/player">
    <span>${bi("person-circle")}<span><small>GrowID</small>${esc(services.profile().growID)}</span></span>
    <span><span><small>Saldo RawBux</small>${rawbux(services.wallet().balance)}</span></span>
  </a>`;
}

export function transactionHistory(previews = []) {
  const items = [...previews,...services.purchaseHistory()];
  if (!items.length) return "<p>Belum ada transaksi.</p>";
  return `<div class="purchase-history">${items.map(order=>`
    <article class="purchase-entry frost">
      <div class="purchase-head">
        <img class="purchase-icon" src="${esc(order.image)}" alt="">
        <div><h3>${esc(order.name)}</h3><small>${esc(order.ref)} · ${esc(order.date)}</small></div>
        ${rawbux(order.price)}
      </div>
      <div class="purchase-progress">
        <span><small>Pembayaran</small>${order.preview?"Simulasi":"Lunas"}</span>
        <span><small>Pengiriman</small>${order.preview?"Tidak dikirim":order.status==="DELIVERED"?"Terkirim":"Menunggu"}</span>
        <span><small>Catatan</small>${esc(order.note)}</span>
      </div>
    </article>`).join("")}</div>`;
}
