import { rawbux } from "./PlayerAccount.js";
import { services } from "../services.js";
import { renderCartBody } from "./CartList.js";
import { countdown } from "./Countdown.js";
import { bi } from "./Icon.js";
import { esc } from "../utils/html.js";

export function renderItemModal(state) {
  if (!state.modalMode) return "";
  const cart = state.modalMode==="cart";
  const item = cart ? null : services.product(state.directBuyItemId);
  const complete = state.modalMode === "purchase-preview";
  const title = cart ? "Keranjang" : complete ? "Simulasi selesai" : "Beli langsung";
  const body = cart ? renderCartBody(state) : !item ? "<p>Penawaran ini sudah berakhir.</p>" : complete ? `
    <div class="purchase-receipt">
      <img src="${esc(item.image)}" alt="">
      <h2>${esc(item.name)}</h2>
      <strong>1 item · ${rawbux(item.priceNum)}</strong>
      <p>Simulasi pembelian selesai. Saldo tidak dipotong dan item tidak dikirim.</p>
      <button class="store-primary" data-close-modal>Lanjut belanja</button>
    </div>` : `
    <div class="item-showcase"><img src="${esc(item.image)}" alt=""></div>
    <div class="item-meta"><span>${esc(item.category)}</span>${countdown(item.endsAt)}</div>
    <h2 id="product-name">${esc(item.name)}</h2>
    <p class="item-copy">${esc(item.description || item.contents.map(c=>c.qty).join(" + "))}</p>
    <div class="item-stats"><span>Stok <b>${item.stock??"Tanpa batas"}</b></span><span>Maks. <b>${item.limit} per GrowID</b></span></div>
    <div class="direct-actions">
      <button class="store-primary" data-direct-buy="${esc(item.id)}" ${item.stock===0?"disabled":""}>
        ${item.stock===0?"Stok habis":"Beli sekarang"} <strong>${rawbux(item.priceNum)}</strong>
      </button>
      <button class="direct-cart" data-add-cart="${esc(item.id)}" aria-label="Tambah ke keranjang" title="Tambah ke keranjang" ${item.stock===0?"disabled":""}>${bi("cart-plus")}</button>
    </div>
    <small class="demo-note">Demo · Pembelian langsung tanpa potongan saldo.</small>`;
  return `<div class="modal-backdrop" data-close-modal role="dialog" aria-modal="true" aria-labelledby="store-title">
    <div class="store-modal frost ${cart?"basket":"item-sheet"}">
      <header><h2 id="store-title">${bi(cart?"cart3":"shop")} ${title}</h2>
      <button class="modal-close" data-close-modal aria-label="Tutup ${cart?"keranjang":"detail"}">×</button></header>
      <div class="sheet-scroll">${body}</div>
    </div></div>`;
}
