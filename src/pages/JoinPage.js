import { renderHostsGuide } from "../components/HostsGuide.js";

export function renderJoinPage(state) {
  return `<div class="container-quest">${renderHostsGuide(state, "h1")}</div>`;
}
