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
        "hero.title": '<span class="k-row"><span class="k-inner">Presença digital</span></span><span class="k-row k-row-media"><span class="k-inner"><span class="inline-reel" data-cursor="STUDIO"><img id="hero-reel-img" src="assets/hero-business.jpg" alt="Equipa Nexo Digital Studio"></span><em>que transforma</em></span></span><span class="k-row"><span class="k-inner">cliques em receita.</span></span>',
        "hero.lead": "Design de direção criativa, engenharia leve e pacotes transparentes em 4 moedas — sem mensalidades ocultas e com entrega pronta a vender no WhatsApp.",
        "hero.ctaPrimary": "Ver Planos Transparentes",
        "hero.ctaSecondary": "Selecionar & Enviar Briefing",
        "stage.t0": "Express",
        "stage.t1": "Business",
        "stage.t2": "Redesign",
        "metrics.m1": "Carregamento mobile",
        "metrics.m2": "Moedas (Kz · $ · € · R$)",
        "metrics.m3": "Entrega chave-na-mão",
        "metrics.m4": "Código autoral & zero mensalidade",
        "marquee.text": "<span>DIREÇÃO CRIATIVA EDITORIAL</span><i>✦</i><span>BILINGUE PT/EN &amp; 4 MOEDAS</span><i>✦</i><span>ENTREGA EM 5 A 12 DIAS</span><i>✦</i><span>SEM MENSALIDADES OCULTAS</span><i>✦</i>",
        "manifesto.lines": '<span class="m-drift-left">MENOS PALAVRAS.</span><span class="serif-line m-drift-right">Design memorável.</span><span class="m-drift-left">VENDAS DIÁRIAS.</span>',
        "del.eyebrow": "Engenharia & Direção Criativa",
        "del.title": "Como transformamos a tua<br><em>presença digital.</em>",
        "del.lead": "Clica em cada disciplina para inspecionar o padrão técnico incluído em todos os nossos projetos.",
        "del.s1.t": "Identidade Sob Medida",
        "del.s1.d": "Tipografia editorial, paleta exclusiva e micro-interações pensadas para a tua audiência — nunca um modelo repetido.",
        "del.s1.tag": "Direção de Arte · Motion GSAP · UI Responsiva",
        "del.s2.t": "Velocidade em Dados Móveis",
        "del.s2.d": "Código limpo em HTML5, CSS3 e JavaScript puro para abrir em menos de 1 segundo no telemóvel.",
        "del.s2.tag": "Zero Bloat · Imagens Otimizadas · 0px Overflow",
        "del.s3.t": "Conversão Direta no WhatsApp",
        "del.s3.d": "Calculadoras, catálogos e briefings estruturados que enviam o cliente pronto a fechar diretamente no teu WhatsApp.",
        "del.s3.tag": "WhatsApp Business · 4 Moedas · Bilingue PT/EN",
        "plans.eyebrow": "Investimento Transparente · Pagamento Único",
        "plans.title": "Três formatos claros,<br><em>zero letras pequenas.</em>",
        "plans.lead": "Escolhe o nível certo para a fase atual da tua marca. O plano selecionado vai direto para o teu briefing.",
        "cmp.feature": "Especificação",
        "cmp.r1": "Prazo de entrega",
        "cmp.r1v1": "5 dias",
        "cmp.r1v2": "10–12 dias",
        "cmp.r1v3": "7 dias",
        "cmp.r2": "Idiomas & Moedas",
        "cmp.r3": "Interatividade",
        "cmp.r3v1": "Motion + WhatsApp",
        "cmp.r3v2": "Carrinho / Simulador",
        "cmp.r3v3": "Overhaul Editorial",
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
        selectedPlanCta: "Plano selecionado ✓",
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
        "hero.title": '<span class="k-row"><span class="k-inner">Digital presence</span></span><span class="k-row k-row-media"><span class="k-inner"><span class="inline-reel" data-cursor="STUDIO"><img id="hero-reel-img" src="assets/hero-business.jpg" alt="Nexo Digital Studio Team"></span><em>engineered to turn</em></span></span><span class="k-row"><span class="k-inner">clicks into revenue.</span></span>',
        "hero.lead": "Editorial art direction, featherweight engineering, and transparent 4-currency packages — zero hidden retainers and built to close leads on WhatsApp.",
        "hero.ctaPrimary": "View Clear Packages",
        "hero.ctaSecondary": "Select & Send Brief",
        "stage.t0": "Express",
        "stage.t1": "Business",
        "stage.t2": "Redesign",
        "metrics.m1": "Mobile load speed",
        "metrics.m2": "Currencies (Kz · $ · € · R$)",
        "metrics.m3": "Turnkey delivery",
        "metrics.m4": "Hand-coded & zero retainers",
        "marquee.text": "<span>EDITORIAL ART DIRECTION</span><i>✦</i><span>BILINGUAL PT/EN &amp; 4 CURRENCIES</span><i>✦</i><span>5 TO 12 DAY DELIVERY</span><i>✦</i><span>ZERO HIDDEN RETAINERS</span><i>✦</i>",
        "manifesto.lines": '<span class="m-drift-left">FEWER WORDS.</span><span class="serif-line m-drift-right">Memorable craft.</span><span class="m-drift-left">DAILY SALES.</span>',
        "del.eyebrow": "Engineering & Art Direction",
        "del.title": "How we elevate your<br><em>digital presence.</em>",
        "del.lead": "Click each discipline to inspect the technical standard baked into every build.",
        "del.s1.t": "Bespoke Art Direction",
        "del.s1.d": "Editorial typography, tailored color palettes, and purposeful motion crafted for your brand — never a recycled template.",
        "del.s1.tag": "Art Direction · GSAP Motion · Responsive UI",
        "del.s2.t": "Instant Mobile Speed",
        "del.s2.d": "Pure hand-coded HTML5, CSS3, and vanilla JavaScript engineered to load in under a second on mobile data.",
        "del.s2.tag": "Zero Bloat · Optimized Assets · 0px Overflow",
        "del.s3.t": "Direct WhatsApp Conversion",
        "del.s3.d": "Interactive estimators, catalogs, and pre-filled briefs that deliver ready-to-buy leads directly to your WhatsApp.",
        "del.s3.tag": "WhatsApp Business · 4 Currencies · Bilingual PT/EN",
        "plans.eyebrow": "Transparent Investment · One-Time Fee",
        "plans.title": "Three crisp scopes,<br><em>zero fine print.</em>",
        "plans.lead": "Pick the format that matches your growth stage. Your selected package feeds straight into the WhatsApp brief.",
        "cmp.feature": "Specification",
        "cmp.r1": "Delivery timeline",
        "cmp.r1v1": "5 days",
        "cmp.r1v2": "10–12 days",
        "cmp.r1v3": "7 days",
        "cmp.r2": "Languages & Currencies",
        "cmp.r3": "Interactivity",
        "cmp.r3v1": "Motion + WhatsApp",
        "cmp.r3v2": "Cart / Estimator",
        "cmp.r3v3": "Editorial Overhaul",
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
        selectedPlanCta: "Selected package ✓",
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
    {
        id: "express",
        num: "01",
        accent: "#10b981",
        rgb: "16, 185, 129",
        glow: "rgba(16,185,129,0.34)",
        meshA: "rgba(16, 185, 129, 0.24)",
        meshB: "rgba(139, 92, 246, 0.16)",
        priceAoa: 95000,
        img: "assets/hero-business.jpg",
        pt: {
            kicker: "01 · ENTREGA EM 5 DIAS",
            badge: "Mais escolhido",
            del: "Entrega em 5 dias",
            title: "Landing Page Express",
            desc: "Página editorial rápida, bilingue PT/EN e botão direto para vendas no WhatsApp.",
            bullets: [
                "Hero interativo + animações GSAP",
                "Bilingue PT/EN + 4 moedas",
                "Formulário estruturado para WhatsApp",
                "Publicação pronta e 0 overflow mobile",
            ],
        },
        en: {
            kicker: "01 · 5-DAY DELIVERY",
            badge: "Most popular",
            del: "5-day delivery",
            title: "Express Landing Page",
            desc: "Fast editorial page, bilingual PT/EN, built to drive direct WhatsApp inquiries.",
            bullets: [
                "Interactive Hero + GSAP motion",
                "Bilingual PT/EN + 4 currencies",
                "Structured WhatsApp lead brief",
                "Live launch & 0px mobile overflow",
            ],
        },
    },
    {
        id: "business",
        num: "02",
        accent: "#a78bfa",
        rgb: "167, 139, 250",
        glow: "rgba(167,139,250,0.34)",
        meshA: "rgba(139, 92, 246, 0.26)",
        meshB: "rgba(16, 185, 129, 0.14)",
        priceAoa: 185000,
        img: "assets/team-meeting.jpg",
        pt: {
            kicker: "02 · CATÁLOGO & AGENDA",
            badge: "Empresas",
            del: "10–12 dias",
            title: "Site Comercial Interativo",
            desc: "Experiência completa com filtros, carrinho ou marcação automática com total em tempo real.",
            bullets: [
                "Catálogo filtrável com pré-visualização",
                "Carrinho ou simulador de preços live",
                "Integração multi-moeda (Kz/$/€/R$)",
                "QA completo em desktop e telemóvel",
            ],
        },
        en: {
            kicker: "02 · CATALOG & BOOKING",
            badge: "Business",
            del: "10–12 days",
            title: "Interactive Business Site",
            desc: "Complete web experience with filters, live cart checkout, or automated booking totals.",
            bullets: [
                "Filterable catalog with hover preview",
                "Live cart or interactive price estimator",
                "Multi-currency switcher (Kz/$/€/R$)",
                "Full desktop & mobile visual QA",
            ],
        },
    },
    {
        id: "redesign",
        num: "03",
        accent: "#f59e0b",
        rgb: "245, 158, 11",
        glow: "rgba(245,158,11,0.34)",
        meshA: "rgba(245, 158, 11, 0.22)",
        meshB: "rgba(139, 92, 246, 0.16)",
        priceAoa: 135000,
        img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=82",
        pt: {
            kicker: "03 · ANTES & DEPOIS",
            badge: "Upgrade",
            del: "7 dias",
            title: "Redesign Editorial",
            desc: "Eleva a perceção da tua marca atual com direção de arte de agência e performance cirúrgica.",
            bullets: [
                "Nova direção tipográfica e cromática",
                "Correção de contraste e falhas mobile",
                "Micro-interações e paralaxe fluida",
                "Migração sem perder o teu domínio",
            ],
        },
        en: {
            kicker: "03 · BEFORE & AFTER",
            badge: "Upgrade",
            del: "7 days",
            title: "Editorial Redesign",
            desc: "Elevate your existing site with agency-grade art direction and surgical mobile performance.",
            bullets: [
                "Fresh editorial typography & palette",
                "Contrast & mobile overflow overhaul",
                "Smooth scroll & magnetic interactions",
                "Seamless launch on your current domain",
            ],
        },
    },
];

const DELIVERABLE_VISUALS = [
    { code: "SYS // 01", img: "assets/team-meeting.jpg", titleKey: "del.s1.t" },
    { code: "SYS // 02", img: "assets/hero-business.jpg", titleKey: "del.s2.t" },
    { code: "SYS // 03", img: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=1200&q=82", titleKey: "del.s3.t" },
];

const params = new URLSearchParams(window.location.search);
let currentLang = params.get("lang") === "en" ? "en" : "pt";
let currentCur = CURRENCIES[params.get("cur")?.toUpperCase()] ? params.get("cur").toUpperCase() : "AOA";
let currentMode = 0;
let activePlanId = "express";
let activeDeliverable = 0;
let lenisInstance = null;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const hasGSAP = typeof window.gsap !== "undefined";

function formatPrice(aoa) {
    const c = CURRENCIES[currentCur];
    return c.fmt(aoa * c.rate);
}

const rootEl = document.documentElement;
function applyThemeMode(idx, animate = true) {
    currentMode = idx;
    const p = PLANS[idx] || PLANS[0];
    const copy = p[currentLang];

    rootEl.style.setProperty("--accent", p.accent);
    rootEl.style.setProperty("--accent-rgb", p.rgb);
    rootEl.style.setProperty("--accent-glow", p.glow);
    rootEl.style.setProperty("--mesh-a", p.meshA);
    rootEl.style.setProperty("--mesh-b", p.meshB);

    document.getElementById("spotlight-kicker").textContent = copy.kicker;
    document.getElementById("spotlight-title").textContent = copy.title;
    document.getElementById("spotlight-price").textContent = formatPrice(p.priceAoa);

    const reelImg = document.getElementById("hero-reel-img");
    if (reelImg) {
        if (animate && hasGSAP && !reducedMotion) {
            gsap.to(reelImg, {
                opacity: 0.25,
                scale: 1.12,
                duration: 0.2,
                onComplete: () => {
                    reelImg.src = p.img;
                    gsap.to(reelImg, { opacity: 1, scale: 1, duration: 0.45, ease: "power3.out" });
                },
            });
        } else {
            reelImg.src = p.img;
        }
    }

    document.querySelectorAll(".mode-pill").forEach((b, i) => {
        b.classList.toggle("is-active", i === idx);
        b.setAttribute("aria-selected", String(i === idx));
    });
}

document.querySelectorAll(".mode-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
        const idx = Number(btn.dataset.mode);
        applyThemeMode(idx, true);
        syncPlan(PLANS[idx].id, false);
    });
});

/* Deliverables Expanding Accordion */
const delivImgEl = document.getElementById("deliv-img");
const delivCodeEl = document.getElementById("deliv-code");
const delivCaptionEl = document.getElementById("deliv-caption");

function setDeliverable(idx, animate = true) {
    activeDeliverable = idx;
    const item = DELIVERABLE_VISUALS[idx] || DELIVERABLE_VISUALS[0];
    document.querySelectorAll(".acc-item").forEach((el, i) => {
        const open = i === idx;
        el.classList.toggle("is-open", open);
        const trigger = el.querySelector(".acc-trigger");
        if (trigger) trigger.setAttribute("aria-expanded", String(open));
    });
    delivCodeEl.textContent = item.code;
    delivCaptionEl.textContent = TRANSLATIONS[currentLang][item.titleKey];

    if (animate && hasGSAP && !reducedMotion) {
        gsap.fromTo(
            delivImgEl,
            { clipPath: "inset(0 100% 0 0)", scale: 1.07 },
            {
                clipPath: "inset(0 0% 0 0)",
                scale: 1,
                duration: 0.65,
                ease: "power3.out",
                onStart: () => {
                    delivImgEl.src = item.img;
                },
            }
        );
    } else {
        delivImgEl.src = item.img;
    }
}

document.querySelectorAll(".acc-item").forEach((el) => {
    const btn = el.querySelector(".acc-trigger");
    if (btn) {
        btn.addEventListener("click", () => setDeliverable(Number(el.dataset.deliv), true));
    }
});

/* Plans Ledger & Sync */
const planSelectEl = document.getElementById("n-plan");
const selectedPlanDisplay = document.getElementById("selected-plan-display");
const plansLedger = document.getElementById("plans-ledger");

function scrollToTarget(selector) {
    const target = document.querySelector(selector);
    if (!target) return;
    revealTargetSection(selector);
    if (lenisInstance) {
        lenisInstance.scrollTo(target, { offset: -64, duration: 1.05 });
    } else {
        target.scrollIntoView({ behavior: "smooth" });
    }
}

function updateComparisonHighlight() {
    document.querySelectorAll(".compare-row strong[data-col]").forEach((el) => {
        el.classList.toggle("is-active-col", el.dataset.col === activePlanId);
    });
}

function renderPlans(animatePrice = false) {
    const dict = TRANSLATIONS[currentLang];
    plansLedger.innerHTML = PLANS.map((p) => {
        const isSelected = p.id === activePlanId;
        return `
        <article class="plan-col${isSelected ? " is-active" : ""}" data-plan-card="${p.id}">
            <div>
                <div class="plan-head"><span>${p.num} · ${p[currentLang].badge}</span><span>${p[currentLang].del}</span></div>
                <h3>${p[currentLang].title}</h3>
                <strong class="plan-price">${formatPrice(p.priceAoa)}</strong>
                <p>${p[currentLang].desc}</p>
                <ul class="plan-bullets">${p[currentLang].bullets.map((b) => `<li>${b}</li>`).join("")}</ul>
            </div>
            <button type="button" class="btn ${isSelected ? "btn-accent" : "btn-ghost-light"} btn-block" data-plan-pick="${p.id}">
                ${isSelected ? dict.selectedPlanCta : dict.choosePlanCta}
            </button>
        </article>`;
    }).join("");

    plansLedger.querySelectorAll("[data-plan-pick]").forEach((btn) => {
        btn.addEventListener("click", () => {
            const id = btn.dataset.planPick;
            const idx = PLANS.findIndex((x) => x.id === id);
            if (idx >= 0) applyThemeMode(idx, true);
            syncPlan(id, true);
        });
    });

    if (animatePrice && hasGSAP && !reducedMotion) {
        gsap.fromTo(
            plansLedger.querySelectorAll(".plan-price"),
            { y: 10, opacity: 0.35 },
            { y: 0, opacity: 1, duration: 0.38, stagger: 0.05, ease: "power2.out" }
        );
    }
    updateComparisonHighlight();
}

function syncPlan(id, shouldScroll = false, animatePrice = false) {
    activePlanId = id;
    planSelectEl.value = id;
    const idx = PLANS.findIndex((x) => x.id === id);
    const p = PLANS[idx >= 0 ? idx : 0];
    selectedPlanDisplay.textContent = `${p[currentLang].title} · ${formatPrice(p.priceAoa)}`;
    renderPlans(animatePrice);
    if (shouldScroll) {
        scrollToTarget("#iniciar");
    }
}

document.getElementById("hero-pick-btn").addEventListener("click", () => {
    syncPlan(PLANS[currentMode].id, true);
});
planSelectEl.addEventListener("change", () => {
    const idx = PLANS.findIndex((x) => x.id === planSelectEl.value);
    if (idx >= 0) applyThemeMode(idx, true);
    syncPlan(planSelectEl.value, false);
});

/* Currency & Language */
const curDesktop = document.getElementById("currency-select");
const curMobile = document.getElementById("currency-select-mobile");

function setCurrency(cur, animate = true) {
    if (!CURRENCIES[cur]) return;
    currentCur = cur;
    curDesktop.value = cur;
    curMobile.value = cur;
    applyThemeMode(currentMode, false);
    syncPlan(activePlanId, false, animate);
}
curDesktop.addEventListener("change", () => setCurrency(curDesktop.value, true));
curMobile.addEventListener("change", () => setCurrency(curMobile.value, true));

function setLanguage(lang) {
    if (!TRANSLATIONS[lang]) return;
    currentLang = lang;
    const dict = TRANSLATIONS[lang];
    document.documentElement.lang = lang === "pt" ? "pt-AO" : "en";
    document.title = dict.pageTitle;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
        if (dict[el.dataset.i18n]) el.textContent = dict[el.dataset.i18n];
    });
    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
        if (dict[el.dataset.i18nHtml]) el.innerHTML = dict[el.dataset.i18nHtml];
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
        if (dict[el.dataset.i18nPlaceholder]) el.setAttribute("placeholder", dict[el.dataset.i18nPlaceholder]);
    });
    document.querySelectorAll(".lang-btn").forEach((b) => {
        b.classList.toggle("is-active", b.dataset.lang === lang);
        b.setAttribute("aria-pressed", String(b.dataset.lang === lang));
    });
    applyThemeMode(currentMode, false);
    setDeliverable(activeDeliverable, false);
    syncPlan(activePlanId, false, false);
    revealInView();
}
document.querySelectorAll(".lang-btn").forEach((b) => b.addEventListener("click", () => setLanguage(b.dataset.lang)));

/* WhatsApp Form */
const briefForm = document.getElementById("brief-form");
const formStatus = document.getElementById("form-status");
briefForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const dict = TRANSLATIONS[currentLang];
    const name = briefForm.elements.name.value.trim();
    const sector = briefForm.elements.sector.value.trim();
    formStatus.classList.remove("is-error");
    if (!name || !sector) {
        formStatus.textContent = dict.errReq;
        formStatus.classList.add("is-error");
        return;
    }
    const p = PLANS.find((x) => x.id === briefForm.elements.plan.value) || PLANS[0];
    const msg = `${dict.waHead}\n\n${dict.waBrand}: ${name}\n${dict.waSector}: ${sector}\n${dict.waPlan}: ${p[currentLang].title}\n${dict.waPrice}: ${formatPrice(p.priceAoa)}`;
    formStatus.textContent = dict.okWa;
    window.open(`https://wa.me/244959863822?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
});

/* Scroll Progress, Reveals & Anchor Jump Guard */
const progressBar = document.getElementById("scroll-progress");
const siteHeader = document.getElementById("top");
const revealEls = Array.from(document.querySelectorAll(".reveal"));

function revealInView() {
    const threshold = window.innerHeight * 0.98;
    revealEls.forEach((el) => {
        if (!el.classList.contains("is-visible") && el.getBoundingClientRect().top <= threshold) {
            el.classList.add("is-visible");
        }
    });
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
    setTimeout(revealInView, 160);
    setTimeout(revealInView, 520);
}

function updateScrollUI() {
    const st = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    progressBar.style.width = max > 0 ? `${(st / max) * 100}%` : "0%";
    siteHeader.classList.toggle("is-scrolled", st > 24);
    revealInView();
}

window.addEventListener("scroll", updateScrollUI, { passive: true });
if ("IntersectionObserver" in window && !reducedMotion) {
    const obs = new IntersectionObserver(
        (entries) => entries.forEach((en) => {
            if (en.isIntersecting) {
                en.target.classList.add("is-visible");
                obs.unobserve(en.target);
            }
        }),
        { threshold: 0.01, rootMargin: "0px 0px 40px 0px" }
    );
    revealEls.forEach((el) => obs.observe(el));
} else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
}

/* Mobile Drawer */
const menuToggle = document.getElementById("menu-toggle");
const mobileDrawer = document.getElementById("mobile-drawer");
const drawerBackdrop = document.getElementById("drawer-backdrop");
const drawerClose = document.getElementById("drawer-close");

function openDrawer() {
    mobileDrawer.classList.add("is-open");
    mobileDrawer.setAttribute("aria-hidden", "false");
    drawerBackdrop.hidden = false;
    requestAnimationFrame(() => drawerBackdrop.classList.add("is-visible"));
    menuToggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("drawer-open");
    if (lenisInstance) lenisInstance.stop();
    drawerClose.focus();
}
function closeDrawer() {
    mobileDrawer.classList.remove("is-open");
    mobileDrawer.setAttribute("aria-hidden", "true");
    drawerBackdrop.classList.remove("is-visible");
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("drawer-open");
    if (lenisInstance) lenisInstance.start();
    setTimeout(() => {
        if (!mobileDrawer.classList.contains("is-open")) drawerBackdrop.hidden = true;
    }, 240);
}
menuToggle.addEventListener("click", openDrawer);
drawerClose.addEventListener("click", closeDrawer);
drawerBackdrop.addEventListener("click", closeDrawer);
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && mobileDrawer.classList.contains("is-open")) closeDrawer();
});
window.addEventListener("resize", () => {
    if (window.innerWidth > 1040 && mobileDrawer.classList.contains("is-open")) closeDrawer();
});

document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
        const href = link.getAttribute("href");
        if (!href || href === "#") return;
        const target = document.querySelector(href);
        if (!target) return;
        e.preventDefault();
        const isDrawerLink = link.hasAttribute("data-drawer-close");
        if (isDrawerLink) closeDrawer();
        requestAnimationFrame(() => scrollToTarget(href));
    });
});
window.addEventListener("hashchange", () => revealTargetSection(window.location.hash));

/* Pointer-Reactive Ambient Mesh, Custom Cursor & Magnetic Interactions */
const finePointer = window.matchMedia("(pointer: fine)").matches && !reducedMotion;
const cursorEl = document.getElementById("custom-cursor");
const cursorLabel = document.getElementById("cursor-label");
const heroEl = document.getElementById("hero");

if (finePointer) {
    let cx = 0, cy = 0, tx = 0, ty = 0;
    document.addEventListener("mousemove", (e) => {
        tx = e.clientX;
        ty = e.clientY;
        cursorEl.classList.add("is-visible");
    });
    document.addEventListener("mouseleave", () => cursorEl.classList.remove("is-visible"));
    (function loop() {
        cx += (tx - cx) * 0.18;
        cy += (ty - cy) * 0.18;
        cursorEl.style.left = `${cx}px`;
        cursorEl.style.top = `${cy}px`;
        requestAnimationFrame(loop);
    })();

    heroEl.addEventListener("mousemove", (e) => {
        const r = heroEl.getBoundingClientRect();
        const px = ((e.clientX - r.left) / r.width) * 100;
        const py = ((e.clientY - r.top) / r.height) * 100;
        rootEl.style.setProperty("--mx", `${px.toFixed(1)}%`);
        rootEl.style.setProperty("--my", `${py.toFixed(1)}%`);
    });

    document.querySelectorAll(".magnetic").forEach((btn) => {
        btn.addEventListener("mousemove", (e) => {
            const r = btn.getBoundingClientRect();
            const dx = (e.clientX - (r.left + r.width / 2)) * 0.16;
            const dy = (e.clientY - (r.top + r.height / 2)) * 0.16;
            btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
        });
        btn.addEventListener("mouseleave", () => {
            btn.style.transform = "";
        });
    });

    document.addEventListener("mouseover", (e) => {
        const target = e.target.closest("[data-cursor]");
        if (target) {
            cursorLabel.textContent = target.dataset.cursor;
            cursorEl.classList.add("is-expanded");
        }
    });
    document.addEventListener("mouseout", (e) => {
        if (e.target.closest("[data-cursor]")) {
            cursorEl.classList.remove("is-expanded");
            cursorLabel.textContent = "";
        }
    });
}

/* GSAP 3 + ScrollTrigger + Lenis Motion Choreography */
function initMotionSystem() {
    if (reducedMotion) return;

    if (typeof window.Lenis !== "undefined") {
        lenisInstance = new Lenis({
            duration: 1.05,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smoothWheel: true,
        });
        if (hasGSAP && typeof window.ScrollTrigger !== "undefined") {
            lenisInstance.on("scroll", ScrollTrigger.update);
            gsap.ticker.add((time) => lenisInstance.raf(time * 1000));
            gsap.ticker.lagSmoothing(0);
        } else {
            (function raf(time) {
                lenisInstance.raf(time);
                requestAnimationFrame(raf);
            })(0);
        }
    }

    if (!hasGSAP) return;
    if (typeof window.ScrollTrigger !== "undefined") {
        gsap.registerPlugin(ScrollTrigger);
    }

    // Kinetic Hero Entrance
    gsap.from(".k-inner", {
        yPercent: 108,
        duration: 0.95,
        stagger: 0.11,
        ease: "power4.out",
        clearProps: "transform",
    });
    gsap.from(".hero-lower-split, .studio-metrics-bar", {
        y: 22,
        opacity: 0,
        duration: 0.8,
        delay: 0.25,
        stagger: 0.12,
        ease: "power3.out",
        clearProps: "transform,opacity",
    });

    // Animated Studio Metrics Counters
    document.querySelectorAll(".metric-num[data-counter]").forEach((el) => {
        const target = Number(el.dataset.counter);
        const prefix = el.dataset.prefix || "";
        const suffix = el.dataset.suffix || "";
        const obj = { val: 0 };
        gsap.to(obj, {
            val: target,
            duration: 1.15,
            delay: 0.35,
            ease: "power2.out",
            onUpdate: () => {
                el.textContent = `${prefix}${Math.round(obj.val)}${suffix}`;
            },
        });
    });

    if (typeof window.ScrollTrigger !== "undefined") {
        // Counter-drifting Manifesto Typography
        gsap.to(".m-drift-left", {
            xPercent: -4,
            ease: "none",
            scrollTrigger: { trigger: "#manifesto-type", start: "top bottom", end: "bottom top", scrub: 1 },
        });
        gsap.to(".m-drift-right", {
            xPercent: 4,
            ease: "none",
            scrollTrigger: { trigger: "#manifesto-type", start: "top bottom", end: "bottom top", scrub: 1 },
        });

        // Subtle Atelier background parallax
        gsap.fromTo(
            "#atelier-bg-img",
            { yPercent: -6 },
            {
                yPercent: 6,
                ease: "none",
                scrollTrigger: { trigger: "#iniciar", start: "top bottom", end: "bottom top", scrub: true },
            }
        );
    }
}

/* Boot */
setCurrency(currentCur, false);
setLanguage(currentLang);
updateScrollUI();
initMotionSystem();
