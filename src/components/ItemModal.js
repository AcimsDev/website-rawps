import { ASSETS, SERVER_INFO, SHOP_ITEMS, formatIDR } from "../data/rawData.js";
import { getCartDetails } from "../state.js";
import { renderCartBody } from "./CartList.js";
import { esc } from "../utils/html.js";

function renderCartModal(state) {
  return `
    <div class="modal-backdrop" data-close-modal="true" role="dialog" aria-modal="true" aria-labelledby="cart-modal-title">
      <div class="store-modal">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; margin-bottom:16px;">
          <h2 id="cart-modal-title" style="margin:0; font-size:26px; font-weight:900; color:var(--card-heading);">
            List Keranjang Belanja
          </h2>
          <button type="button" class="modal-close" data-close-modal="true" aria-label="Tutup keranjang">×</button>
        </div>

        ${renderCartBody(state)}
      </div>
    </div>
  `;
}

function renderQrisModal(state) {
  let orderLines = [];
  let total = 0;

  if (state.directBuyItemId) {
    const item = SHOP_ITEMS.find((i) => i.id === state.directBuyItemId);
    if (item) {
      orderLines = [{ item, qty: 1, subtotal: item.priceNum }];
      total = item.priceNum;
    }
  } else {
    const details = getCartDetails(state);
    orderLines = details.items;
    total = details.totalPrice;
  }

  if (!orderLines.length) return "";

  const orderSummaryText = [
    "=== RAW PRIVATE ORDER ===",
    ...orderLines.map(
      ({ item, qty, subtotal }) => `- ${item.name} (${item.category}) x${qty} = ${formatIDR(subtotal)}`
    ),
    `TOTAL: ${formatIDR(total)}`,
    `Metode: QRIS (Botak Shop)`,
    `Discord: ${SERVER_INFO.discordHandle}`,
  ].join("\n");

  return `
    <div class="modal-backdrop" data-close-modal="true" role="dialog" aria-modal="true" aria-labelledby="qris-modal-title">
      <div class="store-modal" style="max-width: 760px;">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; margin-bottom:16px;">
          <h2 id="qris-modal-title" style="margin:0; font-size:24px; font-weight:900; color:var(--card-heading);">
            Pembayaran QRIS — RAW Private
          </h2>
          <button type="button" class="modal-close" data-close-modal="true" aria-label="Tutup modal QRIS">×</button>
        </div>

        <div class="qris-grid">
          <div>
            <div class="qris-frame">
              <img src="${ASSETS.qris}" alt="QRIS Pembayaran RAW Private Botak Shop" />
            </div>
            <a
              href="${ASSETS.qris}"
              target="_blank"
              rel="noopener noreferrer"
              class="cosmic-button cosmic-button--outline"
              style="width:100%; margin-top:10px; font-size:14px;"
            >
              Buka Gambar QRIS ↗
            </a>
          </div>

          <div>
            <div style="font-size:12px; font-weight:800; color:var(--card-text-muted); text-transform:uppercase; margin-bottom:8px;">
              Ringkasan Pesanan
            </div>

            <div class="cart-list" style="margin-bottom:14px;">
              ${orderLines
                .map(
                  ({ item, qty, subtotal }) => `
                <div class="cart-row" style="grid-template-columns: 44px minmax(0, 1fr) auto;">
                  <div class="cart-thumb" style="width:44px; height:44px;">
                    <img class="px-art" src="${item.image}" alt="${esc(item.name)}" />
                  </div>
                  <div>
                    <div style="font-weight:900; font-size:14px; color:var(--card-heading);">
                      ${esc(item.name)} × ${qty}
                    </div>
                    <div style="font-size:12px; color:var(--card-text-muted);">${esc(item.category)}</div>
                  </div>
                  <strong style="font-family:var(--font-mono); color:var(--stock-green); font-size:14px;">
                    ${esc(formatIDR(subtotal))}
                  </strong>
                </div>
              `
                )
                .join("")}
            </div>

            <div style="padding:12px 14px; border-radius:8px; background:var(--card-inner-bg); border:2px solid var(--card-border); margin-bottom:14px;">
              <div style="font-size:12px; font-weight:800; color:var(--card-text-muted); text-transform:uppercase;">
                Total Transfer QRIS
              </div>
              <div style="font-family:var(--font-mono); font-size:26px; font-weight:700; color:var(--stock-green);">
                ${esc(formatIDR(total))}
              </div>
            </div>

            <ol style="margin:0 0 16px; padding-left:18px; font-size:13px; color:var(--card-text); display:flex; flex-direction:column; gap:5px;">
              <li>Scan QRIS di samping melalui e-wallet atau mobile banking sesuai nominal total.</li>
              <li>Salin ringkasan pesanan di bawah ini.</li>
              <li>Kirim bukti transfer &amp; ringkasan pesanan melalui tiket di Discord resmi <strong>${esc(SERVER_INFO.discordHandle)}</strong>.</li>
            </ol>

            <div style="display:flex; flex-wrap:wrap; gap:10px;">
              <button
                type="button"
                class="cosmic-button cosmic-button--outline"
                data-copy="${esc(orderSummaryText)}"
                data-copy-msg="Ringkasan order disalin!"
              >
                Copy Ringkasan Order
              </button>
              <a
                class="cosmic-button"
                href="${SERVER_INFO.discordUrl}"
                target="_blank"
                rel="noopener noreferrer"
              >
                Konfirmasi di Discord
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}

export function renderItemModal(state) {
  if (state.modalMode === "cart") {
    return renderCartModal(state);
  }
  if (state.modalMode === "qris") {
    return renderQrisModal(state);
  }
  return "";
}
