import { ASSETS, SERVER_INFO } from "../data/rawData.js";
import { esc } from "../utils/html.js";

export function renderFooter() {
  return `
    <footer class="ground-footer">
      <div class="hills-stage" aria-hidden="true">
        <div class="hills-layer hills-layer--mtn"></div>
        <div class="hills-layer hills-layer--back"></div>
        <div class="hills-layer hills-layer--mid"></div>
        <div class="hills-layer hills-layer--front"></div>
        <div class="ground-props">
          <img class="ground-prop ground-prop--bench" src="${ASSETS.bench}" alt="" />
          <img class="ground-prop ground-prop--flowers-1" src="${ASSETS.flowers1}" alt="" />
          <img class="ground-prop ground-prop--oak" src="${ASSETS.oakTree}" alt="" />
          <img class="ground-prop ground-prop--tree" src="${ASSETS.growTree}" alt="" />
          <img class="ground-prop ground-prop--flowers-2" src="${ASSETS.flowers2}" alt="" />
        </div>
      </div>

      <div class="store-footer__band">
        <div class="footer-inner">
          <div class="footer-brand">
            <div class="footer-logo-box">
              <img src="${ASSETS.rawLogo}" alt="RAW Private Server Logo" />
            </div>
            <div>
              <div class="brand-title">RAW PRIVATE</div>
              <p class="footer-tagline">${esc(SERVER_INFO.footerTagline)}</p>
              <div style="margin-top: 12px">
                <a
                  class="cosmic-button"
                  href="${SERVER_INFO.discordUrl}"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Join Discord
                </a>
              </div>
            </div>
          </div>

          <div>
            <nav class="footer-links" aria-label="Footer Navigation">
              <a class="footer-link" href="#/" data-route="/">Home</a>
              <a class="footer-link" href="#/quests" data-route="/quests">Quests</a>
              <a class="footer-link" href="#/shop" data-route="/shop">Shop</a>
              <a class="footer-link" href="#/join" data-route="/join">How to Join</a>
              <a class="footer-link" href="#/community" data-route="/community">Staff &amp; Rules</a>
            </nav>
            <p class="footer-legal">${esc(SERVER_INFO.disclaimer)}</p>
          </div>
        </div>
      </div>
    </footer>
  `;
}
