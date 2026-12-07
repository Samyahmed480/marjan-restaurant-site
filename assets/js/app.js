/* ============================================================
   MARJAN — app.js
   اللغة + المنيو + الفروع + واتساب + الحركة.
   لا يحتاج build: ملفات ثابتة فقط.
   ============================================================ */

/* ------- عدّل رقم الواتساب من هنا (بصيغة دولية بدون +) ------- */
const CONFIG = {
  whatsapp: "966500000000",        // ← رقم تجريبي، بدّله برقمك
  phoneDisplay: "+966 50 000 0000",
  brandAr: "مرجان",
  brandEn: "Marjan"
};

/* ---------------- النصوص ---------------- */
const I18N = {
  ar: {
    "brand.name": "مرجان",
    "brand.sub": "مأكولات بحرية ومشاوي",
    "nav.menu": "المنيو",
    "nav.story": "قصتنا",
    "nav.branches": "الفروع",
    "nav.order": "الطلب",
    "nav.contact": "تواصل",
    "cta.order": "اطلب على واتساب",
    "hero.eyebrow": "مأكولات بحرية · مشاوي على الفحم · السعودية",
    "hero.title1": "طازج",
    "hero.title2": "من الموج",
    "hero.title3": "للسفرة",
    "hero.lead": "جمبري وكابوريا واستاكوزا توصلنا كل صباح من السوق، تتشوى على الفحم وتوصلك في أقل من ٣٠ دقيقة.",
    "hero.cta1": "شوف المنيو",
    "hero.cta2": "اطلب على واتساب",
    "stats.branches": "فروع",
    "stats.dishes": "طبق",
    "stats.rating": "تقييم",
    "marquee": "طازج يوميًا · مشاوي على الفحم · توصيل ٣٠ دقيقة · فروع في ٥ مدن ·",
    "menu.kicker": "المنيو",
    "menu.title": "اختار طبقك",
    "menu.lead": "كل الأسعار بالريال السعودي، والأطباق تتحضّر بعد الطلب.",
    "menu.note": "المنيو ده نسخة تجريبية — عدّل الأطباق والأسعار من ملف assets/js/menu-data.js",
    "story.kicker": "قصتنا",
    "story.title": "من دكان صغير على الكورنيش لخمسة فروع",
    "story.since": "بداية الحكاية",
    "story.p1": "بدأنا سنة ٢٠١٤ بثلاث طاولات ونفس واحد: إن السمك لازم يتشوى في نفس اليوم اللي يتصاد فيه. النهارده عندنا ٥ فروع، وبنفس الفكرة — مش بنخزّن، وبنشتري كل يوم الصبح.",
    "story.f1t": "صيد اليوم",
    "story.f1d": "بنستلم من السوق كل صباح قبل الفتح.",
    "story.f2t": "فحم حقيقي",
    "story.f2d": "مشاوي على الفحم مش على الكهربا.",
    "story.f3t": "توصيل سريع",
    "story.f3d": "٣٠ دقيقة داخل نطاق الفرع.",
    "branches.kicker": "الفروع",
    "branches.title": "أقرب فرع ليك",
    "branches.lead": "مفتوح كل يوم من ١٢ الظهر لـ١ بعد منتصف الليل.",
    "branches.directions": "الاتجاهات",
    "order.title": "جوعان؟ الطلب واقف على رسالة",
    "order.lead": "ابعتلنا طلبك على واتساب وحدد الفرع، أو اطلب من تطبيقات التوصيل.",
    "order.cta": "اطلب على واتساب",
    "order.call": "اتصل بالفرع",
    "order.apps": "أو اطلب من",
    "contact.kicker": "تواصل",
    "contact.title": "عندك سؤال أو مناسبة؟",
    "contact.lead": "اكتبلنا رسالة وهتفتح على واتساب جاهزة للإرسال — أسرع طريقة نوصل بيها.",
    "contact.phone": "هاتف",
    "contact.email": "إيميل",
    "contact.hours": "المواعيد",
    "contact.hoursValue": "يوميًا ١٢:٠٠ ظهرًا — ١:٠٠ صباحًا",
    "form.name": "الاسم",
    "form.namePh": "اسمك",
    "form.phone": "الجوال",
    "form.phonePh": "05xxxxxxxx",
    "form.message": "رسالتك",
    "form.messagePh": "اكتب استفسارك...",
    "form.submit": "إرسال على واتساب",
    "form.thanks": "تمام، فتحنا واتساب — ابعت الرسالة وهنرد عليك.",
    "form.error": "اكمل الاسم والجوال والرسالة الأول.",
    "footer.tag": "طازج من الموج — مأكولات بحرية ومشاوي.",
    "footer.rights": "كل الحقوق محفوظة",
    "footer.demo": "نسخة تجريبية: البيانات والأرقام والصور للعرض فقط.",
    "badge.top": "الأكثر طلبًا",
    "badge.new": "جديد",
    "badge.hot": "حار",
    "dish.order": "اطلب",
    "wa.general": "السلام عليكم، عايز أطلب من مرجان.",
    "wa.dish": "السلام عليكم، عايز أطلب: ",
    "wa.form": "رسالة من موقع مرجان%0Aالاسم: ",
    "title": "مرجان | مأكولات بحرية ومشاوي — طازج من الموج",
    "desc": "مرجان مطعم مأكولات بحرية ومشاوي: جمبري وكابوريا واستاكوزا تتشوى على الفحم كل يوم. منيو كامل، فروع في الرياض وجدة والخبر، وطلب سريع على واتساب."
  },
  en: {
    "brand.name": "Marjan",
    "brand.sub": "Seafood & Grill",
    "nav.menu": "Menu",
    "nav.story": "Our story",
    "nav.branches": "Branches",
    "nav.order": "Order",
    "nav.contact": "Contact",
    "cta.order": "Order on WhatsApp",
    "hero.eyebrow": "Seafood · Charcoal grill · Saudi Arabia",
    "hero.title1": "Fresh",
    "hero.title2": "from the tide",
    "hero.title3": "to your table",
    "hero.lead": "Prawns, crab and lobster land every morning from the market, hit the charcoal, and reach you in under 30 minutes.",
    "hero.cta1": "See the menu",
    "hero.cta2": "Order on WhatsApp",
    "stats.branches": "branches",
    "stats.dishes": "dishes",
    "stats.rating": "rating",
    "marquee": "Fresh daily · Charcoal grill · 30-min delivery · 5 branches ·",
    "menu.kicker": "Menu",
    "menu.title": "Pick your plate",
    "menu.lead": "All prices in SAR. Everything is cooked to order.",
    "menu.note": "Demo menu — edit dishes and prices in assets/js/menu-data.js",
    "story.kicker": "Our story",
    "story.title": "From a three-table spot to five branches",
    "story.since": "where it started",
    "story.p1": "We opened in 2014 with three tables and one rule: fish gets grilled the same day it is caught. Today there are five branches, and the rule has not changed — we do not stock, we buy every morning.",
    "story.f1t": "Daily catch",
    "story.f1d": "In from the market every morning before we open.",
    "story.f2t": "Real charcoal",
    "story.f2d": "Grilled over charcoal, not an electric plate.",
    "story.f3t": "Fast delivery",
    "story.f3d": "30 minutes inside the branch radius.",
    "branches.kicker": "Branches",
    "branches.title": "Find your nearest",
    "branches.lead": "Open daily, noon to 1 am.",
    "branches.directions": "Directions",
    "order.title": "Hungry? One message away",
    "order.lead": "Send your order on WhatsApp and pick a branch, or order through a delivery app.",
    "order.cta": "Order on WhatsApp",
    "order.call": "Call the branch",
    "order.apps": "Or order from",
    "contact.kicker": "Contact",
    "contact.title": "A question, or an event?",
    "contact.lead": "Send us a message — it opens in WhatsApp ready to go, the fastest way to reach us.",
    "contact.phone": "Phone",
    "contact.email": "Email",
    "contact.hours": "Hours",
    "contact.hoursValue": "Daily 12:00 pm — 1:00 am",
    "form.name": "Name",
    "form.namePh": "Your name",
    "form.phone": "Mobile",
    "form.phonePh": "05xxxxxxxx",
    "form.message": "Message",
    "form.messagePh": "How can we help?",
    "form.submit": "Send on WhatsApp",
    "form.thanks": "Done — WhatsApp is open. Send it and we will reply.",
    "form.error": "Please fill in name, mobile and message.",
    "footer.tag": "Fresh from the tide — seafood and grill.",
    "footer.rights": "All rights reserved",
    "footer.demo": "Demo build: content, numbers and photos are for preview only.",
    "badge.top": "Most ordered",
    "badge.new": "New",
    "badge.hot": "Spicy",
    "dish.order": "Order",
    "wa.general": "Hi, I would like to order from Marjan.",
    "wa.dish": "Hi, I would like to order: ",
    "wa.form": "Message from the Marjan website%0AName: ",
    "title": "Marjan | Seafood & Grill — Fresh from the tide",
    "desc": "Marjan is a seafood and grill restaurant: prawns, crab and lobster grilled over charcoal daily. Full menu, branches in Riyadh, Jeddah and Khobar, fast WhatsApp ordering."
  }
};

/* ---------------- حالة ---------------- */
const state = {
  lang: (new URLSearchParams(location.search).get("lang") === "en") ? "en"
      : (localStorage.getItem("marjan-lang") === "en" ? "en" : "ar"),
  cat: MENU.categories[0].id
};

const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const t  = (k) => (I18N[state.lang] && I18N[state.lang][k]) || I18N.ar[k] || k;

/* ---------------- واتساب ---------------- */
function waLink(text) {
  return `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(text)}`;
}
function refreshWaLinks() {
  $$("[data-wa]").forEach((a) => {
    const kind = a.dataset.wa;
    if (kind === "general") a.href = waLink(t("wa.general"));
    else if (kind === "dish") a.href = waLink(t("wa.dish") + (a.dataset.dish || ""));
    else a.href = waLink(t("wa.general"));
    a.target = "_blank";
    a.rel = "noopener";
  });
}

/* ---------------- المنيو ---------------- */
function renderTabs() {
  const wrap = $("#menuTabs");
  wrap.innerHTML = MENU.categories.map((c) => `
    <button class="tab" role="tab" type="button" data-cat="${c.id}"
      aria-selected="${c.id === state.cat}" id="tab-${c.id}">${c[state.lang] || c.ar}</button>
  `).join("");
}

function renderMenu() {
  const grid = $("#menuGrid");
  const items = MENU.items.filter((i) => i.cat === state.cat);
  grid.innerHTML = items.map((i) => {
    const copy = i[state.lang] || i.ar;
    const badge = i.badge ? `<span class="badge ${i.badge}">${t("badge." + i.badge)}</span>` : "";
    return `
      <article class="dish">
        <div class="dish-media">
          ${badge}
          <img src="assets/img/${i.img}-450.webp" srcset="assets/img/${i.img}-450.webp 450w, assets/img/${i.img}-900.webp 900w"
               sizes="(max-width:640px) 45vw, 280px" alt="${copy.name}" width="900" height="1125" loading="lazy" decoding="async">
        </div>
        <div class="dish-body">
          <div class="dish-top">
            <h3 class="dish-name">${copy.name}</h3>
            <span class="dish-price">${i.price} ${state.lang === "ar" ? "ر.س" : "SAR"}</span>
          </div>
          <p class="dish-desc">${copy.desc}</p>
          <a class="dish-order" href="#" data-wa="dish" data-dish="${copy.name}">${t("dish.order")}</a>
        </div>
      </article>`;
  }).join("");
  refreshWaLinks();
}

function bindTabs() {
  $("#menuTabs").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-cat]");
    if (!btn) return;
    state.cat = btn.dataset.cat;
    $$("#menuTabs .tab").forEach((b) => b.setAttribute("aria-selected", String(b === btn)));
    renderMenu();
  });
}

/* ---------------- الفروع ---------------- */
function renderBranches() {
  const grid = $("#branchGrid");
  grid.innerHTML = BRANCHES.map((b) => {
    const copy = b[state.lang] || b.ar;
    const q = encodeURIComponent(`${CONFIG.brandEn} ${copy.city} ${copy.area}`);
    return `
      <article class="branch">
        <h3 class="branch-city">${copy.city}</h3>
        <p class="branch-area">${copy.area}</p>
        <p class="branch-meta"><span dir="ltr">${b.hours}</span></p>
        <a class="branch-link" href="https://www.google.com/maps/search/?api=1&query=${q}" target="_blank" rel="noopener">${t("branches.directions")}</a>
      </article>`;
  }).join("");
}

/* ---------------- اللغة ---------------- */
function applyLang(lang) {
  state.lang = lang;
  localStorage.setItem("marjan-lang", lang);
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  document.title = t("title");
  const meta = $('meta[name="description"]');
  if (meta) meta.setAttribute("content", t("desc"));

  $$("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  $$("[data-i18n-ph]").forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });

  const btn = $("#langBtn .lang-current");
  if (btn) btn.textContent = lang === "ar" ? "EN" : "ع";

  renderTabs();
  renderMenu();
  renderBranches();
  refreshWaLinks();
  $("#formStatus").textContent = "";
}

/* ---------------- الهيدر + المنيو الموبايل ---------------- */
function bindHeader() {
  const header = $("#siteHeader");
  const burger = $("#burger");
  const mobile = $("#mobileMenu");

  const onScroll = () => header.classList.toggle("is-stuck", window.scrollY > 24);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  burger.addEventListener("click", () => {
    const open = burger.getAttribute("aria-expanded") === "true";
    burger.setAttribute("aria-expanded", String(!open));
    mobile.hidden = open;
    header.classList.toggle("is-open", !open);
  });
  mobile.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      burger.setAttribute("aria-expanded", "false");
      mobile.hidden = true;
      header.classList.remove("is-open");
    }
  });
}

/* ---------------- فيديو الهيرو ---------------- */
function bindHeroVideo() {
  const v = document.getElementById("heroVideo");
  if (!v) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const conn = navigator.connection || navigator.mozConnection || navigator.webkitConnection;
  const slow = conn && (conn.saveData === true || ["slow-2g", "2g", "3g"].includes(conn.effectiveType));
  if (reduce || slow) return;                    // الصورة تفضل هي الخلفية

  const sources = [...v.querySelectorAll("source[data-src]")];
  const start = () => {
    sources.forEach((s) => { s.src = s.dataset.src; });
    v.load();
    const p = v.play();
    if (p && p.catch) p.catch(() => {});         // iOS low-power أو منع autoplay
  };
  v.addEventListener("playing", () => v.classList.add("is-on"), { once: true });
  v.addEventListener("canplay", start, { once: true });

  // نحمّل بعد ما الصفحة تخلص أول رسم، ومن غير ما نزاحم صورة الـLCP
  const kick = () => setTimeout(start, 1200);
  if (document.readyState === "complete") kick();
  else window.addEventListener("load", kick, { once: true });

  // توفير بيانات: نوقف الفيديو لما التاب يختفي
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) v.pause(); else if (v.classList.contains("is-on")) { const p = v.play(); if (p && p.catch) p.catch(() => {}); }
  });
}

/* ---------------- زر واتساب: يختفي وهو فوق الهيرو ---------------- */
function bindFloat() {
  const btn = document.querySelector(".wa-float");
  const hero = document.querySelector(".hero");
  if (!btn || !hero) return;
  if (!("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => btn.classList.toggle("is-hidden", en.isIntersecting && en.intersectionRatio > 0.15));
  }, { threshold: [0, 0.15, 0.6] });
  io.observe(hero);
}

/* ---------------- ظهور تدريجي ---------------- */
function bindReveal() {
  const els = $$(".reveal");
  if (!("IntersectionObserver" in window)) { els.forEach((el) => el.classList.add("is-in")); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
    });
  }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });
  els.forEach((el) => io.observe(el));
}

/* ---------------- الفورم ---------------- */
function bindForm() {
  const form = $("#contactForm");
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const phone = form.phone.value.trim();
    const msg = form.message.value.trim();
    const status = $("#formStatus");
    if (!name || !phone || !msg) {
      status.textContent = t("form.error");
      return;
    }
    const body = `${t("wa.general")}\n\n${t("form.name")}: ${name}\n${t("form.phone")}: ${phone}\n\n${msg}`;
    window.open(waLink(body), "_blank", "noopener");
    status.textContent = t("form.thanks");
    form.reset();
  });
}

/* ---------------- تشغيل ---------------- */
document.addEventListener("DOMContentLoaded", () => {
  $("#year").textContent = new Date().getFullYear();
  applyLang(state.lang);
  bindTabs();
  bindHeader();
  bindReveal();
  bindFloat();
  bindHeroVideo();
  bindForm();

  $("#langBtn").addEventListener("click", () => applyLang(state.lang === "ar" ? "en" : "ar"));
});
