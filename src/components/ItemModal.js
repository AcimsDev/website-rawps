import { ASSETS, LIMITED_ITEMS, SERVER_INFO } from "../data/rawData.js";
import { esc } from "../utils/html.js";

export function renderItemModal(state) {
  if (!state.selectedItemId) return "";
  const item = LIMITED_ITEMS.find((i) => i.id === state.selectedItemId);
  if (!item) return "";

  return `
    <div class="modal-backdrop" data-close-modal="true" role="dialog" aria-modal="true" aria-labelledby="modal-item-title">
      <div class="store-modal">
        <button type="button" class="modal-close" data-close-modal="true" aria-label="Close item details">×</button>

        <div class="modal-item-grid" style="display:grid; grid-template-columns: minmax(180px, 230px) minmax(0, 1fr); gap: 20px; align-items: start;">
          <div class="store-card-media" style="min-height: 220px; padding: 18px;">
            <img class="store-sunburst" src="${ASSETS.sunburst}" alt="" aria-hidden="true" />
            <img class="px-art" src="${item.icon}" alt="${esc(item.name)}" style="position:relative; z-index:2; max-height:130px; object-fit:contain;" />
          </div>

          <div>
            <div class="product-badges" style="margin-bottom: 10px;">
              <span class="store-discount-badge store-badge-legit">${esc(item.badge)}</span>
              <span class="store-discount-badge store-badge-slot">Slot: ${esc(item.slot)}</span>
            </div>

            <h2 id="modal-item-title" style="margin: 0 0 6px; font-size: 28px; font-weight: 900; color: var(--card-heading);">
              ${esc(item.name)}
            </h2>

            <div class="product-price-tag" style="font-size: 22px; margin-bottom: 14px;">
              ${esc(item.priceText)}
            </div>

            <div style="margin-bottom: 14px;">
              <div style="font-size: 13px; font-weight: 800; color: var(--card-text-muted); text-transform: uppercase; margin-bottom: 6px;">
                Item Perks
              </div>
              <ul class="product-perks">
                ${item.perks.map((perk) => `<li class="perk-chip">${esc(perk)}</li>`).join("")}
              </ul>
            </div>

            ${
              item.extraDrops.length
                ? `
              <div style="margin-bottom: 16px;">
                <div style="font-size: 13px; font-weight: 800; color: var(--card-text-muted); text-transform: uppercase; margin-bottom: 6px;">
                  Extra Drops
                </div>
                <ul class="product-perks">
                  ${item.extraDrops.map((drop) => `<li class="perk-chip" style="background:#e0f2fe; border-color:#03afef;">${esc(drop)}</li>`).join("")}
                </ul>
              </div>
            `
                : ""
            }

            <div style="padding: 12px; border-radius: 8px; background: var(--card-inner-bg); border: 1px solid var(--card-border); font-size: 13px; margin-bottom: 16px;">
              <strong>Official Order Process:</strong> Rare items that only drop on RAW Private are ordered directly through a ticket in our official Discord server. No automated web checkout is active.
            </div>

            <div style="display:flex; flex-wrap:wrap; gap: 10px;">
              <a
                class="cosmic-button"
                href="${SERVER_INFO.discordUrl}"
                target="_blank"
                rel="noopener noreferrer"
              >
                Buy on Discord
              </a>
              <button type="button" class="cosmic-button cosmic-button--outline" data-close-modal="true">
                Back to Shop
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}
