import { mountIntro } from "./components/Intro.js";
import { renderDashboard } from "./pages/Dashboard.js";
import { loadHosts } from "./data/connect.js";
import { services } from "./services.js";
import { bindEditor, bindInventory, watchOffers } from "./components/ProductEditor.js";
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
import { renderMasthead, moveNavIndicator } from "./components/Navbar.js";
import { renderFooter } from "./components/Footer.js";
import { renderItemModal } from "./components/ItemModal.js";
import { renderCartBody } from "./components/CartList.js";
import { flyToCart } from "./components/CartFlight.js";
import { renderToasts } from "./components/Toast.js";
import { renderHomePage } from "./pages/HomePage.js";
import { renderQuestPage } from "./pages/QuestPage.js";
import { renderShopPage, renderResults } from "./pages/ShopPage.js";
import { renderCommunityPage } from "./pages/CommunityPage.js";
import { copyText } from "./utils/html.js";

const PAGE_RENDERERS = {
  "/": renderHomePage,
  "/player": renderDashboard,
  "/owner": renderDashboard,
  "/quests": renderQuestPage,
  "/shop": renderShopPage,
  "/join": renderHomePage,
  "/leaderboard": renderHomePage,
  "/community": renderCommunityPage,
};

const PAGE_TITLES = {
  "/player": "Player · Demo | RAWPS",
  "/owner": "Owner · Demo | RAWPS",
  "/": "RAW Private Server | Quests, Shop & Community",
  "/quests": "Quests & Daily Rewards | RAW Private Server",
  "/shop": "Shop · Demo | RAW Private Server",
  "/join": "How to Play | RAW Private Server",
  "/community": "Staff & House Rules | RAW Private Server",
};

const headerEl = document.getElementById("site-header");
const mainEl = document.getElementById("main-content");
const footerEl = document.getElementById("site-footer");

const modalEl = document.getElementById("modal-root");
const toastEl = document.getElementById("toast-root");

let lastRoute = null;
let returnFocus;
const background = ["site-header","main-content","site-footer"];


function render(currentState, patch = {}) {
  const previous = document.activeElement;
  if (!modalEl.firstElementChild && currentState.modalMode) {
    const key = previous.hasAttribute("data-buy-now") ? "data-buy-now" : "data-open-cart";
    returnFocus = [key, previous.getAttribute(key)];
  }
  const shopAction = currentState.route==="/shop" && lastRoute==="/shop" &&
    Object.keys(patch).every(key=>["modalMode","directBuyItemId","purchasePreviews","cart","hosts"].includes(key));
  if (shopAction && patch.cart) {
    mainEl.querySelector("#cart-list .cart-panel").innerHTML = renderCartBody(currentState);
  }
  if (!shopAction || patch.cart) {
    const previousWave = headerEl.querySelector(".nav-indicator")?.getBoundingClientRect();
    headerEl.innerHTML = renderMasthead(currentState);
    moveNavIndicator(headerEl, previousWave);
  }


  const pageRenderer = PAGE_RENDERERS[currentState.route] || renderHomePage;
  const expanded = mainEl.querySelector(".more-features")?.open;
  if (!shopAction && !(currentState.route==="/owner" && ["Tambah produk","Edit produk"].includes(currentState.panel) && mainEl.querySelector("#product-form"))) {
    mainEl.innerHTML = pageRenderer(currentState);
    bindEditor(mainEl.querySelector("#product-form"));
    bindInventory(mainEl.querySelector(".inventory"));
  }
  const features = mainEl.querySelector(".more-features");
  if (features && expanded) features.open = true;

  if (lastRoute !== currentState.route) {
    footerEl.innerHTML = renderFooter();
    document.title = PAGE_TITLES[currentState.route] || PAGE_TITLES["/"];
    lastRoute = currentState.route;
  }

  const oldCart = modalEl.querySelector(".basket .sheet-scroll");
  const scrollTop = oldCart?.scrollTop || 0;
  modalEl.innerHTML = renderItemModal(currentState);
  const newCart = modalEl.querySelector(".basket .sheet-scroll");
  if (oldCart && newCart) {
    newCart.parentElement.style.animation = "none";
    newCart.scrollTop = scrollTop;
  }
  for (const id of background) document.getElementById(id).inert = !!currentState.modalMode;
  const intro = document.querySelector(".arrival");
  if (intro) intro.inert = !!currentState.modalMode;
  if (currentState.modalMode) {
    modalEl.querySelector(".modal-close")?.focus({preventScroll:true});
  } else if (returnFocus) {
    const [key, value] = returnFocus;
    const target = [...document.querySelectorAll("[" + key + "]")].find(el=>el.getAttribute(key)===value && el.offsetWidth);
    target?.focus({preventScroll:true});
    returnFocus = null;
  }
  toastEl.innerHTML = renderToasts(currentState);
}

async function refreshHosts() {
  try {
    setState({ hosts: await loadHosts() });
  } catch {
    setState({ hosts: "" });
  }
}

function bindEvents() {
  document.addEventListener("change",e=>{
    if(e.target.id==="admin-section") setState({panel:e.target.value});
  });
  document.addEventListener("input", e => {
    if (!e.target.closest(".filters")) return;
    const filters = e.target.closest(".filters");
    setState({ query: filters.querySelector("input").value, category: filters.querySelector("select").value });
  });
  document.addEventListener("keydown", event => {
    const tab = event.target.closest("[data-join-os]");
    if (!tab) return;
    const tabs = [...tab.parentElement.children];
    const i = tabs.indexOf(tab);
    const index = { ArrowRight: (i + 1) % tabs.length, ArrowLeft: (i + tabs.length - 1) % tabs.length,
      Home: 0, End: tabs.length - 1 }[event.key];
    if (typeof index === "number") {
      event.preventDefault();
      tabs[index].click();
    }
  });

  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-clear-search]")) {
      setState({ query: "", category: "", route: state.route });
      mainEl.querySelector(".filters input").focus();
      return;
    }
    if (e.target.closest("[data-browse]")) {
      setState({modalMode:null,query:"",category:""});
      navigate("/shop");
      return;
    }
    const option = e.target.closest("[data-rank],[data-panel]");
    if (option) {
      const { rank, panel } = option.dataset;
      setState(panel ? { panel } : { rank: Number(rank) });
      if (panel==="Tambah produk") mainEl.querySelector("#product-form input")?.focus();
      else mainEl.querySelector(".switches [aria-pressed=true]")?.focus({preventScroll:true});
      return;
    }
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
      mainEl.querySelector(".more-features [aria-selected=true]")?.focus({preventScroll:true});
      return;
    }

    const questTabBtn = e.target.closest("[data-quest-tab]");
    if (questTabBtn) {
      setState({ questTab: questTabBtn.getAttribute("data-quest-tab") });
      return;
    }

    if (e.target.closest("[data-retry-hosts]")) return refreshHosts();
    const joinOsBtn = e.target.closest("[data-join-os]");
    if (joinOsBtn) {
      const id = joinOsBtn.dataset.joinOs;
      setState({ joinPlatformId: id });
      document.getElementById("tab-" + id).focus({preventScroll: true});
      return;
    }

    const buyNowBtn = e.target.closest("[data-buy-now]");
    if (buyNowBtn) {
      const id = buyNowBtn.getAttribute("data-buy-now");
      setState({ modalMode: "detail", directBuyItemId: id });
      return;
    }

    const direct = e.target.closest("[data-direct-buy]");
    if (direct) {
      const item = services.product(direct.dataset.directBuy);
      if (!item || item.stock === 0) return pushToast("Produk tidak tersedia.");
      const preview = {
        preview:true, ref:"Demo", date:new Date().toLocaleString("id-ID",{dateStyle:"medium",timeStyle:"short"}),
        name:item.name, price:item.priceNum, image:item.image, note:"Simulasi sesi ini. Saldo tetap."
      };
      setState({modalMode:"purchase-preview",purchasePreviews:[preview,...state.purchasePreviews]});
      return;
    }

    const addCartBtn = e.target.closest("[data-add-cart]");
    if (addCartBtn) {
      const id = addCartBtn.getAttribute("data-add-cart");
      const item = services.product(id);
      if (!item || item.stock===0) return pushToast("Produk tidak tersedia.");
      const source = addCartBtn.closest(".item-sheet,.product-tile").querySelector(".item-showcase img,.item-art");
      const rect = source?.getBoundingClientRect();
      const start = rect && rect.top>=0 && rect.bottom<=innerHeight ? rect : addCartBtn.getBoundingClientRect();
      if (!addToCart(id)) return pushToast("Batas pembelian demo tercapai.");
      if (state.modalMode === "detail") setState({modalMode:null,directBuyItemId:null});
      flyToCart(item.image,start);
      pushToast(`${item.name} masuk ke keranjang!`);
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
subscribe((current, patch) => {
  if (patch?.toasts) toastEl.innerHTML = renderToasts(current);
  else if (current.route==="/shop" && patch && "query" in patch && Object.keys(patch).every(key=>["query","category"].includes(key))) {
    document.getElementById("results").innerHTML = renderResults(current.query,current.category);
  }
  else render(current, patch);
});
const positionIntro = mountIntro();
bindEvents();
initRouter(positionIntro);
watchOffers();
refreshHosts();
