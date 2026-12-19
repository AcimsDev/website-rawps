// HTML escaping & clipboard helper
import { pushToast } from "../state.js";

const ESC_MAP = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

export function esc(val) {
  return String(val ?? "").replace(/[&<>"']/g, (ch) => ESC_MAP[ch]);
}

export async function copyText(text, successMsg = "Copied to clipboard!") {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      const copied = document.execCommand("copy");
      ta.remove();
      if (!copied) throw new Error("Copy failed");
    }
    pushToast(successMsg);
  } catch {
    pushToast("Gagal menyalin. Pilih teks dan salin secara manual.");
  }
}
