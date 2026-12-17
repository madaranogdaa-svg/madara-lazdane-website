/* ==========================================================================
   Components + language handling.
   - Page copy is written in English directly in the HTML (primary language, SEO).
   - Elements with data-i18n="key" are swapped for Latvian from lv.js.
   - Collections and product landing pages render from data.js in both languages.
   ========================================================================== */
(function () {
  "use strict";

  const CFG = window.SITE_CONFIG;
  const DATA = window.SITE_DATA;
  const LV = window.LV_COPY || {};
  const page = document.documentElement.dataset.page || "";

  /* ---------- Language ---------- */
  const DEFAULT_LANG = "lv";   // Latvian is the main language; English is the second option
  function storedLang() {
    try {
      const q = new URLSearchParams(location.search).get("lang");
      if (q === "en" || q === "lv") return q;
      return localStorage.getItem("lang") || DEFAULT_LANG;
    } catch (e) { return DEFAULT_LANG; }
  }
  let lang = storedLang();
  const t = (o) => (o == null ? "" : typeof o === "string" ? o : (o[lang] ?? o.en ?? o.lv ?? ""));
  const ui = (key, en) => (lang === "lv" && LV.ui && LV.ui[key]) || en;

  const originals = new Map();
  function applyStaticCopy() {
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      if (!originals.has(el)) originals.set(el, el.innerHTML);
      el.innerHTML = lang === "lv" && LV[key] != null ? LV[key] : originals.get(el);
    });
    const meta = LV.meta && LV.meta[page];
    if (!originals.has("title")) {
      originals.set("title", document.title);
      originals.set("desc", document.querySelector('meta[name="description"]')?.content || "");
    }
    const metaEn = LV.metaEn && LV.metaEn[page];   // the HTML <head> is in Latvian; EN texts live in lv.js
    document.title = lang === "lv" ? (meta ? meta.title : originals.get("title")) : (metaEn ? metaEn.title : originals.get("title"));
    const d = document.querySelector('meta[name="description"]');
    if (d) d.content = lang === "lv" ? (meta ? meta.description : originals.get("desc")) : (metaEn ? metaEn.description : originals.get("desc"));
  }

  function setLang(next) {
    lang = next;
    try { localStorage.setItem("lang", next); } catch (e) {}
    renderAll();
  }

  /* ---------- Helpers ---------- */
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  // Smaller WebP copies for phones (list in imgset.js). "half" = image fills half the screen on desktop.
  const SIZES = { half: "(min-width: 800px) 50vw, 100vw", third: "(min-width: 800px) 33vw, 50vw" };
  const srcset = (src, kind) => { const set = (window.IMGSET || {})[src]; return set ? ` srcset="${set}" sizes="${SIZES[kind || "half"]}"` : ""; };
  const pad = (n) => String(n).padStart(2, "0");
  const plain = (html) => html.replace(/<[^>]+>/g, "");
  const bookingHref = () => CFG.bookingUrl || "contact.html?topic=coaching";
  function formatPrice(p) {
    if (!p || p.amount == null) return null;
    return new Intl.NumberFormat(lang === "lv" ? "lv-LV" : "en-IE", { style: "currency", currency: p.currency || "EUR", maximumFractionDigits: 0 }).format(p.amount);
  }

  /* ---------- Component: Header (name + a couple of links + language) ---------- */
  function langSwitch() {
    return `<div class="lang-switch" role="group" aria-label="${ui("language", "Language")}">
      <button type="button" data-lang="lv" aria-pressed="${lang === "lv"}" lang="lv">LV</button><span aria-hidden="true">|</span>
      <button type="button" data-lang="en" aria-pressed="${lang === "en"}" lang="en">EN</button>
    </div>`;
  }
  function renderHeader() {
    const el = document.querySelector("[data-component='header']");
    if (!el) return;
    el.innerHTML = `
      <a class="skip-link" href="#main">${ui("skip", "Skip to content")}</a>
      <div class="container site-header__inner">
        <a class="logo" href="index.html">Madara <span>Lazdāne</span></a>
        <nav class="header-links" aria-label="${ui("mainNav", "Main")}">
          <div class="nav-menu" id="site-menu">
            ${(() => {
              const link = (href, key, label) => `<a href="${href}"${page === key ? ' aria-current="page"' : ""}>${label}</a>`;
              const inProducts = page === "cards" || page === "journey";
              return link("about.html", "about", ui("about", "About")) +
                `<div class="nav-group${inProducts ? " is-current" : ""}">
                  <button type="button" class="nav-group__btn" aria-expanded="false">${ui("navProducts", "Products")}</button>
                  <div class="nav-group__menu">
                    ${link("cards.html", "cards", ui("navCardsFull", "Growth cards “Gentle Self Talk”"))}
                    ${link("journey.html", "journey", ui("navJourneyFull", "36-day workbook"))}
                  </div>
                </div>` +
                link("coaching.html", "coaching", ui("navCoaching", "Coaching")) +
                link("workshops.html", "workshops", ui("navEvents", "Events")) +
                link("contact.html", "contact", ui("contact", "Contact"));
            })()}
          </div>
          ${langSwitch()}
          <button type="button" class="nav-toggle" aria-expanded="false" aria-controls="site-menu" aria-label="${ui("menu", "Menu")}"><span></span><span></span><span></span></button>
        </nav>
      </div>`;
  }

  // Phone menu: the burger button opens/closes the page links.
  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".nav-toggle");
    const menu = document.getElementById("site-menu");
    if (!menu) return;
    const group = e.target.closest(".nav-group__btn");
    if (group) {
      const open = group.getAttribute("aria-expanded") !== "true";
      group.setAttribute("aria-expanded", String(open));
      group.parentElement.classList.toggle("is-open", open);
      return;
    }
    if (!e.target.closest(".nav-group")) {
      document.querySelectorAll(".nav-group.is-open").forEach((g) => { g.classList.remove("is-open"); g.querySelector(".nav-group__btn").setAttribute("aria-expanded", "false"); });
    }
    if (btn) {
      const open = btn.getAttribute("aria-expanded") !== "true";
      btn.setAttribute("aria-expanded", String(open));
      menu.classList.toggle("is-open", open);
    } else if (!e.target.closest("#site-menu")) {
      menu.classList.remove("is-open");
      document.querySelector(".nav-toggle")?.setAttribute("aria-expanded", "false");
    }
  });

  /* ---------- Component: Footer (minimal) ---------- */
  function renderFooter() {
    const el = document.querySelector("[data-component='footer']");
    if (!el) return;
    const social = Object.entries(CFG.social || {}).filter(([, v]) => v);
    el.innerHTML = `
      <div class="container footer__row">
        <span>© ${new Date().getFullYear()} Madara Lazdāne</span>
        <div class="footer__links">
          <a href="mailto:${esc(CFG.email)}">${esc(CFG.email)}</a>
          ${social.map(([k, v]) => `<a href="${esc(v)}" rel="noopener" target="_blank">${k[0].toUpperCase() + k.slice(1)}</a>`).join("")}
          <a href="privatuma.html">${ui("privacy", "Privacy policy")}</a>
          <a href="noteikumi.html">${ui("terms", "Terms")}</a>
        </div>
      </div>`;
  }

  /* ---------- Component: product mockups ---------- */
  function mockup(p, light) {
    if (p.mockup === "workbook") {
      return `<div class="stage${light ? " stage--light" : ""}" aria-hidden="true">
        <div class="workbook"><div class="workbook__num">36</div>
          <div><div class="workbook__title">Do It For <em>Your Future</em> Self</div>
          <div class="workbook__meta">${ui("wbMeta", "A 36-day guided workbook")}</div></div></div></div>`;
    }
    if (p.mockup === "cards") {
      const qs = (p.sampleQuestions || []).slice(0, 3);
      return `<div class="stage${light ? " stage--light" : ""}" aria-hidden="true"><div class="cardset">
        ${qs.map((q, i) => `<div class="mcard"><small>${pad(i + 1)}</small><span>${t(q)}</span><small>${ui("askYourself", "Ask yourself")}</small></div>`).join("")}
      </div></div>`;
    }
    return `<figure class="ph"><figcaption>${plain(t(p.name))}</figcaption></figure>`;
  }
  function heroVisual(p, light) {
    const img = p.heroImage;
    if (img && img.src) return `<figure class="media"><img src="${esc(img.src)}"${srcset(img.src)} alt="${esc(t(img.alt))}"${img.position ? ` style="object-position:${img.position}"` : ""} fetchpriority="high" decoding="async"></figure>`;
    return mockup(p, light);
  }

  /* ---------- Component: Product card (for listing products anywhere) ---------- */
  function productCard(p) {
    const price = formatPrice(p.price);
    return `<a class="product-card" href="${p.url}">
      ${heroVisual(p, true)}
      <span class="product-card__kicker">${t(p.kicker)}</span>
      <h3>${t(p.name)}</h3>
      <p class="muted">${t(p.tagline)}</p>
      <span class="product-card__foot"><span class="price">${price || ui("pricePending", "Price coming soon")}</span><span class="text-link">${ui("viewProduct", "View")}</span></span>
    </a>`;
  }

  /* ---------- Component: Product landing page ---------- */
  function renderProductPage(el) {
    const base = DATA.products.find((x) => x.id === el.dataset.product);
    if (!base) return;
    // Per-language overrides (e.g. the English edition has its own photos, video and no Latvian page scans).
    const p = base.byLang && base.byLang[lang] ? { ...base, ...base.byLang[lang] } : base;
    const price = formatPrice(p.price);
    const ctaText = t(p.ctaLabel);
    const buyText = p.buyLabel ? t(p.buyLabel) : ctaText;
    const edName = `edition-${p.id}`;
    // Long texts: an empty line ("\n\n") in data.js starts a new paragraph.
    // YouTube player (loads only after a click). Used in the video section or in the intro band.
    const videoPlayer = (v) => { const id = esc(v.youtubeId); return `<div class="video${v.vertical ? " video--vertical" : ""}" data-yt="${id}">
            <button type="button" class="video__play" aria-label="${ui("playVideo", "Play video")}">
              <img src="https://i.ytimg.com/vi/${id}/${v.vertical ? "oar2" : "maxresdefault"}.jpg" alt="" loading="lazy" decoding="async">
              <span class="video__icon" aria-hidden="true"></span>
            </button>
          </div>`; };
    const videoInBand = !!(p.howTo && p.video && p.video.youtubeId && p.video.inBand);
    const paras = (x) => t(x).split("\n\n").map((s) => `<p>${s}</p>`).join("");

    el.innerHTML = `
      <section class="split">
        <div class="split__media">${heroVisual(p)}</div>
        <div class="split__body">
          <p class="eyebrow">${t(p.kicker)}</p>
          <h1${p.oneLineTitle ? ' class="h1--oneline"' : ""}>${t(p.name)}</h1>
          <p class="lead">${t(p.tagline)}</p>
          ${p.heroText ? `<p>${t(p.heroText)}</p>` : ""}
          <ul class="caps-list">${p.highlights.map((h) => `<li>${t(h)}</li>`).join("")}</ul>
          <div><a class="btn btn--primary" href="#buy">${ctaText}</a></div>
          ${p.ctaNote ? `<p class="btn-note">${t(p.ctaNote)}</p>` : ""}
        </div>
      </section>

      <section class="section section--paper2 pain">
        <div class="container">
          <h2>${t(p.pains.title)}</h2>
          ${p.pains.items.length ? `<ul class="pain__list">${p.pains.items.map((i) => `<li>${t(i)}</li>`).join("")}</ul>` : ""}
          ${p.pains.text ? `<div class="pain__text">${paras(p.pains.text)}</div>` : ""}
          ${p.pains.close ? `<p class="lead pain__close">${t(p.pains.close)}</p>` : ""}
          ${p.howTo ? `<div class="btn-row band-toggles mt-6">
            <button type="button" class="btn btn--primary howto__toggle" aria-expanded="false" aria-controls="howto-${p.id}">${t(p.howTo.label)}</button>
            ${videoInBand ? `<button type="button" class="btn btn--ghost howto__toggle" aria-expanded="false" aria-controls="video-${p.id}">${t(p.video.buttonLabel || p.video.title)}</button>` : ""}
          </div>
          ${videoInBand ? `<div class="band-video" id="video-${p.id}" hidden>${videoPlayer(p.video)}</div>` : ""}
          <div class="howto" id="howto-${p.id}" hidden>
            <h3 class="howto__title">${t(p.howTo.title)}</h3>
            <ol class="howto__steps">${p.howTo.steps.map((s, i) => `<li><span class="howto__num">${i + 1}</span><h4>${t(s.title)}</h4><p>${t(s.text)}</p></li>`).join("")}</ol>
            ${p.howTo.extras ? `<div class="howto__extras"><h4>${t(p.howTo.extrasTitle)}</h4><ul>${p.howTo.extras.map((x) => `<li>${t(x)}</li>`).join("")}</ul></div>` : ""}
          </div>`
          : p.moreLabel ? `<a class="btn btn--primary mt-6" href="#outcomes">${t(p.moreLabel)}</a>` : `<a class="btn btn--primary mt-6" href="#buy">${t(p.ctaLabel)}</a>`}
        </div>
      </section>

      ${p.intro ? `<section class="section" id="intro">
        <div class="container prose prose--justify intro-text">
          ${p.intro.title ? `<h2>${t(p.intro.title)}</h2>` : ""}
          ${paras(p.intro.text)}
          ${p.intro.close ? `<p class="pull-line">${t(p.intro.close)}</p>` : ""}
        </div>
      </section>` : ""}

      ${p.video && p.video.youtubeId && !videoInBand ? (() => {
        const v = p.video;
        const player = videoPlayer(v);
        return v.vertical
          ? `<section class="section">
        <div class="container video-split">
          <div>
            <h2>${t(v.title)}</h2>
            <a class="btn btn--primary" href="#buy">${t(p.ctaLabel)}</a>
          </div>
          ${player}
        </div>
      </section>`
          : `<section class="section section--tight">
        <div class="container">
          ${v.title ? `<div class="section-head section-head--wide"><h2>${t(v.title)}</h2></div>` : ""}
          ${player}
        </div>
      </section>`;
      })() : ""}

      ${p.areas ? `<section class="section">
        <div class="container about-block">
          <figure class="media" style="--ratio:4/5"><img src="${esc(p.areas.image.src)}"${srcset(p.areas.image.src)} alt="${esc(t(p.areas.image.alt))}" style="object-position:${p.areas.image.position || "50% 50%"}" loading="lazy" decoding="async"></figure>
          <div>
            <h2>${t(p.areas.title)}</h2>
            ${p.areas.lead ? `<p class="lead">${t(p.areas.lead)}</p>` : ""}
            <ol class="areas">${p.areas.items.map((a, i) => `<li><span>${pad(i + 1)}</span>${t(a)}</li>`).join("")}</ol>
          </div>
        </div>
      </section>` : ""}

      <section class="section" id="outcomes">
        <div class="container">
          <div class="section-head">${(() => { const e = p.outcomesEyebrow ? t(p.outcomesEyebrow) : ui("outcomesEyebrow", "What you'll get"); return e ? `<p class="eyebrow">${e}</p>` : ""; })()}
            <h2>${p.outcomesTitle ? t(p.outcomesTitle) : ui("outcomesTitle", "What you'll <em>take away</em>")}</h2></div>
          <ol class="outcomes outcomes--cards${p.outcomes.length % 3 === 0 ? " outcomes--3" : ""}">${p.outcomes.map((o, i) => `<li class="outcome"><span class="outcome__num">${pad(i + 1)}.</span><h3>${t(o.title)}</h3><p>${t(o.text)}</p></li>`).join("")}</ol>
          ${p.outcomesClose ? `<p class="lead outcomes__close">${t(p.outcomesClose)}</p>` : ""}
        </div>
      </section>

      ${p.steps && p.steps.length ? `<section class="section section--dark">
        <div class="container">
${p.stepsTitle === false ? "" : `<div class="section-head">${p.stepsTitle ? "" : `<p class="eyebrow">${ui("howItWorks", "How it works")}</p>`}
            <h2>${p.stepsTitle ? t(p.stepsTitle) : p.id === "journey" ? ui("howJourney", "Thirty-six days. <em>Three parts.</em>") : ui("howCards", "One card. <em>One honest answer.</em>")}</h2></div>`}
          <ol class="steps${p.steps.length === 4 ? " steps--4" : ""}">${p.steps.map((s) => p.stepsFold
            ? `<li><details class="step-fold"><summary><span class="steps__label">${t(s.label)}</span><h3>${t(s.title)}</h3><span class="step-fold__icon" aria-hidden="true"></span></summary><div class="muted">${paras(s.text)}</div></details></li>`
            : `<li><span class="steps__label">${t(s.label)}</span><h3>${t(s.title)}</h3><div class="muted">${paras(s.text)}</div></li>`).join("")}</ol>
          ${p.stepsClose ? `<p class="lead steps__close">${t(p.stepsClose)}</p>` : ""}
        </div>
      </section>` : ""}

      ${p.contents ? `<section class="section section--paper2">
        <div class="container">
          <div class="section-head section-head--wide"><h2>${t(p.contents.title)}</h2>${p.contents.lead ? `<p class="lead">${t(p.contents.lead)}</p>` : ""}</div>
          <ul class="ticks ticks--2">${p.contents.items.map((i) => `<li>${t(i)}</li>`).join("")}</ul>
          ${p.contents.close ? `<p class="contents__close">${t(p.contents.close)}</p>` : ""}
        </div>
      </section>` : ""}

      ${p.toc ? `<section class="section section--paper2">
        <div class="container">
          <details class="toc-fold">
          <summary><h2 class="toc__title">${t(p.toc.title)}<span class="toc__toggle" aria-hidden="true"></span></h2></summary>
          <div class="toc">${p.toc.groups.map((g) => `<div class="toc__group">
            <div class="toc__days"><span>${t(p.toc.dayLabel)}</span><b>${esc(g.days)}</b></div>
            <ol class="toc__list">${g.items.map(([name, page]) => `<li><span>${t(name)}</span><i>${page}</i></li>`).join("")}</ol>
          </div>`).join("")}</div>
          </details>
        </div>
      </section>` : ""}

      ${p.clip ? `<section class="section section--tight">
        <div class="container clip">
          <div class="clip__text">
            ${p.clip.eyebrow ? `<p class="eyebrow">${t(p.clip.eyebrow)}</p>` : ""}
            <h2>${t(p.clip.title)}</h2>
            ${p.clip.text ? `<p class="lead">${t(p.clip.text)}</p>` : ""}
            <a class="btn btn--primary" href="#buy">${buyText}</a>
          </div>
          <video class="clip__video" src="${esc(p.clip.src)}" poster="${esc(p.clip.poster || "")}" controls playsinline preload="none"></video>
        </div>
      </section>` : ""}

      ${p.preview ? `<section class="section">
        <div class="container">
          <div class="section-head">${p.preview.eyebrow ? `<p class="eyebrow">${t(p.preview.eyebrow)}</p>` : ""}
            <h2>${t(p.preview.title)}</h2>${p.preview.lead ? `<p class="lead">${t(p.preview.lead)}</p>` : ""}</div>
          <ul class="peek" data-peek>${p.preview.pages.map((g, i) => `<li><button type="button" class="peek__page" data-peek-open="${i}" aria-label="${esc(plain(t(g.label)))}, ${ui("peekOpen", "open larger")}">
            <img src="${esc(g.src)}" alt="" loading="lazy" decoding="async"></button><span class="peek__label">${t(g.label)}</span></li>`).join("")}</ul>
          <p class="peek__hint muted">${ui("peekHint", "Tap a page to open it and flip through.")}</p>
        </div>
      </section>` : ""}

      ${p.forYou ? `<section class="section">
        <div class="container grid grid--split">
          <div><h2>${t(p.forYou.title)}</h2></div>
          <div>
            <ul class="voice-list">${p.forYou.items.map((i) => `<li>${t(i)}</li>`).join("")}</ul>
            ${p.forYou.close ? `<p class="lead mt-6">${t(p.forYou.close)}</p>` : ""}
          </div>
        </div>
      </section>` : ""}

      ${p.manifesto ? `<section class="section section--dark">
        <div class="container prose prose--justify manifesto">
          <h2>${t(p.manifesto.title)}</h2>
          ${paras(p.manifesto.text)}
          ${p.manifesto.close ? `<p class="pull-line">${t(p.manifesto.close)}</p>` : ""}
        </div>
      </section>` : ""}

      ${p.audiences ? (p.audiences.some((a) => a.text) ? `<section class="section">
        <div class="container grid grid--split">
          <div><h2>${t(p.audiencesTitle)}</h2></div>
          <ul class="audiences">${p.audiences.map((a) => `<li><h3>${t(a.title)}</h3>${a.text ? `<p>${t(a.text)}</p>` : ""}</li>`).join("")}</ul>
        </div>
      </section>` : `<section class="section section--tight">
        <div class="container audience-chips-wrap">
          <h2>${t(p.audiencesTitle)}</h2>
          <ul class="audience-chips">${p.audiences.map((a) => `<li>${t(a.title)}</li>`).join("")}</ul>
        </div>
      </section>`) : ""}

      ${p.gallery ? `<section class="section section--paper2">
        <div class="container">
          <div class="section-head"><h2>${t(p.gallery.title)}</h2></div>
          <div class="photo-grid">${p.gallery.images.map((g) => `<figure class="media"><img src="${esc(g.src)}"${srcset(g.src, "third")} alt="${esc(t(g.alt))}"${g.position ? ` style="object-position:${g.position}"` : ""} loading="lazy" decoding="async"></figure>`).join("")}</div>
        </div>
      </section>` : ""}

      ${p.bonus ? `<section class="section section--plum">
        <div class="container">
          <div class="section-head section-head--wide"><p class="eyebrow">${t(p.bonus.eyebrow)}</p>
            <h2>${t(p.bonus.title)}</h2><p class="lead">${t(p.bonus.lead)}</p></div>
          <ul class="help-cards help-cards--2">${p.bonus.items.map((b) => `<li class="help-card${b.text ? "" : " help-card--compact"}"><span class="help-card__num">✓</span><h3>${t(b.title)}</h3>${b.text ? `<p>${t(b.text)}</p>` : ""}</li>`).join("")}</ul>
          ${p.bonus.note ? `<p class="bonus-note">${t(p.bonus.note)}</p>` : ""}
        </div>
      </section>` : ""}

      <section class="section section--paper2" id="buy">
        <div class="container">
          <div class="price-box">
            <p class="eyebrow">${t(p.kicker)}</p>
            <h2>${t(p.name)}</h2>
            <p class="price">${price || ui("pricePending", "Price coming soon")}${price ? `<small>${p.priceNote ? t(p.priceNote) : ui("inclVat", "incl. VAT")}</small>` : ""}</p>
            <ul class="ticks">${p.includes.map((i) => `<li>${t(i)}</li>`).join("")}</ul>
            ${p.details ? `<ul class="details">${p.details.map((d) => `<li>${t(d)}</li>`).join("")}</ul>` : ""}
            <form data-checkout>
              <fieldset class="edition">
                <legend>${p.editionLabel ? t(p.editionLabel) : ui("edition", "Choose your language")}</legend>
                <div class="edition__opts">
                  ${p.editions.map((e, i) => `<label><input type="radio" name="${edName}" value="${e.code}"${(p.editions.some((x) => x.code === lang) ? e.code === lang : i === 0) ? " checked" : ""}><span>${t(e.label)}</span></label>`).join("")}
                </div>
              </fieldset>
              <button class="btn btn--primary btn--block" type="submit">${buyText}</button>
              <p class="secure-note"><svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true"><path d="M2 6V4a4 4 0 1 1 8 0v2h1v8H1V6h1Zm2 0h4V4a2 2 0 1 0-4 0v2Z" fill="currentColor"/></svg>${ui("secure", "Secure checkout")}</p>
              <p class="terms-note">${ui("termsNote", "By placing an order you agree to the <a href=\"noteikumi.html\">distance contract</a>.")}</p>
              <div class="notice" data-checkout-msg hidden></div>
            </form>
          </div>
        </div>
      </section>

      ${p.showAbout === false ? "" : aboutBlock()}

      <section class="section section--paper2">
        <div class="container container--narrow">
          <h2 class="center">${ui("faqTitle", "Frequently asked questions")}</h2>
          <div class="faq mt-6">${p.faq.map((f) => `<details><summary>${t(f.q)}</summary><div><p>${t(f.a)}</p></div></details>`).join("")}
          </div>
        </div>
      </section>

      ${p.closing === false ? "" : `<section class="cta-band">
        <div class="container cta-band__inner">
          <h2>${p.closing ? t(p.closing) : p.id === "journey" ? ui("closeJourney", "Your future self is <em>waiting on one decision.</em>") : ui("closeCards", "The right question <em>changes the answer.</em>")}</h2>
          ${p.closingText ? `<div class="closing__text">${paras(p.closingText)}</div>` : ""}
          <div class="btn-row"><a class="btn btn--dark" href="#buy">${buyText}</a></div>
          ${p.closingQuote ? `<blockquote class="closing__quote"><p>${t(p.closingQuote)}</p><cite>Madara Lazdāne</cite></blockquote>` : ""}
        </div>
      </section>`}`;

    // Video: load the YouTube player only when the visitor presses play (keeps the page fast).
    // "How to use the cards": open/close the guide under the intro band.
    el.querySelectorAll(".howto__toggle").forEach((b) => {
      const panel = el.querySelector("#" + b.getAttribute("aria-controls"));
      b.addEventListener("click", () => {
        const open = b.getAttribute("aria-expanded") !== "true";
        el.querySelectorAll(".howto__toggle").forEach((o) => {
          if (o !== b) { o.setAttribute("aria-expanded", "false"); el.querySelector("#" + o.getAttribute("aria-controls")).hidden = true; }
        });
        b.setAttribute("aria-expanded", String(open));
        panel.hidden = !open;
        if (open) panel.scrollIntoView({ behavior: "smooth", block: "nearest" });
      });
    });

    el.querySelectorAll(".video").forEach((v) => {
      v.querySelector(".video__play").addEventListener("click", () => {
        v.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${v.dataset.yt}?autoplay=1&rel=0&modestbranding=1" title="Video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
      });
    });

    if (p.preview) bindPeek(el, p.preview.pages);

    // Checkout — integration point. Each language edition can have its own hosted checkout URL
    // (Stripe Payment Link, Lemon Squeezy, Shopify Buy Button, Paddle, etc.).
    // A format with its own price (e.g. printed 30 € / digital 20 €) updates the price shown in the box.
    if (p.editions.some((x) => x.price != null)) {
      const priceEl = el.querySelector("#buy .price");
      const show = () => {
        const code = new FormData(el.querySelector("[data-checkout]")).get(edName);
        const ed = p.editions.find((x) => x.code === code);
        if (!ed || ed.price == null) return;
        priceEl.innerHTML = `${formatPrice({ amount: ed.price, currency: p.price.currency })}${ed.note ? `<small>${t(ed.note)}</small>` : ""}`;
      };
      el.querySelectorAll(`input[name="${edName}"]`).forEach((r) => r.addEventListener("change", show));
      show();
    }

    el.querySelector("[data-checkout]").addEventListener("submit", (e) => {
      e.preventDefault();
      const code = new FormData(e.target).get(edName);
      const ed = p.editions.find((x) => x.code === code);
      if (ed && ed.checkoutUrl) { location.href = ed.checkoutUrl; return; }
      const msg = el.querySelector("[data-checkout-msg]");
      msg.hidden = false;
      msg.innerHTML = ui("checkoutSoon", "Checkout opens soon. <a href=\"contact.html?topic=product\">Leave your email</a> and you'll be the first to know.");
    });
  }

  /* ---------- Component: "Look inside" page viewer (lightbox with prev/next, keys and swipe) ---------- */
  function bindPeek(root, pages) {
    let dlg = document.querySelector(".peek-viewer");
    if (dlg) dlg.remove();
    dlg = document.createElement("dialog");
    dlg.className = "peek-viewer";
    dlg.innerHTML = `
      <button type="button" class="peek-viewer__close" data-peek-close aria-label="${ui("close", "Close")}">×</button>
      <button type="button" class="peek-viewer__nav peek-viewer__nav--prev" data-peek-step="-1" aria-label="${ui("prevPage", "Previous page")}">‹</button>
      <figure class="peek-viewer__fig"><img alt=""><figcaption><span data-peek-label></span><span class="peek-viewer__count" data-peek-count></span></figcaption></figure>
      <button type="button" class="peek-viewer__nav peek-viewer__nav--next" data-peek-step="1" aria-label="${ui("nextPage", "Next page")}">›</button>`;
    document.body.appendChild(dlg);
    const img = dlg.querySelector("img");
    let cur = 0;
    const show = (i) => {
      cur = (i + pages.length) % pages.length;
      const g = pages[cur];
      img.src = g.src;
      img.alt = plain(t(g.label));
      dlg.querySelector("[data-peek-label]").innerHTML = t(g.label);
      dlg.querySelector("[data-peek-count]").textContent = `${cur + 1} / ${pages.length}`;
      new Image().src = pages[(cur + 1) % pages.length].src;   // preload the next page
    };
    root.querySelectorAll("[data-peek-open]").forEach((b) => b.addEventListener("click", () => {
      show(+b.dataset.peekOpen);
      dlg.showModal();
    }));
    dlg.addEventListener("click", (e) => {
      const step = e.target.closest("[data-peek-step]");
      if (step) return show(cur + +step.dataset.peekStep);
      if (e.target.closest("[data-peek-close]") || e.target === dlg) dlg.close();
    });
    dlg.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") show(cur + 1);
      if (e.key === "ArrowLeft") show(cur - 1);
    });
    let x0 = null;
    dlg.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; }, { passive: true });
    dlg.addEventListener("touchend", (e) => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1));
      x0 = null;
    });
  }

  /* ---------- Component: short "About me" block (shared on offer pages) ---------- */
  function aboutBlock() {
    return `<section class="section">
      <div class="container about-block">
        <figure class="media" style="--ratio:4/5"><img src="assets/img/madara-rudens-smaids.jpg"${srcset("assets/img/madara-rudens-smaids.jpg")} alt="Madara Lazdāne" width="1066" height="1600" style="object-position:60% 30%" loading="lazy" decoding="async"></figure>
        <div>
          <p class="eyebrow">${ui("aboutEyebrow", "Career &amp; growth mentor")}</p>
          <h2>${ui("aboutTitle", "Madara Lazdāne <em class=\"h1-sub\">I choose both, too…</em>")}</h2>
          <p>${ui("aboutP1", "I still work a salaried job, and at the same time I build my own projects, write, create content, work with companies and run career coaching sessions. And I don't feel that these worlds compete. Quite the opposite. They complement each other.")}</p>
          <p class="muted">${ui("aboutP2", "My professional background is in law and sustainability management in real estate. I know what it's like to do both.")}</p>
          <a class="text-link" href="about.html">${ui("aboutMore", "More about me")}</a>
        </div>
      </div>
    </section>`;
  }

  /* ---------- Collections ---------- */
  const renderers = {
    products(el) { el.innerHTML = DATA.products.map(productCard).join(""); },
    services(el) {
      el.innerHTML = DATA.services.map((s, i) => `<article class="service"><span class="service__num">${pad(i + 1)}.</span><h3>${t(s.title)}</h3><p>${t(s.text)}</p>${s.link ? `<a class="service__link" href="${esc(s.link.href)}" target="_blank" rel="noopener">${t(s.link.label)}</a>` : ""}</article>`).join("");
    },
    themes(el) {
      const limit = +el.dataset.limit || DATA.workshopThemes.length;
      el.innerHTML = DATA.workshopThemes.slice(0, limit).map((w, i) => `<li class="theme"><span class="theme__num">${pad(i + 1)}.</span><h3>${t(w.title)}</h3>${t(w.text).startsWith("<") ? `<div class="theme__text">${t(w.text)}</div>` : `<p>${t(w.text)}</p>`}</li>`).join("");
    },
    events(el) {
      if (!DATA.events.length) {
        el.innerHTML = `<div class="event-empty"><h3>${ui("noEvents", "No public dates announced yet.")}</h3><p class="muted">${ui("noEventsText", "Register your interest below and you'll hear about new workshops before anyone else.")}</p></div>`;
        return;
      }
      el.innerHTML = DATA.events.map((ev) => `<article class="event"><span class="event__date">${t(ev.date)}</span>
        <div><h3 style="font-size:var(--fs-lg);margin:0">${t(ev.title)}</h3><span class="muted">${t(ev.place)}</span></div>
        ${ev.url ? `<a class="btn btn--primary" href="${esc(ev.url)}">${ui("register", "Register")}</a>` : ""}</article>`).join("");
    },
    testimonials(el) {
      const SHOW = 3;   // testimonials visible before "Read more"
      el.innerHTML = DATA.testimonials.map((q) => {
        const text = t(q.quote);
        const body = text.startsWith("<") ? text : `<p>${text}</p>`;
        return q.photo
          ? `<figure class="t-card">
          <figcaption class="t-card__who"><img src="${esc(q.photo)}" alt=""${q.photoPos ? ` style="object-position:${q.photoPos}"` : ""} loading="lazy" decoding="async"><strong>${esc(q.name)}</strong></figcaption>
          <blockquote>${body}</blockquote></figure>`
          : `<figure class="testimonial">
        ${q.placeholder ? `<span class="ph-tag">${ui("placeholder", "Placeholder")}</span>` : ""}
        <blockquote>${body}</blockquote>
        <figcaption><strong>${esc(q.name)}</strong><span class="muted">${t(q.context)}</span></figcaption></figure>`;
      }).join("");
      if (DATA.testimonials.some((q) => q.photo)) {
        el.classList.add("testimonials--cards");
        // Show the first three side by side; the rest open with a "read more" button.
        const cards = [...el.querySelectorAll(".t-card")];
        if (cards.length > SHOW) {
          const extra = cards.slice(SHOW);
          extra.forEach((r) => (r.hidden = true));
          const more = ui("moreReviews", "Read more reviews"), less = ui("lessReviews", "Show less");
          const btn = document.createElement("button");
          btn.type = "button"; btn.className = "btn btn--ghost t-more"; btn.textContent = more;
          btn.setAttribute("aria-expanded", "false");
          btn.addEventListener("click", () => {
            const open = btn.getAttribute("aria-expanded") !== "true";
            extra.forEach((r) => (r.hidden = !open));
            btn.setAttribute("aria-expanded", String(open));
            btn.textContent = open ? less : more;
            if (open) extra[0].scrollIntoView({ behavior: "smooth", block: "nearest" });
            else el.scrollIntoView({ behavior: "smooth", block: "start" });
          });
          el.after(btn);
        }
      }
    },
    about(el) { el.innerHTML = aboutBlock(); },
    product: renderProductPage
  };

  function renderCollections() {
    document.querySelectorAll("[data-render]").forEach((el) => renderers[el.dataset.render] && renderers[el.dataset.render](el));
    document.querySelectorAll("[data-href='booking']").forEach((a) => {
      a.href = bookingHref();
      if (CFG.bookingUrl) { a.target = "_blank"; a.rel = "noopener"; }
    });
    document.querySelectorAll("[data-email]").forEach((a) => { a.href = "mailto:" + CFG.email; a.textContent = CFG.email; });
  }

  /* ---------- Forms ---------- */
  function bindForms(root) {
    root.querySelectorAll("form[data-form]").forEach((form) => {
      if (form.dataset.bound) return;
      form.dataset.bound = "1";
      form.addEventListener("submit", async (e) => {
        e.preventDefault();
        const status = form.querySelector(".form__status");
        const say = (msg, state) => { status.textContent = msg; status.dataset.state = state; };
        if (!form.checkValidity()) {
          const bad = form.querySelector(":invalid");
          say(ui("formInvalid", "Please check the highlighted fields."), "error");
          bad && bad.focus();
          return;
        }
        if (!CFG.formEndpoint) {
          say(ui("formNotConnected", "Thank you! (This form isn't connected yet — add an endpoint in config.js.)"), "ok");
          return;
        }
        try {
          const res = await fetch(CFG.formEndpoint, { method: "POST", body: new FormData(form), headers: { Accept: "application/json" } });
          if (!res.ok) throw new Error(res.status);
          form.reset();
          say(ui("formOk", "Thank you, I've received your message! I'll reply within one working day."), "ok");
        } catch (err) {
          say(ui("formError", "Something went wrong. Please email me directly."), "error");
        }
      });
    });
  }

  function prefillTopic() {
    const sel = document.querySelector("select[name='topic']");
    if (!sel) return;
    try {
      const topic = new URLSearchParams(location.search).get("topic");
      if (topic && sel.querySelector(`option[value="${CSS.escape(topic)}"]`)) sel.value = topic;
    } catch (e) {}
  }

  /* ---------- Boot ---------- */
  function renderAll() {
    applyStaticCopy();
    renderHeader();
    renderFooter();
    renderCollections();
  }

  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-lang]");
    if (b) setLang(b.dataset.lang);
  });

  renderAll();
  bindForms(document);
  prefillTopic();
})();
