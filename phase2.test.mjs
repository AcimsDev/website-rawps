import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

globalThis.location = { hostname: "localhost" };
const { services, metrics } = await import("./src/services.js");
const { renderRanking, renderDashboard } = await import("./src/pages/Dashboard.js");
const cart = await import("./src/state.js");
const { renderItemModal } = await import("./src/components/ItemModal.js");
const { renderHostsGuide } = await import("./src/components/HostsGuide.js");

test("all leaderboard snapshots have ten ranked players", () => {
  assert.equal(metrics.length,3);
  metrics.forEach((_,i)=>{
    const rows = services.leaderboard(i);
    assert.equal(rows.length,10);
    assert.equal(new Set(rows.map(r=>r[1])).size,10);
    rows.forEach(([rank,,value],n)=>{
      assert.equal(rank,n+1);
      if (n) assert.ok(rows[n-1][2]>=value);
    });
    assert.match(renderRanking(i),/DEMO/);
  });
});

test("legacy catalog, empty categories, search, details",()=>{
  const all = services.catalog();
  assert.equal(new Set(all.map(p=>p.id)).size,33);
  assert.equal(services.catalog("Mentor","Title").length,1);
  for (const category of ["Role Quest","Obral Murah"]) assert.deepEqual(services.catalog("",category),[]);
  for (const p of all) {
    const detail = renderItemModal({modalMode:"detail",directBuyItemId:p.id});
    assert.match(detail,/rawbux\.png/);
    assert.doesNotMatch(detail,/\d RB\b/);
    assert.match(detail,/data-direct-buy[\s\S]*Beli sekarang[\s\S]*data-add-cart/);
    const receipt = renderItemModal({modalMode:"purchase-preview",directBuyItemId:p.id});
    assert.match(receipt,/Simulasi pembelian selesai/);
    assert.doesNotMatch(receipt,/data-add-cart/);
    assert.doesNotMatch(detail,/QRIS|undefined/);
  }
});

test("cart respects stock and per-player limits, checkout stays off",()=>{
  for (const item of services.catalog()) {
    cart.clearCart();
    assert.ok(cart.addToCart(item.id));
    cart.updateCartQty(item.id,100);
    const limit = Math.min(item.stock??Infinity,item.limit);
    assert.equal(cart.getCartDetails().totalPrice,item.priceNum*limit);
    assert.equal(cart.addToCart(item.id),false);
  }
  cart.clearCart();
  assert.equal(services.checkout().enabled,false);
});

test("demo data reconciles and owner preview stays local",async()=>{
  assert.equal(services.wallet().balance,131001);
  assert.equal(services.auth().authenticated,false);
  for(const route of ["/player","/owner"]) assert.match(renderDashboard({route}),/DEMO/);
  globalThis.location.hostname="example.invalid";
  const remote = await import("./src/services.js?remote");
  assert.equal(remote.services.owner(),null);
});

test("guide states and hosts file",async()=>{
  const hosts = (await readFile(new URL("./public/RAWPS-hosts.txt",import.meta.url),"utf8")).trim();
  assert.equal(hosts.split("\n").length,4);
  const html = renderHostsGuide({hosts});
  assert.equal(html.match(/role="tab"/g).length,4);
  assert.match(renderHostsGuide({hosts:null}),/Memuat/);
  assert.match(renderHostsGuide({hosts:""}),/Coba lagi/);
  assert.match(renderHostsGuide({hosts,joinPlatformId:"ios"}),/belum tersedia/);
});

test("home has banner, three podium images, seven table rows and inline guide",async()=>{
  const {renderHomePage} = await import("./src/pages/HomePage.js");
  const html = renderHomePage({...cart.state,hosts:null,route:"/"});
  assert.match(html,/banner_raw.jpeg/);
  assert.match(html,/How to Play/);
  for (const file of ["profile1.png","profile2.png","profil3.png"]) {
    assert.ok(html.includes(file));
    await readFile(new URL("./public/assets/"+file,import.meta.url));
  }
  assert.equal(html.match(/class="winner place-/g).length,3);
  assert.equal(html.match(/<tr><td>/g).length,7);
  assert.doesNotMatch(html,/hero-stage|raw-logo.webp/);
});

test("shop groups all SKUs and keeps category headings after filtering", async()=>{
  const {renderShopPage,renderResults} = await import("./src/pages/ShopPage.js");
  const html = renderShopPage(cart.state);
  assert.equal(html.match(/data-buy-now=/g).length,33);
  for(const category of new Set(services.catalog().map(p=>p.category))) {
    assert.ok(html.includes("<h2>"+category+"</h2>"));
  }
  assert.match(renderResults("mentor","Title"),/<h2>Title<\/h2>/);
  assert.match(renderResults("","Role Quest"),/Reset filter/);
});

test("intro runs only once per tab and skips direct links", async () => {
  const {shouldShowIntro} = await import("./src/components/Intro.js");
  const values = new Map();
  const storage = {getItem:key=>values.get(key), setItem:(key,value)=>values.set(key,value)};
  assert.equal(shouldShowIntro("#/shop", storage),false);
  assert.equal(shouldShowIntro("#/join", storage),false);
  assert.equal(shouldShowIntro("#/", storage),true);
  assert.equal(shouldShowIntro("", storage),false);
});

test("all five main links are directly available with one active indicator", async () => {
  const {renderMasthead} = await import("./src/components/Navbar.js");
  for (const route of ["/","/shop","/quests","/community","/player"]) {
    const nav = renderMasthead({...cart.state,route}).match(/<nav[^>]*>([\s\S]*?)<\/nav>/)[1];
    assert.doesNotMatch(nav, /<details|more-nav/);
    assert.equal(nav.match(/<a /g).length,5);
    assert.ok(nav.includes(`data-route="${route}" aria-current="page"`));
    assert.equal(nav.match(/nav-indicator/g).length,1);
  }
});

test("shop invitation, main navigation and product cart actions", async () => {
  const {renderMasthead} = await import("./src/components/Navbar.js");
  const {renderHomePage} = await import("./src/pages/HomePage.js");
  const {renderShopTile} = await import("./src/components/ShopCard.js");
  assert.doesNotMatch(renderMasthead(cart.state), /Leaderboard|How to Play/);
  const home = renderHomePage(cart.state);
  assert.match(home, /class="shop-invite" href="#\/shop"[\s\S]*model_shopbutton\.png/);
  assert.doesNotMatch(home, /Featured Shop|data-add-cart/);
  for (const item of services.catalog()) {
    assert.match(renderShopTile(item), /data-buy-now[\s\S]*data-add-cart[\s\S]*bi-cart-plus/);
  }
});

test("fixed catalog groups and local product lifecycle",async()=>{
  const {categories,saveProduct} = await import("./src/services.js");
  const {remaining} = await import("./src/components/Countdown.js");
  assert.deepEqual(categories,["Role","Role Quest","Title","Immortal Item","Costum Item","Obral Murah"]);
  assert.ok(services.catalog().every(p=>categories.includes(p.category)));
  assert.equal(remaining(90061000,0),"1 hari 01:01:01");
  assert.equal(remaining(1000,1001),"Berakhir");
  const saved = new Map();
  const original = globalThis.window;
  const now = Date.now;
  let clock=now();
  try {
    globalThis.window={localStorage:{getItem:key=>saved.get(key),setItem:(key,value)=>saved.set(key,value)}};
    Date.now=()=>clock;
    const fields={name:"Tes Obral",description:"Tes",priceNum:9800,category:"Obral Murah",stock:2,
      image:"data:image/webp;base64,AAAA",endsAt:clock+5000};
    assert.throws(()=>saveProduct({...fields,category:"Lainnya"}));
    assert.throws(()=>saveProduct({...fields,endsAt:clock}));
    assert.throws(()=>saveProduct({...fields,stock:-1}));
    const p=saveProduct(fields);
    assert.equal(services.catalog("Tes Obral","Obral Murah")[0].id,p.id);
    assert.equal(cart.cartLimit(p.id),2);
    assert.ok(cart.addToCart(p.id));
    assert.equal(cart.getCartDetails().totalPrice,9800);
    clock+=5100;
    assert.equal(services.product(p.id),undefined);
    assert.equal(cart.addToCart(p.id),false);
    assert.equal(cart.getCartDetails().totalPrice,0);
    cart.clearCart();
  } finally { Date.now=now;globalThis.window=original; }
});

test("edit and delete custom and bundled products without losing package contents",async()=>{
  const {saveProduct,deleteProduct}=await import("./src/services.js");
  const original=globalThis.window;
  const saved=new Map();
  globalThis.window={localStorage:{getItem:key=>saved.get(key),setItem:(key,value)=>saved.set(key,value)}};
  try {
    const fields={name:"Test",priceNum:12,category:"Obral Murah",stock:3,endsAt:null,
      description:"Test",image:"data:image/webp;base64,AAAA"};
    const p=saveProduct(fields);
    cart.addToCart(p.id);
    cart.addToCart(p.id);
    saveProduct({...fields,stock:1,priceNum:56},p.id);
    cart.setState({cart:cart.reconcileCart()});
    assert.equal(cart.getCartDetails().totalPrice,56);
    deleteProduct(p.id);
    assert.deepEqual(cart.reconcileCart(),[]);
    assert.throws(()=>saveProduct(fields,p.id));
    const bundle=services.product("rainin-gems-pack");
    saveProduct({...fields,image:bundle.image},bundle.id);
    assert.deepEqual(services.product(bundle.id).contents,bundle.contents);
    assert.equal(services.products().filter(x=>x.id===bundle.id).length,1);
    deleteProduct(bundle.id);
    assert.equal(services.product(bundle.id),undefined);
    assert.equal(JSON.parse(saved.get("rawps.products.v1"))[0].deleted,true);
  } finally {
    cart.clearCart();
    globalThis.window=original;
  }
});

test("player transactions combine item art, payment and delivery, Shop shares wallet",async()=>{
  const {renderShopPage}=await import("./src/pages/ShopPage.js");
  const shop=renderShopPage(cart.state);
  const player=renderDashboard({route:"/player",panel:"Transaksi"});
  for (const html of [shop,player]) {
    assert.match(html,/Luna/);
    assert.match(html,/rawbux\.png/);
    assert.match(html,/131\.001/);
  }
  assert.doesNotMatch(player,/data-panel="(Pembelian|Pengiriman)"/);
  assert.match(player,/Menunggu ruang backpack/);
  assert.match(player,/Terkirim/);
  for (const p of services.purchaseHistory()) {
    assert.ok(player.includes(p.image) && player.includes(p.name) && player.includes(p.ref));
  }
});

test("all shop prices use the currency image, including unit price, subtotal and total",async()=>{
  const {renderShopPage}=await import("./src/pages/ShopPage.js");
  const item=services.catalog()[0];
  const state={...cart.state,cart:[{id:item.id,qty:1}]};
  const shop=renderShopPage(state);
  const basket=renderItemModal({...state,modalMode:"cart"});
  const receipt=renderItemModal({...state,modalMode:"purchase-preview",directBuyItemId:item.id});
  for (const html of [shop,basket,receipt]) {
    assert.doesNotMatch(html,/\d RB\b/);
    assert.match(html,/rawbux\.png/);
  }
  assert.equal(basket.match(/rawbux\.png/g).length,3);
  assert.equal(shop.match(/class="buy-price"><span class="rb-amount"/g).length,services.catalog().length);
});
