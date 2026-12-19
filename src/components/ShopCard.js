import { rawbux } from "./PlayerAccount.js";
import { esc } from "../utils/html.js";

import { countdown } from "./Countdown.js";
import { bi } from "./Icon.js";

export function renderShopTile(item, { decor = null } = {}) {
  return `
    <article class="store-card store-card--tile product-tile">
      ${
        decor
          ? `<img class="store-card-decor px-art" src="${decor}" alt="" aria-hidden="true" />`
          : ""
      }

      <h3 class="product-tile-title"><small>${esc(item.category)}</small>${esc(item.name)}</h3>

      <div class="store-card-media product-tile-art">
        <img loading="lazy" decoding="async" class="item-art px-art" src="${esc(item.image)}" alt="${esc(item.name)}" />
      </div>

      <div class="card-content" aria-label="Isi item ${esc(item.name)}">
        ${item.contents
          .map(
            (c) => `
          <div class="card-content__item">
            <div class="card-content__image-background">
              <img loading="lazy" decoding="async" class="px-art" src="${esc(c.icon)}" alt="" />
            </div>
            <span class="card-content__quantity">${esc(c.qty)}</span>
          </div>
        `
          )
          .join("")}
      </div>

      ${countdown(item.endsAt)}
      <small>Stok ${item.stock ?? "∞"} · Maks. ${item.limit} per GrowID</small>
      <div class="product-actions">
        <button
          type="button"
          class="cosmic-button new-store-card__buy-button"
          data-buy-now="${esc(item.id)}"
          aria-haspopup="dialog"
          aria-label="Beli ${esc(item.name)} · ${esc(item.priceNum.toLocaleString("id-ID"))} RawBux"
        >
          <span class="buy-label">${bi("shop")} ${item.stock===0?"Habis":"Beli"}</span>
          <span class="buy-price">${rawbux(item.priceNum)}</span>
        </button>
        <button
          type="button"
          class="cosmic-button new-store-card__cart-button"
          ${item.stock===0?"disabled":""}
          data-add-cart="${esc(item.id)}"
          aria-label="Tambah ${esc(item.name)} ke keranjang"
          title="Tambah ke keranjang"
        >
          ${bi("cart-plus")}
        </button>
      </div>
    </article>
  `;
}
