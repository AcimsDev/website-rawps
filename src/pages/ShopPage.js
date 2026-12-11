import { ASSETS, LIMITED_ITEMS, SERVER_INFO } from "../data/rawData.js";
import { renderShopTile } from "../components/ShopCard.js";
import { esc } from "../utils/html.js";

const SLOT_FILTERS = ["All", "Hand", "Feet", "Neck", "Back", "Ancestral"];

export function getFilteredShopItems(state) {
  const query = (state.shopSearch || "").trim().toLowerCase();
  const slot = state.shopSlot || "All";
  const sort = state.shopSort || "newest";

  const filtered = LIMITED_ITEMS.filter((item) => {
    const slotMatch = slot === "All" || item.slot === slot;
    if (!slotMatch) return false;
    if (!query) return true;
    const haystack = [item.name, item.slot, ...item.perks, ...item.extraDrops]
      .join(" ")
      .toLowerCase();
    return haystack.includes(query);
  });

  if (sort === "price-asc") {
    return [...filtered].sort((a, b) => a.priceNum - b.priceNum);
  }
  if (sort === "price-desc") {
    return [...filtered].sort((a, b) => b.priceNum - a.priceNum);
  }
  return [...filtered].sort((a, b) => a.order - b.order);
}

export function renderShopPage(state) {
  const featuredItem = LIMITED_ITEMS[0]; // Black Dragon Ancestral
  const items = getFilteredShopItems(state);

  return `
    <div class="container-shop page-stack">
      <!-- FEATURED ITEM HERO CARD (Shop UI Reference) -->
      <section aria-labelledby="featured-shop-title">
        <article class="store-card shop-featured">
          <div class="shop-featured-info">
            <div class="product-badges" style="margin-bottom: 10px;">
              <span class="store-discount-badge store-badge-legit">${esc(featuredItem.badge)}</span>
              <span class="store-discount-badge store-badge-slot">Featured • ${esc(featuredItem.slot)}</span>
            </div>

            <h1 id="featured-shop-title" style="margin: 0 0 8px; font-size: clamp(1.9rem, 3.8vw, 2.9rem); font-weight: 900; line-height: 1.08; color: var(--card-heading);">
              ${esc(featuredItem.name)}
            </h1>

            <p style="margin: 0 0 14px; color: var(--card-text-muted); font-size: 16px;">
              Rare items that only drop here. Pick one, then order it through a ticket in our Discord.
            </p>

            <ul class="product-perks" style="margin-bottom: 16px;">
              ${featuredItem.perks.map((p) => `<li class="perk-chip">${esc(p)}</li>`).join("")}
            </ul>

            <div style="display:flex; align-items:center; gap:14px; flex-wrap:wrap;">
              <div class="product-price-tag" style="font-size: 24px;">
                ${esc(featuredItem.priceText)}
              </div>
              <button
                type="button"
                class="cosmic-button"
                data-open-item="${esc(featuredItem.id)}"
              >
                Inspect Details
              </button>
              <a
                class="cosmic-button cosmic-button--outline"
                href="${SERVER_INFO.discordUrl}"
                target="_blank"
                rel="noopener noreferrer"
              >
                Order via Discord
              </a>
            </div>
          </div>

          <div class="store-card-media shop-featured-media">
            <img class="store-sunburst" src="${ASSETS.sunburst}" alt="" aria-hidden="true" />
            <img
              class="item-art px-art"
              src="${featuredItem.icon}"
              alt="${esc(featuredItem.name)}"
            />
            <div class="shop-token-bar">
              <span>Slot: ${esc(featuredItem.slot)}</span>
              <span>Ticket Order Only</span>
            </div>
          </div>
        </article>
      </section>

      <!-- CATALOG HEADER, SEARCH & CATEGORY FILTERING -->
      <section aria-labelledby="catalog-heading">
        <h2 id="catalog-heading" class="store-section-heading">Limited Items</h2>
        <p class="store-section-sub">
          All ${LIMITED_ITEMS.length} authentic RAW Private limited items. Filter by equipment slot, search perks, or inspect item details.
        </p>

        <div class="shop-controls">
          <div class="shop-search-wrap">
            <label for="shop-search" class="sr-only">Search limited items or perks</label>
            <input
              id="shop-search"
              class="shop-search-input"
              type="search"
              placeholder="Search items, perks, drops..."
              value="${esc(state.shopSearch)}"
              autocomplete="off"
            />
          </div>

          <div class="shop-filter-group" role="group" aria-label="Filter by Slot">
            ${SLOT_FILTERS.map(
              (slot) => `
              <button
                type="button"
                class="filter-pill ${state.shopSlot === slot ? "is-active" : ""}"
                data-shop-slot="${esc(slot)}"
                aria-pressed="${state.shopSlot === slot ? "true" : "false"}"
              >
                ${esc(slot)}
              </button>
            `
            ).join("")}
          </div>

          <div>
            <label for="shop-sort" class="sr-only">Sort items</label>
            <select id="shop-sort" class="shop-sort-select">
              <option value="newest" ${state.shopSort === "newest" ? "selected" : ""}>Sort: Newest</option>
              <option value="price-asc" ${state.shopSort === "price-asc" ? "selected" : ""}>Price: Low to High</option>
              <option value="price-desc" ${state.shopSort === "price-desc" ? "selected" : ""}>Price: High to Low</option>
            </select>
          </div>
        </div>

        ${
          items.length
            ? `
          <div class="shop-grid">
            ${items
              .map((item, idx) => renderShopTile(item, { showDecor: idx === 0 }))
              .join("")}
          </div>
        `
            : `
          <div class="window" style="text-align:center; padding: 32px 18px;">
            <img class="px-art" src="${ASSETS.faceWhoa}" alt="" style="width:64px; margin: 0 auto 10px;" />
            <h3 style="margin:0 0 6px;">No matching limited items</h3>
            <p style="margin:0 0 14px; color: var(--cream);">
              Try clearing your search or switching back to the "All" slot filter.
            </p>
            <button type="button" class="gbtn gbtn-yellow" data-reset-shop="true">
              Reset Filters
            </button>
          </div>
        `
        }
      </section>
    </div>
  `;
}
