// Centralized Reactive Application State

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
  questTab: "all", // 'all' | 'available' | 'weekly' | 'story' | 'systems'
  shopSearch: "",
  shopSlot: "All",
  shopSort: "newest",
  selectedItemId: null,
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
