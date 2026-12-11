import { SERVER_INFO, SHOP_ITEMS } from "./data/rawData.js";
import {
  state,
  setState,
  subscribe,
  addToCart,
  updateCartQty,
  removeFromCart,
  clearCart,
  pushToast,
} from "./state.js";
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
  "/shop": "Shop & QRIS | RAW Private Server",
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

    const buyNowBtn = e.target.closest("[data-buy-now]");
    if (buyNowBtn) {
      const id = buyNowBtn.getAttribute("data-buy-now");
      setState({ modalMode: "qris", directBuyItemId: id });
      return;
    }

    const addCartBtn = e.target.closest("[data-add-cart]");
    if (addCartBtn) {
      const id = addCartBtn.getAttribute("data-add-cart");
      const item = SHOP_ITEMS.find((i) => i.id === id);
      addToCart(id);
      pushToast(item ? `${item.name} masuk ke keranjang!` : "Ditambahkan ke keranjang!");
      return;
    }

    const openCartBtn = e.target.closest("[data-open-cart]");
    if (openCartBtn) {
      setState({ modalMode: "cart", directBuyItemId: null });
      return;
    }

    const decBtn = e.target.closest("[data-cart-dec]");
    if (decBtn) {
      updateCartQty(decBtn.getAttribute("data-cart-dec"), -1);
      return;
    }

    const incBtn = e.target.closest("[data-cart-inc]");
    if (incBtn) {
      updateCartQty(incBtn.getAttribute("data-cart-inc"), 1);
      return;
    }

    const removeBtn = e.target.closest("[data-cart-remove]");
    if (removeBtn) {
      removeFromCart(removeBtn.getAttribute("data-cart-remove"));
      return;
    }

    const clearBtn = e.target.closest("[data-cart-clear]");
    if (clearBtn) {
      clearCart();
      pushToast("Keranjang dikosongkan.");
      return;
    }

    const checkoutBtn = e.target.closest("[data-checkout-qris]");
    if (checkoutBtn) {
      setState({ modalMode: "qris", directBuyItemId: null });
      return;
    }

    const closeModalTarget = e.target.closest("[data-close-modal]");
    if (
      closeModalTarget &&
      (e.target === closeModalTarget ||
        closeModalTarget.classList.contains("modal-close") ||
        closeModalTarget.tagName === "BUTTON")
    ) {
      setState({ modalMode: null, directBuyItemId: null });
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && state.modalMode) {
      setState({ modalMode: null, directBuyItemId: null });
    }
  });
}

// Bootstrap Application
subscribe(render);
bindEvents();
initRouter();
fetchLiveStatus();
statusPollTimer = window.setInterval(fetchLiveStatus, 30000);
