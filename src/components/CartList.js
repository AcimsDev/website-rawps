import { formatIDR } from "../data/rawData.js";
import { getCartDetails } from "../state.js";
import { esc } from "../utils/html.js";

export function renderCartBody(state, { compact = false } = {}) {
  const { items, totalCount, totalPrice } = getCartDetails(state);

  if (!items.length) {
    return `
      <div style="text-align:center; padding: ${compact ? "18px 12px" : "28px 16px"};">
        <p style="margin:0 0 12px; color: var(--card-text-muted); font-weight:700;">
          Keranjang masih kosong. Klik tombol <strong>+ Keranjang</strong> di bawah tombol BUY pada item pilihanmu.
        </p>
      </div>
    `;
  }

  return `
    <div class="cart-list">
      ${items
        .map(
          ({ item, qty, subtotal }) => `
        <div class="cart-row">
          <div class="cart-thumb">
            <img class="px-art" src="${item.image}" alt="${esc(item.name)}" />
          </div>
          <div>
            <div style="font-weight:900; color:var(--card-heading); font-size:15px;">
              ${esc(item.name)}
            </div>
            <div style="font-size:12px; color:var(--card-text-muted); font-weight:700;">
              ${esc(item.category)} • ${esc(item.priceText)}
            </div>
          </div>

          <div class="qty-stepper" aria-label="Quantity for ${esc(item.name)}">
            <button type="button" data-cart-dec="${esc(item.id)}" aria-label="Kurangi jumlah">−</button>
            <span>${qty}</span>
            <button type="button" data-cart-inc="${esc(item.id)}" aria-label="Tambah jumlah">+</button>
          </div>

          <div style="display:flex; align-items:center; gap:10px;">
            <strong style="font-family:var(--font-mono); color:var(--stock-green); font-size:15px;">
              ${esc(formatIDR(subtotal))}
            </strong>
            <button
              type="button"
              class="cosmic-button cosmic-button--danger"
              data-cart-remove="${esc(item.id)}"
              aria-label="Hapus ${esc(item.name)} dari keranjang"
            >
              Hapus
            </button>
          </div>
        </div>
      `
        )
        .join("")}
    </div>

    <div style="display:flex; align-items:center; justify-content:space-between; gap:14px; flex-wrap:wrap; margin-top:16px; padding-top:14px; border-top:2px solid var(--card-border-subtle);">
      <div>
        <div style="font-size:12px; font-weight:800; color:var(--card-text-muted); text-transform:uppercase;">
          Total (${totalCount} item)
        </div>
        <div style="font-family:var(--font-mono); font-size:22px; font-weight:700; color:var(--stock-green);">
          ${esc(formatIDR(totalPrice))}
        </div>
      </div>

      <div style="display:flex; gap:10px; flex-wrap:wrap;">
        <button type="button" class="cosmic-button cosmic-button--outline" data-cart-clear="true">
          Kosongkan
        </button>
        <button type="button" class="cosmic-button" data-checkout-qris="true">
          Bayar via QRIS
        </button>
      </div>
    </div>
  `;
}
