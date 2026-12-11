import { ASSETS } from "../data/rawData.js";
import { esc } from "../utils/html.js";

export function renderShopTile(item, { showDecor = false } = {}) {
  return `
    <article class="store-card store-card--tile product-tile">
      ${
        showDecor && item.decor
          ? `<img class="store-card-decor px-art" src="${item.decor}" alt="" aria-hidden="true" />`
          : ""
      }

      <h3 class="product-tile-title">${esc(item.name)}</h3>

      <div class="store-card-media product-tile-art">
        <img class="store-sunburst" src="${ASSETS.sunburst}" alt="" aria-hidden="true" />
        <img class="item-art px-art" src="${item.icon}" alt="${esc(item.name)}" />
      </div>

      <div class="product-badges">
        <span class="store-discount-badge store-badge-legit">${esc(item.badge)}</span>
        <span class="store-discount-badge store-badge-slot">${esc(item.slot)}</span>
      </div>

      <ul class="product-perks" aria-label="Perks for ${esc(item.name)}">
        ${item.perks.map((p) => `<li class="perk-chip">${esc(p)}</li>`).join("")}
        ${item.extraDrops
          .map(
            (d) =>
              `<li class="perk-chip" style="background:#e0f2fe; border-color:#03afef;">+${esc(d)}</li>`
          )
          .join("")}
      </ul>

      <div class="product-actions">
        <div class="product-price-tag">${esc(item.priceText)}</div>
        <button
          type="button"
          class="cosmic-button"
          style="width:100%;"
          data-open-item="${esc(item.id)}"
        >
          View Details
        </button>
      </div>
    </article>
  `;
}
