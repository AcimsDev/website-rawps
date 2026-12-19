import { bi } from "./Icon.js";
import { ASSETS, SERVER_INFO } from "../data/rawData.js";

export function renderFooter() {
  return `<footer class="raw-footer">
    <a class="raw-mark" href="#/" data-route="/"><img src="${ASSETS.rawLogo}" alt="RAW Private Server"></a>
    <nav aria-label="Footer">
      <a href="#/shop" data-route="/shop">Shop</a>
      <a href="#/join" data-route="/join">How to Play</a>
      <a href="#/community" data-route="/community">Community</a>
      <a href="${SERVER_INFO.discordUrl}" target="_blank" rel="noopener noreferrer">${bi("discord")} Discord</a>
    </nav>
    <small>${SERVER_INFO.disclaimer}</small>
  </footer>`;
}
