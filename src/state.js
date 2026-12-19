import { services } from "./services.js";
// Centralized Reactive Application State with Cart Persistence
export function cartLimit(id) {
  const item = services.product(id);
  return item ? Math.min(item.limit,item.stock ?? Infinity) : 0;
}

const CART_STORAGE_KEY = "rawps_shop_cart_v1";

function loadInitialCart() {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const quantities = new Map();
    for (const entry of parsed) {
      if (!entry || !Number.isSafeInteger(entry.qty) || entry.qty <= 0 || !services.product(entry.id)) continue;
      quantities.set(entry.id, Math.min(cartLimit(entry.id), (quantities.get(entry.id) || 0) + entry.qty));
    }
    return Array.from(quantities, ([id,qty])=>({id,qty})).filter(e=>e.qty>0);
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
  status: services.status(),
  query: "", category: "", rank: 0, panel: "",
  activeFeatureId: "black-card-bank",
  questTab: "all",
  cart: loadInitialCart(),
  purchasePreviews: [],
  modalMode: null, // null | 'cart' | 'detail'
  directBuyItemId: null,
  hosts: null,
  joinPlatformId: "windows",
  toasts: [],
};

export function setState(patch) {
  Object.assign(state, patch);
  listeners.forEach((fn) => fn(state, patch));
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

export function getCartDetails(currentState = state) {

  const items = [];
  let totalCount = 0;
  let totalPrice = 0;

  for (const entry of currentState.cart) {
    const item = services.product(entry.id);
    if (!item) continue;
    const subtotal = item.priceNum * entry.qty;
    items.push({ item, qty: entry.qty, subtotal });
    totalCount += entry.qty;
    totalPrice += subtotal;
  }

  return { items, totalCount, totalPrice };
}

export function addToCart(itemId) {
  const limit = cartLimit(itemId);
  if (!limit) return false;
  const next = state.cart.map((e) => ({ ...e }));
  const found = next.find((e) => e.id === itemId);
  if (found) {
    if (found.qty >= limit) return false;
    found.qty++;
  } else {
    next.push({ id: itemId, qty: 1 });
  }
  saveCart(next);
  setState({ cart: next });
  return true;
}

export function updateCartQty(itemId, delta) {
  const next = state.cart
    .map((e) => (e.id === itemId ? { ...e, qty: Math.min(cartLimit(itemId), e.qty + delta) } : e))
    .filter((e) => e.qty > 0);
  saveCart(next);
  setState({ cart: next });
}

export function removeFromCart(itemId) {
  const next = state.cart.filter((e) => e.id !== itemId);
  saveCart(next);
  setState({ cart: next });
}

export function reconcileCart() {
  const cart = state.cart.map(({id,qty})=>({id,qty:Math.min(qty,cartLimit(id))})).filter(e=>e.qty>0);
  saveCart(cart);
  return cart;
}

export function clearCart() {
  saveCart([]);
  setState({ cart: [] });
}

let toastSeq = 0;
export function pushToast(message) {
  const id = ++toastSeq;
  state.toasts = [...state.toasts, { id, message }];
  listeners.forEach((fn) => fn(state, { toasts: true }));
  window.setTimeout(() => {
    state.toasts = state.toasts.filter((t) => t.id !== id);
    listeners.forEach((fn) => fn(state, { toasts: true }));
  }, 2600);
}
