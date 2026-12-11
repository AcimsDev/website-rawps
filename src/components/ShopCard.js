import { ASSETS } from "../data/rawData.js";
import { esc } from "../utils/html.js";

export const CART_ICON_SVG = `
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
    <path
      d="M1.5 2.25H3.6L5.35 10.65C5.48 11.28 6.04 11.75 6.68 11.75H13.65C14.27 11.75 14.81 11.32 14.95 10.72L16.15 5.25H4.4"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
    />
    <circle cx="7" cy="14.75" r="1.35" fill="currentColor" />
    <circle cx="13.5" cy="14.75" r="1.35" fill="currentColor" />
  </svg>
`;

export function renderShopTile(item, { decor = null } = {}) {
  return `
    <article class="store-card store-card--tile product-tile">
      ${
        decor
          ? `<img class="store-card-decor px-art" src="${decor}" alt="" aria-hidden="true" />`
          : ""
      }

      <h3 class="product-tile-title">${esc(item.name)}</h3>

      <div class="store-card-media product-tile-art">
        <img class="store-sunburst" src="${ASSETS.sunburst}" alt="" aria-hidden="true" />
        <img class="item-art px-art" src="${item.image}" alt="${esc(item.name)}" />
      </div>

      <div class="card-content" aria-label="Isi item ${esc(item.name)}">
        ${item.contents
          .map(
            (c) => `
          <div class="card-content__item">
            <div class="card-content__image-background">
              <img class="px-art" src="${c.icon}" alt="" />
            </div>
            <span class="card-content__quantity">${esc(c.qty)}</span>
          </div>
        `
          )
          .join("")}
      </div>

      <div class="product-actions">
        <button
          type="button"
          class="cosmic-button new-store-card__buy-button"
          data-buy-now="${esc(item.id)}"
        >
          BUY ${esc(item.btnPriceText)}
        </button>
        <button
          type="button"
          class="cosmic-button new-store-card__cart-button"
          data-add-cart="${esc(item.id)}"
          aria-label="Tambah ${esc(item.name)} ke keranjang"
          title="Tambah ke keranjang"
        >
          ${CART_ICON_SVG}
        </button>
      </div>
    </article>
  `;
}
