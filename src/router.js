// Hash-based Client Router (works cleanly on file servers, Python http.server, and static Vercel deploys)
import { setState } from "./state.js";

export const ROUTES = ["/", "/quests", "/shop", "/join", "/community"];

export function parseRoute(hashStr = window.location.hash) {
  const raw = (hashStr || "#/").replace(/^#/, "");
  const clean = raw.startsWith("/") ? raw : `/${raw}`;
  return ROUTES.includes(clean) ? clean : "/";
}

export function navigate(path) {
  const target = ROUTES.includes(path) ? path : "/";
  if (window.location.hash !== `#${target}`) {
    window.location.hash = `#${target}`;
  } else {
    setState({ route: target });
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

export function initRouter() {
  const sync = () => {
    const route = parseRoute(window.location.hash);
    setState({ route, modalMode: null, directBuyItemId: null });
  };
  window.addEventListener("hashchange", sync);
  sync();
}
