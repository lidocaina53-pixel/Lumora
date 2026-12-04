/* ==========================================================================
   LUMORA · Lógica del sitio
   Lee todo el contenido desde config.js (LUMORA_CONFIG).
   No es necesario editar este archivo para actualizar textos, fotos o paquetes.
   ========================================================================== */
(function () {
  "use strict";

  const doc = document.documentElement;
  doc.classList.remove("no-js");

  // config.js declara "const LUMORA_CONFIG" (global de script, no propiedad de window)
  const C = (typeof LUMORA_CONFIG !== "undefined") ? LUMORA_CONFIG : window.LUMORA_CONFIG;
  if (!C) {
    console.error("LUMORA: no se encontró config.js o tiene un error de sintaxis.");
    doc.classList.add("no-js");
    return;
  }

  /* ---------- Utilidades ---------- */
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const get = (path) => path.split(".").reduce((o, k) => (o == null ? undefined : o[k]), C);
  const has = (v) => typeof v === "string" ? v.trim() !== "" : v != null;
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const icon = (id, cls = "") => `<svg class="${cls}" aria-hidden="true"><use href="#i-${id}"/></svg>`;

  const waNumber = String(C.whatsappNumber || "").replace(/\D/g, "");
  const waLink = (msg) => `https://wa.me/${waNumber}${has(msg) ? "?text=" + encodeURIComponent(msg) : ""}`;

  /** Valida que una URL de red social sea http(s) real. */
  const validUrl = (u) => {
    if (!has(u)) return false;
    try { const p = new URL(u); return p.protocol === "https:" || p.protocol === "http:"; }
    catch (e) { return false; }
  };

  /** Bloque de espacio reservado para fotografías pendientes. */
  const placeholder = (title, hint, dark = false) => `
    <div class="ph${dark ? " ph--dark" : ""}" role="img" aria-label="Espacio reservado: ${esc(title)}">
      ${icon("aperture")}
      <span class="ph-title">Fotografía pendiente</span>
      <span class="ph-hint">${esc(hint)}</span>
    </div>`;

  /** Imagen optimizada (carga diferida) o placeholder si no hay foto. */
  const imageOrPlaceholder = (img, phTitle, phHint, eager = false) => {
    if (img && has(img.src)) {
      return `<img src="${esc(img.src)}" alt="${esc(img.alt || "")}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
    }
    return placeholder(phTitle, phHint);
  };

  /* ---------- SEO y textos ---------- */
  if (C.seo) {
    if (has(C.seo.title)) document.title = C.seo.title;
    const md = $('meta[name="description"]');
    if (md && has(C.seo.description)) md.setAttribute("content", C.seo.description);
  }

  $$("[data-cfg]").forEach((el) => {
    const v = get(el.dataset.cfg);
    if (typeof v === "string") el.textContent = v;
  });

  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Logotipo opcional ---------- */
  if (has(C.logo)) {
    const brand = $(".site-header .brand");
    brand.innerHTML = `<img src="${esc(C.logo)}" alt="${esc(C.brandName)}">`;
  }

  /* ---------- Enlaces de WhatsApp ---------- */
  $$(".js-wa").forEach((a) => {
    a.href = waLink(C.whatsappMessage);
    a.target = "_blank";
    a.rel = "noopener";
  });
  const waFloat = $("#wa-float");
  if (waFloat) {
    if (C.floatingWhatsapp && C.floatingWhatsapp.enabled === false) waFloat.remove();
    else setTimeout(() => waFloat.classList.add("is-ready"), 900);
  }

  /* ---------- Redes sociales (Instagram / Facebook) ---------- */
  const setupSocial = (id, network, label, url, enabled) => {
    const el = document.getElementById(id);
    if (!el) return;
    if (enabled === true && validUrl(url)) {
      const a = document.createElement("a");
      a.className = "social-btn";
      a.id = id;
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener";
      a.setAttribute("aria-label", `${label} de ${C.brandName} (se abre en una pestaña nueva)`);
      a.innerHTML = `${icon(network)}<span>${label}</span>`;
      el.replaceWith(a);
    } else {
      el.setAttribute("title", `${label}: próximamente`);
      el.setAttribute("aria-label", `${label}: próximamente`);
      if (enabled === true && !validUrl(url)) {
        console.warn(`LUMORA: ${label} está activado pero su URL está vacía o no es válida en config.js.`);
      }
    }
  };
  setupSocial("btn-instagram", "instagram", "Instagram", C.instagramUrl, C.instagramEnabled);
  setupSocial("btn-facebook", "facebook", "Facebook", C.facebookUrl, C.facebookEnabled);

  /* ---------- 1. Portada ---------- */
  const heroMedia = $("#hero-media");
  const heroImg = C.hero && C.hero.image;
  if (heroImg && has(heroImg.src)) {
    const pos = esc(heroImg.position || "50% 50%");
    heroMedia.innerHTML = `
      <picture>
        ${has(heroImg.srcMobile) ? `<source media="(max-width: 760px)" srcset="${esc(heroImg.srcMobile)}">` : ""}
        <img src="${esc(heroImg.src)}" alt="${esc(heroImg.alt || "")}" fetchpriority="high" decoding="async" style="object-position:${pos}">
      </picture>`;
  } else {
    heroMedia.classList.add("is-placeholder");
    heroMedia.removeAttribute("aria-hidden");
    heroMedia.innerHTML = `<span class="hero-ph-label">${icon("aperture")}Fotografía de portada pendiente</span>`;
  }

  /* ---------- 2. Experiencia ---------- */
  $$("[data-img]").forEach((fig) => {
    const img = get(fig.dataset.img);
    const isMain = fig.classList.contains("exp-img--main");
    fig.innerHTML = imageOrPlaceholder(
      img,
      "Experiencia",
      isMain ? "Retrato editorial · assets/img/experiencia/" : "Detalle de sesión"
    );
  });

  const hl = $("#highlights");
  if (hl && C.experience && Array.isArray(C.experience.highlights)) {
    hl.innerHTML = C.experience.highlights.map((h, i) => `
      <li class="reveal">
        <span class="hl-num">${String(i + 1).padStart(2, "0")}</span>
        <span class="hl-title">${esc(h.title)}</span>
        ${has(h.text) ? `<span class="hl-text">${esc(h.text)}</span>` : ""}
      </li>`).join("");
  }

  /* ---------- 3. Escenarios ---------- */
  const track = $("#sets-track");
  const sets = (C.sets && C.sets.items) || [];
  if (track) {
    // Con 1 o 2 escenarios, las tarjetas ocupan todo el ancho en computadora
    track.classList.toggle("sets-track--few", sets.length <= 2);
    track.innerHTML = sets.map((s, i) => `
      <article class="set-card reveal">
        <div class="media-frame">
          ${imageOrPlaceholder({ src: s.src, alt: s.alt || s.name }, s.name, `${s.name} · assets/img/escenarios/`)}
        </div>
        <div class="set-meta">
          <span class="set-num">${String(i + 1).padStart(2, "0")}</span>
          <h3 class="set-name">${esc(s.name)}</h3>
          ${has(s.description) ? `<p class="set-desc">${esc(s.description)}</p>` : ""}
        </div>
      </article>`).join("");

    const nav = $("#sets-nav");
    const bar = $("#sets-progress-bar");
    const [prev, next] = $$(".round-btn", nav);

    const update = () => {
      const max = track.scrollWidth - track.clientWidth;
      if (max <= 4) { nav.hidden = true; return; }
      nav.hidden = false;
      const ratio = track.clientWidth / track.scrollWidth;
      const p = track.scrollLeft / max;
      bar.style.width = (ratio * 100) + "%";
      bar.style.transform = `translateX(${p * ((1 - ratio) / ratio) * 100}%)`;
      prev.disabled = track.scrollLeft <= 4;
      next.disabled = track.scrollLeft >= max - 4;
    };
    const step = () => {
      const card = $(".set-card", track);
      return card ? card.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 24) : 300;
    };
    nav.addEventListener("click", (e) => {
      const b = e.target.closest("[data-dir]");
      if (b) track.scrollBy({ left: step() * Number(b.dataset.dir), behavior: "smooth" });
    });
    track.addEventListener("scroll", () => requestAnimationFrame(update), { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  /* ---------- 4. Paquetes ---------- */
  const pkgGrid = $("#packages-grid");
  const P = C.packages || {};
  if (pkgGrid && Array.isArray(P.items)) {
    const rows = [
      ["duration", "Duración"],
      ["digitalPhotos", "Fotografías digitales"],
      ["printedPhotos", "Fotografías impresas"],
      ["people", "Personas incluidas"]
    ];
    pkgGrid.innerHTML = P.items.map((p) => {
      const details = rows
        .filter(([k]) => has(p[k]))
        .map(([k, label]) => `<li><span><span class="k">${label}</span>${esc(p[k])}</span></li>`);
      (p.benefits || []).filter(has).forEach((b) => details.push(`<li><span>${esc(b)}</span></li>`));

      const msg = String(C.whatsappPackageMessage || C.whatsappMessage).replace(/\{paquete\}/g, p.name);
      const featured = p.featured === true;
      return `
        <article class="pkg reveal${featured ? " pkg--featured" : ""}">
          ${featured ? `<span class="pkg-badge">Recomendado</span>` : ""}
          <span class="pkg-label">Sesión navideña</span>
          <h3 class="pkg-name">${esc(p.name)}</h3>
          <p class="pkg-price${has(p.price) ? "" : " is-pending"}">${has(p.price) ? esc(p.price) : esc(P.pendingPriceText || "Precio por confirmar")}</p>
          <ul class="pkg-list">
            ${details.length ? details.join("") : `<li class="pkg-empty-li"><span class="pkg-empty">Detalles del paquete por confirmar.</span></li>`}
          </ul>
          <a class="btn ${featured ? "btn--gold" : "btn--outline"}" href="${waLink(msg)}" target="_blank" rel="noopener"
             aria-label="${esc((P.buttonText || "Quiero reservar") + ": " + p.name)}">
            <span>${esc(P.buttonText || "QUIERO RESERVAR")}</span>
          </a>
        </article>`;
    }).join("");

    const note = $("#packages-note");
    if (note && has(P.note)) { note.textContent = P.note; note.hidden = false; }
  }

  /* ---------- 5. Galería ---------- */
  const G = C.gallery || {};
  const gGrid = $("#gallery-grid");
  const gFilters = $("#gallery-filters");
  const items = Array.isArray(G.items) ? G.items : [];
  const catLabel = (id) => ((G.filters || []).find((f) => f.id === id) || {}).label || "";

  if (gGrid) {
    gGrid.innerHTML = items.map((it, i) => {
      const size = it.size === "tall" ? " is-tall" : it.size === "wide" ? " is-wide" : "";
      const label = catLabel(it.category);
      const content = has(it.src)
        ? `<button class="media-frame" data-lb="${i}" aria-label="Ampliar fotografía${label ? ": " + esc(label) : ""}">
             <img src="${esc(it.src)}" alt="${esc(it.alt || label)}" loading="lazy" decoding="async">
           </button>${label ? `<span class="g-cat">${esc(label)}</span>` : ""}`
        : placeholder(label || "Galería", `${label || "Galería"} · assets/img/galeria/`);
      return `<figure class="g-item reveal${size}" data-cat="${esc(it.category || "")}">${content}</figure>`;
    }).join("");
  }

  if (gFilters && Array.isArray(G.filters)) {
    // Solo se muestran las categorías que tienen fotografías
    const used = new Set(items.map((i) => i.category));
    const filters = G.filters.filter((f) => f.id === "todas" || used.has(f.id));
    gFilters.innerHTML = filters.map((f, i) =>
      `<button class="filter-btn" role="tab" aria-selected="${i === 0}" data-filter="${esc(f.id)}">${esc(f.label)}</button>`
    ).join("");
    if (filters.length <= 2) gFilters.hidden = true;

    gFilters.addEventListener("click", (e) => {
      const b = e.target.closest("[data-filter]");
      if (!b) return;
      const f = b.dataset.filter;
      $$(".filter-btn", gFilters).forEach((x) => x.setAttribute("aria-selected", String(x === b)));
      $$(".g-item", gGrid).forEach((it) => {
        const show = f === "todas" || it.dataset.cat === f;
        it.classList.toggle("is-hidden", !show);
        if (show) it.classList.add("is-visible");
      });
    });
  }

  /* Visor de fotografías */
  const lb = $("#lightbox");
  const lbImg = $("#lb-img");
  let lbIndex = -1;
  let lastFocus = null;
  const visibleWithPhoto = () => $$(".g-item:not(.is-hidden) [data-lb]", gGrid).map((b) => Number(b.dataset.lb));

  const openLb = (i) => {
    const it = items[i];
    if (!it || !has(it.src)) return;
    lbIndex = i;
    lbImg.src = it.src;
    lbImg.alt = it.alt || catLabel(it.category);
    if (lb.hidden) {
      lastFocus = document.activeElement;
      lb.hidden = false;
      requestAnimationFrame(() => lb.classList.add("is-open"));
      document.body.style.overflow = "hidden";
      $("#lb-close").focus();
    }
    const multi = visibleWithPhoto().length > 1;
    $("#lb-prev").hidden = !multi;
    $("#lb-next").hidden = !multi;
  };
  const closeLb = () => {
    lb.classList.remove("is-open");
    document.body.style.overflow = "";
    setTimeout(() => { lb.hidden = true; lbImg.removeAttribute("src"); }, 350);
    if (lastFocus) lastFocus.focus();
  };
  const moveLb = (d) => {
    const list = visibleWithPhoto();
    if (list.length < 2) return;
    const pos = list.indexOf(lbIndex);
    openLb(list[(pos + d + list.length) % list.length]);
  };

  if (gGrid && lb) {
    gGrid.addEventListener("click", (e) => {
      const b = e.target.closest("[data-lb]");
      if (b) openLb(Number(b.dataset.lb));
    });
    $("#lb-close").addEventListener("click", closeLb);
    $("#lb-prev").addEventListener("click", () => moveLb(-1));
    $("#lb-next").addEventListener("click", () => moveLb(1));
    lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
    document.addEventListener("keydown", (e) => {
      if (lb.hidden) return;
      if (e.key === "Escape") closeLb();
      if (e.key === "ArrowLeft") moveLb(-1);
      if (e.key === "ArrowRight") moveLb(1);
    });
    // Deslizar en celular
    let x0 = null;
    lb.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 50) moveLb(dx < 0 ? 1 : -1);
      x0 = null;
    });
  }

  /* ---------- 6. Pasos ---------- */
  const stepsEl = $("#steps");
  if (stepsEl && C.booking && Array.isArray(C.booking.steps)) {
    stepsEl.innerHTML = C.booking.steps.map((s, i) => `
      <li class="step reveal">
        <span class="step-num">${String(i + 1).padStart(2, "0")}</span>
        <h3 class="step-title">${esc(s.title)}</h3>
        <p class="step-text">${esc(s.text)}</p>
      </li>`).join("");
  }

  /* ---------- 7. Datos de contacto opcionales ---------- */
  const cd = $("#contact-details");
  if (cd && C.contact) {
    const parts = [];
    if (has(C.contact.address)) parts.push(`<p><strong>Estudio</strong>${esc(C.contact.address)}</p>`);
    if (has(C.contact.hours)) parts.push(`<p><strong>Horario</strong>${esc(C.contact.hours)}</p>`);
    if (parts.length) { cd.innerHTML = parts.join(""); cd.hidden = false; }
  }

  /* ---------- Encabezado y menú ---------- */
  const header = $(".site-header");
  const hero = $(".hero");
  const onScroll = () => {
    const limit = hero ? hero.offsetHeight - 120 : 40;
    header.classList.toggle("is-solid", window.scrollY > Math.min(limit, 80));
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const toggle = $("#menu-toggle");
  const nav = $("#main-nav");
  const setMenu = (open) => {
    document.body.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    document.body.style.overflow = open ? "hidden" : "";
  };
  toggle.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && document.body.classList.contains("menu-open")) setMenu(false); });
  window.addEventListener("resize", () => { if (window.innerWidth > 1024) setMenu(false); });

  // Resalta la sección activa en el menú
  const navLinks = $$('.main-nav a[href^="#"]');
  if ("IntersectionObserver" in window) {
    const so = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        navLinks.forEach((a) => a.classList.toggle("is-active", a.getAttribute("href") === "#" + en.target.id));
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    $$("main section[id]").forEach((s) => so.observe(s));
  }

  /* ---------- Animaciones al desplazarse ---------- */
  const reveals = $$(".reveal");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        const el = en.target;
        const siblings = el.parentElement ? Array.from(el.parentElement.children).filter((c) => c.classList.contains("reveal")) : [];
        const idx = Math.max(0, siblings.indexOf(el));
        el.style.transitionDelay = Math.min(idx * 90, 450) + "ms";
        el.classList.add("is-visible");
        el.addEventListener("transitionend", () => { el.style.transitionDelay = ""; }, { once: true });
        io.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }
})();
