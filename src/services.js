import * as demo from "./data/demo.js";
import { SHOP_ITEMS, formatRB } from "./data/rawData.js";

export const categories = Object.freeze(["Role","Role Quest","Title","Immortal Item","Costum Item","Obral Murah"]);
const storageKey = "rawps.products.v1";
const defaults = new Map(SHOP_ITEMS.map(p=>[p.id,p]));
function valid(p) {
  if (p?.deleted) return defaults.has(p.id);
  return p && (defaults.has(p.id) || /^local-[a-z0-9-]+$/.test(p.id)) && categories.includes(p.category) &&
    typeof p.name==="string" && p.name.trim() && p.name.length<=60 &&
    typeof p.description==="string" && p.description.trim() && p.description.length<=1000 &&
    Number.isSafeInteger(p.priceNum) && p.priceNum>0 && p.priceNum<=999999999 &&
    (p.stock===null || Number.isSafeInteger(p.stock) && p.stock>=0) &&
    (p.endsAt===null || Number.isSafeInteger(p.endsAt)) &&
    ((defaults.has(p.id) && defaults.get(p.id).image === p.image) || /^data:image\/(webp|png);base64,[a-z0-9+/]+=*$/i.test(p.image));
}
function readLocal() {
  try { return JSON.parse(window.localStorage.getItem(storageKey) || "[]").filter(valid); }
  catch { return []; }
}
const limitFor = category => ["Role","Title"].includes(category) ? 1 : 5;
export function productCard(p) {
  const price = formatRB(p.priceNum);
  return {...p,limit:limitFor(p.category),priceText:price,btnPriceText:price,contents:defaults.get(p.id)?.contents ?? [{icon:p.image,qty:"x1"}]};
}
function persist(records) {
  try { window.localStorage.setItem(storageKey, JSON.stringify(records)); }
  catch { throw Error("Penyimpanan browser penuh atau diblokir. Perubahan belum disimpan."); }
  products = merge(records);
}

export function saveProduct(fields, id = null) {
  if (!localPreview) throw Error("Akses tidak tersedia.");
  const records = readLocal();
  if (id !== null && !merge(records).some(p=>p.id===id)) throw Error("Produk sudah dihapus.");
  const {name,description,image,category,priceNum,stock,endsAt} = fields;
  const p = {id:id ?? "local-"+crypto.randomUUID(),name,description,image,category,priceNum,stock,endsAt};
  if (!valid(p)) throw Error("Periksa nama, gambar, deskripsi, harga dan stok.");
  if (endsAt!==null && endsAt<=Date.now()) throw Error("Pilih waktu berakhir setelah waktu sekarang.");
  const index = records.findIndex(row=>row.id===p.id);
  if (index<0) records.unshift(p);
  else records[index]=p;
  persist(records);
  return p;
}

export function deleteProduct(id) {
  if (!localPreview) throw Error("Akses tidak tersedia.");
  const records = readLocal().filter(row=>row.id!==id);
  // Hide bundled items locally without modifying the shipped catalog.
  if (defaults.has(id)) records.push({id,deleted:true});
  persist(records);
}
export const metrics = ["Richest World Lock","Highest Gems","Highest Growpass Points"];
const ledger = [...demo.orders.map(([ref,date,title,cost])=>[ref,date,title,-cost]), ...demo.credits];
const catalog = SHOP_ITEMS.map(p=>({...p,category:categories.includes(p.category)?p.category:"Costum Item",stock:p.order%4 ? p.order+2 : null,limit:limitFor(p.category)}));
export const localPreview = ["localhost","127.0.0.1","[::1]"].includes(location.hostname);

function merge(records) {
  const overrides = new Map(records.map(p=>[p.id,p]));
  const local = records.filter(p=>!defaults.has(p.id)).map(productCard);
  const builtins = catalog.filter(p=>!overrides.get(p.id)?.deleted).map(p=>{
    const patch = overrides.get(p.id);
    return patch ? {...p,...productCard(patch)} : p;
  });
  return [...local,...builtins];
}
let products = localPreview ? merge(readLocal()) : catalog;
export function onCatalogChange(callback) {
  if (!localPreview) return;
  window.addEventListener("storage",event=>{
    if (event.key!==storageKey) return;
    products=merge(readLocal());
    callback();
  });
}
const all = () => products.slice();
const active = p => p.endsAt == null || p.endsAt > Date.now();
export const services = {
  auth: () => ({ authenticated:false, demo:true }),
  status: () => demo.status,
  leaderboard: index => (demo.scores[index] || []).map((score,i)=>[i+1,demo.players[(i+index*3)%10],score]),
  profile: () => demo.profile,
  wallet: () => ({ ledger, balance:ledger.reduce((sum,row)=>sum+row[3],0) }),
  products: all,
  product: id => all().find(p=>p.id===id && active(p)),
  catalog: (query="", category="") => all().filter(item=>active(item) &&
    (!category || item.category===category) && item.name.toLowerCase().includes(query.trim().toLowerCase())),
  checkout: () => ({ enabled:false, label:"Checkout · Coming Soon" }),
  orders: () => demo.orders,
  // Keep the original order artwork even if a product is renamed or removed locally.
  purchaseHistory: () => demo.orders.map(([ref,date,name,price,status,id])=>({
    ref,date,name,price,status,image:defaults.get(id).image,
    note:demo.audit.find(row=>row[2]===ref)?.[3] || ""
  })),
  delivery: () => demo.orders.map(([ref,,name,,status])=>[ref,name,status,demo.audit.find(row=>row[2]===ref)?.[3]]),
  owner: () => localPreview ? { audit:demo.audit, refunds:demo.refunds } : null,
};
