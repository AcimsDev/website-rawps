import { ASSETS, SERVER_INFO } from "../data/rawData.js";
import { renderHostsGuide } from "../components/HostsGuide.js";
import { esc } from "../utils/html.js";

export function renderJoinPage(state) {
  return `
    <div class="container-quest page-stack">
      <section class="window" aria-labelledby="join-hero-title">
        <header class="window-title">
          <div class="window-title-left">
            <img class="px-art" src="${ASSETS.terminal}" alt="" />
            <h1 id="join-hero-title">How to Join RAW Private</h1>
          </div>
          <span class="qpill qpill--lime">No Launcher • Hosts Only</span>
        </header>

        <div class="panel-well" style="display:flex; align-items:center; justify-content:space-between; gap:18px; flex-wrap:wrap;">
          <div>
            <div style="font-size: var(--fs-sm); color: var(--ice); font-weight: 800;">Dedicated Server IP</div>
            <div style="font-family: var(--font-mono); font-size: 26px; font-weight: 700; color: var(--gold); text-shadow: var(--ts);">
              ${esc(SERVER_INFO.ip)}
            </div>
            <p style="margin: 4px 0 0; color: var(--cream); font-size: var(--fs-sm);">
              Compatible with Windows, macOS, and Android (Virtual Hosts / PowerTunnel).
            </p>
          </div>
          <div style="display:flex; gap:10px; flex-wrap:wrap;">
            <button
              type="button"
              class="gbtn gbtn-green"
              data-copy="${esc(SERVER_INFO.hostsBlock)}"
              data-copy-msg="Complete hosts block copied!"
            >
              Copy Hosts Block
            </button>
            <a
              class="cosmic-button"
              href="${SERVER_INFO.discordUrl}"
              target="_blank"
              rel="noopener noreferrer"
            >
              Need Help? Discord
            </a>
          </div>
        </div>
      </section>

      ${renderHostsGuide(state)}
    </div>
  `;
}
