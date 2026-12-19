import { bi } from "./Icon.js";
import { SERVER_INFO } from "../data/rawData.js";
import { connection, methods, publicHostsURL } from "../data/connect.js";
import { esc } from "../utils/html.js";

const icons = {
  windows: "M2 4l20-3v22L2 20zM11 3v18M2 12h20",
  powertunnel: "M13 2L4 14h7l-1 8 10-13h-8z",
  vhost: "M12 2l10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5",
  ios: "M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2zM10 5h4M11 19h2",
  game: "M7 6h10q3 0 4 5l1 6q0 5-6-1H8q-6 6-6 1l1-6q1-5 4-5zM6 11h4M8 9v4M16 12h.2M18 10h.2",
  folder: "M2 6q0-2 2-2h5l3 3h9v13H2zM2 10h19",
  edit: "M4 16L17 3l4 4L8 20l-5 1zM14 6l4 4M13 21h8",
  play: "M6 3l15 9-15 9z",
  download: "M12 2v13m-5-5 5 5 5-5M3 16v5h18v-5",
  link: "M10 14l4-4M8 10l-4 4a4 4 0 0 0 6 6l4-4M16 14l4-4a4 4 0 0 0-6-6l-4 4",
  power: "M12 2v10M7 5a9 9 0 1 0 10 0",
  shield: "M12 2l9 4v6q0 6-9 10-9-4-9-10V6zM8 12l3 3 5-6",
  copy: "M9 9h12v12H9zM15 6V3H3v12h3",
};

const icon = id => `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[id]}"/></svg>`;
const external = (label, url) => `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${bi("box-arrow-up-right")} ${esc(label)}</a>`;
const copy = (value, label) => `<button type="button" data-copy="${esc(value)}" data-copy-msg="Berhasil disalin">${icon("copy")}${label}</button>`;

function config(type, hosts) {
  if (type === "profile") {
    return connection.iosProfile
      ? external("Unduh profil", connection.iosProfile)
      : "<p>Profil DNS RAWPS untuk iOS belum tersedia. Tunggu pengumuman di Discord RAWPS.</p>";
  }
  if (hosts === null) return '<p role="status">Memuat konfigurasi…</p>';
  if (!hosts) return '<p role="alert">Konfigurasi gagal dimuat.</p><button data-retry-hosts>Coba lagi</button>';
  if (type === "url") {
    const url = publicHostsURL();
    return url ? `<code>${esc(url)}</code>${copy(url, "Salin URL")}`
      : "<p>URL hosts memerlukan situs RAWPS yang sudah tersedia melalui HTTPS. Untuk file lokal, pilih VHost.</p>";
  }
  return `<code>${esc(hosts)}</code>${type === "file"
    ? `<a download="RAWPS-hosts.txt" href="${connection.file}">${icon("download")}Unduh RAWPS-hosts.txt</a>`
    : copy(hosts, "Salin hosts")}`;
}

export function renderHostsGuide(state, heading = "h2") {
  const active = methods.find(m => m.id === state.joinPlatformId) || methods[0];
  return `<section id="how-to-play" tabindex="-1" class="connect" lang="id" aria-labelledby="join-heading">
    <header class="connect-head">
      <${heading} id="join-heading">How to Play</${heading}>
      <p>Pilih perangkat dan ikuti langkahnya.</p>
    </header>
    <div class="methods" role="tablist" aria-label="Metode koneksi">
      ${methods.map(m => `<button type="button" role="tab" id="tab-${m.id}" data-join-os="${m.id}" aria-selected="${m === active}" tabindex="${m === active ? 0 : -1}" aria-controls="guide-${m.id}">
        ${icon(m.id)}<span>${m.name}<small>${m.device}</small></span></button>`).join("")}
    </div>
    ${methods.map(m => m !== active ? `<div role="tabpanel" id="guide-${m.id}" aria-labelledby="tab-${m.id}" hidden></div>` :
      `<div class="instructions" role="tabpanel" tabindex="0" aria-labelledby="tab-${m.id}" id="guide-${m.id}">
        <div><h3>${m.name}</h3><p>${esc(m.intro)}</p></div>
        <aside><small>${({url:"HOSTS ADDRESS",file:"FILE HOSTS",hosts:"KONFIGURASI HOSTS",profile:"PROFIL DNS"})[m.type]}</small>
          <div data-hosts-config>${config(m.type, state.hosts)}</div>
        </aside>
        <ol>${m.steps.map(([symbol,title,body,label,url,value], i) => `<li>
          <div class="step-art">${icon(symbol)}</div>
          <div><h4><span>0${i + 1}</span>${esc(title)}</h4><p>${esc(body)}</p>
          ${label ? external(label,url) : ""}
          ${value ? `<code>${esc(value)}</code>${copy(value,"Salin lokasi")}` : ""}</div>
        </li>`).join("")}</ol>
      </div>`).join("")}
    <details><summary>Koneksi bermasalah?</summary><p>${esc(active.help)} ${external("Bantuan Discord", SERVER_INFO.discordUrl)}</p></details>
    <details><summary>Bagaimana kembali ke Growtopia resmi?</summary><p>${esc(active.reset)}</p></details>
  </section>`;
}
