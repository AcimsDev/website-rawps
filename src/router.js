import { localPreview } from "./services.js";
import { setState } from "./state.js";

export const ROUTES = ["/", "/quests", "/shop", "/join", "/leaderboard", "/community", "/player", ...(localPreview ? ["/owner"] : [])];
const sections = { "/join":"how-to-play", "/leaderboard":"leaderboard" };

export function parseRoute(hashStr = window.location.hash) {
  const raw = (hashStr || "#/").replace(/^#/, "");
  const clean = raw.startsWith("/") ? raw : `/${raw}`;
  return ROUTES.includes(clean) ? clean : "/";
}

let positionIntro;
function scrollToRoute(route, animate) {
  const offset = positionIntro(route === "/" || !!sections[route]);
  const target = document.getElementById(sections[route]);
  const behavior = animate && !matchMedia("(prefers-reduced-motion: reduce)").matches ? "smooth" : "instant";
  if (target) {
    target.focus({preventScroll:true});
    target.scrollIntoView({behavior});
  } else {
    window.scrollTo({top:offset,behavior:"instant"});
  }
}

export function navigate(path) {
  const route = ROUTES.includes(path) ? path : "/";
  if (window.location.hash === "#" + route) scrollToRoute(route,true);
  else window.location.hash = "#" + route;
}

export function initRouter(intro) {
  positionIntro = intro;
  function sync(animate) {
    const route = parseRoute();
    setState({route, panel:"", modalMode:null, directBuyItemId:null});
    scrollToRoute(route,animate);
  }
  window.addEventListener("hashchange",()=>sync(true));
  sync(false);
}
