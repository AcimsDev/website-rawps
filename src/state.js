// Centralized Reactive Application State with Cart Persistence
import { SHOP_ITEMS } from "./data/rawData.js";

const CART_STORAGE_KEY = "rawps_shop_cart_v1";

function loadInitialCart() {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const validIds = new Set(SHOP_ITEMS.map((i) => i.id));
    return parsed
      .filter((entry) => entry && validIds.has(entry.id) && Number(entry.qty) > 0)
      .map((entry) => ({ id: entry.id, qty: Math.min(99, Math.floor(Number(entry.qty))) }));
  } catch {
    return [];
  }
}

function saveCart(cart) {
  try {
    window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

const listeners = new Set();

export const state = {
  route: "/",
  status: {
    loading: true,
    online: null,
    players: null,
    max: 8000,
    error: false,
  },
  activeFeatureId: "black-card-bank",
  questTab: "all",
  cart: loadInitialCart(),
  modalMode: null, // null | 'cart' | 'qris'
  directBuyItemId: null,
  joinPlatformId: "windows",
  toasts: [],
};

export function setState(patch) {
  Object.assign(state, patch);
  listeners.forEach((fn) => fn(state));
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function getCartDetails(currentState = state) {
  const byId = new Map(SHOP_ITEMS.map((i) => [i.id, i]));
  const items = [];
  let totalCount = 0;
  let totalPrice = 0;

  for (const entry of currentState.cart) {
    const item = byId.get(entry.id);
    if (!item) continue;
    const subtotal = item.priceNum * entry.qty;
    items.push({ item, qty: entry.qty, subtotal });
    totalCount += entry.qty;
    totalPrice += subtotal;
  }

  return { items, totalCount, totalPrice };
}

export function addToCart(itemId) {
  const exists = SHOP_ITEMS.some((i) => i.id === itemId);
  if (!exists) return;
  const next = state.cart.map((e) => ({ ...e }));
  const found = next.find((e) => e.id === itemId);
  if (found) {
    found.qty = Math.min(99, found.qty + 1);
  } else {
    next.push({ id: itemId, qty: 1 });
  }
  saveCart(next);
  setState({ cart: next });
}

export function updateCartQty(itemId, delta) {
  const next = state.cart
    .map((e) => (e.id === itemId ? { ...e, qty: e.qty + delta } : e))
    .filter((e) => e.qty > 0);
  saveCart(next);
  setState({ cart: next });
}

export function removeFromCart(itemId) {
  const next = state.cart.filter((e) => e.id !== itemId);
  saveCart(next);
  setState({ cart: next });
}

export function clearCart() {
  saveCart([]);
  setState({ cart: [] });
}

let toastSeq = 0;
export function pushToast(message) {
  const id = ++toastSeq;
  state.toasts = [...state.toasts, { id, message }];
  listeners.forEach((fn) => fn(state));
  window.setTimeout(() => {
    state.toasts = state.toasts.filter((t) => t.id !== id);
    listeners.forEach((fn) => fn(state));
  }, 2600);
}
