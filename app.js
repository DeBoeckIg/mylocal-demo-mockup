/* Demo MyLocal · Storefront = reconstrucción real de las tiendas mobile */
const V = "https://vintagestore.mylocal.ar/images/str_01M9B7E3ZDP1JC8PGTBVQMMQ7Z/";
const BI = "https://beauty-23.mylocal.ar/images/str_01M98VSFS5NJ2VTWJRFPQDAE7X/";

const STORES = {
  vintage: {
    name: "VintageStore",
    slug: "vintagestore.mylocal.ar",
    kind: "vintage",
    mpAlias: "ignacio1512.mp",
    hero: V + "img_01M9B9XSYPP6A0BS1MYFHD1MZE",
    cats: [
      { label: "Superior", img: V + "img_01M9BAX5B1Q2B4JPKNFYXSKEFP" },
      { label: "Inferior", img: V + "img_01M9BBJDNNQA85EJJFSSC6PWY3" },
      { label: "Accesorios", img: V + "img_01M9BBVWPM8TKMFP2QRVBAS410" }
    ],
    sections: [
      { title: "Ultimo Drop Verano", sub: null, ids: ["nike-yankee", "carhartt-duck", "ralph-marron", "mossy-oak"] },
      { title: "Superior", sub: "Ver todo", ids: ["carhartt-duck", "carhartt-detroit", "buzo-starter", "mossy-oak"] },
      { title: "Inferior", sub: "Ver categoría", ids: ["carhartt-regular", "docker-corderoy", "nike-gris", "lee-azul"] },
      { title: "Accesorios", sub: "Ver categoría", ids: ["carhartt-polar", "lacoste-marron", "carhartt-beige", "gorra-mbl"] }
    ],
    products: [
      { id: "nike-yankee", name: "Nike Yankee Baseball", price: 30000, img: V + "img_01M9BGK2S8MD4D9ZDJSTBX2ZDS" },
      { id: "carhartt-duck", name: "Carhartt Duck Active", price: 200000, img: V + "img_01M9BJA8W8FF7D6ZSHXSR5ARNJ" },
      { id: "ralph-marron", name: "Polo Ralph Lauren Marron", price: 25000, img: V + "img_01M9BH7FJ0JS1YWSJQBDYMNXGQ" },
      { id: "mossy-oak", name: "Mossy Oak Realtree", price: 30000, img: V + "img_01M9BHYA7WRAYY1Z7CSARQGVG0" },
      { id: "carhartt-detroit", name: "Carhartt Detroit Beige", price: 160000, img: V + "img_01M9BJ8MNRAC29C67HX8SJQW9G" },
      { id: "buzo-starter", name: "Buzo Starter", price: 37000, img: V + "img_01M9BJ3P671NEBKP1PY5V94KJY" },
      { id: "carhartt-regular", name: "Carhartt Regular Negro", price: 40000, img: V + "img_01M9BN2MFQWZ5Y7M2XB8DXW8C3" },
      { id: "docker-corderoy", name: "Docker Corderoy Marrón", price: 35000, img: V + "img_01M9BMWCXC1ZAC90SXKZ85K6D5" },
      { id: "nike-gris", name: "Nike Gris Basketball", price: 28000, img: V + "img_01M9BMS7N3MRFRWCS4JHFSZHB3" },
      { id: "lee-azul", name: "Lee Azul", price: 27000, img: V + "img_01M9BMQRPKTZ17ZRDRXSZB07M8" },
      { id: "carhartt-polar", name: "Carhartt Polar", price: 12000, img: V + "img_01M9BNJW44E8Z69S0G2ZHH31J4" },
      { id: "lacoste-marron", name: "Lacoste Marrón", price: 10000, img: V + "img_01M9BNH6ZEYPH5FJ6MHMM2FYY1" },
      { id: "carhartt-beige", name: "Carhartt Beige", price: 40000, img: V + "img_01M9BNF7T0P26NWC1MEJ4XYTQT" },
      { id: "gorra-mbl", name: "Gorra MBL Yankees Azul", price: 15000, img: V + "img_01M9BNDVSJV5H5MYWQVNZQR63S" }
    ]
  },
  beauty: {
    name: "Beauty 23",
    slug: "beauty-23.mylocal.ar",
    kind: "beauty",
    mpAlias: "beauty23",
    hero: BI + "img_01M99SVD7XKHBRSFYXHN51R5GV",
    chips: ["Todo", "DISEÑADOR", "ARABE"],
    sections: {
      offers: ["odissey", "aqua", "hawas-tropical", "frezze"],
      best: ["night9", "mandarin", "hawas-him", "amber"]
    },
    products: [
      { id: "odissey", name: "ODISSEY MEGA", price: 45000, old: 57000, img: BI + "img_01M990HY90ZCJZP2AEVY40F81W" },
      { id: "aqua", name: "AQUA DUBAI", price: 80000, old: 96000, img: BI + "img_01M998D380VVPJ5WH22T0DTQ8W" },
      { id: "hawas-tropical", name: "HAWAS TROPICAL", price: 70000, old: 75600, img: BI + "img_01M998E6AGXRMJZ4QGBE3VBFVE" },
      { id: "frezze", name: "FREZZE", price: 95000, old: 115000, img: BI + "img_01M998EYBGH0WXZ3WFX2TBPYWW" },
      { id: "supremacy", name: "SUPREMACY COLLECTOR´S EDITION", price: 120000, img: BI + "img_01M98W9R5BDG7YV5K3WXQJXHTF" },
      { id: "night9", name: "9 PM NIGHT OUT", price: 10000, from: true, img: BI + "img_01M98Y2E0F7JZ61JXMH8Z60M3Z" },
      { id: "mandarin", name: "ODISSEY MANDARIN SKY", price: 50000, img: BI + "img_01M990FEA84WZSA8VZMR87B8M4" },
      { id: "hawas-him", name: "HAWAS FOR HIM", price: 40000, img: BI + "img_01M990W7AZNFN4WDN24FMEX2JF" },
      { id: "amber", name: "AMBER OUD GOLD EDITION", price: 90000, img: BI + "img_01M990RA3FPM13NEG9HAMETEH1" }
    ]
  }
};

const app = {
  store: "vintage", device: "mobile", plan: "whatsapp",
  cart: {}, order: null, chat: [], sound: true,
  checkout: false, payMethod: "efectivo",
  mpActive: false, mpStatus: "select", mpMethod: "account"
};
const BUYER = { name: "Lucía Méndez", phone: "11 5555-1234", delivery: "Retiro en el local", address: "Manuel Ballesteros 370" };

const STATUS = {
  pending: { label: "Nuevo", cls: "new" },
  confirmed: { label: "Confirmado", cls: "confirmed" },
  preparing: { label: "Preparando", cls: "preparing" },
  ready: { label: "Listo", cls: "ready" },
  completed: { label: "Entregado", cls: "done" }
};
const NEXT_LABEL = { pending: "Aceptar pedido", confirmed: "Empezar a preparar", preparing: "Marcar listo", ready: "Marcar entregado" };
const NEXT_STATUS = { pending: "confirmed", confirmed: "preparing", preparing: "ready", ready: "completed" };

const fmt = (n) => "$ " + n.toLocaleString("es-AR");
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const byId = (s, id) => s.products.find((p) => p.id === id);

const bagSVG = '<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="8" width="14" height="12" rx="1.6"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/></svg>';
const searchSVG = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.2-3.2"/></svg>';

function cartItems() {
  const s = STORES[app.store];
  return s.products.filter((p) => app.cart[p.id]).map((p) => ({ ...p, qty: app.cart[p.id] }));
}
const subtotal = () => cartItems().reduce((a, i) => a + i.price * i.qty, 0);
const totalQty = () => cartItems().reduce((a, i) => a + i.qty, 0);

function stepHTML(id, q) {
  return '<span class="rstep"><button data-act="dec" data-id="' + id + '" aria-label="Quitar uno">−</button><b>' + q + '</b><button data-act="inc" data-id="' + id + '" aria-label="Agregar uno">+</button></span>';
}

function vCard(p) {
  const q = app.cart[p.id] || 0;
  const ctl = q > 0 ? stepHTML(p.id, q) : '<span class="radd">+</span>';
  const badge = q > 0 ? '<span class="qbadge">' + q + '</span>' : "";
  return '<div class="v-card"><div class="v-img" data-act="add" data-id="' + p.id + '"><img loading="lazy" src="' + p.img + '" alt="' + esc(p.name) + '">' + badge + ctl + '</div><span class="v-name">' + p.name + '</span><span class="v-price">' + fmt(p.price) + '</span></div>';
}

function bCard(p) {
  const q = app.cart[p.id] || 0;
  const ctl = q > 0 ? stepHTML(p.id, q) : '<span class="radd">+</span>';
  const badge = q > 0 ? '<span class="qbadge">' + q + '</span>' : "";
  const price = (p.from ? '<span class="from">desde </span>' : "") + fmt(p.price);
  const old = p.old ? '<span class="b-old">Antes ' + fmt(p.old) + '</span>' : "";
  return '<div class="b-card"><div class="b-img" data-act="add" data-id="' + p.id + '"><img loading="lazy" src="' + p.img + '" alt="' + esc(p.name) + '">' + badge + ctl + '</div><span class="b-name">' + p.name + '</span><span class="b-price">' + price + '</span>' + old + '</div>';
}

function statusbar() {
  return '<div class="statusbar"><span>9:41</span><span class="notch"></span><span class="sig">●●●</span></div>';
}

function cartBadge(count) {
  return count ? '<span class="qbadge" style="position:absolute;top:-5px;right:-7px">' + count + '</span>' : "";
}

function vintageShopHTML() {
  const s = STORES.vintage;
  const count = totalQty();
  let h = '<div class="shop">';
  h += '<div class="v-top"><button class="iconbtn" aria-label="Menú">☰</button><div class="v-brand"><span class="v-crest">V</span><span class="v-tag">Ropa vintage de primera calidad</span></div><button class="iconbtn" aria-label="Carrito">' + bagSVG + cartBadge(count) + '</button></div>';
  h += '<div class="searchbar"><span>' + searchSVG + '</span>Buscar un producto</div>';
  h += '<img class="v-heroimg" src="' + s.hero + '" alt="VintageStore">';
  h += '<div class="v-herotxt"><h2>Encontrá tu estilo</h2><p>Prendas vintage seleccionadas una por una. Cada una es única: cuando se va, se va.</p><button class="v-btn">Ver prendas</button></div>';
  h += '<h3 class="v-h">Nuestras categorías</h3><div class="v-cats">';
  s.cats.forEach((c) => { h += '<div class="v-cat"><img loading="lazy" src="' + c.img + '" alt="' + c.label + '"><span>' + c.label + '</span></div>'; });
  h += '</div>';
  s.sections.forEach((sec) => {
    h += '<h3 class="v-h">' + sec.title + (sec.sub ? '<small>' + sec.sub + '</small>' : '') + '</h3><div class="v-grid">';
    sec.ids.forEach((id) => { h += vCard(byId(s, id)); });
    h += '</div>';
  });
  h += '<div class="v-measure"><h3>¿Cómo tomar las medidas?</h3><p>Las medidas se expresan en centímetros. Asegúrate de medirte antes de comprar!</p></div>';
  h += '<div class="v-foot"><button class="v-footbtn">Botón de arrepentimiento</button><b>VintageStore</b><p>Ignacio Emanuel De Boeck · CUIT 20-43162949-7</p><p>Manuel Ballesteros 370</p><p>nachodeboeck01@gmail.com</p><p>Alias para transferencias: ignacio1512.mp</p></div>';
  h += '</div>';
  return h;
}

function beautyShopHTML() {
  const s = STORES.beauty;
  const count = totalQty();
  let h = '<div class="shop">';
  h += '<div class="b-announce"><span>🔔</span> Envíos gratis a partir de $100.000</div>';
  h += '<div class="b-top"><span class="b-logo">beauty<span> 23</span></span><button class="iconbtn" aria-label="Carrito">' + bagSVG + cartBadge(count) + '</button></div>';
  h += '<div class="b-sub">Pagás online o coordinás por WhatsApp</div>';
  h += '<div class="searchbar"><span>' + searchSVG + '</span>Buscar un producto</div>';
  h += '<div class="b-hero"><h2>Tus fragancias favoritas</h2><div class="b-hero-row"><img class="b-heroimg" src="' + s.hero + '" alt="Beauty 23"><div class="b-heroside"><p>Originales, con envío a todo el país.</p><span class="b-link">Ver perfumes</span></div></div></div>';
  h += '<div class="b-chips">' + s.chips.map((c, i) => '<span class="b-chip ' + (i === 0 ? 'on' : '') + '">' + c + '</span>').join('') + '</div>';
  h += '<h3 class="b-sec">Ofertas Verano</h3><div class="b-grid">';
  s.sections.offers.forEach((id) => { h += bCard(byId(s, id)); });
  h += '</div>';
  const f = byId(s, "supremacy");
  h += '<div class="b-feature"><img loading="lazy" src="' + f.img + '" alt="' + f.name + '"><span class="b-fname">' + f.name + '</span><span class="b-fprice">' + fmt(f.price) + '</span><button class="b-buy" data-act="add" data-id="supremacy">Comprar</button></div>';
  h += '<h3 class="b-sec">Los más vendidos</h3><div class="b-grid">';
  s.sections.best.forEach((id) => { h += bCard(byId(s, id)); });
  h += '</div>';
  h += '<div class="b-benefits"><div class="b-benefit"><span class="bi">🚚</span><b>Envíos</b><small>Enviamos a toda Argentina</small></div><div class="b-benefit"><span class="bi">🏷️</span><b>Descuentos</b><small>Beneficios exclusivos estas fiestas</small></div></div>';
  h += '<div class="b-about"><h3>Sobre nosotros</h3><p>Beauty 23 es una perfumería de diseñador y árabes con una idea clara: Originales, precio justo y asesoramiento de verdad. Te escuchamos, te recomendamos sin vueltas y enviamos a todo el país. Tu próxima fragancia empieza acá.</p></div>';
  const faqs = ["¿Son perfumes originales?", "¿Cómo elijo mi perfume?", "¿Hacen envíos a todo el país?", "¿Qué medios de pago aceptan?", "¿Puedo cambiar o devolver el perfume?", "¿Puedo enviarlo como regalo?", "¿Cómo los contacto?"];
  h += '<div class="b-faq"><h3>Preguntas frecuentes</h3>' + faqs.map((q) => '<div class="q">' + q + '<span>⌄</span></div>').join('') + '</div>';
  h += '<div class="b-foot"><button class="b-footbtn">Botón de arrepentimiento</button><b>Perfumería Beauty 23</b><p>Ignacio De Boeck · CUIT 20-43162949-7</p><p>Manuel Ballesteros 370</p><p>nachodeboeck01@gmail.com</p><p>Alias para transferencias: Beauty 23</p></div>';
  h += '</div>';
  return h;
}

function shopHTML() {
  return app.store === "vintage" ? vintageShopHTML() : beautyShopHTML();
}

function cartBarHTML() {
  const qty = totalQty();
  const total = subtotal();
  if (app.order) {
    const stateTxt = app.order.payment.status === "paid" ? "pagado" : "enviado";
    return '<div class="cartbar done"><span>Pedido #' + app.order.number + ' ' + stateTxt + '</span><button class="btn-ghost" data-act="reset">Probar de nuevo</button></div>';
  }
  const cta = app.plan === "full" ? "Pagar con Mercado Pago" : "Pedir por WhatsApp";
  const dis = qty === 0;
  const info = qty
    ? '<div class="cbinfo"><span>' + qty + ' producto' + (qty > 1 ? 's' : '') + '</span><b>' + fmt(total) + '</b></div>'
    : '<div class="cbinfo"><span>Tu pedido está vacío</span></div>';
  return '<div class="cartbar">' + info + '<button class="btn-primary ' + (dis ? "is-disabled" : "") + '" data-act="checkout">' + cta + '</button></div>';
}

function storefrontHTML() {
  const s = STORES[app.store];
  if (app.mpActive) {
    if (app.device === "desktop") {
      return '<div class="browser"><div class="browser-top"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="url">mercadopago.com.ar/checkout</span></div><div class="deskscreen mpx-deskscreen">' + mpPageHTML() + '</div></div>';
    }
    return '<div class="phone"><div class="screen mpx-screen">' + statusbar() + mpPageHTML() + '<div class="homebar"></div></div></div>';
  }
  if (app.checkout) {
    return '<div class="phone"><div class="screen store-' + app.store + '">' + statusbar() + checkoutScreenHTML() + '<div class="homebar"></div></div></div>';
  }
  if (app.device === "mobile") {
    return '<div class="phone"><div class="screen store-' + app.store + '">' + statusbar() + '<div class="scroll">' + shopHTML() + '</div>' + cartBarHTML() + '<div class="homebar"></div></div></div>';
  }
  return '<div class="browser"><div class="browser-top"><span class="dot r"></span><span class="dot y"></span><span class="dot g"></span><span class="url">' + s.slug + '</span></div><div class="deskscreen store-' + app.store + '"><div class="mobile-col"><div class="dscroll">' + shopHTML() + '</div>' + cartBarHTML() + '</div></div></div>';
}

/* ---------- Buyer checkout (store phone) ---------- */
function payOpt(id, label) {
  return '<div class="co-opt ' + (app.payMethod === id ? "on" : "") + '" data-act="paymethod" data-id="' + id + '"><span>' + label + '</span><span class="dot"></span></div>';
}

function checkoutScreenHTML() {
  const items = cartItems();
  const total = subtotal();
  const lines = items.map((i) => '<div class="li"><span>' + i.qty + ' × ' + i.name + '</span><b>' + fmt(i.price * i.qty) + '</b></div>').join("");
  let pay;
  if (app.plan === "whatsapp") {
    pay = payOpt("efectivo", "Efectivo al retirar") + payOpt("transferencia", "Transferencia");
  } else {
    pay = '<div class="co-mp"><span class="mpmark sm">M</span> Mercado Pago · tarjeta, transferencia o dinero en cuenta</div>';
  }
  const cta = app.plan === "full" ? "Ir a pagar con Mercado Pago" : "Confirmar pedido";
  return '<div class="checkout"><div class="co-head"><button class="co-back" data-act="co-back" aria-label="Volver">‹</button><b>Finalizar compra</b></div>'
    + '<div class="co-body">'
    + '<div class="co-items">' + lines + '<div class="co-totalrow"><span>Total</span><b>' + fmt(total) + '</b></div></div>'
    + '<div><div class="co-label">Tus datos</div><input class="co-input" readonly value="' + BUYER.name + '"><input class="co-input" readonly value="' + BUYER.phone + '"></div>'
    + '<div><div class="co-label">Entrega</div><div class="co-field">' + BUYER.delivery + ' · ' + BUYER.address + '</div></div>'
    + '<div><div class="co-label">Cómo pagás</div>' + pay + '</div>'
    + '</div>'
    + '<div class="co-foot"><div class="co-total"><span>Total</span><b>' + fmt(total) + '</b></div><button class="co-confirm ' + (app.plan === "full" ? "is-mp" : "") + '" data-act="confirm">' + cta + '</button></div>'
    + '</div>';
}

/* ---------- Mercado Pago Checkout Pro (same phone, redirect) ---------- */
const MP_ICON = {
  account: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="13" rx="3"/><path d="M3 10h18"/><circle cx="17" cy="14.5" r="1.1" fill="currentColor" stroke="none"/></svg>',
  card: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 10h18"/></svg>',
  transfer: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10L12 4l9 6"/><path d="M5 10v8M9 10v8M15 10v8M19 10v8"/><path d="M3 21h18"/></svg>'
};

function mpPageHTML() {
  const s = STORES[app.store];
  const total = subtotal();
  const logo = '<div class="mpx-head"><span class="mpx-logo"><span class="mpx-mark">M</span>Mercado Pago</span></div>';
  if (app.mpStatus === "approved") {
    return '<div class="mpx">' + logo + '<div class="mpx-done"><div class="mpx-check">✓</div><b class="mpx-okt">Pago aprobado</b><span class="mpx-okamount">' + fmt(total) + '</span><span class="mpx-okstore">' + s.name + '</span><span class="mpx-back">Volviendo a la tienda…</span></div></div>';
  }
  const paying = app.mpStatus === "processing";
  const opt = (id, label, sub) => '<button class="mpx-row ' + (app.mpMethod === id ? "on" : "") + '" data-act="mpmethod" data-id="' + id + '"' + (paying ? ' disabled' : '') + '><span class="mpx-ic">' + MP_ICON[id] + '</span><span class="mpx-l"><b>' + label + '</b>' + (sub ? '<small>' + sub + '</small>' : '') + '</span><span class="mpx-chev">›</span></button>';
  let detail = "";
  if (app.mpMethod === "account") {
    detail = '<div class="mpx-detail"><div class="row"><span>Saldo disponible</span><b>$ 180.000</b></div><div class="row"><span>Se descuenta</span><b>' + fmt(total) + '</b></div></div>';
  } else if (app.mpMethod === "card") {
    detail = '<div class="mpx-detail"><div class="mpx-cardface"><span>Visa</span><b>•••• •••• •••• 4242</b><small>' + BUYER.name + ' · 09/29</small></div><p class="mpx-p">Pagás en 1 cuota de ' + fmt(total) + '.</p></div>';
  } else {
    detail = '<div class="mpx-detail"><div class="row"><span>Alias</span><b>' + s.mpAlias + '</b></div><div class="row"><span>Importe</span><b>' + fmt(total) + '</b></div><p class="mpx-p">Transferí desde tu banco y volvé a esta pantalla. Acreditación inmediata.</p></div>';
  }
  return '<div class="mpx">' + logo
    + '<div class="mpx-scroll">'
    + '<div class="mpx-sum"><span class="mpx-store">' + s.name + '</span><div class="mpx-tot"><span>Total</span><b>' + fmt(total) + '</b></div></div>'
    + '<h2 class="mpx-h">Elegí cómo pagar</h2>'
    + opt("account", "Dinero disponible", "Saldo $ 180.000")
    + opt("card", "Tarjeta de crédito", "Visa •••• 4242")
    + opt("transfer", "Transferencia bancaria", "Alias " + s.mpAlias)
    + detail
    + '</div>'
    + '<div class="mpx-foot"><button class="mpx-pay' + (paying ? " is-loading" : "") + '" data-act="mp-pay"' + (paying ? ' disabled' : '') + '>' + (paying ? 'Procesando pago…' : 'Pagar ' + fmt(total)) + '</button><p class="mpx-sec">Pago protegido por Mercado Pago</p></div>'
    + '</div>';
}

/* ---------- Merchant panel ---------- */
function orderMessage(o) {
  const lines = o.items.map((i) => i.qty + " x " + i.name + " — " + fmt(i.price * i.qty));
  return ["Hola! Quiero hacer este pedido (#" + o.number + "):", "", ...lines, "", "Subtotal: " + fmt(o.subtotal), "Entrega: " + o.delivery, "Total: " + fmt(o.total), "", "Nombre: " + o.customer, "Ver pedido: " + STORES[app.store].slug + "/p/" + o.number].join("\n");
}

function statusMessage(status) {
  const name = STORES[app.store].name;
  const n = "#" + (app.order ? app.order.number : 1047);
  const body = {
    pending: "Te escribimos de " + name + " por tu pedido " + n + ". Lo recibimos y en un rato te lo confirmamos.",
    confirmed: "Confirmamos tu pedido " + n + " en " + name + ". Te avisamos cuando esté listo.",
    preparing: "Estamos preparando tu pedido " + n + ".",
    ready: "Tu pedido " + n + " está listo para retirar.",
    completed: "Gracias por tu compra en " + name + "! Tu pedido " + n + " quedó entregado.",
    cancelled: "Tu pedido " + n + " fue cancelado. Si tenés dudas, respondé este mensaje."
  };
  return "Hola Lucía! " + body[status];
}

function actionButtons(o) {
  if (o.status === "completed") return '<button class="btn-ghost" data-act="reset">Probar de nuevo</button>';
  let html = '<button class="btn-primary" data-act="advance">' + NEXT_LABEL[o.status] + '</button>';
  if (o.payment.status === "unpaid") html += '<button class="btn-ghost" data-act="markpaid">Marcar cobrado</button>';
  return html;
}

function panelHTML() {
  const head = '<div class="panel-head"><span class="ptitle">Pedidos de hoy</span><span class="live"><i></i>En vivo</span><button class="sound" data-act="sound">' + (app.sound ? "Sonido activado" : "Sonido apagado") + '</button></div>';
  if (!app.order) return '<div class="panel">' + head + '<div class="empty"><p>Todavía no hay pedidos.</p><p>Sumá algo en la tienda y pedilo.</p></div></div>';
  const o = app.order;
  const st = STATUS[o.status];
  const pay = o.payment.status === "paid" ? '<span class="pay paid">' + (o.payment.method === "mercadopago" ? "Pagado · Mercado Pago" : "Cobrado · efectivo/transferencia") + '</span>' : '<span class="pay unpaid">A cobrar · ' + (o.payment.method === "transfer" ? "transferencia" : "efectivo") + '</span>';
  const chan = '<span class="chan">' + (o.channel === "whatsapp" ? "Llegó por WhatsApp" : "Llegó a la app") + '</span>';
  const lines = o.items.map((i) => '<li><span>' + i.qty + " × " + i.name + '</span><span>' + fmt(i.price * i.qty) + '</span></li>').join("");
  return '<div class="panel">' + head + '<div class="order"><div class="order-top"><div><span class="onum">Pedido #' + o.number + '</span>' + chan + '</div><span class="badge ' + st.cls + '">' + st.label + '</span></div><p class="osub">' + o.customer + ' · ' + o.delivery + '</p>' + pay + '<ul class="olines">' + lines + '</ul><div class="ototal"><span>Total</span><b>' + fmt(o.total) + '</b></div><div class="oactions">' + actionButtons(o) + '</div></div></div>';
}

function whatsappHTML() {
  const chat = app.chat.length ? app.chat.map((m) => '<div class="bubble ' + m.from + '">' + esc(m.text) + '</div>').join("") : '<p class="wa-hint">Cuando tu cliente manda el pedido, te llega este mensaje acá, con el detalle y el total. Respondés desde el mismo WhatsApp.</p>';
  return '<section class="channel wa"><div class="wa-head"><span class="wa-dot"></span> WhatsApp · ' + STORES[app.store].name + '</div><div class="wa-body">' + chat + '</div></section>';
}

function mercadopagoHTML() {
  const o = app.order;
  let body;
  if (o && o.payment.status === "paid" && o.payment.method === "mercadopago") {
    body = '<div class="mp-ok"><span class="mp-check">✓</span><b>Pago aprobado</b><span class="small">' + fmt(o.total) + ' · Mercado Pago</span></div>';
  } else if (app.mpActive) {
    body = '<div style="font-size:12.5px;color:#4b5160;line-height:1.6"><span class="spin"></span> Esperando el pago del cliente en Mercado Pago…</div>';
  } else {
    body = '<div class="mp-amount"><span>Total del carrito</span><b>' + fmt(subtotal()) + '</b></div><p class="mp-note">El cliente paga en Mercado Pago desde su celular (transferencia, tarjeta o dinero en cuenta). La plata va directo a tu cuenta.</p>';
  }
  return '<section class="channel mp"><div class="mp-head">Mercado Pago</div><div class="mp-body">' + body + '</div></section>';
}

function channelHTML() {
  return app.plan === "whatsapp" ? whatsappHTML() : mercadopagoHTML();
}

function makeOrder(items, channel, payment) {
  const sub = items.reduce((a, i) => a + i.price * i.qty, 0);
  return { number: 1047, items: items, subtotal: sub, total: sub, customer: "Lucía M.", delivery: "Retiro en el local", channel: channel, payment: payment, status: "pending" };
}

function openCheckout() {
  if (app.order || app.mpActive) return;
  const items = cartItems();
  if (!items.length) {
    const bar = document.querySelector(".cartbar");
    if (bar) { bar.classList.add("shake"); setTimeout(() => bar.classList.remove("shake"), 450); }
    return;
  }
  app.checkout = true;
  render(true);
}

function confirmOrder() {
  const items = cartItems();
  if (!items.length) { app.checkout = false; render(true); return; }
  if (app.plan === "whatsapp") {
    const method = app.payMethod === "transferencia" ? "transfer" : "cash";
    app.order = makeOrder(items, "whatsapp", { method: method, status: "unpaid" });
    app.chat = [{ from: "buyer", text: orderMessage(app.order) }];
    app.checkout = false;
    render(true);
    toast("Pedido nuevo #" + app.order.number + " · te llegó por WhatsApp");
    beep();
  } else {
    app.checkout = false;
    app.mpActive = true;
    app.mpStatus = "select";
    app.mpMethod = "account";
    render(true);
  }
}

function mpPay() {
  if (app.mpStatus !== "select") return;
  app.mpStatus = "processing";
  render(true);
  setTimeout(() => {
    const items = cartItems();
    app.order = makeOrder(items, "app", { method: "mercadopago", status: "paid" });
    app.chat = [];
    app.mpStatus = "approved";
    render(true);
    toast("Pedido nuevo #" + app.order.number + " · pagado con Mercado Pago");
    beep();
    setTimeout(() => { app.mpActive = false; app.mpStatus = "select"; render(true); }, 1700);
  }, 1500);
}

function advance() {
  if (!app.order) return;
  const next = NEXT_STATUS[app.order.status];
  if (!next) return;
  app.order.status = next;
  app.chat.push({ from: "store", text: statusMessage(next) });
  render();
  toast("Mensaje enviado al cliente por WhatsApp");
  beep();
}

function markpaid() {
  if (app.order && app.order.payment.status === "unpaid") {
    app.order.payment.status = "paid";
    app.order.payment.method = "transfer";
    render();
    toast("Pedido #" + app.order.number + " marcado como cobrado");
  }
}

function clearToasts() { const w = document.getElementById("toasts"); if (w) w.innerHTML = ""; }

function reset() { app.cart = {}; app.order = null; app.chat = []; app.checkout = false; app.mpActive = false; app.mpStatus = "select"; app.payMethod = "efectivo"; clearToasts(); render(true); }
function setStore(id) { app.store = id; app.cart = {}; app.order = null; app.chat = []; app.checkout = false; app.mpActive = false; app.mpStatus = "select"; app.payMethod = "efectivo"; clearToasts(); render(true); }
function setPlan(id) { app.plan = id; app.order = null; app.chat = []; app.checkout = false; app.mpActive = false; app.mpStatus = "select"; app.payMethod = "efectivo"; clearToasts(); render(true); }

function syncControls() {
  document.querySelectorAll('[data-act="store"]').forEach((b) => b.classList.toggle("on", b.dataset.id === app.store));
  document.querySelectorAll('[data-act="device"]').forEach((b) => b.classList.toggle("on", b.dataset.id === app.device));
  document.querySelectorAll('[data-act="plan"]').forEach((b) => b.classList.toggle("on", b.dataset.id === app.plan));
}

function render(resetScroll) {
  const v = document.getElementById("viewer");
  const oldScroll = v.querySelector(".scroll");
  const oldDscroll = v.querySelector(".dscroll");
  const st = (!resetScroll && oldScroll) ? oldScroll.scrollTop : 0;
  const dst = (!resetScroll && oldDscroll) ? oldDscroll.scrollTop : 0;
  syncControls();
  v.innerHTML = storefrontHTML();
  document.getElementById("merchant").innerHTML = panelHTML() + channelHTML();
  const ns = v.querySelector(".scroll");
  const nd = v.querySelector(".dscroll");
  if (ns) ns.scrollTop = st;
  if (nd) nd.scrollTop = dst;
}

function toast(text) {
  const w = document.getElementById("toasts");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = text;
  w.appendChild(el);
  setTimeout(() => el.remove(), 3200);
}

let audioCtx = null;
function beep() {
  if (!app.sound) return;
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.connect(g); g.connect(audioCtx.destination);
    o.type = "sine"; o.frequency.value = 880;
    g.gain.setValueAtTime(0.0001, audioCtx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.14, audioCtx.currentTime + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.35);
    o.start(); o.stop(audioCtx.currentTime + 0.36);
  } catch (e) {}
}

document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-act]");
  if (!b) return;
  const act = b.dataset.act;
  switch (act) {
    case "store": setStore(b.dataset.id); break;
    case "device": app.device = b.dataset.id; render(true); break;
    case "plan": setPlan(b.dataset.id); break;
    case "add": app.cart[b.dataset.id] = (app.cart[b.dataset.id] || 0) + 1; render(); break;
    case "inc": app.cart[b.dataset.id] = (app.cart[b.dataset.id] || 0) + 1; render(); break;
    case "dec": { const q = (app.cart[b.dataset.id] || 0) - 1; if (q <= 0) delete app.cart[b.dataset.id]; else app.cart[b.dataset.id] = q; render(); break; }
    case "checkout": openCheckout(); break;
    case "co-back": app.checkout = false; render(true); break;
    case "paymethod": app.payMethod = b.dataset.id; render(); break;
    case "confirm": confirmOrder(); break;
    case "mpmethod": if (app.mpStatus !== "processing") { app.mpMethod = b.dataset.id; render(); } break;
    case "mp-pay": mpPay(); break;
    case "advance": advance(); break;
    case "markpaid": markpaid(); break;
    case "reset": reset(); break;
    case "sound": app.sound = !app.sound; render(); break;
  }
});

document.addEventListener("pointerdown", () => {
  if (!audioCtx) { try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} }
}, { once: true });

render();
