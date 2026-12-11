import { esc } from "../utils/html.js";

export function renderToasts(state) {
  return state.toasts
    .map((t) => `<div class="notice-toast" role="status">${esc(t.message)}</div>`)
    .join("");
}
