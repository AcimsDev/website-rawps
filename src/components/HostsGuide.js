import { ASSETS, JOIN_PLATFORMS, SERVER_INFO } from "../data/rawData.js";
import { esc } from "../utils/html.js";

export function renderHostsGuide(state) {
  const activePlatform =
    JOIN_PLATFORMS.find((p) => p.id === state.joinPlatformId) || JOIN_PLATFORMS[0];

  return `
    <section class="window" aria-labelledby="join-heading">
      <header class="window-title">
        <div class="window-title-left">
          <img class="px-art" src="${ASSETS.guideBook}" alt="" />
          <h2 id="join-heading">Connect in One Minute</h2>
        </div>
        <button
          type="button"
          class="gbtn gbtn-yellow gbtn-sm"
          data-copy="${esc(SERVER_INFO.ip)}"
          data-copy-msg="IP ${esc(SERVER_INFO.ip)} copied!"
        >
          Copy IP: ${esc(SERVER_INFO.ip)}
        </button>
      </header>

      <p style="margin: 0 0 14px; color: var(--cream);">
        RAW runs on its own dedicated IP, so joining takes a single hosts entry. No launcher, no download.
      </p>

      <div class="tabs" role="tablist" aria-label="Select Operating System">
        ${JOIN_PLATFORMS.map(
          (platform) => `
          <button
            type="button"
            role="tab"
            aria-selected="${platform.id === activePlatform.id ? "true" : "false"}"
            class="tab-btn ${platform.id === activePlatform.id ? "is-active" : ""}"
            data-join-os="${esc(platform.id)}"
          >
            ${esc(platform.label)}
          </button>
        `
        ).join("")}
      </div>

      <div class="panel-well" role="tabpanel">
        <ol class="step-list">
          ${activePlatform.steps.map((step) => `<li>${esc(step)}</li>`).join("")}
        </ol>

        ${
          activePlatform.links.length
            ? `
          <div style="display:flex; flex-wrap:wrap; gap:8px; margin-top:12px;">
            ${activePlatform.links
              .map(
                (link) => `
              <a
                class="gbtn gbtn-blue gbtn-sm"
                href="${link.url}"
                target="_blank"
                rel="noopener noreferrer"
              >
                ${esc(link.label)} ↗
              </a>
            `
              )
              .join("")}
          </div>
        `
            : ""
        }

        <div style="margin-top:16px;">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap;">
            <strong style="font-size:14px; color: var(--ice);">Hosts Block (All Platforms)</strong>
            <button
              type="button"
              class="gbtn gbtn-green gbtn-sm"
              data-copy="${esc(SERVER_INFO.hostsBlock)}"
              data-copy-msg="Hosts block copied to clipboard!"
            >
              Copy Hosts Block
            </button>
          </div>
          <pre class="hosts-code"><code>${esc(SERVER_INFO.hostsBlock)}</code></pre>
        </div>

        <p style="margin: 8px 0 0; font-size: var(--fs-sm); color: var(--mute);">
          Stuck? Ask in our
          <a
            href="${SERVER_INFO.discordUrl}"
            target="_blank"
            rel="noopener noreferrer"
            style="color: var(--gold); text-decoration: underline;"
          >Discord</a>
          and a staff member will help.
        </p>
      </div>
    </section>
  `;
}
