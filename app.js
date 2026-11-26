"use strict";

/* ============================================================
   DATA: edit this section to change the catalog.
   p = price (PHP), c = category, n = 1 if new,
   sp = spec rows, f = good-to-know points,
   lk = look of the drawing [dial, bezel, strap/case, type, hands]
   (type: "a" analog, "d" digital). Only specs that are listed are shown.
   ============================================================ */
// Product photos from Chronova pages.
const IMG = "https://talsikmolumalaway.wordpress.com/wp-content/uploads/2026/09/";

const STORE = [
  ["Authenticity", "Brand new and authentic"],
  ["Warranty", "Manufacturer warranty (ask us for the period)"],
  ["Payment and delivery", "Arranged through your inquiry. This site has no online checkout."],
];

/* ============================================================
   VERIFIED LINKS (researched 26 Nov 2026)
   BRANDS   = each brand's official website.
   LISTINGS = per watch, keyed by "Brand Model":
     ref      exact model number (only where our catalog pins it down)
     official official model page on the maker's own site
     store    extra official store for that model [label, url]
     lazada / shopee = { url, note } ONLY when a listing for that exact
                       model number was found. Leave a marketplace out and the
                       page shows "Verified listing unavailable" instead.
   Never add a search-results page or a similar-but-different model here.
   ============================================================ */
const BRANDS = {
  "Seiko": "https://www.seikowatches.com/ph-en/",
  "G-Shock": "https://gshock.casio.com/ph/",
  "Casio": "https://www.casio.com/ph/watches/casio/",
  "Citizen": "https://www.citizenwatch.com/us/en/",
  "Orient": "https://orient-watch.com/en/",
};

const LISTINGS = {
  "Seiko Prospex Diver": {
    ref: "SPB451J1",
    official: "https://www.seikowatches.com/ph-en/products/prospex/spb451j1",
    store: ["Seiko Philippines online store", "https://shop.seikoboutique.com.ph/products/prospex-spb451j1"],
  },
  "G-Shock Frogman": {
    ref: "GWF-A1000-1A",
    official: "https://www.casio.com/ph/watches/gshock/product.GWF-A1000-1A/",
  },
  "Seiko Presage Cocktail Time": {
    ref: "SRPB41J1",
    official: "https://www.seikowatches.com/ph-en/products/presage/srpb41j1",
    lazada: {
      url: "https://www.lazada.com.ph/products/seiko-presage-cocktail-time-blue-moon-automatic-watch-srpb41-srpb41j1-i3019399519.html",
      note: "Exact model SRPB41J1. Third-party seller (Watch Mania Philippines), not an official store. Stock may vary.",
    },
  },
  "Casio A168 Vintage": {
    ref: "A168WA-1",
    official: "https://www.casio.com/intl/watches/casio/product.A168WA-1/",
    lazada: {
      url: "https://www.lazada.com.ph/products/casio-a168-mens-silver-stainless-steel-strap-watch-a168wa-1-i101085379.html",
      note: "Exact model A168WA-1. We could not confirm whether the seller is official, so check the store before you pay.",
    },
  },
};

const CATS = [
  ["all", "All watches", "Every style in one list"],
  ["dive", "Dive", "Made for water. Look for 200 m or more."],
  ["dress", "Dress", "Slim and clean for formal days."],
  ["sports", "Sports/Rugged", "Tough everyday watches."],
  ["digital", "Digital", "Simple, durable, no fuss."],
  ["automatic", "Automatic", "Mechanical, no battery needed."],
  ["saved", "Saved", "The watches you hearted."],
];

const PRODUCTS = [
  { b: "Seiko", m: "Prospex Diver", img: "prospex-1965-heritage-divers-3-day-300m-in-scuba-blue-spb451j1.webp", p: 29400, c: "dive", n: 0,
    d: "A modern take on Seiko's 1965 diver, with a deep blue dial and serious depth rating.",
    sp: [["Movement", "Automatic 6R55, hand-winding, hacking"], ["Case", "40 mm, stainless steel"], ["Water resistance", "300 m diver's"], ["Crystal", "Sapphire"], ["Power reserve", "About 72 hours"]],
    f: ["Three-day power reserve means it keeps running over a weekend off the wrist", "Rotating bezel for timing dives"],
    lk: ["#1f5fae", "#1b4f94", "#c9d1d6", "a", "#fff"] },
  { b: "Citizen", m: "Eco-Drive Promaster", img: "47921162-uuysx4vo8g5oohu291bp81dt-extralarge.jpg", p: 18200, c: "dive", n: 0,
    d: "A solar-powered dive watch that never needs a battery change.",
    sp: [["Movement", "Eco-Drive solar quartz"], ["Water resistance", "200 m diver's"], ["Power", "Charges from any light"]],
    f: ["No battery replacement", "Rotating bezel", "Very accurate quartz timekeeping"],
    lk: ["#14181c", "#2a3036", "#14181c", "a", "#fff"] },
  { b: "G-Shock", m: "Frogman", img: "https://www.casio.com/content/dam/casio/product-info/locales/ph/en/timepiece/product/watch/G/GW/GWF/GWF-A1000-1A/assets/GWF-A1000-1A_Seq1.png.transform/color-variation/image.png", p: 19600, c: "dive", n: 1,
    d: "G-Shock's flagship dive watch: the first analog Frogman, with a carbon monocoque case and a 200 m diver's rating.",
    sp: [["Movement", "Analog quartz, Tough Solar"], ["Case", "56.7 x 51.7 x 19.7 mm, carbon-reinforced resin"], ["Weight", "110 g"], ["Water resistance", "ISO 200 m diver's"], ["Crystal", "Sapphire, anti-reflective coating"], ["Time setting", "Bluetooth and radio-controlled (Multi Band 6)"]],
    f: ["Dive mode tracks dive time and surface time", "Dive log and tide graph through the Casio Watches app", "Shock resistant, magnetic resistant, screw-lock crown"],
    lk: ["#2a3036", "#14181c", "#14181c", "a", "#fff"] },

  { b: "Orient", m: "Bambino", img: "ra-ac0m10l_492x.webp", p: 8960, c: "dress", n: 0,
    d: "A classic dress watch with a domed crystal at a very friendly price.",
    sp: [["Movement", "Automatic F6724, hand-winding, hacking"], ["Case", "40.5 mm, stainless steel"], ["Water resistance", "30 m"], ["Crystal", "Mineral, domed"], ["Power reserve", "About 40 hours"], ["Strap", "Leather"]],
    f: ["Slim enough to slide under a shirt cuff", "Simple, uncluttered dial that works with almost any outfit"],
    lk: ["#f1ede2", "#cfd5d9", "#6b4a35", "a", "#1a1a1a"] },
  { b: "Citizen", m: "Eco-Drive Corso", img: "images.jpg", p: 10920, c: "dress", n: 0,
    d: "A clean, formal watch that runs on light, so there is no battery to replace.",
    sp: [["Movement", "Eco-Drive solar quartz"], ["Case", "Stainless steel"], ["Power", "Charges from any light"]],
    f: ["Quiet, polished look for work and events", "Very accurate quartz timekeeping"],
    lk: ["#e9ecef", "#cfd5d9", "#3a2a20", "a", "#1a1a1a"] },
  { b: "Seiko", m: "Presage Cocktail Time", img: "https://www.seikowatches.com/us-en/-/media/Images/Product--Image/America/Seiko/presage/SRPB41J1/SRPB41J1.png?mh=1200&mw=1200", p: 22960, c: "dress", n: 1,
    d: "The SRPB41 \"Blue Moon\": a dress automatic with a blue sunray dial inspired by classic cocktails.",
    sp: [["Movement", "Automatic 4R35, hand-winding, hacking"], ["Case", "40.5 mm wide, 11.8 mm thick, stainless steel"], ["Water resistance", "50 m (5 bar)"], ["Crystal", "Box-shaped Hardlex"], ["Power reserve", "About 41 hours"], ["Weight", "135 g"], ["Bracelet", "Stainless steel, deployment clasp"]],
    f: ["See-through screw-down case back shows the movement", "Slim markers inspired by the stem of a cocktail glass", "Date display"],
    lk: ["#34507a", "#cfd5d9", "#c5ccd1", "a", "#fff"] },

  { b: "Seiko", m: "5 Sports SRPD", img: "shopping.webp", p: 14000, c: "sports", n: 0,
    d: "The everyday Seiko 5: automatic, sturdy, and easy to wear daily.",
    sp: [["Movement", "Automatic 4R36, hand-winding, hacking"], ["Case", "About 42.5 mm, stainless steel"], ["Water resistance", "100 m"], ["Crystal", "Hardlex"], ["Power reserve", "About 41 hours"], ["Calendar", "Day and date"]],
    f: ["Fine for swimming and daily knocks", "Day-date display"],
    lk: ["#2e4a3a", "#c5ccd1", "#2e4a3a", "a", "#fff"] },
  { b: "Casio", m: "Edifice Chronograph", img: "shopping-1.webp", p: 8400, c: "sports", n: 0,
    d: "A sporty chronograph with a racing look and a small price.",
    sp: [["Movement", "Quartz chronograph"], ["Case", "Stainless steel"], ["Water resistance", "100 m"]],
    f: ["Built-in stopwatch", "Good value for a metal chronograph"],
    lk: ["#1c2833", "#b9c2c8", "#b9c2c8", "a", "#fff"] },
  { b: "Citizen", m: "Promaster Tough", img: "https://citizenwatch.widen.net/content/ud5uql3vkm/webp", p: 12320, c: "sports", n: 1,
    d: "A rugged Promaster with a one-piece case, built for field use and powered by light.",
    sp: [["Movement", "Eco-Drive E168 solar quartz"], ["Case", "41 mm, Super Titanium"], ["Water resistance", "200 m (swimming, showering, snorkeling)"], ["Crystal", "Anti-reflective spherical sapphire"], ["Power", "Charges from any light, no battery changes"], ["Bracelet", "Super Titanium, safety fold-over clasp"]],
    f: ["One-piece (monocoque) case for strength", "Luminous hands and markers", "Date display"],
    lk: ["#2b2f2a", "#3a3f38", "#2b2f2a", "a", "#fff"] },

  { b: "G-Shock", m: "GA-2100", img: "images-1.jpg", p: 5540, c: "digital", n: 0,
    d: "The slim, octagonal \"CasiOak\" that made G-Shock fashionable.",
    sp: [["Type", "Analog-digital quartz"], ["Case", "45.4 mm wide, 11.8 mm thick, resin"], ["Weight", "About 51 g"], ["Water resistance", "200 m"], ["Battery", "About 3 years"]],
    f: ["Carbon Core Guard structure for shock protection", "LED light, world time, stopwatch, timer, alarm"],
    lk: ["#9fb39a", "", "#222a30", "d"] },
  { b: "G-Shock", m: "Rangeman GWG", img: "images-2.jpg", p: 16740, c: "digital", n: 0,
    d: "A heavy-duty outdoor G-Shock with sensors for the trail.",
    sp: [["Type", "Digital quartz"], ["Water resistance", "200 m"], ["Power", "Solar (Tough Solar)"], ["Sensors", "Compass, altimeter/barometer, thermometer"]],
    f: ["Designed for mud, dust, and impact", "Auto time updates in supported regions"],
    lk: ["#9fb39a", "", "#3b4a3a", "d"] },
  { b: "Casio", m: "A168 Vintage", img: "https://www.casio.com/content/dam/casio/product-info/locales/ph/en/timepiece/product/watch/A/A1/A16/A168WA-1/assets/A168WA-1_Seq1.png", p: 2520, c: "digital", n: 1,
    d: "A retro digital with a metal band. Light, simple, and very affordable.",
    sp: [["Type", "Digital quartz"], ["Case", "38.6 x 36.3 x 9.6 mm, resin with chrome plating"], ["Band", "Stainless steel, adjustable clasp"], ["Weight", "50 g"], ["Crystal", "Resin glass"], ["Water resistance", "Water resistant (washing up, sudden rain; not for swimming)"], ["Battery", "About 7 years"]],
    f: ["Electro-luminescent (EL) backlight", "Daily alarm and hourly time signal", "1/100-second stopwatch", "Auto calendar"],
    lk: ["#9fb39a", "", "#b9c2c8", "d"] },

  { b: "Orient", m: "Kamasu", img: "images-3.jpg", p: 15680, c: "automatic", n: 0,
    d: "A diver-style automatic with a deep green dial and a famously good price.",
    sp: [["Movement", "Automatic F6922, hand-winding, hacking"], ["Case", "About 41.8 mm, stainless steel"], ["Water resistance", "200 m"], ["Crystal", "Mineral"], ["Power reserve", "About 40 hours"]],
    f: ["A popular first automatic", "Rotating bezel"],
    lk: ["#1d5b3a", "#16452c", "#c5ccd1", "a", "#fff"] },
  { b: "Seiko", m: "Presage", img: "images-4.jpg", p: 17360, c: "automatic", n: 0,
    d: "A refined Seiko automatic with a dressy design.",
    sp: [["Movement", "Automatic"], ["Case", "Stainless steel"]],
    f: ["Mechanical movement, no battery", "Clean dial for formal and daily wear"],
    lk: ["#d8dde0", "#cfd5d9", "#3a2a20", "a", "#1a1a1a"] },
  { b: "Citizen", m: "Tsuyosa NJ0150", img: "https://citizenwatch.widen.net/content/uojupvefzh/webp", p: 14840, c: "automatic", n: 1,
    d: "The Citizen Tsuyosa: a sporty, easy-to-wear automatic with a clean white dial.",
    sp: [["Movement", "Automatic 8210, hacking"], ["Case", "40 mm wide, stainless steel"], ["Water resistance", "50 m (5 bar), still-water swimming"], ["Crystal", "Sapphire"], ["Power reserve", "About 42 hours"], ["Weight", "138 g"], ["Bracelet", "Stainless steel, fold-over clasp with push buttons"]],
    f: ["See-through case back", "Date window at 3 o'clock", "Mechanical movement, no battery"],
    lk: ["#e4e8ea", "#cfd5d9", "#c5ccd1", "a", "#1a1a1a"] },
];

/* ============================================================
   HELPERS
   ============================================================ */
const php = (n) => "PHP " + n.toLocaleString("en-PH");
const catName = (key) => CATS.find((c) => c[0] === key)[1];

// Draws a simple watch illustration (no image files needed)
function art([dial, bezel, strap, type, hands]) {
  if (type === "d") {
    return `<svg viewBox="0 0 200 240" role="img" aria-label="Digital watch illustration">
      <rect x="72" y="0" width="56" height="240" rx="10" fill="${strap}" opacity=".85"/>
      <rect x="40" y="62" width="120" height="116" rx="20" fill="${strap}" stroke="#0004" stroke-width="3"/>
      <rect x="55" y="82" width="90" height="76" rx="8" fill="${dial}"/>
      <text x="100" y="132" text-anchor="middle" font-family="monospace" font-size="34" font-weight="700" fill="#1b2a1b">10:08</text></svg>`;
  }
  const ticks = Array.from({ length: 12 }, (_, i) => {
    const a = (i * Math.PI) / 6, s = Math.sin(a), c = -Math.cos(a);
    return `<line x1="${100 + s * 38}" y1="${120 + c * 38}" x2="${100 + s * 44}" y2="${120 + c * 44}" stroke="${hands}" stroke-width="3"/>`;
  }).join("");
  return `<svg viewBox="0 0 200 240" role="img" aria-label="Analog watch illustration">
    <rect x="72" y="0" width="56" height="240" rx="10" fill="${strap}" opacity=".85"/>
    <circle cx="100" cy="120" r="66" fill="#aab4bb" stroke="#0004" stroke-width="3"/>
    <circle cx="100" cy="120" r="58" fill="${bezel}"/>
    <circle cx="100" cy="120" r="48" fill="${dial}"/>${ticks}
    <line x1="100" y1="120" x2="82" y2="102" stroke="${hands}" stroke-width="5" stroke-linecap="round"/>
    <line x1="100" y1="120" x2="124" y2="86" stroke="${hands}" stroke-width="3" stroke-linecap="round"/>
    <circle cx="100" cy="120" r="4" fill="${hands}"/></svg>`;
}

// Uses the product photo when there is one; falls back to the drawing
function pic(p) {
  if (!p.img) return art(p.lk);
  return `<img src="${p.img.startsWith("http") || p.img.includes("/") ? p.img : IMG + p.img}" alt="${p.b} ${p.m}" loading="lazy" data-index="${PRODUCTS.indexOf(p)}">`;
}

// If a photo fails to load, swap in the drawing so the card never looks broken
document.addEventListener("error", (e) => {
  const img = e.target;
  if (img.tagName !== "IMG" || !img.dataset.index) return;
  img.outerHTML = art(PRODUCTS[Number(img.dataset.index)].lk);
}, true);

/* ============================================================
   1. Dark mode toggle
   ============================================================ */
const root = document.documentElement;
const themeButton = document.getElementById("theme-toggle");

function applyTheme(theme) {
  root.dataset.theme = theme;
  themeButton.setAttribute("aria-pressed", String(theme === "dark"));
  themeButton.textContent = theme === "dark" ? "Light mode" : "Dark mode";
}

let savedTheme = null;
try { savedTheme = localStorage.getItem("theme"); } catch (error) { /* storage blocked: fine */ }
const deviceIsDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(savedTheme || (deviceIsDark ? "dark" : "light"));

themeButton.addEventListener("click", () => {
  document.body.classList.add("theme-fade"); // smooth colour change
  setTimeout(() => document.body.classList.remove("theme-fade"), 500);
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(next);
  try { localStorage.setItem("theme", next); } catch (error) { /* theme just won't be remembered */ }
});

/* ============================================================
   2. Shop: favorites, style tiles, search and sort
   ============================================================ */
const $ = (id) => document.getElementById(id);
const tilesBox = $("tiles"), grid = $("grid"), filterStatus = $("filter-status");
const searchBox = $("search"), sortBox = $("sort"), emptyBox = $("empty"), toast = $("toast");
const pid = (p) => p.b + " " + p.m; // a watch's saved-name

// Hearted watches are remembered in this browser
let favs = new Set();
try { favs = new Set(JSON.parse(localStorage.getItem("favs") || "[]")); } catch (error) { /* fine */ }
function toggleFav(p) {
  favs.has(pid(p)) ? favs.delete(pid(p)) : favs.add(pid(p));
  try { localStorage.setItem("favs", JSON.stringify([...favs])); } catch (error) { /* fine */ }
  return favs.has(pid(p));
}

let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 1800);
}

let filter = "all";
tilesBox.innerHTML = CATS.map(([key]) =>
  `<button class="tile" type="button" data-filter="${key}" aria-pressed="false"><strong></strong><span>${CATS.find((c) => c[0] === key)[2]}</span></button>`).join("");

grid.innerHTML = PRODUCTS.map((p, i) => `
  <article class="card" data-category="${p.c}">
    <button class="fav" type="button" data-fav="${i}" aria-pressed="false" aria-label="Save ${p.b} ${p.m}"></button>
    ${p.n ? '<span class="tag">New</span>' : ""}
    <div class="card-art">${pic(p)}</div>
    <div class="card-text">
      <p class="brand">${p.b}</p>
      <h3>${p.m}</h3>
      <p class="price">${php(p.p)}</p>
      <button class="view" type="button" data-index="${i}" aria-label="View details: ${p.b} ${p.m}">View details</button>
    </div>
  </article>`).join("");

// One function redraws the list from the current filter, search and sort
function render(animate = true) {
  const q = searchBox.value.trim().toLowerCase();
  const sorters = { default: () => 0, low: (a, b) => a.p - b.p, high: (a, b) => b.p - a.p, new: (a, b) => b.n - a.n };
  const list = PRODUCTS.map((p, i) => ({ p, i }))
    .filter(({ p }) => (filter === "all" || (filter === "saved" ? favs.has(pid(p)) : p.c === filter))
      && (p.b + " " + p.m + " " + catName(p.c)).toLowerCase().includes(q))
    .sort((a, b) => sorters[sortBox.value](a.p, b.p) || a.i - b.i);
  const place = new Map(list.map(({ i }, n) => [i, n]));

  [...grid.children].forEach((card, i) => {
    const n = place.get(i);
    card.hidden = n === undefined;
    card.querySelector(".fav").setAttribute("aria-pressed", String(favs.has(pid(PRODUCTS[i]))));
    if (n === undefined) return;
    card.style.order = n;
    card.style.setProperty("--i", n);
    if (animate) { // replay the pop-in
      card.classList.remove("pop", "reveal");
      void card.offsetWidth;
      card.classList.add("pop");
    }
  });
  tilesBox.querySelectorAll(".tile").forEach((t) => {
    const k = t.dataset.filter;
    const n = k === "all" ? PRODUCTS.length : k === "saved" ? favs.size : PRODUCTS.filter((p) => p.c === k).length;
    t.setAttribute("aria-pressed", String(k === filter));
    t.firstElementChild.textContent = `${catName(k)} (${n})`;
  });
  filterStatus.textContent = `Showing ${list.length} of ${PRODUCTS.length} watches`; // aria-live announces it
  emptyBox.hidden = list.length > 0;
  emptyBox.firstElementChild.textContent = filter === "saved" && !q
    ? "Nothing saved yet. Tap the heart on a watch to keep it here."
    : "No watches match that search.";
}

tilesBox.addEventListener("click", (e) => {
  const tile = e.target.closest(".tile");
  if (tile) { filter = tile.dataset.filter; render(); }
});
searchBox.addEventListener("input", () => render(false));
sortBox.addEventListener("change", () => render());
$("reset").addEventListener("click", () => { filter = "all"; searchBox.value = ""; sortBox.value = "default"; render(); });

grid.addEventListener("click", (e) => {
  const heart = e.target.closest(".fav");
  if (heart) {
    const p = PRODUCTS[Number(heart.dataset.fav)];
    showToast((toggleFav(p) ? "Saved " : "Removed ") + pid(p));
    render(false);
    return;
  }
  const button = e.target.closest(".view");
  if (button) openDetail(Number(button.dataset.index));
});

// Cards tilt slightly toward the mouse
grid.addEventListener("pointermove", (e) => {
  const card = e.target.closest(".card");
  if (!card || e.pointerType !== "mouse") return;
  const r = card.getBoundingClientRect();
  card.style.setProperty("--ry", `${((e.clientX - r.left) / r.width - 0.5) * 8}deg`);
  card.style.setProperty("--rx", `${-((e.clientY - r.top) / r.height - 0.5) * 8}deg`);
});
grid.addEventListener("pointerout", (e) => {
  const card = e.target.closest(".card");
  if (card && !card.contains(e.relatedTarget)) { card.style.removeProperty("--rx"); card.style.removeProperty("--ry"); }
});
render(false);

/* ============================================================
   3. Watch details dialog (animated, with previous / next)
   ============================================================ */
const dialog = $("detail"), dialogBody = $("dlg-body");
let openIndex = 0;

const MAX_QTY = 10;
let qty = 1;

const ext = (href, text) => `<a class="ext" href="${href}" target="_blank" rel="noopener noreferrer">${text} <span aria-hidden="true">&#8599;</span><span class="sr">(opens in a new tab)</span></a>`;

// One marketplace row: a working link when an exact listing is verified, otherwise an honest "unavailable"
function marketplace(p, shop, label) {
  const L = LISTINGS[pid(p)] || {};
  const hit = L[shop];
  if (hit) {
    return `<li class="mp">
      <a class="btn-line mp-btn" href="${hit.url}" target="_blank" rel="noopener noreferrer" aria-describedby="note-${shop}">Buy on ${label} <span aria-hidden="true">&#8599;</span><span class="sr">(opens in a new tab)</span></a>
      <span class="mp-note" id="note-${shop}">${hit.note}</span></li>`;
  }
  const why = L.ref
    ? `We could not confirm a ${label} listing for exactly ${L.ref}.`
    : "Our catalog has no exact model number for this watch, so a matching listing cannot be verified.";
  return `<li class="mp mp-off">
    <button class="btn-line mp-btn" type="button" disabled aria-describedby="note-${shop}">Buy on ${label}</button>
    <span class="mp-note" id="note-${shop}">Verified listing unavailable. ${why}</span></li>`;
}

function inquiryLink(p) {
  const L = LISTINGS[pid(p)] || {};
  const subject = "Inquiry: " + p.b + " " + p.m + (qty > 1 ? ` (x${qty})` : "");
  const body = [
    "Hello Chronova,", "",
    "I would like to inquire about:",
    p.b + " " + p.m + (L.ref ? " (" + L.ref + ")" : ""),
    "Quantity: " + qty,
    "Price each: " + php(p.p),
    "Estimated total: " + php(p.p * qty), "",
    "Please let me know about availability, payment, and delivery or pickup.", "",
    "Name:", "Contact number:",
  ].join("\n");
  return `mailto:KULTONIRENE@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

// Refreshes only the numbers, so focus stays on the + / - button
function updateOrder() {
  const p = PRODUCTS[openIndex];
  $("qty-out").textContent = qty;
  $("sum-qty").textContent = qty;
  $("sum-sub").textContent = php(p.p * qty);
  $("sum-total").textContent = php(p.p * qty);
  $("inquire").href = inquiryLink(p);
  dialogBody.querySelectorAll("[data-qty]").forEach((b) => {
    const step = Number(b.dataset.qty);
    b.setAttribute("aria-disabled", String((step < 0 && qty <= 1) || (step > 0 && qty >= MAX_QTY)));
  });
}

function openDetail(i) {
  const p = PRODUCTS[i];
  openIndex = i;
  qty = 1;
  const L = LISTINGS[pid(p)] || {};
  const rows = (list) => list.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("");
  const saved = favs.has(pid(p));
  const official = [
    ["Brand website", ext(BRANDS[p.b], `${p.b} official website`)],
    ...(L.official ? [["Model page", ext(L.official, `${L.ref} on the ${p.b} site`)]] : []),
    ...(L.store ? [["Official store", ext(L.store[1], L.store[0])]] : []),
  ];
  dialogBody.innerHTML = `
    <div class="dlg-art">${pic(p)}</div>
    <div class="dlg-info">
      <p class="brand">${p.b}${p.n ? '<span class="tag">New</span>' : ""}</p>
      <h2 id="dlg-title">${p.m}</h2>
      <p class="price">${php(p.p)}</p>
      <p>${p.d}</p>

      <section class="order" aria-labelledby="order-title">
        <h3 id="order-title">Your order</h3>
        <div class="order-line">
          <div><strong>${p.b} ${p.m}</strong><span>${L.ref ? "Model " + L.ref : catName(p.c)}</span></div>
          <div class="qty" role="group" aria-label="Quantity">
            <button type="button" data-qty="-1" aria-label="Decrease quantity">&minus;</button>
            <output id="qty-out" aria-live="polite">1</output>
            <button type="button" data-qty="1" aria-label="Increase quantity">+</button>
          </div>
        </div>
        <dl class="sum">
          <dt>Price each</dt><dd>${php(p.p)}</dd>
          <dt>Quantity</dt><dd id="sum-qty">1</dd>
          <dt>Subtotal</dt><dd id="sum-sub">${php(p.p)}</dd>
          <dt>Delivery</dt><dd>Quoted on inquiry</dd>
          <dt class="total">Estimated total</dt><dd class="total" id="sum-total">${php(p.p)}</dd>
        </dl>
        <div class="order-actions">
          <a class="btn" id="inquire" href="${inquiryLink(p)}">Send inquiry</a>
          <button class="btn-line" type="button" data-save aria-pressed="${saved}">${saved ? "Saved" : "Save"}</button>
        </div>
        <p class="fine">No payment is taken on this site. We reply with availability, payment, and delivery or pickup options.</p>

        <div class="buy-online">
          <h4>Or buy online</h4>
          <ul class="mp-list">${marketplace(p, "lazada", "Lazada")}${marketplace(p, "shopee", "Shopee")}</ul>
          <p class="fine">Links open the exact model only. Marketplace prices, sellers and warranties differ from Chronova's, so check them before you pay.</p>
        </div>
      </section>

      <h3>Specifications</h3>
      <dl class="specs">${rows([["Style", catName(p.c)], ...(L.ref ? [["Model no.", L.ref]] : []), ...p.sp])}</dl>
      <h3>Official information</h3>
      <dl class="specs">${rows(official)}</dl>
      <h3>Good to know</h3>
      <ul>${p.f.map((x) => `<li>${x}</li>`).join("")}</ul>
      <h3>Buying from Chronova</h3>
      <dl class="specs">${rows(STORE)}</dl>
      <div class="dlg-nav">
        <button class="btn-line" type="button" data-step="-1">Previous watch</button>
        <button class="btn-line" type="button" data-step="1">Next watch</button>
      </div>
    </div>`;
  updateOrder();
  dialog.scrollTop = 0;
  if (!dialog.open) dialog.showModal();
}

// Moves through the watches that are currently showing, in their sorted order
function go(step) {
  const list = [...grid.children].map((c, i) => ({ c, i })).filter(({ c }) => !c.hidden)
    .sort((a, b) => a.c.style.order - b.c.style.order).map(({ i }) => i);
  if (!list.length) return;
  const at = list.indexOf(openIndex);
  openDetail(list[(at + step + list.length) % list.length]);
  const again = dialogBody.querySelector(`[data-step="${step}"]`);
  if (again) again.focus({ preventScroll: true });
}

dialogBody.addEventListener("click", (e) => {
  const stepper = e.target.closest("[data-qty]");
  if (stepper) {
    qty = Math.min(MAX_QTY, Math.max(1, qty + Number(stepper.dataset.qty)));
    updateOrder();
    return;
  }
  const save = e.target.closest("[data-save]");
  if (save) {
    const on = toggleFav(PRODUCTS[openIndex]);
    save.textContent = on ? "Saved" : "Save";
    save.setAttribute("aria-pressed", String(on));
    render(false);
    return;
  }
  const step = e.target.closest("[data-step]");
  if (step) go(Number(step.dataset.step));
});
document.addEventListener("keydown", (e) => {
  if (!dialog.open) return;
  if (e.key === "ArrowRight") go(1);
  if (e.key === "ArrowLeft") go(-1);
});

function closeDetail() { if (dialog.open) dialog.classList.add("closing"); }
dialog.addEventListener("animationend", (e) => { // finish closing once the exit animation ends
  if (e.target === dialog && dialog.classList.contains("closing")) { dialog.classList.remove("closing"); dialog.close(); }
});
dialog.addEventListener("cancel", (e) => { e.preventDefault(); closeDetail(); }); // Esc key
$("dlg-close").addEventListener("click", closeDetail);
dialog.addEventListener("click", (e) => { if (e.target === dialog) closeDetail(); });

/* ============================================================
   4. Live watch face in the hero (hands sweep in, second hand ticks)
   ============================================================ */
const hourHand = $("hand-h"), minuteHand = $("hand-m"), secondHand = $("hand-s");
const angles = { h: 0, m: 0, s: 0 };
// Only ever turns forward, so a hand never spins backwards when it passes 12
const turn = (key, target) => (angles[key] += (((target - angles[key]) % 360) + 360) % 360);

function updateClock() {
  const now = new Date();
  const seconds = now.getSeconds();
  const minutes = now.getMinutes() + seconds / 60;
  const hours = (now.getHours() % 12) + minutes / 60;
  hourHand.style.setProperty("--r", `${turn("h", hours * 30)}deg`);
  minuteHand.style.setProperty("--r", `${turn("m", minutes * 6)}deg`);
  secondHand.style.setProperty("--r", `${turn("s", seconds * 6)}deg`);
}
updateClock();
setInterval(updateClock, 1000);

// The watch follows the cursor
const hero = document.querySelector(".hero"), watchFace = document.querySelector(".watch");
if (matchMedia("(hover: hover)").matches) {
  hero.addEventListener("pointermove", (e) => {
    const r = watchFace.getBoundingClientRect();
    watchFace.style.setProperty("--ry", `${((e.clientX - r.left - r.width / 2) / innerWidth) * 16}deg`);
    watchFace.style.setProperty("--rx", `${-((e.clientY - r.top - r.height / 2) / innerHeight) * 16}deg`);
  });
  hero.addEventListener("pointerleave", () => { watchFace.style.removeProperty("--rx"); watchFace.style.removeProperty("--ry"); });
}

/* ============================================================
   5. Page polish: count-up stats, scroll reveal, header + back to top
   ============================================================ */
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

if (!calm) {
  document.querySelectorAll("[data-to]").forEach((el) => {
    const to = Number(el.dataset.to), prefix = el.dataset.prefix || "", start = performance.now();
    const tick = (now) => {
      const t = Math.min((now - start) / 1200, 1);
      el.textContent = prefix + Math.round(to * (1 - Math.pow(1 - t, 3))).toLocaleString("en-PH");
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  });

  const reveal = new IntersectionObserver((entries) => {
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      reveal.unobserve(target);
      target.classList.add("in");
      setTimeout(() => target.classList.remove("reveal", "in"), 1200); // hand control back to hover styles
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".section h2, .section .wrap > p, .about-grid > div, .tiles, .tools, .faq details, .contact-list, .card")
    .forEach((el, n) => { el.classList.add("reveal"); el.style.setProperty("--d", el.classList.contains("card") ? n % 4 : 0); reveal.observe(el); });
}

const siteHeader = document.querySelector(".site-header"), progress = $("progress"), toTop = $("to-top");
const navLinks = [...document.querySelectorAll(".nav-list a")];
const navTargets = navLinks.map((a) => document.querySelector(a.getAttribute("href")));
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.setProperty("--p", max > 0 ? scrollY / max : 0);
  siteHeader.classList.toggle("scrolled", scrollY > 8);
  toTop.classList.toggle("show", scrollY > 600);
  let current = "";
  navTargets.forEach((s) => { if (s.getBoundingClientRect().top <= innerHeight * 0.35) current = "#" + s.id; });
  navLinks.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === current));
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();
toTop.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));