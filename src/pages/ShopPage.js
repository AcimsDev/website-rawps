import { shopAccount, rawbux } from "../components/PlayerAccount.js";
import { services, categories } from "../services.js";
import { renderShopTile } from "../components/ShopCard.js";
import { renderCartBody } from "../components/CartList.js";
import { esc } from "../utils/html.js";

export function renderResults(query, category) {
  const products = services.catalog(query,category);
  if (!products.length) return '<p role="status">Tidak ada produk yang cocok. <button data-clear-search>Reset filter</button></p>';
  return `<p role="status">${products.length} produk</p>
    ${categories.map(name => {
      const group = products.filter(p=>p.category===name);
      if (!group.length) return "";
      return `<section class="shelf"><h2>${esc(name)}</h2>
        <div class="shop-grid">${group.map(item=>renderShopTile(item)).join("")}</div></section>`;
    }).join("")}`;
}

export function renderShopPage(state) {
  return `<div class="container-quest catalog">
    <small>RAWPS SHOP · DEMO</small><h1>Katalog</h1>
    ${shopAccount()}
    <p>${rawbux(1)} = Rp1 · Top-up melalui Owner</p>
    <div class="filters">
      <input type="search" aria-label="Cari produk" placeholder="Cari produk…" value="${esc(state.query)}">
      <select aria-label="Kategori produk"><option value="">Semua kategori</option>
      ${categories.map(c=>`<option ${c===state.category?"selected":""}>${esc(c)}</option>`).join("")}</select>
    </div>
    <div id="results">${renderResults(state.query,state.category)}</div>
    <section id="cart-list"><h2>Keranjang</h2><div class="store-card cart-panel">${renderCartBody(state)}</div></section>
  </div>`;
}
