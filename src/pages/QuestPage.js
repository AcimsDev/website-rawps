import { ASSETS, FEATURES, QUEST_TRACKS, SERVER_INFO } from "../data/rawData.js";
import { esc } from "../utils/html.js";

const QUEST_TABS = [
  { id: "all", label: "All Tracks", icon: ASSETS.questScroll },
  { id: "available", label: "Available", icon: ASSETS.docPencil },
  { id: "weekly", label: "Weekly", icon: ASSETS.podium },
  { id: "story", label: "Story", icon: ASSETS.bulletin },
  { id: "systems", label: "In-House Systems", icon: ASSETS.chest },
];

export function renderQuestPage(state) {
  const activeTab = state.questTab || "all";

  const visibleTracks =
    activeTab === "all"
      ? QUEST_TRACKS
      : QUEST_TRACKS.filter((t) => t.id === activeTab);

  const progressionSystems = FEATURES.filter((f) => f.id !== "quests");

  return `
    <div class="container-quest page-stack">
      <div class="quest-layout">
        <!-- LEFT SIDEBAR: DAILY CHEST & 7-DAY DAILY REWARDS (Quest UI Sidebar) -->
        <aside class="window chest" aria-labelledby="chest-heading">
          <header class="window-title">
            <div class="window-title-left">
              <img class="px-art" src="${ASSETS.chest}" alt="" />
              <h2 id="chest-heading">Daily Rewards</h2>
            </div>
          </header>

          <div class="chest-stage">
            <div class="chest-ring">
              <div class="chest-ring-inner">
                <img class="px-art" src="${ASSETS.chest}" alt="RAW Private Daily Rewards Chest" />
              </div>
            </div>
            <span class="chest-ribbon">7-Day Streak System</span>
          </div>

          <div class="panel-well" style="margin-bottom: 12px;">
            <strong style="display:block; font-size: var(--fs-md); margin-bottom:4px;">
              7-Day Login Milestone
            </strong>
            <p style="margin:0 0 10px; font-size: var(--fs-sm); color: var(--cream);">
              Log in for seven days in a row and claim a bigger prize on the final day.
            </p>

            <div class="slot-pips" aria-label="7-Day Login Streak Slots">
              ${[1, 2, 3, 4, 5, 6, 7]
                .map(
                  (day) => `
                <div class="pip ${day === 7 ? "is-grand" : ""}" title="Day ${day}${day === 7 ? " — Final Bigger Prize" : ""}">
                  D${day}
                </div>
              `
                )
                .join("")}
            </div>

            <div class="gbar" aria-label="7-day milestone indicator">
              <div class="gbar-fill is-striped" style="width: 100%;"></div>
              <span class="gbar-label">Day 7 = Bigger Final Prize</span>
            </div>
          </div>

          <div class="panel-deep" style="display:flex; align-items:center; gap:12px; margin-bottom: 12px;">
            <img class="px-art" src="${ASSETS.wizard}" alt="Quest Guide NPC" style="width:50px; height:50px; object-fit:contain;" />
            <p style="margin:0; font-size: var(--fs-xs); color: var(--ice);">
              Live quest progress and daily reward claims run inside the RAW Private game server (${esc(SERVER_INFO.ip)}).
            </p>
          </div>

          <div style="display:flex; flex-direction:column; gap:8px;">
            <a href="#/join" data-route="/join" class="gbtn gbtn-green" style="width:100%;">
              Connect &amp; Claim In-Game
            </a>
            <a
              href="${SERVER_INFO.discordUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="gbtn gbtn-blue"
              style="width:100%;"
            >
              Ask in Discord
            </a>
          </div>
        </aside>

        <!-- RIGHT PANEL: QUEST JOURNAL WINDOW (.journal-window + .qrow) -->
        <section class="window journal-window" aria-labelledby="journal-heading">
          <header class="window-title">
            <div class="window-title-left">
              <img class="px-art" src="${ASSETS.questScroll}" alt="" />
              <h1 id="journal-heading">RAW Private Quest Journal</h1>
            </div>
            <span class="qpill qpill--lime">In-Game Live Tracking</span>
          </header>

          <p style="margin: 0 0 14px; color: var(--cream);">
            Pick up quests from <strong>Available</strong>, <strong>Weekly</strong> or <strong>Story</strong>, follow each task and claim the reward.
          </p>

          <div class="tabs" role="tablist" aria-label="Quest Categories">
            ${QUEST_TABS.map(
              (tab) => `
              <button
                type="button"
                role="tab"
                aria-selected="${activeTab === tab.id ? "true" : "false"}"
                class="tab-btn ${activeTab === tab.id ? "is-active" : ""}"
                data-quest-tab="${esc(tab.id)}"
              >
                <img class="px-art" src="${tab.icon}" alt="" />
                <span>${esc(tab.label)}</span>
              </button>
            `
            ).join("")}
          </div>

          ${
            activeTab !== "systems"
              ? `
            <div class="panel-well" style="margin-bottom: 14px; display:flex; align-items:center; justify-content:space-between; gap:12px; flex-wrap:wrap;">
              <div style="font-size: var(--fs-sm); color: var(--ice);">
                <strong>Note:</strong> RAW Private does not expose individual player quest logs publicly on the web. Below are the official quest tracks available in-game.
              </div>
              <span class="qpill qpill--gold">IP: ${esc(SERVER_INFO.ip)}</span>
            </div>

            <div class="qlist">
              ${visibleTracks
                .map(
                  (track) => `
                <article class="qrow ${track.markerClass}">
                  <div class="qrow-art">
                    <img class="px-art" src="${track.icon}" alt="${esc(track.title)}" />
                  </div>

                  <div>
                    <div class="qrow-meta">
                      <span class="qpill qpill--lime">${esc(track.label)}</span>
                      <span class="qpill qpill--gold">${esc(track.badge)}</span>
                      <span class="qpill qpill--ice">${esc(track.requirement)}</span>
                    </div>
                    <h2 class="qrow-title">${esc(track.title)}</h2>
                    <p class="qrow-desc">${esc(track.description)}</p>
                    <div class="gbar">
                      <div class="gbar-fill is-striped" style="width: 100%;"></div>
                      <span class="gbar-label">Trackable &amp; Claimable In-Game</span>
                    </div>
                  </div>

                  <div class="qrow-side">
                    <div class="qrow-rewards">
                      ${track.rewards
                        .map(
                          (rew) => `
                        <div class="slot" title="${esc(rew.label)}">
                          <img class="px-art" src="${rew.icon}" alt="${esc(rew.label)}" />
                        </div>
                      `
                        )
                        .join("")}
                    </div>
                    <a href="#/join" data-route="/join" class="gbtn gbtn-green gbtn-sm">
                      How to Play
                    </a>
                  </div>
                </article>
              `
                )
                .join("")}
            </div>
          `
              : ""
          }

          ${
            activeTab === "all" || activeTab === "systems"
              ? `
            <div style="margin-top: ${activeTab === "all" ? "22px" : "0"};">
              <h2 style="margin: 0 0 10px; font-size: 18px; font-weight: 900; text-shadow: var(--ts);">
                Connected In-House Progression Systems
              </h2>
              <div class="qlist">
                ${progressionSystems
                  .map(
                    (sys) => `
                  <article class="qrow is-weekly">
                    <div class="qrow-art">
                      <img class="px-art" src="${sys.icon}" alt="${esc(sys.title)}" />
                    </div>
                    <div>
                      <div class="qrow-meta">
                        <span class="qpill qpill--gold">${esc(sys.badge)}</span>
                      </div>
                      <h3 class="qrow-title">${esc(sys.title)}</h3>
                      <p class="qrow-desc" style="margin-bottom:0;">${esc(sys.summary)}</p>
                    </div>
                    <div class="qrow-side">
                      <div class="slot" title="${esc(sys.title)}">
                        <img class="px-art" src="${sys.icon}" alt="" />
                      </div>
                    </div>
                  </article>
                `
                  )
                  .join("")}
              </div>
            </div>
          `
              : ""
          }
        </section>
      </div>
    </div>
  `;
}
