// ============================================================
//  Lella Habiba Lounge — script principal
//  Les zones « À MODIFIER » contiennent le contenu du site.
// ============================================================

// ---------- À MODIFIER : LA CARTE ----------
// Chaque article : [nom, description, prix]. Une ligne ["# Titre"] crée un sous-titre.
const MENU = {
  "Petit-déjeuner": {
    icon: "🥐", img: "images/petit-dejeuner.jpg", tagline: "Tous les jours de 8h à 12h",
    items: [
      ["Lella Hbiba · 2 personnes", "Café au choix, croissant, jus (citron, fraise ou orange), eau 1 L, pancakes, gaufre, ghrayef, yaourt granola, salade de fruits, confitures, ricotta, charcuterie, omelette, nuggets, batbout, deglet farcies, pains variés, mlewi, pizza, kafteji. Dessert : assida (selon disponibilité)", "54 DT"],
      ["Le Bonheur · 1 personne", "Café au choix, croissant, jus, eau 1 L, gaufre, pancakes, ghrayef, botatoes, yaourt granola, salade de fruits, confitures, charcuterie, omelette, pains variés, mlewi. Dessert : mousse au chocolat", "45 DT"],
      ["La Compagnie · 2 personnes", "Café au choix, croissant, jus, eau 1 L, pancakes, gaufre, yaourt granola, salade de fruits, confitures, charcuterie, omelette. Dessert : mousse au chocolat", "38 DT"],
      ["Healthy belle vue · 1 personne", "Café au choix, croissant, jus, eau 0,5 L, salade de fruits, omelette, salade César, yaourt", "18 DT"],
      ["Bonjour · 1 personne", "Café au choix, croissant, jus (citron, fraise ou orange), eau 0,5 L", "— DT"],
    ],
  },
  "Smoothies & milkshakes": {
    icon: "🥤", img: "images/cocktail-energy.jpg", tagline: "Smoothies, milkshakes, cocktails énergétiques",
    items: [
      ["# Smoothies Lella Habiba"],
      ["Smoothie Lella Habiba", "Berry, orange, banane", "15 DT"],
      ["Booster Vitamine C", "Kiwi, ananas, citron, noix", "15 DT"],
      ["Strawberry", "Fraise, banane, berry, pomme, noisette, amande", "15 DT"],
      ["Green Smoothie", "Banane, kiwi, menthe fraîche, ananas, pistache", "15 DT"],
      ["Tropical Exotic", "Banane, orange, mangue, ananas, noisette", "15 DT"],
      ["Piña Colada", "Ananas, noix de coco, banane", "15 DT"],
      ["Smoothie Fraise", "Fraise, banane, glace, noisette", "12 DT"],
      ["Smoothie Banane", "Banane, glace, yaourt, amande", "11 DT"],
      ["# Milkshakes"],
      ["Milkshake Ferrero", "", "15 DT"],
      ["Milkshake Spéculoos", "", "14 DT"],
      ["Milkshake Nutella", "", "13 DT"],
      ["Milkshake Fraise", "", "11 DT"],
      ["Milkshake Cookies", "", "11 DT"],
      ["Milkshake Oreo", "", "11 DT"],
      ["Milkshake Vanille", "", "11 DT"],
      ["# Cocktails énergétiques"],
      ["Shark", "", "15 DT"],
      ["Red Bull", "", "15 DT"],
    ],
  },
  "Mojitos & jus frais": {
    icon: "🍹", img: "images/mojito-fruits-rouges.jpg", tagline: "Mojitos, jus pressés, cocktails à étages",
    items: [
      ["# Mojitos"],
      ["Mojito Blueberry", "", "10 DT"],
      ["Mojito Berry", "", "10 DT"],
      ["Mojito Framboise", "", "9 DT"],
      ["Mojito Apple", "", "9 DT"],
      ["Mojito Fraise", "", "8 DT"],
      ["Mojito Virgin", "", "7 DT"],
      ["# Jus frais"],
      ["Citronnade", "", "5 DT"],
      ["Citron aux amandes", "", "7,5 DT"],
      ["Jus de fraise", "", "6 DT"],
      ["Jus de kiwi", "", "7 DT"],
      ["Jus d'ananas", "", "7 DT"],
      ["Jus de mangue", "", "7 DT"],
      ["Cocktail deux étages", "", "8 DT"],
      ["Cocktail trois étages", "", "11 DT"],
      ["Cocktail quatre étages", "", "14 DT"],
      ["Cocktail cinq étages", "", "17 DT"],
      ["Cocktail Lella Habiba", "", "20 DT"],
      ["Jwejem Lella Habiba", "", "18 DT"],
    ],
  },
  "Crêpes & gaufres": {
    icon: "🧇", img: "images/crepe-sucree.jpg", tagline: "Sucrées ou salées, généreuses",
    items: [
      ["# Crêpes sucrées"],
      ["Crêpe Lella Habiba", "Surprise du chef", "20 DT"],
      ["Crêpe Ferrero", "Nutella, fruits secs, Ferrero", "17 DT"],
      ["Crêpe Cheesecake", "Nutella, caramel beurre salé, mascarpone, noix, amande", "16 DT"],
      ["Crêpe Spéculoos", "Nutella, crème spéculoos, Lotus", "15 DT"],
      ["Crêpe Oreo", "Nutella, Oreo", "13 DT"],
      ["# Crêpes salées"],
      ["Crêpe Lella Habiba", "Saumon, crevette, mozzarella, parmesan, roquette", "20 DT"],
      ["Crêpe Saumon", "Sauce aneth, brie, saumon, mozzarella, parmesan, roquette", "18 DT"],
      ["Crêpe Crevette", "Sauce bisque, crevette, épinard, mozzarella, parmesan", "17 DT"],
      ["Crêpe Poulet", "Sauce au lait, poulet, oignon caramélisé, légumes sautés, mozzarella", "12 DT"],
      ["# Gaufres sucrées"],
      ["Gaufre Lella Habiba", "Surprise du chef", "20 DT"],
      ["Gaufre Ferrero", "Nutella, fruits secs, Ferrero", "17 DT"],
      ["Gaufre Cheesecake", "Nutella, caramel beurre salé, mascarpone, noix, amande", "16 DT"],
      ["Gaufre Spéculoos", "Nutella, spéculoos, Lotus", "15 DT"],
      ["Gaufre Oreo", "Nutella, Oreo", "13 DT"],
      ["# Gaufres salées"],
      ["Gaufre Lella Habiba", "Saumon, crevette, mozzarella, parmesan, roquette", "20 DT"],
      ["Gaufre Saumon", "Sauce aneth, brie, saumon, mozzarella, parmesan, roquette", "18 DT"],
      ["Gaufre Crevette", "Sauce bisque, crevette, épinard, mozzarella, parmesan", "17 DT"],
      ["Gaufre Poulet", "Sauce au lait, poulet, oignon caramélisé, légumes sautés, mozzarella", "12 DT"],
    ],
  },
  "Chicha": {
    icon: "💨", img: "images/chichas.jpg", tagline: "Classiques et signature maison",
    items: [
      ["Chicha Lella Habiba", "La signature de la maison", "25 DT"],
      ["Chicha Glacée", "", "20 DT"],
      ["Chicha Love", "", "16 DT"],
      ["Chicha Menthe", "", "16 DT"],
      ["Chicha Pomme", "", "16 DT"],
      ["Chicha Raisin", "", "16 DT"],
    ],
  },
  "Chocolat, glaces & boissons": {
    icon: "🍫", img: "images/latte-art.jpg", tagline: "Chocolat chaud, glaces, eaux et sodas",
    items: [
      ["# Chocolat chaud"],
      ["Chocolat chaud classique", "", "6 DT"],
      ["Chocolat chaud viennois", "", "9,5 DT"],
      ["Chocolat chaud fruits secs", "", "12 DT"],
      ["Chocolat glacé", "", "15 DT"],
      ["# Glaces"],
      ["Banana split", "", "15 DT"],
      ["3 boules au choix", "", "14 DT"],
      ["2 boules au choix", "", "10 DT"],
      ["# Boissons"],
      ["Canette", "", "3,5 DT"],
      ["Eau gazeuse", "", "4 DT"],
      ["Eau plate 0,5 L", "", "2,5 DT"],
      ["Eau plate 1 L", "", "4 DT"],
    ],
  },
};

// ---------- À MODIFIER : GALERIE (onglets → photos) ----------
const GALLERY = {
  "Le lieu": [
    ["images/hero-terrasse.jpg", "La terrasse étoilée"],
    ["images/mur-ailes.jpg", "Le mur aux ailes"],
    ["images/salon-neon.jpg", "Le salon néon"],
    ["images/coin-chicha.jpg", "Le coin chicha"],
    ["images/salle-vue.jpg", "La salle avec vue"],
    ["images/salon-lounge.jpg", "Le salon"],
    ["images/espace-gaming.jpg", "L'espace gaming"],
    ["images/espace-enfants.jpg", "L'espace enfants"],
  ],
  "Saveurs": [
    ["images/mojito-pasteque.jpg", "Mojito pastèque"],
    ["images/petit-dejeuner.jpg", "Petit-déjeuner"],
    ["images/cocktail-energy.jpg", "Cocktail énergétique"],
    ["images/crepe-sucree.jpg", "Crêpe sucrée"],
    ["images/mojito-fruits-rouges.jpg", "Mojito fruits rouges"],
    ["images/latte-art.jpg", "Cappuccino"],
    ["images/crepe-salee.jpg", "Crêpe salée"],
    ["images/chicha-tradition.jpg", "Chicha"],
  ],
  "Soirées": [
    ["images/soiree-violon.jpg", "Soirée violon"],
    ["images/soiree-live.jpg", "Live music"],
    ["images/artiste-dali-abdou.jpg", "Dali & Abdou"],
    ["images/artiste-duo-arabesque.jpg", "Duo Arabesque"],
    ["images/artiste-violoniste-masque.jpg", "Le Violoniste Masqué"],
    ["images/mur-ailes.jpg", "Ambiance néon"],
  ],
};

// ---------- À MODIFIER : ARTISTES DES SOIRÉES ----------
const ARTISTES = [
  ["images/artiste-dali-abdou.jpg", "Dali & Abdou"],
  ["images/artiste-violoniste-masque.jpg", "Le Violoniste Masqué"],
  ["images/artiste-duo-arabesque.jpg", "Duo Arabesque"],
];

// ---------- À MODIFIER : RÉSERVATION ----------
const WHATSAPP = "21624308301"; // numéro WhatsApp (indicatif 216 sans le +)
const RESA_TYPES = [
  ["🍽️", "Table"],
  ["🎶", "Soirée"],
  ["🎂", "Anniversaire"],
  ["🥐", "Petit-déj"],
  ["⚽", "Match"],
  ["👨‍👩‍👧", "Famille"],
];

// ---------- À MODIFIER : SOIRÉE DU SAMEDI (heure de Tunis) ----------
const SOIREE_HEURE_DEBUT = 21;  // 21h00
const SOIREE_DUREE_HEURES = 5;  // jusqu'à 02h00

// ============================================================
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const isTouch = matchMedia("(hover: none)").matches;
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// ---------- Loader ----------
const hideLoader = () => $("#loader").classList.add("done");
window.addEventListener("load", () => setTimeout(hideLoader, 500));
setTimeout(hideLoader, 2500);

// ---------- Navigation ----------
const nav = $("#nav"), navLinks = $("#navLinks"), navToggle = $("#navToggle");
function onScroll() {
  const s = window.scrollY > 40;
  nav.classList.toggle("bg-forest/90", s);
  nav.classList.toggle("backdrop-blur-md", s);
  nav.classList.toggle("shadow-2xl", s);
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();
function setMobileNav(open) {
  navLinks.classList.toggle("hidden", !open);
  navLinks.classList.toggle("flex", open);
  navToggle.setAttribute("aria-expanded", open);
}
navToggle.addEventListener("click", () => setMobileNav(navLinks.classList.contains("hidden")));
$$("a", navLinks).forEach((a) => a.addEventListener("click", () => innerWidth < 768 && setMobileNav(false)));

// ---------- Fumée dorée animée (canvas) ----------
(function smoke() {
  const c = $("#smoke"); if (!c || reduceMotion) return;
  const ctx = c.getContext("2d"), dpr = devicePixelRatio;
  let w, h, parts = [], mouse = { x: -999, y: -999 };
  const resize = () => { w = c.width = c.offsetWidth * dpr; h = c.height = c.offsetHeight * dpr; };
  resize(); addEventListener("resize", resize);
  c.parentElement.addEventListener("mousemove", (e) => {
    const r = c.getBoundingClientRect();
    mouse = { x: (e.clientX - r.left) * dpr, y: (e.clientY - r.top) * dpr };
  });
  const N = innerWidth < 768 ? 35 : 70;
  const spawn = (init) => ({
    x: Math.random() * w, y: init ? Math.random() * h : h + 50,
    r: (Math.random() * 60 + 30) * dpr, vy: -(Math.random() * 0.5 + 0.2) * dpr, vx: (Math.random() - 0.5) * 0.3,
    a: Math.random() * 0.04 + 0.015, gold: true, dot: Math.random() < 0.8, ph: Math.random() * 6.28,
  });
  for (let i = 0; i < N; i++) parts.push(spawn(true));
  (function loop() {
    ctx.clearRect(0, 0, w, h);
    for (const p of parts) {
      p.ph += 0.01; p.x += p.vx + Math.sin(p.ph) * 0.4; p.y += p.vy;
      const dx = p.x - mouse.x, dy = p.y - mouse.y, d = Math.hypot(dx, dy);
      if (d < 180 * dpr) { p.x += dx / d * 2; p.y += dy / d * 2; }
      if (p.y < -100) Object.assign(p, spawn(false));
      if (p.dot) {
        ctx.fillStyle = `rgba(236,211,157,${0.25 + Math.sin(p.ph * 3) * 0.2})`;
        ctx.beginPath(); ctx.arc(p.x, p.y, 1.6 * dpr, 0, 7); ctx.fill();
      } else {
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        g.addColorStop(0, p.gold ? `rgba(209,170,98,${p.a})` : `rgba(209,170,98,${p.a})`);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 7); ctx.fill();
      }
    }
    requestAnimationFrame(loop);
  })();
})();

// ---------- Parallaxe 3D du hero ----------
(function heroParallax() {
  const scene = $("#heroScene"); if (!scene || isTouch || reduceMotion) return;
  const layers = $$("[data-depth]", scene);
  scene.style.transition = "transform .3s ease-out";
  $("#accueil").addEventListener("mousemove", (e) => {
    const x = e.clientX / innerWidth - 0.5, y = e.clientY / innerHeight - 0.5;
    scene.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 8}deg)`;
    layers.forEach((l) => (l.style.transform = `translateZ(${l.dataset.depth}px) translate(${x * l.dataset.depth * 0.6}px, ${y * l.dataset.depth * 0.6}px)`));
  });
})();

// ---------- Inclinaison 3D ----------
function bindTilt(el) {
  if (isTouch || reduceMotion) return;
  el.addEventListener("mousemove", (e) => {
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    el.style.transform = `perspective(900px) rotateY(${x * 14}deg) rotateX(${-y * 14}deg) scale(1.02)`;
  });
  el.addEventListener("mouseleave", () => (el.style.transform = ""));
}

// ---------- La Carte ----------
const cats = Object.keys(MENU);
const modal = $("#menuModal"), tabsEl = $("#menuTabs"), itemsEl = $("#menuItems");

$("#menuCards").innerHTML = cats.map((cat, i) => `
  <button type="button" data-tilt data-open-menu="${cat}"
    class="group relative flex aspect-[3/4] w-full flex-col justify-end overflow-hidden rounded-3xl bg-moss p-5 text-left ring-1 ring-gold/20 transition-shadow hover:shadow-[0_30px_60px_-20px_rgba(209,170,98,.45)]  md:aspect-[4/5] md:w-auto md:p-7">
    <img src="${MENU[cat].img}" alt="" loading="lazy" class="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-110">
    <span class="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent"></span>
    <span class="pop absolute top-4 right-4 grid h-12 w-12 place-items-center rounded-full bg-black/40 text-2xl ring-1 ring-gold/40 backdrop-blur">${MENU[cat].icon}</span>
    <span class="pop relative font-display text-3xl font-semibold leading-none md:text-4xl">${cat}</span>
    <span class="pop relative mt-3 inline-flex items-center gap-2 text-sm text-gold">Voir <span class="transition group-hover:translate-x-1">→</span></span>
  </button>`).join("");
$$("#menuCards [data-tilt]").forEach(bindTilt);

tabsEl.innerHTML = cats.map((c) => `
  <button type="button" data-cat="${c}" class="menu-cat group flex flex-col items-center gap-1 rounded-2xl px-1 py-3 text-center text-[10px] leading-tight text-white/60 transition hover:bg-white/5 hover:text-cream md:flex-row md:gap-3 md:px-4 md:text-left md:text-[15px]">
    <span class="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/5 text-xl transition group-[.is-on]:bg-gold group-[.is-on]:text-forest">${MENU[c].icon}</span>
    <span>${c}</span>
  </button>`).join("");
$$(".menu-cat", tabsEl).forEach((t) => t.addEventListener("click", () => renderMenu(t.dataset.cat)));

function renderMenu(cat) {
  itemsEl.innerHTML = MENU[cat].items.map(([name, desc, price]) => name.startsWith("# ")
    ? `<p class="col-span-full mt-5 mb-1 font-display text-2xl font-semibold italic text-[#9a7432]">${name.slice(2)}</p>`
    : `<div class="flex items-end justify-between gap-4 border-b border-dashed border-forest/15 py-3">
        <div><p class="font-display text-xl font-semibold">${name}</p>${desc ? `<p class="text-sm text-forest/60">${desc}</p>` : ""}</div>
        <span class="whitespace-nowrap font-semibold text-[#9a7432]">${price === "— DT" ? "Sur place" : price}</span>
      </div>`).join("");
  itemsEl.scrollTop = 0;
  $("#menuCatTitle").textContent = cat;
  $$(".menu-cat", tabsEl).forEach((t) => {
    const on = t.dataset.cat === cat;
    t.classList.toggle("is-on", on); t.classList.toggle("!text-gold", on); t.classList.toggle("bg-white/5", on);
  });
}
function openMenu(cat = cats[0]) { renderMenu(cat); modal.classList.add("open"); document.body.style.overflow = "hidden"; }
function closeMenu() { modal.classList.remove("open"); document.body.style.overflow = ""; }
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-open-menu]");
  if (b) openMenu(b.dataset.openMenu || cats[0]);
});
$("#menuClose").addEventListener("click", closeMenu);
modal.addEventListener("click", (e) => e.target === modal && closeMenu());

// ---------- Soirées : son de la vidéo ----------
const video = $("#soireeVideo");

// Lecture seulement quand la section est visible (économise la batterie)
new IntersectionObserver(([e]) => (e.isIntersecting ? video.play().catch(() => {}) : video.pause()), { threshold: 0.2 }).observe(video);

// ---------- Soirées : affiches des artistes (coverflow 3D) ----------
(function posters() {
  const box = $("#posters"), name = $("#posterName"); let cur = 0;
  box.innerHTML = ARTISTES.map(([src, n]) => `
    <button type="button" class="poster absolute top-0 left-1/2 h-full w-[82%] overflow-hidden rounded-3xl shadow-[0_40px_80px_-20px_rgba(255,61,139,.5)] ring-1 ring-white/20">
      <img src="${src}" alt="${esc(n)}" class="h-full w-full object-cover" loading="lazy" draggable="false">
    </button>`).join("");
  const els = $$(".poster", box), n = els.length;
  function layout() {
    els.forEach((el, i) => {
      let d = i - cur; if (d > n / 2) d -= n; if (d < -n / 2) d += n;
      el.style.transform = `translateX(calc(-50% + ${d * 34}%)) translateZ(${-Math.abs(d) * 160}px) rotateY(${-d * 35}deg)`;
      el.style.zIndex = 10 - Math.abs(d);
      el.style.opacity = Math.abs(d) > 1 ? 0 : 1;
      el.style.filter = d ? "brightness(.45)" : "none";
      el.onclick = () => (d ? go(d) : openLightbox(ARTISTES[i][0], ARTISTES[i][1]));
    });
    name.textContent = ARTISTES[cur][1];
  }
  const go = (d) => { cur = (cur + d + n) % n; layout(); };
  $("#posterPrev").addEventListener("click", () => go(-1));
  $("#posterNext").addEventListener("click", () => go(1));
  let sx = null;
  box.addEventListener("touchstart", (e) => (sx = e.touches[0].clientX), { passive: true });
  box.addEventListener("touchend", (e) => { if (sx === null) return; const dx = e.changedTouches[0].clientX - sx; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); sx = null; });
  layout();
  if (!reduceMotion) setInterval(() => !box.matches(":hover") && go(1), 4500);
})();

// ---------- Lightbox ----------
const lb = $("#lightbox"), lbImg = $("#lightboxImg");
function openLightbox(src, alt) { lbImg.src = src; lbImg.alt = alt; lb.classList.remove("invisible", "opacity-0"); }
const closeLb = () => lb.classList.add("invisible", "opacity-0");
$("#lightboxClose").addEventListener("click", closeLb);
lb.addEventListener("click", (e) => e.target !== lbImg && closeLb());
addEventListener("keydown", (e) => { if (e.key === "Escape") { closeMenu(); closeLb(); } });

// ---------- Galerie : carrousel 3D avec onglets ----------
(function gallery() {
  const ring = $("#ring"), stage = $("#ring3d"), label = $("#ringLabel"), tabs = $("#galleryTabs");
  let items = [], panels = [], step = 0, angle = 0, target = 0, dragging = false, moved = false, sx = 0, sa = 0, last = 0;
  const radius = () => Math.round(ring.offsetWidth / 2 / Math.tan(Math.PI / Math.max(items.length, 3))) + 30;
  const current = () => ((Math.round(-target / step) % items.length) + items.length) % items.length;
  function load(cat) {
    items = GALLERY[cat]; step = 360 / items.length; target = angle = 0;
    ring.innerHTML = items.map(([src, t]) => `<div class="ring-panel bg-moss shadow-[0_30px_60px_-15px_rgba(0,0,0,.8)] ring-1 ring-gold/30"><img src="${src}" alt="${esc(t)}" loading="lazy" draggable="false"></div>`).join("");
    panels = $$(".ring-panel", ring);
    layout();
    $$("button", tabs).forEach((b) => b.classList.toggle("is-active", b.dataset.cat === cat));
  }
  const layout = () => panels.forEach((p, i) => (p.style.transform = `rotateY(${i * step}deg) translateZ(${radius()}px)`));
  addEventListener("resize", layout);
  tabs.innerHTML = Object.keys(GALLERY).map((c) => `<button type="button" class="tab" data-cat="${c}">${c}</button>`).join("");
  $$("button", tabs).forEach((b) => b.addEventListener("click", () => load(b.dataset.cat)));
  const go = (d) => { target = Math.round(target / step) * step - d * step; last = Date.now(); };
  $("#ringPrev").addEventListener("click", () => go(-1));
  $("#ringNext").addEventListener("click", () => go(1));
  const down = (x) => { dragging = true; moved = false; sx = x; sa = target; stage.classList.add("dragging"); last = Date.now(); };
  const move = (x) => { if (!dragging) return; if (Math.abs(x - sx) > 6) moved = true; target = sa + (x - sx) * 0.35; };
  const up = () => {
    if (!dragging) return; dragging = false; stage.classList.remove("dragging");
    if (!moved) { const [src, t] = items[current()]; openLightbox(src, t); }
    target = Math.round(target / step) * step; last = Date.now();
  };
  stage.addEventListener("mousedown", (e) => down(e.clientX));
  addEventListener("mousemove", (e) => move(e.clientX));
  addEventListener("mouseup", up);
  stage.addEventListener("touchstart", (e) => down(e.touches[0].clientX), { passive: true });
  stage.addEventListener("touchmove", (e) => move(e.touches[0].clientX), { passive: true });
  stage.addEventListener("touchend", up);
  load(Object.keys(GALLERY)[0]);
  (function loop() {
    if (!dragging && !reduceMotion && Date.now() - last > 3500) target -= 0.1;
    angle += (target - angle) * 0.08;
    ring.style.transform = `translateZ(${-radius()}px) rotateY(${angle}deg)`;
    const i = current();
    if (label.textContent !== items[i][1]) label.textContent = items[i][1];
    panels.forEach((p, k) => (p.style.opacity = k === i ? 1 : 0.5));
    requestAnimationFrame(loop);
  })();
})();

// ---------- Réservation WhatsApp ----------
(function reservation() {
  const form = $("#resaForm"), preview = $("#waPreview"), typesEl = $("#resaTypes");
  let type = RESA_TYPES[0][1];
  typesEl.innerHTML = RESA_TYPES.map(([ic, t]) => `
    <button type="button" data-t="${t}" class="rounded-2xl border border-white/10 bg-white/5 px-2 py-3 text-center text-sm transition hover:border-wa/60">
      <span class="block text-2xl">${ic}</span>${t}</button>`).join("");
  const today = new Date(); form.date.min = today.toISOString().slice(0, 10);
  const fmtDate = (v) => v ? new Date(v + "T12:00").toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }) : "";
  const v = (x, ph) => x ? `<b>${esc(x)}</b>` : `<i class="text-white/40">${ph}</i>`;
  function message(plain) {
    const f = form;
    const lines = [
      ["✨", "Nouvelle réservation", ""],
      ["👤", "Nom", f.nom.value.trim()],
      ["📱", "Tél", f.tel.value.trim()],
      ["📅", "Date", fmtDate(f.date.value)],
      ["👥", "Personnes", f.personnes.value],
      ["🎯", "Pour", type],
    ];
    if (plain) return lines.map(([i, k, x], n) => n === 0 ? `${i} *${k.toUpperCase()}* – Lella Habiba` : `${i} ${k} : ${x || "-"}`).join("\n");
    return lines.map(([i, k, x], n) => n === 0 ? `<p class="mb-1 font-semibold">${i} ${k.toUpperCase()}</p>` : `<p>${i} ${k} : ${v(x, "…")}</p>`).join("")
      + `<p class="mt-1 text-right text-[10px] text-white/60">${new Date().toTimeString().slice(0, 5)} ✓✓</p>`;
  }
  const render = () => {
    preview.innerHTML = message(false);
    $$("button", typesEl).forEach((b) => {
      const on = b.dataset.t === type;
      b.classList.toggle("!border-wa", on); b.classList.toggle("!bg-wa/15", on); b.classList.toggle("text-wa", on);
    });
  };
  $$("button", typesEl).forEach((b) => b.addEventListener("click", () => { type = b.dataset.t; render(); }));
  form.addEventListener("input", render);
  // Les boutons « Réserver » avec data-type présélectionnent le type
  $$("a[data-type]").forEach((a) => a.addEventListener("click", () => { type = a.dataset.type; render(); }));
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const ok = form.nom.value.trim() && form.date.value;
    $("#resaError").classList.toggle("hidden", !!ok);
    if (!ok) return;
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(message(true))}`, "_blank", "noopener");
  });
  render();
})();

// ---------- Compte à rebours (Tunis = UTC+1, sans heure d'été) ----------
const TZ = 1, H = 3600e3;
function soireeStart(now) {
  const t = new Date(now + TZ * H);
  const sat = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth(), t.getUTCDate(), SOIREE_HEURE_DEBUT));
  sat.setUTCDate(sat.getUTCDate() + ((6 - t.getUTCDay() + 7) % 7));
  const prev = sat.getTime() - 7 * 24 * H;
  const ref = t - prev <= SOIREE_DUREE_HEURES * H ? prev : sat.getTime();
  return ref - TZ * H;
}
const pad = (n) => String(n).padStart(2, "0");
function tick() {
  const now = Date.now(), diff = soireeStart(now) - now;
  $("#cdLabel").textContent = diff <= 0 ? "🎉 C'est maintenant !" : "Prochaine soirée dans";
  const s = Math.max(0, Math.floor(diff / 1000));
  $("#cd-days").textContent = Math.floor(s / 86400);
  $("#cd-hours").textContent = pad(Math.floor((s % 86400) / 3600));
  $("#cd-mins").textContent = pad(Math.floor((s % 3600) / 60));
  $("#cd-secs").textContent = pad(s % 60);
}
tick(); setInterval(tick, 1000);

// ---------- Apparition 3D au défilement ----------
$$("[data-tilt]").forEach((el) => !el.closest("#menuCards") && bindTilt(el));
const io = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
}), { threshold: 0.12 });
$$(".reveal").forEach((el) => io.observe(el));

$("#year").textContent = new Date().getFullYear();
