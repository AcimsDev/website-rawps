import { SERVER_INFO } from "./data/rawData.js";
import { state, setState, subscribe } from "./state.js";
import { initRouter, navigate } from "./router.js";
import { renderMasthead, renderHotbar } from "./components/Navbar.js";
import { renderFooter } from "./components/Footer.js";
import { renderItemModal } from "./components/ItemModal.js";
import { renderToasts } from "./components/Toast.js";
import { renderHomePage } from "./pages/HomePage.js";
import { renderQuestPage } from "./pages/QuestPage.js";
import { renderShopPage } from "./pages/ShopPage.js";
import { renderJoinPage } from "./pages/JoinPage.js";
import { renderCommunityPage } from "./pages/CommunityPage.js";
import { copyText } from "./utils/html.js";

const PAGE_RENDERERS = {
  "/": renderHomePage,
  "/quests": renderQuestPage,
  "/shop": renderShopPage,
  "/join": renderJoinPage,
  "/community": renderCommunityPage,
};

const PAGE_TITLES = {
  "/": "RAW Private Server | Quests, Shop & Community",
  "/quests": "Quests & Daily Rewards | RAW Private Server",
  "/shop": "Limited Items Shop | RAW Private Server",
  "/join": "How to Join (159.195.91.17) | RAW Private Server",
  "/community": "Staff & House Rules | RAW Private Server",
};

const headerEl = document.getElementById("site-header");
const mainEl = document.getElementById("main-content");
const footerEl = document.getElementById("site-footer");
const hotbarEl = document.getElementById("site-hotbar");
const modalEl = document.getElementById("modal-root");
const toastEl = document.getElementById("toast-root");

let lastRoute = null;

function render(currentState) {
  // Preserve search cursor if user is actively typing in #shop-search
  const activeEl = document.activeElement;
  const preserveSearch = activeEl && activeEl.id === "shop-search";
  const selStart = preserveSearch ? activeEl.selectionStart : null;
  const selEnd = preserveSearch ? activeEl.selectionEnd : null;

  headerEl.innerHTML = renderMasthead(currentState);
  hotbarEl.innerHTML = renderHotbar(currentState);

  const pageRenderer = PAGE_RENDERERS[currentState.route] || renderHomePage;
  mainEl.innerHTML = pageRenderer(currentState);

  if (lastRoute !== currentState.route) {
    footerEl.innerHTML = renderFooter();
    document.title = PAGE_TITLES[currentState.route] || PAGE_TITLES["/"];
    lastRoute = currentState.route;
  }

  modalEl.innerHTML = renderItemModal(currentState);
  toastEl.innerHTML = renderToasts(currentState);

  if (preserveSearch) {
    const nextSearch = document.getElementById("shop-search");
    if (nextSearch) {
      nextSearch.focus({ preventScroll: true });
      if (selStart !== null && selEnd !== null) {
        nextSearch.setSelectionRange(selStart, selEnd);
      }
    }
  }
}

let statusPollTimer = null;

async function fetchLiveStatus() {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 4500);
  try {
    const res = await fetch(SERVER_INFO.statusEndpoint, {
      signal: controller.signal,
      cache: "no-store",
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    setState({
      status: {
        loading: false,
        online: Boolean(data.online),
        players: typeof data.players === "number" ? data.players : null,
        max: typeof data.max === "number" ? data.max : SERVER_INFO.maxPlayers,
        error: false,
      },
    });
  } catch {
    if (statusPollTimer) {
      window.clearInterval(statusPollTimer);
      statusPollTimer = null;
    }
    setState({
      status: {
        loading: false,
        online: null,
        players: null,
        max: SERVER_INFO.maxPlayers,
        error: true,
      },
    });
  } finally {
    window.clearTimeout(timer);
  }
}

function bindEvents() {
  document.addEventListener("click", (e) => {
    const routeLink = e.target.closest("[data-route]");
    if (routeLink) {
      e.preventDefault();
      navigate(routeLink.getAttribute("data-route"));
      return;
    }

    const copyBtn = e.target.closest("[data-copy]");
    if (copyBtn) {
      copyText(
        copyBtn.getAttribute("data-copy"),
        copyBtn.getAttribute("data-copy-msg") || "Copied!"
      );
      return;
    }

    const featureBtn = e.target.closest("[data-feature-id]");
    if (featureBtn) {
      setState({ activeFeatureId: featureBtn.getAttribute("data-feature-id") });
      return;
    }

    const questTabBtn = e.target.closest("[data-quest-tab]");
    if (questTabBtn) {
      setState({ questTab: questTabBtn.getAttribute("data-quest-tab") });
      return;
    }

    const joinOsBtn = e.target.closest("[data-join-os]");
    if (joinOsBtn) {
      setState({ joinPlatformId: joinOsBtn.getAttribute("data-join-os") });
      return;
    }

    const slotBtn = e.target.closest("[data-shop-slot]");
    if (slotBtn) {
      setState({ shopSlot: slotBtn.getAttribute("data-shop-slot") });
      return;
    }

    const resetShopBtn = e.target.closest("[data-reset-shop]");
    if (resetShopBtn) {
      setState({ shopSearch: "", shopSlot: "All", shopSort: "newest" });
      return;
    }

    const openItemBtn = e.target.closest("[data-open-item]");
    if (openItemBtn) {
      setState({ selectedItemId: openItemBtn.getAttribute("data-open-item") });
      return;
    }

    const closeModalTarget = e.target.closest("[data-close-modal]");
    if (closeModalTarget && (e.target === closeModalTarget || closeModalTarget.classList.contains("modal-close") || closeModalTarget.tagName === "BUTTON")) {
      setState({ selectedItemId: null });
    }
  });

  document.addEventListener("input", (e) => {
    if (e.target && e.target.id === "shop-search") {
      setState({ shopSearch: e.target.value });
    }
  });

  document.addEventListener("change", (e) => {
    if (e.target && e.target.id === "shop-sort") {
      setState({ shopSort: e.target.value });
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && state.selectedItemId) {
      setState({ selectedItemId: null });
    }
  });
}

// Bootstrap Application
subscribe(render);
bindEvents();
initRouter();
fetchLiveStatus();
statusPollTimer = window.setInterval(fetchLiveStatus, 30000);
