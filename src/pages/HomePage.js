import { renderRanking } from "./Dashboard.js";
import { bi } from "../components/Icon.js";
import { ASSETS, FEATURES, SERVER_INFO } from "../data/rawData.js";
import { renderHostsGuide } from "../components/HostsGuide.js";
import { esc } from "../utils/html.js";

export function renderHomePage(state) {
  const activeFeature =
    FEATURES.find((f) => f.id === state.activeFeatureId) || FEATURES[0];

  return `
    <div class="container-quest page-stack">
      <section class="raw-hero" aria-label="RAWPS">
        <h1><img width="1600" height="900" src="./public/assets/banner_raw.jpeg" alt="RAW Private Server"></h1>
        <div class="hero-controls">
          <span><i></i>${state.status.players} online <small>Demo</small></span>
          <a href="#/join" data-route="/join">${bi("controller")} Play Now</a>
          <a href="#/shop" data-route="/shop">${bi("shop")} Shop</a>
        </div>
      </section>
      <a class="shop-invite" href="#/shop" data-route="/shop" aria-label="Buka RAWPS Shop">
        <div>
          <h2>RAWPS Shop</h2>
          <p>Temukan role, title, dan item favoritmu.</p>
          <span class="shop-link">${bi("shop")} Buka Shop</span>
        </div>
        <img src="./public/assets/model_shopbutton.png" width="2560" height="2560" alt="">
      </a>
      ${renderRanking(state.rank)}
      ${renderHostsGuide(state)}

      <details class="more-features"><summary>Jelajahi fitur dalam game</summary>
      <section class="window" aria-labelledby="features-heading">
        <header class="window-title">
          <div class="window-title-left">
            <img class="px-art" src="${ASSETS.chest}" alt="" />
            <h2 id="features-heading">Fitur RAWPS</h2>
          </div>
          <span class="qpill qpill--gold">5 In-House Systems</span>
        </header>

        <p class="desc-text" style="margin: 0 0 14px; color: var(--cream);">
          ${esc(SERVER_INFO.subDescription)}
        </p>

        <div class="tabs" role="tablist" aria-label="RAW Private Server Features">
          ${FEATURES.map(
            (feat) => `
            <button
              type="button"
              role="tab"
              aria-selected="${feat.id === activeFeature.id ? "true" : "false"}"
              class="tab-btn ${feat.id === activeFeature.id ? "is-active" : ""}"
              data-feature-id="${esc(feat.id)}"
            >
              <img class="px-art" src="${feat.icon}" alt="" />
              <span>${esc(feat.title)}</span>
            </button>
          `
          ).join("")}
        </div>

        <div class="panel-well feature-showcase" role="tabpanel">
          <div>
            <span class="qpill qpill--ice" style="margin-bottom: 10px;">${esc(activeFeature.badge)}</span>
            <h3 style="margin: 0 0 8px; font-family: var(--font-display); font-size: 24px; font-weight: 400; text-shadow: var(--ts);">
              ${esc(activeFeature.title)}
            </h3>
            <p class="desc-text" style="margin: 0 0 14px; color: var(--cream); font-size: var(--fs-md);">
              ${esc(activeFeature.summary)}
            </p>
            <ul class="desc-text" style="margin: 0 0 16px; padding-left: 18px; color: #ffffff; display:flex; flex-direction:column; gap:6px;">
              ${activeFeature.details.map((d) => `<li>${esc(d)}</li>`).join("")}
            </ul>
            ${
              activeFeature.id === "quests" || activeFeature.id === "daily-rewards"
                ? `<a href="#/quests" data-route="/quests" class="gbtn gbtn-green">Open Quest &amp; Daily Rewards UI</a>`
                : `<a href="#/join" data-route="/join" class="gbtn gbtn-blue">Play In-Game Now</a>`
            }
          </div>

          <div class="feature-visual-box">
            <img class="store-sunburst" src="${ASSETS.sunburst}" alt="" aria-hidden="true" />
            <img class="feature-art px-art" src="${activeFeature.icon}" alt="${esc(activeFeature.title)}" />
          </div>
        </div>
      </section>

      </details>

      <section class="raw-community"><h2>RAWPS Community</h2>
        <a href="#/community" data-route="/community">Staff &amp; Rules</a>
        <a href="${SERVER_INFO.discordUrl}" target="_blank" rel="noopener noreferrer">${bi("discord")} Join Discord</a>
      </section>
    </div>
  `;
}
