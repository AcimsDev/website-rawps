import { ASSETS, SERVER_INFO } from "../data/rawData.js";
import { getCartDetails } from "../state.js";
import { CART_ICON_SVG } from "./ShopCard.js";
import { esc } from "../utils/html.js";

const NAV_ITEMS = [
  { path: "/", label: "Home", shortLabel: "Home", icon: ASSETS.floatCastle },
  { path: "/quests", label: "Quests", shortLabel: "Quests", icon: ASSETS.roadToGlory },
  { path: "/shop", label: "Shop", shortLabel: "Shop", icon: ASSETS.crateBlue },
  { path: "/join", label: "How to Join", shortLabel: "Join", icon: ASSETS.guideBook },
  { path: "/community", label: "Community", shortLabel: "Staff", icon: ASSETS.bulletin },
];

export function renderMasthead(state) {
  const { status, route } = state;
  const { totalCount } = getCartDetails(state);
  let statusText = "Checking server...";
  let dotClass = "status-dot is-offline";

  if (!status.loading) {
    if (status.online && typeof status.players === "number") {
      statusText = `Server Online • ${status.players} / ${status.max} players`;
      dotClass = "status-dot";
    } else {
      statusText = `Dedicated IP • ${SERVER_INFO.ip}`;
      dotClass = "status-dot";
    }
  }

  return `
    <header class="masthead">
      <div class="masthead-inner">
        <div class="masthead-top">
          <a href="#/" class="brand-lockup" data-route="/">
            <span class="brand-badge">
              <img src="${ASSETS.rawLogo}" alt="RAW Private Logo" />
            </span>
            <span class="brand-text">
              <span class="brand-title">RAW PRIVATE</span>
              <span class="brand-sub">${esc(SERVER_INFO.tagline)}</span>
            </span>
          </a>

          <div class="masthead-meta">
            <div class="nameplate" title="RAW Private Server live status">
              <span class="${dotClass}" aria-hidden="true"></span>
              <span>${esc(statusText)}</span>
            </div>
            <button
              type="button"
              class="gbtn gbtn-blue gbtn-sm"
              data-copy="${esc(SERVER_INFO.ip)}"
              data-copy-msg="Server IP ${esc(SERVER_INFO.ip)} copied!"
            >
              IP: ${esc(SERVER_INFO.ip)}
            </button>
            <button
              type="button"
              class="cosmic-button cosmic-button--cart-icon"
              data-open-cart="true"
              aria-label="Buka keranjang (${totalCount} item)"
              style="min-height: 34px; padding: 4px 10px; font-size: 14px;"
            >
              ${CART_ICON_SVG}
              <span class="cart-badge-pill">${totalCount}</span>
            </button>
          </div>
        </div>

        <nav class="dirt-bar" aria-label="Main Navigation">
          <div class="nav-links">
            ${NAV_ITEMS.map(
              (item) => `
              <a
                href="#${item.path}"
                data-route="${item.path}"
                class="store-nav-link ${route === item.path ? "is-active" : ""}"
                ${route === item.path ? 'aria-current="page"' : ""}
              >
                <img class="px-art" src="${item.icon}" alt="" />
                <span>${esc(item.label)}</span>
              </a>
            `
            ).join("")}
          </div>

          <div class="dirt-bar-actions">
            <button
              type="button"
              class="cosmic-button cosmic-button--cart-icon"
              data-open-cart="true"
              aria-label="Buka keranjang (${totalCount} item)"
            >
              ${CART_ICON_SVG}
              <span>Cart</span>
              <span class="cart-badge-pill">${totalCount}</span>
            </button>
            <a
              class="cosmic-button"
              href="${SERVER_INFO.discordUrl}"
              target="_blank"
              rel="noopener noreferrer"
            >
              Join Discord
            </a>
          </div>
        </nav>
      </div>
    </header>
  `;
}

export function renderHotbar(state) {
  const { route } = state;
  return `
    <nav class="hotbar" aria-label="Mobile Navigation">
      ${NAV_ITEMS.map(
        (item) => `
        <a
          href="#${item.path}"
          data-route="${item.path}"
          class="hotbar-btn ${route === item.path ? "is-active" : ""}"
          ${route === item.path ? 'aria-current="page"' : ""}
        >
          <img class="px-art" src="${item.icon}" alt="" />
          <span>${esc(item.shortLabel)}</span>
        </a>
      `
      ).join("")}
    </nav>
  `;
}
