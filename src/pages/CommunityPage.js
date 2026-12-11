import {
  ASSETS,
  FOUNDER,
  HOUSE_RULES,
  SERVER_INFO,
  STAFF_MEMBERS,
} from "../data/rawData.js";
import { esc } from "../utils/html.js";

export function renderCommunityPage() {
  return `
    <div class="container-quest page-stack">
      <!-- STAFF SECTION -->
      <section class="window" aria-labelledby="staff-heading">
        <header class="window-title">
          <div class="window-title-left">
            <img class="px-art" src="${ASSETS.merchant}" alt="" />
            <h1 id="staff-heading">The People Behind RAW</h1>
          </div>
          <span class="qpill qpill--gold">Founder &amp; ${STAFF_MEMBERS.length} Staff</span>
        </header>

        <!-- Featured Founder Card -->
        <div class="panel-well" style="display:flex; align-items:center; gap:18px; flex-wrap:wrap; margin-bottom:18px; border-color: var(--gold);">
          <div class="slot" style="width:76px; height:76px;">
            <img class="px-art" src="${FOUNDER.avatar}" alt="${esc(FOUNDER.name)}" />
          </div>
          <div style="flex:1 1 260px;">
            <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:4px;">
              <span class="qpill qpill--gold">${esc(FOUNDER.role)}</span>
              <span class="qpill qpill--ice">${esc(FOUNDER.handle)}</span>
            </div>
            <h2 style="margin:0 0 4px; font-size:24px; font-weight:900; text-shadow:var(--ts);">
              ${esc(FOUNDER.name)}
            </h2>
            <p style="margin:0; color:var(--cream);">${esc(FOUNDER.bio)}</p>
          </div>
        </div>

        <!-- 8 Staff Grid -->
        <div class="staff-grid">
          ${STAFF_MEMBERS.map(
            (member) => `
            <article class="staff-card">
              <div class="staff-avatar">
                <img class="px-art" src="${member.avatar}" alt="${esc(member.name)}" />
              </div>
              <div>
                <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap; margin-bottom:3px;">
                  <strong style="font-size: 16px;">${esc(member.name)}</strong>
                  <span class="qpill qpill--ice">${esc(member.role)}</span>
                </div>
                <div style="font-size: 12px; color: var(--mute); font-family: var(--font-mono); margin-bottom: 4px;">
                  ${esc(member.handle)}
                </div>
                <p style="margin:0; font-size: var(--fs-sm); color: var(--cream);">${esc(member.bio)}</p>
              </div>
            </article>
          `
          ).join("")}
        </div>

        <p style="margin: 14px 0 0; font-size: var(--fs-sm); color: var(--ice);">
          More moderators and helpers are listed in our
          <a
            href="${SERVER_INFO.discordUrl}"
            target="_blank"
            rel="noopener noreferrer"
            style="color: var(--gold); text-decoration: underline;"
          >Discord</a>.
        </p>
      </section>

      <!-- HOUSE RULES -->
      <section class="window" aria-labelledby="rules-heading">
        <header class="window-title">
          <div class="window-title-left">
            <img class="px-art" src="${ASSETS.bulletin}" alt="" />
            <h2 id="rules-heading">House Rules</h2>
          </div>
          <span class="qpill qpill--lime">Keep it fair</span>
        </header>

        <p style="margin: 0 0 14px; color: var(--cream);">
          Keep it fair and everyone keeps playing.
        </p>

        <div class="qlist">
          ${HOUSE_RULES.map(
            (rule, index) => `
            <div class="qrow is-available" style="grid-template-columns: 48px minmax(0, 1fr);">
              <div class="qrow-art" style="width:48px; height:48px; font-weight:900; font-size:20px; color:var(--gold);">
                #${index + 1}
              </div>
              <div>
                <p style="margin:0; font-size: var(--fs-md); color:#ffffff; text-shadow:var(--ts);">
                  ${esc(rule)}
                </p>
              </div>
            </div>
          `
          ).join("")}
        </div>

        <div class="panel-well" style="margin-top: 16px; display:flex; align-items:center; justify-content:space-between; gap:14px; flex-wrap:wrap;">
          <div style="display:flex; align-items:center; gap:12px;">
            <img class="px-art" src="${ASSETS.envelope}" alt="" style="width:38px; height:38px;" />
            <div>
              <strong style="display:block;">Official RAW Private Discord</strong>
              <span style="font-size:var(--fs-sm); color:var(--cream);">
                Appeals, bug reports, Limited Item orders, and live community announcements.
              </span>
            </div>
          </div>
          <a
            class="cosmic-button"
            href="${SERVER_INFO.discordUrl}"
            target="_blank"
            rel="noopener noreferrer"
          >
            Join Discord
          </a>
        </div>
      </section>
    </div>
  `;
}
