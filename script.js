const CURRENCIES = {
    AOA: { rate: 1, fmt: (v) => `${Math.round(v).toLocaleString("pt-PT")} Kz` },
    USD: { rate: 1 / 920, fmt: (v) => `US$ ${Math.round(v).toLocaleString("en-US")}` },
    EUR: { rate: 1 / 1000, fmt: (v) => `€ ${Math.round(v).toLocaleString("pt-PT")}` },
    BRL: { rate: 1 / 160, fmt: (v) => `R$ ${Math.round(v).toLocaleString("pt-BR")}` },
};

const TRANSLATIONS = {
    pt: {
        pageTitle: "Nexo Digital Studio — Estratégia & Experiências Web",
        "brand.sub": "Digital Studio · Global",
        "nav.plans": "Planos",
        "nav.deliverables": "Entregas",
        "nav.start": "Iniciar",
        "header.cta": "Pedir Proposta ↗",
        "header.ctaMobile": "Falar no WhatsApp",
        "hero.status": "Estúdio Digital · Angola, Europa & Américas",
        "hero.title": '<span class="mask-line"><span class="mask-inner">Presença digital</span></span><span class="mask-line"><span class="mask-inner"><em>que transforma</em></span></span><span class="mask-line"><span class="mask-inner">cliques em receita.</span></span>',
        "hero.lead": "Design de direção criativa, engenharia leve e pacotes transparentes em 4 moedas — sem mensalidades ocultas e com entrega pronta a vender no WhatsApp.",
        "hero.ctaPrimary": "Ver Planos Transparentes",
        "hero.ctaSecondary": "Enviar Briefing",
        "hero.scroll": "Scroll para explorar",
        "stage.pick": "Selecionar plano",
        "stage.t0": "Express",
        "stage.t1": "Business",
        "stage.t2": "Redesign",
        "marquee.text": "<span>DIREÇÃO CRIATIVA EDITORIAL</span><i>✦</i><span>BILINGUE PT/EN &amp; 4 MOEDAS</span><i>✦</i><span>ENTREGA EM 5 A 12 DIAS</span><i>✦</i><span>SEM MENSALIDADES OCULTAS</span><i>✦</i>",
        "plans.eyebrow": "Investimento Transparente · Pagamento Único",
        "plans.title": "Três formatos claros,<br><em>zero letras pequenas.</em>",
        "plans.lead": "Escolhe o nível certo para a fase atual da tua marca. O plano selecionado vai direto para o teu briefing.",
        "manifesto.lines": '<span>MENOS PALAVRAS.</span><span class="serif-line">Design memorável.</span><span>VENDAS DIÁRIAS.</span>',
        "del.s1.t": "Identidade Sob Medida",
        "del.s1.d": "Tipografia editorial, paleta exclusiva e micro-interações pensadas para a tua audiência — nunca um modelo repetido.",
        "del.s2.t": "Velocidade em Dados Móveis",
        "del.s2.d": "Código limpo em HTML5, CSS3 e JavaScript puro para abrir em menos de 1 segundo no telemóvel.",
        "del.s3.t": "Conversão Direta no WhatsApp",
        "del.s3.d": "Calculadoras, catálogos e briefings estruturados que enviam o cliente pronto a fechar diretamente no teu WhatsApp.",
        "start.eyebrow": "Kickoff Rápido · WhatsApp",
        "start.title": "Lança a nova versão da tua marca <em>esta semana.</em>",
        "start.lead": "Indica o nome da tua empresa e o plano desejado para receberes uma proposta visual e prazo de entrega hoje mesmo.",
        "start.selectedLabel": "PLANO SELECIONADO",
        "form.kicker": "PROPOSTA EM 24H",
        "form.heading": "Sobre o teu negócio",
        "form.nameLabel": "Nome ou marca",
        "form.namePlaceholder": "Ex.: Clínica Vida / João Costa",
        "form.planLabel": "Plano",
        "opt.express": "Landing Page Express",
        "opt.business": "Site Comercial Interativo",
        "opt.redesign": "Redesign Editorial",
        "form.sectorLabel": "Setor",
        "form.sectorPlaceholder": "Ex.: Restauração, Saúde, Loja",
        "form.submit": "Enviar Briefing no WhatsApp",
        "footer.credit": 'Demo interativa por <a href="https://clutchjcs26.github.io/portfolio/" target="_blank" rel="noopener noreferrer">Clutch.jcs Solutions</a>',
        choosePlanCta: "Escolher este plano →",
        errReq: "Indica o nome da marca e o setor de atividade.",
        okWa: "A abrir o WhatsApp com o teu briefing pronto...",
        waHead: "Olá Nexo Digital Studio! Quero iniciar um projeto neste plano:",
        waBrand: "Marca",
        waPlan: "Plano",
        waSector: "Setor",
        waPrice: "Investimento",
    },
    en: {
        pageTitle: "Nexo Digital Studio — Strategy & Web Experiences",
        "brand.sub": "Digital Studio · Global",
        "nav.plans": "Packages",
        "nav.deliverables": "Deliverables",
        "nav.start": "Start",
        "header.cta": "Get Proposal ↗",
        "header.ctaMobile": "Chat on WhatsApp",
        "hero.status": "Digital Studio · Angola, Europe & Americas",
        "hero.title": '<span class="mask-line"><span class="mask-inner">Digital presence</span></span><span class="mask-line"><span class="mask-inner"><em>engineered to turn</em></span></span><span class="mask-line"><span class="mask-inner">clicks into revenue.</span></span>',
        "hero.lead": "Editorial art direction, featherweight engineering, and transparent 4-currency packages — zero hidden retainers and built to close leads on WhatsApp.",
        "hero.ctaPrimary": "View Clear Packages",
        "hero.ctaSecondary": "Send Brief",
        "hero.scroll": "Scroll to explore",
        "stage.pick": "Select package",
        "stage.t0": "Express",
        "stage.t1": "Business",
        "stage.t2": "Redesign",
        "marquee.text": "<span>EDITORIAL ART DIRECTION</span><i>✦</i><span>BILINGUAL PT/EN &amp; 4 CURRENCIES</span><i>✦</i><span>5 TO 12 DAY DELIVERY</span><i>✦</i><span>ZERO HIDDEN RETAINERS</span><i>✦</i>",
        "plans.eyebrow": "Transparent Investment · One-Time Fee",
        "plans.title": "Three crisp scopes,<br><em>zero fine print.</em>",
        "plans.lead": "Pick the format that matches your growth stage. Your selected package feeds straight into the WhatsApp brief.",
        "manifesto.lines": '<span>FEWER WORDS.</span><span class="serif-line">Memorable craft.</span><span>DAILY SALES.</span>',
        "del.s1.t": "Bespoke Art Direction",
        "del.s1.d": "Editorial typography, tailored color palettes, and purposeful motion crafted for your brand — never a recycled template.",
        "del.s2.t": "Instant Mobile Speed",
        "del.s2.d": "Pure hand-coded HTML5, CSS3, and vanilla JavaScript engineered to load in under a second on mobile data.",
        "del.s3.t": "Direct WhatsApp Conversion",
        "del.s3.d": "Interactive estimators, catalogs, and pre-filled briefs that deliver ready-to-buy leads directly to your WhatsApp.",
        "start.eyebrow": "Fast Kickoff · WhatsApp",
        "start.title": "Launch your brand's next chapter <em>this week.</em>",
        "start.lead": "Share your brand name and preferred scope to receive a tailored visual proposal and launch timeline today.",
        "start.selectedLabel": "SELECTED PACKAGE",
        "form.kicker": "24H PROPOSAL",
        "form.heading": "About your brand",
        "form.nameLabel": "Name or brand",
        "form.namePlaceholder": "e.g., Atelier Verde / Clara Dias",
        "form.planLabel": "Package",
        "opt.express": "Express Landing Page",
        "opt.business": "Interactive Business Site",
        "opt.redesign": "Editorial Redesign",
        "form.sectorLabel": "Industry",
        "form.sectorPlaceholder": "e.g., Hospitality, Clinic, Retail",
        "form.submit": "Send Brief on WhatsApp",
        "footer.credit": 'Interactive demo by <a href="https://clutchjcs26.github.io/portfolio/" target="_blank" rel="noopener noreferrer">Clutch.jcs Solutions</a>',
        choosePlanCta: "Select this package →",
        errReq: "Please enter your brand name and industry.",
        okWa: "Opening WhatsApp with your project brief ready...",
        waHead: "Hi Nexo Digital Studio! I'd like to kick off a project with this package:",
        waBrand: "Brand",
        waPlan: "Package",
        waSector: "Industry",
        waPrice: "Investment",
    },
};

const PLANS = [
    { id: "express", num: "01", word: "CONVERSÃO", edge: "#07090d", center: "#0f3d2f", accent: "#10b981", glow: "rgba(16,185,129,0.34)", priceAoa: 95000, img: "assets/hero-business.jpg", pt: { idx: "01 / 03 — LANDING EXPRESS", badge: "Mais escolhido", del: "Entrega em 5 dias", title: "Landing Page Express", desc: "Página editorial rápida, bilingue PT/EN e botão direto para vendas no WhatsApp.", bullets: ["Hero interativo + animações suaves", "Bilingue PT/EN + 4 moedas", "Formulário estruturado para WhatsApp", "Publicação pronta e 0 overflow mobile"] }, en: { idx: "01 / 03 — EXPRESS LANDING", badge: "Most popular", del: "5-day delivery", title: "Express Landing Page", desc: "Fast editorial page, bilingual PT/EN, built to drive direct WhatsApp inquiries.", bullets: ["Interactive Hero + smooth motion", "Bilingual PT/EN + 4 currencies", "Structured WhatsApp lead brief", "Live launch & 0px mobile overflow"] } },
    { id: "business", num: "02", word: "SISTEMA", edge: "#090712", center: "#2c1b59", accent: "#a78bfa", glow: "rgba(167,139,250,0.34)", priceAoa: 185000, img: "assets/team-meeting.jpg", pt: { idx: "02 / 03 — SITE COMERCIAL", badge: "Empresas", del: "Catálogo & Agenda", title: "Site Comercial Interativo", desc: "Experiência completa com filtros, carrinho ou marcação automática com total em tempo real.", bullets: ["Catálogo filtrável com pré-visualização", "Carrinho ou simulador de preços live", "Integração multi-moeda (Kz/$/€/R$)", "QA completo em desktop e telemóvel"] }, en: { idx: "02 / 03 — BUSINESS SITE", badge: "Business", del: "Catalog & Booking", title: "Interactive Business Site", desc: "Complete web experience with filters, live cart checkout, or automated booking totals.", bullets: ["Filterable catalog with hover preview", "Live cart or interactive price estimator", "Multi-currency switcher (Kz/$/€/R$)", "Full desktop & mobile visual QA"] } },
    { id: "redesign", num: "03", word: "ELEVAÇÃO", edge: "#110b06", center: "#4a2e10", accent: "#f59e0b", glow: "rgba(245,158,11,0.34)", priceAoa: 135000, img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=82", pt: { idx: "03 / 03 — REDESIGN EDITORIAL", badge: "Upgrade", del: "Antes & Depois", title: "Redesign Editorial", desc: "Eleva a perceção da tua marca atual com direção de arte de agência e performance cirúrgica.", bullets: ["Nova direção tipográfica e cromática", "Correção de contraste e falhas mobile", "Micro-interações e paralaxe fluida", "Migração sem perder o teu domínio"] }, en: { idx: "03 / 03 — EDITORIAL REDESIGN", badge: "Upgrade", del: "Before & After", title: "Editorial Redesign", desc: "Elevate your existing site with agency-grade art direction and surgical mobile performance.", bullets: ["Fresh editorial typography & palette", "Contrast & mobile overflow overhaul", "Smooth scroll & magnetic interactions", "Seamless launch on your current domain"] } },
];

const params = new URLSearchParams(window.location.search);
let currentLang = params.get("lang") === "en" ? "en" : "pt";
let currentCur = CURRENCIES[params.get("cur")?.toUpperCase()] ? params.get("cur").toUpperCase() : "AOA";
let currentStage = 0;
let activePlanId = "express";
let slideSlot = "a";
let autoTimer = null;
let hasInitializedLang = false;

function formatPrice(aoa) { const c = CURRENCIES[currentCur]; return c.fmt(aoa * c.rate); }

const rootEl = document.documentElement;
const giantWordEl = document.getElementById("hero-giant-word");
function setUniverse(idx, animate = true) {
    currentStage = idx;
    const p = PLANS[idx];
    const copy = p[currentLang];
    rootEl.style.setProperty("--hero-edge", p.edge);
    rootEl.style.setProperty("--hero-center", p.center);
    rootEl.style.setProperty("--accent", p.accent);
    rootEl.style.setProperty("--accent-glow", p.glow);

    if (animate && giantWordEl.textContent !== p.word) {
        giantWordEl.classList.add("is-switching");
        setTimeout(() => { giantWordEl.textContent = p.word; giantWordEl.classList.remove("is-switching"); }, 180);
    } else { giantWordEl.textContent = p.word; }

    document.getElementById("hero-index").textContent = copy.idx;
    document.getElementById("dossier-badge").textContent = copy.badge;
    document.getElementById("dossier-del").textContent = copy.del;
    document.getElementById("dossier-title").textContent = copy.title;
    document.getElementById("dossier-desc").textContent = copy.desc;
    document.getElementById("dossier-price").textContent = formatPrice(p.priceAoa);

    const cur = slideSlot === "a" ? document.getElementById("hero-slide-a") : document.getElementById("hero-slide-b");
    const next = slideSlot === "a" ? document.getElementById("hero-slide-b") : document.getElementById("hero-slide-a");
    if (animate && !cur.src.endsWith(p.img)) {
        next.classList.remove("is-exiting", "is-active");
        next.src = p.img; next.alt = copy.title; next.removeAttribute("aria-hidden");
        void next.offsetWidth;
        cur.classList.remove("is-active"); cur.classList.add("is-exiting"); cur.setAttribute("aria-hidden", "true");
        next.classList.add("is-active");
        slideSlot = slideSlot === "a" ? "b" : "a";
    } else { cur.src = p.img; cur.alt = copy.title; }

    document.querySelectorAll(".orb-item").forEach((b, i) => { b.classList.toggle("is-active", i === idx); b.setAttribute("aria-selected", String(i === idx)); });
}
function startAuto() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    clearInterval(autoTimer);
    autoTimer = setInterval(() => setUniverse((currentStage + 1) % PLANS.length, true), 5800);
}
document.querySelectorAll(".orb-item").forEach((b) => b.addEventListener("click", () => { setUniverse(Number(b.dataset.stage), true); startAuto(); }));

const planSelectEl = document.getElementById("n-plan");
const selectedPlanDisplay = document.getElementById("selected-plan-display");
function syncPlan(id, scrollToForm = false) {
    activePlanId = id;
    planSelectEl.value = id;
    const p = PLANS.find((x) => x.id === id) || PLANS[0];
    selectedPlanDisplay.textContent = `${p[currentLang].title} · ${formatPrice(p.priceAoa)}`;
    renderPlans();
    if (scrollToForm) {
        document.getElementById("iniciar").scrollIntoView({ behavior: "smooth" });
        revealTargetSection("#iniciar");
    }
}
document.getElementById("dossier-pick").addEventListener("click", () => syncPlan(PLANS[currentStage].id, true));
planSelectEl.addEventListener("change", () => syncPlan(planSelectEl.value, false));

const plansLedger = document.getElementById("plans-ledger");
function renderPlans() {
    const dict = TRANSLATIONS[currentLang];
    plansLedger.innerHTML = PLANS.map((p) => `
        <article class="plan-col${p.id === activePlanId ? " is-active" : ""}">
            <div>
                <div class="plan-head"><span>${p.num} · ${p[currentLang].badge}</span><span>${p[currentLang].del}</span></div>
                <h3>${p[currentLang].title}</h3>
                <strong class="plan-price">${formatPrice(p.priceAoa)}</strong>
                <p>${p[currentLang].desc}</p>
                <ul class="plan-bullets">${p[currentLang].bullets.map((b) => `<li>${b}</li>`).join("")}</ul>
            </div>
            <button type="button" class="btn ${p.id === activePlanId ? "btn-accent" : "btn-ghost-light"} btn-block" data-plan-pick="${p.id}">${dict.choosePlanCta}</button>
        </article>
    `).join("");
    plansLedger.querySelectorAll("[data-plan-pick]").forEach((btn) => btn.addEventListener("click", () => syncPlan(btn.dataset.planPick, true)));
}

const curDesktop = document.getElementById("currency-select");
const curMobile = document.getElementById("currency-select-mobile");
function setCurrency(cur) { if (!CURRENCIES[cur]) return; currentCur = cur; curDesktop.value = cur; curMobile.value = cur; setUniverse(currentStage, false); syncPlan(activePlanId, false); }
curDesktop.addEventListener("change", () => setCurrency(curDesktop.value));
curMobile.addEventListener("change", () => setCurrency(curMobile.value));

function setLanguage(lang) {
    if (!TRANSLATIONS[lang]) return;
    if (hasInitializedLang) document.body.classList.add("lang-switched");
    currentLang = lang;
    const dict = TRANSLATIONS[lang];
    document.documentElement.lang = lang === "pt" ? "pt-AO" : "en";
    document.title = dict.pageTitle;
    document.querySelectorAll("[data-i18n]").forEach((el) => { if (dict[el.dataset.i18n]) el.textContent = dict[el.dataset.i18n]; });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => { if (dict[el.dataset.i18nHtml]) el.innerHTML = dict[el.dataset.i18nHtml]; });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => { if (dict[el.dataset.i18nPlaceholder]) el.setAttribute("placeholder", dict[el.dataset.i18nPlaceholder]); });
    document.querySelectorAll(".lang-btn").forEach((b) => { b.classList.toggle("is-active", b.dataset.lang === lang); b.setAttribute("aria-pressed", String(b.dataset.lang === lang)); });
    setUniverse(currentStage, false);
    syncPlan(activePlanId, false);
    revealInView();
    hasInitializedLang = true;
}
document.querySelectorAll(".lang-btn").forEach((b) => b.addEventListener("click", () => setLanguage(b.dataset.lang)));

const briefForm = document.getElementById("brief-form");
const formStatus = document.getElementById("form-status");
briefForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const dict = TRANSLATIONS[currentLang];
    const name = briefForm.elements.name.value.trim();
    const sector = briefForm.elements.sector.value.trim();
    formStatus.classList.remove("is-error");
    if (!name || !sector) { formStatus.textContent = dict.errReq; formStatus.classList.add("is-error"); return; }
    const p = PLANS.find((x) => x.id === briefForm.elements.plan.value) || PLANS[0];
    const msg = `${dict.waHead}\n\n${dict.waBrand}: ${name}\n${dict.waSector}: ${sector}\n${dict.waPlan}: ${p[currentLang].title}\n${dict.waPrice}: ${formatPrice(p.priceAoa)}`;
    formStatus.textContent = dict.okWa;
    window.open(`https://wa.me/244959863822?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
});

const progressBar = document.getElementById("scroll-progress");
const siteHeader = document.getElementById("top");
const giantLayer = document.getElementById("hero-giant-layer");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const revealEls = Array.from(document.querySelectorAll(".reveal"));
function revealInView() {
    const threshold = window.innerHeight * 0.98;
    revealEls.forEach((el) => { if (!el.classList.contains("is-visible") && el.getBoundingClientRect().top <= threshold) el.classList.add("is-visible"); });
}
function revealTargetSection(hash) {
    if (!hash || hash === "#") return;
    const t = document.querySelector(hash);
    if (t) {
        const limitY = t.getBoundingClientRect().top + window.scrollY + window.innerHeight;
        revealEls.forEach((el) => {
            const elY = el.getBoundingClientRect().top + window.scrollY;
            if (elY <= limitY || t.contains(el)) el.classList.add("is-visible");
        });
    }
    setTimeout(revealInView, 150);
    setTimeout(revealInView, 500);
}
window.addEventListener("scroll", () => {
    const st = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = max > 0 ? `${(st / max) * 100}%` : "0%";
    siteHeader.classList.toggle("is-scrolled", st > 24);
    if (!reducedMotion && st < window.innerHeight * 1.2) giantLayer.style.transform = `translateY(${st * 0.15}px)`;
    if (!reducedMotion) {
        document.querySelectorAll("[data-parallax]").forEach((el) => {
            const offset = (el.getBoundingClientRect().top - window.innerHeight * 0.5) * (Number(el.dataset.parallax) || 0.05);
            el.style.transform = `translateY(${offset.toFixed(1)}px)`;
        });
    }
    revealInView();
}, { passive: true });
if ("IntersectionObserver" in window && !reducedMotion) {
    const obs = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("is-visible"); obs.unobserve(en.target); } }), { threshold: 0.01, rootMargin: "0px 0px 40px 0px" });
    revealEls.forEach((el) => obs.observe(el));
} else { revealEls.forEach((el) => el.classList.add("is-visible")); }
document.querySelectorAll('a[href^="#"]').forEach((l) => l.addEventListener("click", () => revealTargetSection(l.getAttribute("href"))));
window.addEventListener("hashchange", () => revealTargetSection(window.location.hash));

const finePointer = window.matchMedia("(pointer: fine)").matches && !reducedMotion;
const cursorEl = document.getElementById("custom-cursor");
const cursorLabel = document.getElementById("cursor-label");
const visualFrame = document.getElementById("visual-frame");
if (finePointer) {
    let cx = 0, cy = 0, tx = 0, ty = 0;
    document.addEventListener("mousemove", (e) => { tx = e.clientX; ty = e.clientY; cursorEl.classList.add("is-visible"); });
    document.addEventListener("mouseleave", () => cursorEl.classList.remove("is-visible"));
    (function loop() { cx += (tx - cx) * 0.18; cy += (ty - cy) * 0.18; cursorEl.style.left = `${cx}px`; cursorEl.style.top = `${cy}px`; requestAnimationFrame(loop); })();
    const heroEl = document.getElementById("hero");
    heroEl.addEventListener("mousemove", (e) => { const r = heroEl.getBoundingClientRect(); visualFrame.style.transform = `translate3d(${((e.clientX - r.left) / r.width - 0.5) * -14}px, ${((e.clientY - r.top) / r.height - 0.5) * -10}px, 0)`; });
    heroEl.addEventListener("mouseleave", () => { visualFrame.style.transform = ""; });
    document.querySelectorAll(".magnetic").forEach((btn) => {
        btn.addEventListener("mousemove", (e) => { const r = btn.getBoundingClientRect(); btn.style.transform = `translate(${(e.clientX - (r.left + r.width / 2)) * 0.16}px, ${(e.clientY - (r.top + r.height / 2)) * 0.16}px)`; });
        btn.addEventListener("mouseleave", () => { btn.style.transform = ""; });
    });
    document.querySelectorAll("[data-cursor]").forEach((el) => {
        el.addEventListener("mouseenter", () => { cursorLabel.textContent = el.dataset.cursor; cursorEl.classList.add("is-expanded"); });
        el.addEventListener("mouseleave", () => { cursorEl.classList.remove("is-expanded"); cursorLabel.textContent = ""; });
    });
}

const menuToggle = document.getElementById("menu-toggle");
const mobileDrawer = document.getElementById("mobile-drawer");
const drawerBackdrop = document.getElementById("drawer-backdrop");
const drawerClose = document.getElementById("drawer-close");
function openDrawer() { mobileDrawer.classList.add("is-open"); mobileDrawer.setAttribute("aria-hidden", "false"); drawerBackdrop.hidden = false; requestAnimationFrame(() => drawerBackdrop.classList.add("is-visible")); menuToggle.setAttribute("aria-expanded", "true"); document.body.classList.add("drawer-open"); drawerClose.focus(); }
function closeDrawer() { mobileDrawer.classList.remove("is-open"); mobileDrawer.setAttribute("aria-hidden", "true"); drawerBackdrop.classList.remove("is-visible"); menuToggle.setAttribute("aria-expanded", "false"); document.body.classList.remove("drawer-open"); setTimeout(() => { if (!mobileDrawer.classList.contains("is-open")) drawerBackdrop.hidden = true; }, 240); }
menuToggle.addEventListener("click", openDrawer);
drawerClose.addEventListener("click", closeDrawer);
drawerBackdrop.addEventListener("click", closeDrawer);
document.querySelectorAll("[data-drawer-close]").forEach((el) => el.addEventListener("click", closeDrawer));
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && mobileDrawer.classList.contains("is-open")) closeDrawer(); });

setCurrency(currentCur);
setLanguage(currentLang);
startAuto();
