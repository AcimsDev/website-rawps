import { ASSETS, FEATURES, LIMITED_ITEMS, SERVER_INFO } from "../data/rawData.js";
import { renderShopTile } from "../components/ShopCard.js";
import { renderHostsGuide } from "../components/HostsGuide.js";
import { esc } from "../utils/html.js";

export function renderHomePage(state) {
  const activeFeature =
    FEATURES.find((f) => f.id === state.activeFeatureId) || FEATURES[0];
  const featuredPreview = LIMITED_ITEMS.filter((item) => item.featured).slice(0, 4);

  const playerLabel =
    !state.status.loading && state.status.online && typeof state.status.players === "number"
      ? `${state.status.players} / ${state.status.max}`
      : `Up to ${SERVER_INFO.maxPlayers}`;

  const statusBadge =
    state.status.online === true ? "Server Online" : "Dedicated Server";

  return `
    <div class="container-quest page-stack">
      <!-- HERO WINDOW (Quest Window Structure + Floating Island Scenery) -->
      <section class="window" aria-labelledby="hero-heading">
        <header class="window-title">
          <div class="window-title-left">
            <img class="px-art" src="${ASSETS.logoCrest}" alt="" />
            <h1>RAW Private Server</h1>
          </div>
          <span class="qpill qpill--lime">
            ${statusBadge}
          </span>
        </header>

        <div class="hero-grid">
          <div>
            <div class="hero-eyebrow">
              <span>Growtopia Private Server</span>
              <span>•</span>
              <span>In-House Economy</span>
            </div>

            <h2 id="hero-heading" class="hero-title">
              Forged under the <span>crimson moon.</span>
            </h2>

            <p class="hero-desc">${esc(SERVER_INFO.description)}</p>

            <div class="hero-stats-strip">
              <div class="hero-stat">
                <span class="hero-stat-label">Server IP</span>
                <span class="hero-stat-value">${esc(SERVER_INFO.ip)}</span>
              </div>
              <div class="hero-stat">
                <span class="hero-stat-label">Capacity / Live</span>
                <span class="hero-stat-value">${esc(playerLabel)}</span>
              </div>
              <div class="hero-stat">
                <span class="hero-stat-label">Setup Required</span>
                <span class="hero-stat-value">Hosts Only</span>
              </div>
            </div>

            <div class="hero-ctas">
              <a href="#/join" data-route="/join" class="gbtn gbtn-green gbtn-lg">
                How to Join
              </a>
              <a href="#/quests" data-route="/quests" class="gbtn gbtn-yellow gbtn-lg">
                Explore Quests
              </a>
              <a href="#/shop" data-route="/shop" class="cosmic-button">
                Browse Limited Shop
              </a>
            </div>
          </div>

          <div class="hero-stage">
            <img class="hero-stage-side hero-stage-side--left px-art" src="${ASSETS.floatWoods}" alt="" aria-hidden="true" />
            <img class="hero-stage-side hero-stage-side--right px-art" src="${ASSETS.floatTower}" alt="" aria-hidden="true" />
            <img class="hero-stage-island px-art" src="${ASSETS.floatCastle}" alt="RAW Private Floating Citadel" />
            <img class="hero-stage-mascot px-art" src="${ASSETS.crimsonSpirit}" alt="RAW Private Crimson Guardian" />
          </div>
        </div>
      </section>

      <!-- 5 IN-HOUSE FEATURES (Interactive Quest Journal Tabs) -->
      <section class="window" aria-labelledby="features-heading">
        <header class="window-title">
          <div class="window-title-left">
            <img class="px-art" src="${ASSETS.chest}" alt="" />
            <h2 id="features-heading">Built Different, on Purpose.</h2>
          </div>
          <span class="qpill qpill--gold">5 In-House Systems</span>
        </header>

        <p style="margin: 0 0 14px; color: var(--cream);">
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
            <h3 style="margin: 0 0 8px; font-size: 24px; font-weight: 900; text-shadow: var(--ts);">
              ${esc(activeFeature.title)}
            </h3>
            <p style="margin: 0 0 14px; color: var(--cream); font-size: var(--fs-md);">
              ${esc(activeFeature.summary)}
            </p>
            <ul style="margin: 0 0 16px; padding-left: 18px; color: #ffffff; display:flex; flex-direction:column; gap:6px;">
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

      <!-- LIMITED ITEMS PREVIEW (Shop UI Gold Display Heading + Subgrid Cards) -->
      <section class="container-shop" style="padding-inline:0;" aria-labelledby="home-limited-heading">
        <div style="display:flex; align-items:flex-end; justify-content:space-between; gap:16px; flex-wrap:wrap; margin-bottom: 18px;">
          <div>
            <h2 id="home-limited-heading" class="store-section-heading" style="margin-bottom: 6px;">
              Limited Items
            </h2>
            <p class="store-section-sub" style="margin: 0;">
              Rare items that only drop here. Pick one, then order it through a ticket in our Discord.
            </p>
          </div>
          <a href="#/shop" data-route="/shop" class="cosmic-button">
            See All 16 Items →
          </a>
        </div>

        <div class="shop-grid" style="grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));">
          ${featuredPreview
            .map((item, idx) => renderShopTile(item, { showDecor: idx === 0 }))
            .join("")}
        </div>
      </section>

      <!-- QUICK HOW TO JOIN -->
      ${renderHostsGuide(state)}

      <!-- COMMUNITY & QUICK NAVIGATION STRIP -->
      <section class="window" aria-labelledby="community-cta-heading">
        <header class="window-title">
          <div class="window-title-left">
            <img class="px-art" src="${ASSETS.envelope}" alt="" />
            <h2 id="community-cta-heading">Community, Staff &amp; House Rules</h2>
          </div>
        </header>

        <div style="display:flex; align-items:center; justify-content:space-between; gap:20px; flex-wrap:wrap;">
          <div style="max-width: 660px;">
            <p style="margin: 0 0 8px; color: var(--cream);">
              Meet RAWPS and the 8-member staff team keeping scripts, events, and server security fair — plus read the 5 house rules before trading.
            </p>
            <p style="margin: 0; font-size: var(--fs-sm); color: var(--ice);">
              Official community &amp; ticket appeals happen exclusively on our Discord server.
            </p>
          </div>
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <a href="#/community" data-route="/community" class="gbtn gbtn-yellow">
              View Staff &amp; Rules
            </a>
            <a
              href="${SERVER_INFO.discordUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="cosmic-button"
            >
              Join Discord
            </a>
          </div>
        </div>
      </section>
    </div>
  `;
}
