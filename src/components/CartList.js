import { services } from "../services.js";
import { rawbux } from "./PlayerAccount.js";
import { getCartDetails, cartLimit } from "../state.js";
import { esc } from "../utils/html.js";
import { bi } from "./Icon.js";
import { countdown } from "./Countdown.js";

export function renderCartBody(state) {
  const { items,totalCount,totalPrice } = getCartDetails(state);
  if (!items.length) return `<div class="empty-cart">${bi("cart3")}<h3>Keranjang masih kosong</h3>
    <p>Pilih produk di Shop untuk mulai belanja.</p>
    <button class="store-primary" data-browse>Jelajahi Shop</button></div>`;
  return `<div class="basket-items">${items.map(({item,qty,subtotal})=>`
    <article class="basket-item">
      <img src="${esc(item.image)}" alt="">
      <div><b>${esc(item.name)}</b><small>${esc(item.category)}${rawbux(item.priceNum)}</small>${countdown(item.endsAt)}</div>
      <button class="delete-item" data-cart-remove="${esc(item.id)}" aria-label="Hapus ${esc(item.name)} dari keranjang">Hapus</button>
      <div class="counter">
        <button data-cart-dec="${esc(item.id)}" aria-label="Kurangi jumlah" ${qty===1?"disabled":""}>−</button>
        <span>${qty}</span>
        <button data-cart-inc="${esc(item.id)}" aria-label="Tambah jumlah" ${qty>=cartLimit(item.id)?"disabled":""}>+</button>
      </div>
      <strong>${rawbux(subtotal)}</strong>
    </article>`).join("")}</div>
    <div class="basket-total"><span>Total · ${totalCount} item</span><strong>${rawbux(totalPrice)}</strong></div>
    <div class="basket-actions"><button data-cart-clear>Kosongkan</button>
      <button class="store-primary" disabled>${esc(services.checkout().label)}</button></div>`;
}
