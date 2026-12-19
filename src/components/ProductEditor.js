import { categories, productCard, saveProduct, deleteProduct, services, onCatalogChange } from "../services.js";
import { renderShopTile } from "./ShopCard.js";
import { countdown, remaining } from "./Countdown.js";
import { esc } from "../utils/html.js";
import { pushToast, setState, state, reconcileCart } from "../state.js";
import { ASSETS } from "../data/rawData.js";

export function productList() {
  return `<div class="inventory">${services.products().map(p=>`<article>
    <img src="${esc(p.image)}" alt=""><div><b>${esc(p.name)}</b><small>${esc(p.category)}</small></div>
    <div><b>${p.priceText}</b><small>Stok ${p.stock??"∞"}</small></div>
    <div class="product-status">${p.endsAt ? countdown(p.endsAt) : p.stock===0?"Habis":"Aktif"}</div>
    <div class="inventory-actions">
      <button data-edit="${esc(p.id)}" aria-label="Edit ${esc(p.name)}">Edit</button>
      <button data-delete="${esc(p.id)}" aria-label="Hapus ${esc(p.name)}">Hapus</button>
    </div>
  </article>`).join("")}</div>`;
}

export function bindInventory(list) {
  if (!list || !services.owner()) return;
  list.onclick = event => {
    const action = event.target.closest("[data-edit],[data-delete]");
    if (!action) return;
    const item = services.products().find(p=>p.id===(action.dataset.edit || action.dataset.delete));
    if (!item) return;
    if (action.dataset.edit) {
      setState({panel:"Edit produk",editId:item.id});
      document.querySelector(".admin-top")?.scrollIntoView({block:"start",behavior:"instant"});
      document.querySelector("#product-form input")?.focus({preventScroll:true});
      return;
    }
    const dialog = document.createElement("dialog");
    dialog.className="delete-dialog frost";
    dialog.setAttribute("aria-labelledby","delete-title");
    dialog.innerHTML = `<h2 id="delete-title">Hapus produk?</h2>
      <p><b>${esc(item.name)}</b> akan dihapus dari katalog dan keranjang di browser ini.</p>
      <p role="alert"></p>
      <div><button autofocus>Batal</button><button class="danger">Hapus produk</button></div>`;
    document.body.append(dialog);
    dialog.onclose=()=>dialog.remove();
    dialog.querySelector("button").onclick=()=>dialog.close();
    dialog.querySelector(".danger").onclick=()=>{
      try { deleteProduct(item.id); }
      catch (error) { dialog.querySelector("[role=alert]").textContent=error.message;return; }
      dialog.close();
      setState({cart:reconcileCart()});
      pushToast(item.name+" dihapus.");
    };
    dialog.showModal();
  };
}

export function productEditor(id) {
  return `<form id="product-form" class="editor" data-id="${esc(id)}">
    <div class="fields frost">
      <label>Nama produk<input name="productName" maxlength="60" placeholder="Contoh: Aurora Title" required></label>
      <label>Gambar produk<input name="picture" type="file" accept="image/png,image/jpeg,image/webp" ${id?"":"required"}>
        <small>${id?"Kosongkan untuk mempertahankan gambar lama.":"Pilih dari galeri atau file"} · PNG, JPG, WebP · maks. 10 MB</small></label>
      <div class="pair">
        <label>Kategori<select name="category">${categories.map(c=>`<option>${c}</option>`).join("")}</select></label>
        <label>Harga (RB)<input name="price" type="number" inputmode="numeric" min="1" max="999999999" placeholder="25000" required></label>
      </div>
      <label>Deskripsi produk<textarea name="description" rows="4" maxlength="1000" placeholder="Apa yang akan diterima pemain?" required></textarea></label>
      <div class="pair">
        <label>Stok (opsional)<input name="stock" type="number" inputmode="numeric" min="0" max="999999999" placeholder="Tanpa batas"></label>
        <label>Berakhir (opsional)<input name="end" type="datetime-local" step="1"></label>
      </div>
      <small>Gunakan waktu lokal perangkat. Kosongkan agar produk tetap tayang.</small>
      <p role="alert"></p>
      <div class="editor-actions"><button type="button" data-panel="Produk">Batal</button><button class="store-primary" type="submit">${id?"Simpan perubahan":"Simpan produk"}</button></div>
    </div>
    <aside><h3>Pratinjau di Shop</h3><div class="shop-grid" inert></div><small>Gambar disesuaikan otomatis tanpa dipotong.</small></aside>
  </form>`;
}

// Decode locally, preserving alpha and the original aspect ratio.
async function fitImage(file) {
  if (!file || !["image/png","image/jpeg","image/webp"].includes(file.type) || file.size>10485760)
    throw Error("Pilih PNG, JPG, atau WebP hingga 10 MB.");
  const image = await createImageBitmap(file).catch(()=>{throw Error("File gambar tidak dapat dibaca.");});
  try {
    const canvas = document.createElement("canvas");
    const scale = Math.min(1,512/Math.max(image.width,image.height));
    canvas.width = Math.max(1,Math.round(image.width*scale));
    canvas.height = Math.max(1,Math.round(image.height*scale));
    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(image,0,0,canvas.width,canvas.height);
    return canvas.toDataURL("image/webp",.88);
  } finally { image.close(); }
}

export function bindEditor(form) {
  if (!form || !services.owner()) return;
  const f = form.elements;
  const message = form.querySelector("[role=alert]");
  const submit = form.querySelector("[type=submit]");
  const existing = services.products().find(p=>p.id===form.dataset.id);
  if (existing) {
    f.productName.value=existing.name;
    f.category.value=existing.category;
    f.price.value=existing.priceNum;
    f.stock.value=existing.stock??"";
    f.description.value=existing.description || "Isi paket: "+existing.contents.map(c=>c.qty).join(" + ");
    if (existing.endsAt) {
      const end = new Date(existing.endsAt);
      f.end.value = new Date(end.getTime()-end.getTimezoneOffset()*60000).toISOString().slice(0,19);
    }
  }
  let image = existing?.image || "", version = 0;
  const fields = () => ({
    name:f.productName.value.trim(), description:f.description.value.trim(), image,
    category:f.category.value, priceNum:Number(f.price.value),
    stock:f.stock.value===""?null:Number(f.stock.value),
    endsAt:f.end.value ? new Date(f.end.value).getTime() : null
  });
  function preview() {
    const p=fields();
    form.querySelector(".shop-grid").innerHTML = renderShopTile(productCard({
      ...p,id:existing?.id || "preview",name:p.name||"Nama produk",image:image||ASSETS.chest
    }));
  }
  form.oninput=preview;
  f.picture.onchange=async()=>{
    const current = ++version;
    if (!f.picture.files.length) {image=existing?.image || "";preview();return;}
    image="";
    submit.disabled=true;
    message.textContent="";
    try {
      const result=await fitImage(f.picture.files[0]);
      if(current===version) image=result;
    } catch(error) {
      if(current===version) message.textContent=error.message;
    } finally {
      if(current===version) {submit.disabled=false;preview();}
    }
  };
  form.onsubmit=event=>{
    event.preventDefault();
    if (submit.disabled) return;
    try {
      const item=saveProduct(fields(),form.dataset.id||null);
      setState({panel:"Produk",editId:null,query:"",category:"",cart:reconcileCart()});
      pushToast(item.name+" tersimpan di Shop lokal.");
      document.querySelector(".admin-top")?.scrollIntoView({block:"start"});
    } catch(error) {message.textContent=error.message;}
  };
  preview();
}

export function watchOffers() {
  let next = Infinity;
  function tick() {
    const now=Date.now();
    if (now>=next) {
      next=Math.min(Infinity,...services.catalog().filter(p=>p.endsAt && p.endsAt>now).map(p=>p.endsAt));
      const detailEnded=state.modalMode==="detail" && !services.product(state.directBuyItemId);
      if(["/shop","/owner"].includes(state.route) || state.cart.length || detailEnded)
        setState({catalogRevision:now,cart:reconcileCart(),...(detailEnded ? {modalMode:null,directBuyItemId:null} : {})});
    }
    for(const el of document.querySelectorAll("[data-ends]")) {
      const end=Number(el.dataset.ends);
      el.textContent=remaining(end,now);
    }
  }
  function schedule() {
    next=Math.min(Infinity,...services.catalog().filter(p=>p.endsAt).map(p=>p.endsAt));
    tick();
  }
  schedule();
  onCatalogChange(()=>{
    schedule();
    setState({catalogRevision:Date.now(),cart:reconcileCart()});
  });
  document.addEventListener("submit",event=>{if(event.target.id==="product-form") schedule();});
  document.addEventListener("visibilitychange",tick);
  setInterval(()=>{if(!document.hidden && (next!==Infinity || state.route==="/owner")) tick();},1000);
}
