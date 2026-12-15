const I18N = {
    pt: {
        pageTitle: "Nexo Studio | Estratégia & Presença Digital de Alto Impacto",
        "brand.sub": "Digital Studio",
        "nav.plans": "Planos",
        "nav.process": "Processo",
        "nav.quote": "Pedir Proposta",
        "header.cta": "Começar",
        "hero.pill": "Negócios Digitais · Entrega rápida & foco em vendas",
        "hero.title": "Clareza visual para vender mais <em>desde o primeiro segundo.</em>",
        "hero.lead": "Ajudamos marcas, consultores e empresas a transformar a sua apresentação digital num canal direto de pedidos qualificados pelo WhatsApp.",
        "hero.ctaPrimary": "Falar no WhatsApp",
        "hero.ctaSecondary": "Ver planos",
        "hero.m1": "Primeira demo",
        "hero.m2": "Mais clareza",
        "hero.m3": "Mobile-first",
        "stage.btn": "Escolher",
        "stage.t0": "Express",
        "stage.t1": "Empresarial",
        "stage.t2": "Redesign",
        "plans.eyebrow": "Investimento claro",
        "plans.title": "Planos simples, sem <em>taxas escondidas.</em>",
        "plans.sub": "Altera a moeda no topo para ver a referência imediata em Kz, US$, € ou R$.",
        "proc.eyebrow": "Método Nexo",
        "proc.title": "Lançamento sem complicações <em>em 3 etapas.</em>",
        "proc.p1Title": "Briefing Objetivo",
        "proc.p1Desc": "Alinhamos o teu público, oferta, preços e o canal de contacto principal em 15 minutos.",
        "proc.p2Title": "Design & Protótipo Vivo",
        "proc.p2Desc": "Recebes o link de pré-visualização real para testar no telemóvel e aprovar cada detalhe.",
        "proc.p3Title": "Publicação & Conversão",
        "proc.p3Desc": "Site leve no ar, pronto para partilhar na bio do Instagram, anúncios e mensagens diretas.",
        "quote.eyebrow": "Próximo passo",
        "quote.title": "Vamos elevar a imagem <em>da tua empresa?</em>",
        "quote.lead": "Escolhe o plano e envia o resumo diretamente para o nosso WhatsApp para receberes a proposta hoje mesmo.",
        "form.name": "O teu nome",
        "form.namePh": "Ex.: André Lopes",
        "form.company": "Nome da empresa / marca",
        "form.companyPh": "Ex.: Lopes Consultoria",
        "form.plan": "Plano pretendido",
        "form.submit": "Pedir Proposta no WhatsApp",
        "footer.by": "Demo criada por",
        pickPlan: "Escolher este plano",
        errName: "Indica o teu nome para prepararmos a proposta.",
        okWa: "A abrir o WhatsApp com o pedido de proposta...",
        waIntro: "Olá Nexo Digital! Gostaria de pedir uma proposta:",
        waName: "Nome",
        waCompany: "Empresa",
        waPlan: "Plano",
    },
    en: {
        pageTitle: "Nexo Studio | High-Conversion Digital Strategy & Websites",
        "brand.sub": "Digital Studio",
        "nav.plans": "Pricing",
        "nav.process": "Process",
        "nav.quote": "Request Quote",
        "header.cta": "Start Now",
        "hero.pill": "Digital Growth · Fast delivery & direct conversion",
        "hero.title": "Visual clarity engineered to sell <em>from the first click.</em>",
        "hero.lead": "We help modern brands, consultants, and growing businesses turn their online presence into a direct WhatsApp sales channel.",
        "hero.ctaPrimary": "Chat on WhatsApp",
        "hero.ctaSecondary": "View pricing",
        "hero.m1": "First live demo",
        "hero.m2": "Clearer offer",
        "hero.m3": "Mobile-first",
        "stage.btn": "Select",
        "stage.t0": "Express",
        "stage.t1": "Business",
        "stage.t2": "Redesign",
        "plans.eyebrow": "Transparent pricing",
        "plans.title": "Simple packages, zero <em>hidden monthly fees.</em>",
        "plans.sub": "Switch currency above to view instant pricing in Kz, US$, €, or R$.",
        "proc.eyebrow": "The Nexo method",
        "proc.title": "Launch without friction <em>in 3 steps.</em>",
        "proc.p1Title": "Focused Brief",
        "proc.p1Desc": "We align on your audience, offer, pricing, and main conversion action in 15 minutes.",
        "proc.p2Title": "Live Interactive Preview",
        "proc.p2Desc": "You receive a working mobile-first preview link to test on your phone before launch.",
        "proc.p3Title": "Launch & Growth",
        "proc.p3Desc": "Fast, lightweight site ready to share in your Instagram bio, ads, and client messages.",
        "quote.eyebrow": "Next step",
        "quote.title": "Ready to elevate your <em>brand online?</em>",
        "quote.lead": "Pick your package and send your brief directly on WhatsApp to receive a tailored proposal today.",
        "form.name": "Your name",
        "form.namePh": "e.g., André Lopes",
        "form.company": "Company / brand name",
        "form.companyPh": "e.g., Lopes Advisory",
        "form.plan": "Selected package",
        "form.submit": "Request Proposal on WhatsApp",
        "footer.by": "Demo created by",
        pickPlan: "Select this package",
        errName: "Please enter your name so we can prepare your proposal.",
        okWa: "Opening WhatsApp with your proposal request...",
        waIntro: "Hi Nexo Digital! I would like to request a proposal:",
        waName: "Name",
        waCompany: "Company",
        waPlan: "Package",
    },
};

const PLANS = [
    { id: "express", featured: false, priceAoa: 95000, pt: { tag: "Rápido & Direto", name: "Landing Page Express", desc: "Ideal para campanhas, serviços locais e profissionais liberais.", perks: ["✓ Design editorial mobile-first", "✓ Botão inteligente de WhatsApp", "✓ Troca PT/EN + Multi-moeda", "✓ Entrega em até 5 dias"] }, en: { tag: "Fast & Focused", name: "Express Landing Page", desc: "Ideal for campaigns, local services, and independent consultants.", perks: ["✓ Mobile-first editorial design", "✓ Smart WhatsApp conversion flow", "✓ PT/EN + Multi-currency toggle", "✓ Delivered within 5 days"] } },
    { id: "business", featured: true, priceAoa: 185000, pt: { tag: "Mais escolhido", name: "Site Comercial Interativo", desc: "Para empresas que querem catálogo filtrável, carrinho ou agendador.", perks: ["✓ Palco interativo no Hero", "✓ Catálogo ou agendador em Kz/€/$/R$", "✓ Otimização para redes móveis", "✓ Suporte e ajustes incluídos"] }, en: { tag: "Most popular", name: "Interactive Business Site", desc: "For companies needing filterable catalogs, carts, or booking flows.", perks: ["✓ Interactive Hero showcase", "✓ Catalog or booking in Kz/€/$/R$", "✓ Ultra-fast mobile performance", "✓ Launch support included"] } },
    { id: "redesign", featured: false, priceAoa: 135000, pt: { tag: "Renovação completa", name: "Redesign de Alto Impacto", desc: "Transforma um site antigo ou lento numa experiência moderna de luxo.", perks: ["✓ Auditoria visual e de contraste", "✓ Correção total de mobile", "✓ Novo copy focado em conversão", "✓ Publicação sem perder links"] }, en: { tag: "Full upgrade", name: "High-Impact Redesign", desc: "Turn an outdated or slow website into a luxury editorial experience.", perks: ["✓ Visual & contrast overhaul", "✓ Zero-overflow mobile rebuild", "✓ Conversion-focused copywriting", "✓ Smooth launch migration"] } },
];

const STAGE_ITEMS = [
    { id: "express", priceAoa: 95000, accent: "#10b981", glow: "rgba(16, 185, 129, 0.24)", image: "assets/hero-business.jpg", pt: { badge: "Mais escolhido", del: "Entrega em 5 dias", title: "Landing Page Express", desc: "Página editorial rápida, bilingue PT/EN e botão direto para vendas no WhatsApp." }, en: { badge: "Fast launch", del: "5-day delivery", title: "Express Landing Page", desc: "Fast editorial page, bilingual PT/EN, built to drive direct WhatsApp inquiries." } },
    { id: "business", priceAoa: 185000, accent: "#8b5cf6", glow: "rgba(139, 92, 246, 0.24)", image: "assets/team-meeting.jpg", pt: { badge: "Empresas", del: "Catálogo & Agenda", title: "Site Comercial Interativo", desc: "Experiência completa com filtros, carrinho ou marcação automática." }, en: { badge: "Business", del: "Catalog & Booking", title: "Interactive Business Site", desc: "Complete experience with filters, cart checkout, or automated booking." } },
    { id: "redesign", priceAoa: 135000, accent: "#f59e0b", glow: "rgba(245, 158, 11, 0.23)", image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=82", pt: { badge: "Upgrade", del: "Antes & Depois", title: "Redesign Editorial", desc: "Eleva a perceção da tua marca com tipografia forte e zero falhas mobile." }, en: { badge: "Upgrade", del: "Before & After", title: "Editorial Redesign", desc: "Elevate your brand perception with luxury typography and flawless mobile UX." } },
];

const CURRENCIES = {
    AOA: { rate: 1, format: (v) => `${Math.round(v).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")} Kz` },
    USD: { rate: 920, format: (v) => `$${Math.max(5, Math.round(v / 5) * 5).toLocaleString("en-US")}` },
    EUR: { rate: 1000, format: (v) => `€${Math.max(5, Math.round(v / 5) * 5).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")}` },
    BRL: { rate: 160, format: (v) => `R$ ${Math.max(10, Math.round(v / 10) * 10).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")}` },
};

let currentLang = "pt";
let currentCurrency = "AOA";
let manualCurrency = false;
let activeStage = 0;
let imgSlot = "a";

function formatMoney(aoa) {
    const cfg = CURRENCIES[currentCurrency] || CURRENCIES.AOA;
    return cfg.format(aoa / cfg.rate);
}

function setStage(idx, swap = true) {
    activeStage = idx;
    const item = STAGE_ITEMS[idx];
    const copy = item[currentLang];
    document.documentElement.style.setProperty("--stage-accent", item.accent);
    document.documentElement.style.setProperty("--stage-glow", item.glow);
    document.getElementById("stage-counter").textContent = `0${idx + 1} / 0${STAGE_ITEMS.length}`;
    document.getElementById("stage-badge").textContent = copy.badge;
    document.getElementById("stage-title").textContent = copy.title;
    document.getElementById("stage-desc").textContent = copy.desc;
    document.getElementById("stage-price").textContent = formatMoney(item.priceAoa);
    document.getElementById("stage-delivery").textContent = copy.del;

    const cur = imgSlot === "a" ? document.getElementById("stage-img-a") : document.getElementById("stage-img-b");
    const next = imgSlot === "a" ? document.getElementById("stage-img-b") : document.getElementById("stage-img-a");
    if (swap && !cur.src.endsWith(item.image)) {
        next.src = item.image;
        next.alt = copy.title;
        next.removeAttribute("aria-hidden");
        next.classList.add("is-active");
        cur.classList.remove("is-active");
        cur.setAttribute("aria-hidden", "true");
        imgSlot = imgSlot === "a" ? "b" : "a";
    }
    document.querySelectorAll(".stage-tab").forEach((t, i) => { t.classList.toggle("is-active", i === idx); t.setAttribute("aria-selected", String(i === idx)); });
}

function renderPlans() {
    const dict = I18N[currentLang];
    const grid = document.getElementById("plans-grid");
    const select = document.getElementById("plan-select");
    const prev = select.value || "business";

    grid.innerHTML = PLANS.map((p) => {
        const copy = p[currentLang];
        return `
            <article class="plan-card${p.featured ? " is-featured" : ""}">
                <span class="plan-tag">${copy.tag}</span>
                <h3>${copy.name}</h3>
                <div class="plan-price">${formatMoney(p.priceAoa)}</div>
                <p>${copy.desc}</p>
                <ul class="plan-list">${copy.perks.map((item) => `<li>${item}</li>`).join("")}</ul>
                <button type="button" class="plan-btn" data-pick-plan="${p.id}">${dict.pickPlan}</button>
            </article>
        `;
    }).join("");

    select.innerHTML = PLANS.map((p) => `<option value="${p.id}">${p[currentLang].name} — ${formatMoney(p.priceAoa)}</option>`).join("");
    select.value = prev;

    grid.querySelectorAll("[data-pick-plan]").forEach((b) => {
        b.addEventListener("click", () => { select.value = b.dataset.pickPlan; document.getElementById("proposta").scrollIntoView({ behavior: "smooth" }); });
    });
}

function setCurrency(cur, isUserAction = false) {
    if (!CURRENCIES[cur]) return;
    currentCurrency = cur;
    if (isUserAction) manualCurrency = true;
    document.querySelectorAll("[data-currency-select]").forEach((s) => { s.value = cur; });
    renderPlans();
    setStage(activeStage, false);
    try { localStorage.setItem("nexo_currency", cur); } catch {}
}

function setLanguage(lang, isUserClick = false) {
    if (!I18N[lang]) return;
    currentLang = lang;
    if (isUserClick) {
        if (lang === "en" && currentCurrency === "AOA") setCurrency("USD", false);
        else if (lang === "pt" && !manualCurrency && currentCurrency === "USD") setCurrency("AOA", false);
    }
    const dict = I18N[lang];
    document.documentElement.lang = lang === "pt" ? "pt-AO" : "en";
    document.title = dict.pageTitle;
    document.querySelectorAll("[data-i18n]").forEach((el) => { if (dict[el.dataset.i18n]) el.textContent = dict[el.dataset.i18n]; });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => { if (dict[el.dataset.i18nHtml]) el.innerHTML = dict[el.dataset.i18nHtml]; });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => { if (dict[el.dataset.i18nPlaceholder]) el.setAttribute("placeholder", dict[el.dataset.i18nPlaceholder]); });
    document.querySelectorAll(".lang-btn").forEach((b) => { b.classList.toggle("is-active", b.dataset.lang === lang); b.setAttribute("aria-pressed", String(b.dataset.lang === lang)); });
    renderPlans();
    setStage(activeStage, false);
    try { localStorage.setItem("nexo_lang", lang); } catch {}
}

document.querySelectorAll(".stage-tab").forEach((b) => b.addEventListener("click", () => setStage(Number(b.dataset.stage))));
document.getElementById("stage-pick-btn").addEventListener("click", () => {
    document.getElementById("plan-select").value = STAGE_ITEMS[activeStage].id;
    document.getElementById("proposta").scrollIntoView({ behavior: "smooth" });
});
document.querySelectorAll(".lang-btn").forEach((b) => b.addEventListener("click", () => setLanguage(b.dataset.lang, true)));
document.querySelectorAll("[data-currency-select]").forEach((s) => s.addEventListener("change", () => setCurrency(s.value, true)));

document.getElementById("biz-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const dict = I18N[currentLang];
    const fb = document.getElementById("form-feedback");
    const name = form.elements.name.value.trim();
    const company = form.elements.company.value.trim();
    fb.classList.remove("is-error");
    if (!name) { fb.textContent = dict.errName; fb.classList.add("is-error"); form.elements.name.focus(); return; }
    const plan = form.elements.plan.selectedOptions[0].textContent;
    const msg = [dict.waIntro, "", `${dict.waName}: ${name}`, company ? `${dict.waCompany}: ${company}` : "", `${dict.waPlan}: ${plan}`].filter(Boolean).join("\n");
    fb.textContent = dict.okWa;
    window.open(`https://wa.me/244959863822?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
});

const menuToggle = document.getElementById("menu-toggle");
const mobileDrawer = document.getElementById("mobile-drawer");
const drawerBackdrop = document.getElementById("drawer-backdrop");
const drawerClose = document.getElementById("drawer-close");
function openDrawer() { mobileDrawer.classList.add("is-open"); mobileDrawer.setAttribute("aria-hidden", "false"); drawerBackdrop.hidden = false; requestAnimationFrame(() => drawerBackdrop.classList.add("is-visible")); menuToggle.setAttribute("aria-expanded", "true"); document.body.classList.add("drawer-open"); }
function closeDrawer() { mobileDrawer.classList.remove("is-open"); mobileDrawer.setAttribute("aria-hidden", "true"); drawerBackdrop.classList.remove("is-visible"); menuToggle.setAttribute("aria-expanded", "false"); document.body.classList.remove("drawer-open"); setTimeout(() => { if (!mobileDrawer.classList.contains("is-open")) drawerBackdrop.hidden = true; }, 220); }
menuToggle.addEventListener("click", openDrawer);
drawerClose.addEventListener("click", closeDrawer);
drawerBackdrop.addEventListener("click", closeDrawer);
document.querySelectorAll("[data-drawer-close]").forEach((el) => el.addEventListener("click", closeDrawer));
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && mobileDrawer.classList.contains("is-open")) closeDrawer(); });

try {
    const params = new URLSearchParams(window.location.search);
    const pLang = (params.get("lang") || "").toLowerCase();
    const pCur = (params.get("cur") || "").toUpperCase();
    const saved = localStorage.getItem("nexo_lang");
    const savedCur = localStorage.getItem("nexo_currency");
    if (pLang === "en" || pLang === "pt") currentLang = pLang;
    else if (saved === "en" || saved === "pt") currentLang = saved;
    if (CURRENCIES[pCur]) { currentCurrency = pCur; manualCurrency = true; }
    else if (CURRENCIES[savedCur]) currentCurrency = savedCur;
    else if (currentLang === "en") currentCurrency = "USD";
} catch {}

setCurrency(currentCurrency, false);
setLanguage(currentLang, false);
