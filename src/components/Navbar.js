import { ASSETS } from "../data/rawData.js";
import { localPreview } from "../services.js";
import { getCartDetails } from "../state.js";
import { bi } from "./Icon.js";

const links = [
  ["/","Home","house"], ["/shop","Shop","shop"], ["/quests","Quests","trophy"],
  ["/community","Community","people"], ["/player","Player","person-circle"],
];

// The wave's transparent shoulders meet the luminous lip of the glass.
const wave = `<svg class="nav-indicator" viewBox="0 0 100 50" preserveAspectRatio="none" aria-hidden="true">
  <defs>
    <linearGradient id="liquid" x2="0" y2="1">
      <stop stop-color="#fff" stop-opacity=".39"/>
      <stop offset=".46" stop-color="#fff" stop-opacity=".12"/>
      <stop offset="1" stop-color="#fff" stop-opacity=".22"/>
    </linearGradient>
  </defs>
  <path d="M0 49 C11 49 1 3 35 3 H65 C99 3 89 49 100 49" fill="url(#liquid)" stroke="white" stroke-width="1.4" vector-effect="non-scaling-stroke"/>
</svg>`;

function link([route,label,icon], active) {
  const selected = route === active;
  return `<a href="#${route}" data-route="${route}" ${selected?'aria-current="page"':""}>
    ${selected ? wave : ""}${bi(icon)}<span>${label}</span>
  </a>`;
}

export function renderMasthead(state) {
  const { totalCount } = getCartDetails(state);
  const isOwner = state.route === "/owner";
  return `<header class="glass-nav">
    <a class="raw-mark" href="#/" data-route="/"><img src="${ASSETS.rawLogo}" alt="RAW Private Server"></a>
    <nav aria-label="Main navigation">
      ${links.map(item=>link(item,state.route)).join("")}
    </nav>
    <div class="nav-tools">
      ${localPreview ? `<button data-route="${isOwner?"/player":"/owner"}" aria-label="${isOwner?"Mode pemain":"Mode admin"}" title="${isOwner?"Mode pemain":"Mode admin"}">${bi(isOwner?"person-circle":"shield-lock")}<span>${isOwner?"Mode pemain":"Mode admin"}</span></button>` : ""}
      <button data-open-cart="true" aria-label="Buka keranjang (${totalCount} item)">${bi("cart3")}<span>${totalCount}</span></button>
    </div>
  </header>`;
}

// Stretch toward the destination, then let the trailing edge catch up.
export function moveNavIndicator(header, from) {
  const wave = header.querySelector(".nav-indicator");
  if (!wave || !from || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const to = wave.getBoundingClientRect();
  if (!from.width || !to.width) return;
  const dx = from.left + from.width/2 - to.left - to.width/2;
  if (Math.abs(dx)<1) return;
  const ratio = from.width/to.width;
  const tension = Math.min(.68,Math.abs(dx)/to.width*.42);
  const pose = (x,w,h,tilt) => ({
    transform: `translateX(${x}px) skewX(${tilt}deg) scale(${w},${h})`
  });
  const direction = Math.sign(dx);
  wave.animate([
    pose(dx,ratio,1,0),
    {...pose(dx*.63,ratio*.5+.5+tension,.72,direction*14),offset:.3},
    {...pose(-direction*4,.92,1.04,-direction*5),offset:.69},
    pose(0,1,1,0)
  ], {duration:510,easing:"cubic-bezier(.35,0,.22,1)"});
}
