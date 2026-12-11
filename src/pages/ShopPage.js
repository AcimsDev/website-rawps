import {
  ASSETS,
  SERVER_INFO,
  SHOP_CATEGORIES,
  SHOP_ITEMS,
} from "../data/rawData.js";
import { renderShopTile, CART_ICON_SVG } from "../components/ShopCard.js";
import { renderCartBody } from "../components/CartList.js";
import { esc } from "../utils/html.js";

export function renderShopPage(state) {
  const featuredItem = SHOP_ITEMS[0]; // Growpass (129.999 IDR)

  return `
    <div class="container-shop page-stack">
      <!-- FEATURED GROWPASS CARD (Clean Xsolla Featured Layout) -->
      <section aria-labelledby="featured-shop-title">
        <article class="store-card shop-featured">
          <div>
            <h1 id="featured-shop-title" class="shop-featured-title">
              ${esc(featuredItem.name)}
            </h1>

            <p class="shop-featured-desc">
              ${esc(featuredItem.description)}
            </p>

            <div style="display:flex; flex-direction:column; gap:8px; max-width: 320px;">
              <button
                type="button"
                class="cosmic-button new-store-card__buy-button"
                data-buy-now="${esc(featuredItem.id)}"
              >
                BUY ${esc(featuredItem.btnPriceText)}
              </button>
              <button
                type="button"
                class="cosmic-button new-store-card__cart-button"
                data-add-cart="${esc(featuredItem.id)}"
                aria-label="Tambah ${esc(featuredItem.name)} ke keranjang"
                title="Tambah ke keranjang"
              >
                ${CART_ICON_SVG}
              </button>
            </div>
          </div>

          <div class="shop-featured-media-wrap">
            <div class="shop-featured-media">
              <img class="store-sunburst" src="${ASSETS.sunburst}" alt="" aria-hidden="true" />
              <img
                class="item-art px-art"
                src="${featuredItem.image}"
                alt="${esc(featuredItem.name)}"
              />
            </div>
            <div class="shop-featured-contents">
              ${featuredItem.contents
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
          </div>
        </article>
      </section>

      <!-- ALL SHOP SECTIONS (Show All, Centered Titles, No Category Pills, No Price Ranges) -->
      <div class="shop-sections-stack">
        ${SHOP_CATEGORIES.map((cat) => {
          const catItems = SHOP_ITEMS.filter((i) => i.category === cat.id);
          return `
            <section aria-labelledby="cat-${esc(cat.id)}">
              <h2 id="cat-${esc(cat.id)}" class="store-section-heading ${cat.decor ? "has-decor-clearance" : ""}">
                ${esc(cat.label)}
              </h2>

              <div class="shop-grid">
                ${catItems
                  .map((item, idx) =>
                    renderShopTile(item, { decor: idx === 0 ? cat.decor : null })
                  )
                  .join("")}
              </div>
            </section>
          `;
        }).join("")}
      </div>

      <!-- LIST KERANJANG (Bottom Focus) -->
      <section id="cart-list" aria-labelledby="inline-cart-heading">
        <h2 id="inline-cart-heading" class="store-section-heading">
          Keranjang
        </h2>

        <div class="store-card cart-panel">
          ${renderCartBody(state, { compact: true })}
        </div>
      </section>
    </div>
  `;
}
