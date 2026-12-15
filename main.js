/* =====================================================================
   PULLISART — SITE SCRIPT
   You normally never need to edit this file. It reads the content in
   data/works.js and builds the grids, the artwork pages and the zoom view.
   ===================================================================== */
{
  const SITE = window.SITE || {};
  const WORKS = window.WORKS || [];
  const EDITIONS = window.EDITIONS || [];
  const SHOWS = window.EXHIBITIONS || [];
  const STATUS = { available: "Available", reserved: "Reserved", sold: "Sold", collection: "Private collection", nfs: "Not for sale" };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const titleYear = (w) => w.title + (w.year ? ", " + w.year : "");
  const workUrl = (w) => "work.html?id=" + encodeURIComponent(w.id);   // with WORK_PAGES on in the builder: "work-" + id + ".html"
  /* Which work a link or address points to: work-<id>.html, or the older work.html?id=<id> */
  const workIdOf = (href) => {
    try {
      const u = new URL(href, location.href);
      const m = u.pathname.match(/\/work-([^/]+)\.html$/);
      if (m) return decodeURIComponent(m[1]);
      return u.pathname.endsWith("/work.html") ? u.searchParams.get("id") : null;
    } catch (err) { return null; }
  };
  const altText = (w) => w.alt || [w.title + " by " + (SITE.artist || "the artist"), w.medium].filter(Boolean).join(", ");
  const ref = (x) => x.title + (x.no ? " (" + x.no + ")" : "");
  const showUrl = (s) => (s.id ? "exhibition.html?id=" + encodeURIComponent(s.id) : s.link || "exhibitions.html");
  /* works shown in an exhibition: listed in the show's "works", or naming the show in their own "exhibitions" */
  const showWorks = (s) => WORKS.filter((w) => (s.works || []).includes(w.id) || (w.exhibitions || []).includes(s.id));
  const mapUrl = (s) => s.address ? "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent((s.place || s.title).replace(/^[^A-Za-z]+/, "") + ", " + s.address) : "";
  const mailto = (subject) => "mailto:" + (SITE.email || "") + "?subject=" + encodeURIComponent(subject);

  /* Small, light copies of the photos ("t-" + file name, as .webp) are used in grids.
     If a small copy is missing, the full photo is loaded instead.
     sizes.js holds their width and height, so each picture's space is kept before it arrives. */
  const thumb = (src) => (/\.jpe?g$/i.test(src || "") ? "t-" + src.replace(/\.jpe?g$/i, ".webp") : src);
  const dims = (src) => { const d = (window.SIZES || {})[src]; return d ? ` width="${d[0]}" height="${d[1]}"` : ""; };
  document.addEventListener("error", (e) => {
    const i = e.target;
    if (i.tagName === "IMG" && i.dataset.full && !i.dataset.fell) { i.dataset.fell = "1"; i.src = i.dataset.full; }
  }, true);
  /* Images fade in when they arrive */
  document.documentElement.classList.add("fx");
  document.addEventListener("load", (e) => { if (e.target.tagName === "IMG") e.target.classList.add("in"); }, true);
  const reveal = () => requestAnimationFrame(() => $$("img").forEach((i) => { if (i.complete && i.naturalWidth) i.classList.add("in"); }));

  /* ---------- Site-wide details (email, social links, year) ---------- */
  $$('[data-site="email"]').forEach((a) => { a.href = "mailto:" + SITE.email; a.textContent = SITE.email; });
  $$('[data-site="instagram"]').forEach((a) => { a.href = SITE.instagram || "#"; });
  $$('[data-site="x"]').forEach((a) => { a.href = SITE.x || "#"; });
  $$('[data-site="year"]').forEach((el) => { el.textContent = new Date().getFullYear(); });

  /* In the header: the time in the capital of the visitor's country (Rome for Italy, Tokyo for Japan...),
     worked out from the device's time zone by places.js; the artist's city if it cannot tell */
  const clocks = $$('[data-site="clock"]');
  const place = window.visitorPlace ? window.visitorPlace(SITE.city, SITE.timeZone) : { city: SITE.city, timeZone: SITE.timeZone };
  if (clocks.length && place.city && place.timeZone) {
    let fmt;
    try { fmt = new Intl.DateTimeFormat("en-GB", { timeZone: place.timeZone, hour: "2-digit", minute: "2-digit", hour12: false }); } catch (err) { fmt = null; }
    const tick = () => clocks.forEach((el) => { el.textContent = place.city + " " + fmt.format(new Date()); });
    if (fmt) { tick(); setInterval(tick, 10000); }
  }

  /* ---------- Navigation ---------- */
  const header = $(".site-header");
  const menuBtn = $(".menu-btn");
  const setMenu = (open) => {
    header.classList.toggle("open", open);
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.textContent = open ? "Close" : "Menu";
  };
  menuBtn?.addEventListener("click", () => setMenu(!header.classList.contains("open")));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && header?.classList.contains("open")) setMenu(false); });
  const page = document.body.dataset.page;
  $$(".nav a").forEach((a) => { if (a.dataset.nav === page) a.setAttribute("aria-current", "page"); });

  /* ---------- Building blocks ---------- */
  const card = (w) => `
    <article class="card">
      <a href="${workUrl(w)}">
        <img src="${esc(thumb(w.image))}" data-full="${esc(w.image)}"${dims(w.image)} alt="${esc(altText(w))}" loading="lazy" decoding="async">
        <div class="cap">
          <span class="t">${esc(titleYear(w))}</span>
          <span class="s meta muted">${esc(w.status && w.status !== "available" ? STATUS[w.status] || "" : (window.COLLECT || {}).price || "Price on request")}</span>
        </div>
      </a>
    </article>`;

  const indexRow = (w) => `
    <a href="${workUrl(w)}">
      <span class="meta">${esc(w.no)}</span>
      <span class="t">${esc(w.title)}</span>
      <span class="yr meta">${esc(w.year)}</span>
      <span class="md muted">${esc(w.medium)}</span>
      <span class="sz meta">${esc(w.size)}</span>
      <span class="meta muted">${esc(w.status && w.status !== "available" ? STATUS[w.status] || "" : (window.COLLECT || {}).price || "Price on request")}</span>
    </a>`;

  const editionCard = (e) => {
    const facts = [e.edition, e.available, e.price].filter(Boolean).join(" · ");
    return `
    <article class="card">
      <img src="${esc(thumb(e.image))}" data-full="${esc(e.image)}"${dims(e.image)} alt="${esc(e.title + " — limited edition print by " + (SITE.artist || "the artist"))}" loading="lazy" decoding="async" data-zoom="${esc(e.image)}" style="cursor:zoom-in">
      <div class="cap"><span class="t">${esc(titleYear(e))}</span><span class="s meta muted">${esc(e.no)}</span></div>
      ${facts ? `<p class="meta muted" style="margin:4px 0 0">${esc(facts)}</p>` : ""}
      <a class="meta" href="${esc(mailto("Edition: " + ref(e)))}">Reserve this edition →</a>
    </article>`;
  };

  /* How a work can be collected */
  const COLLECT = window.COLLECT || {};
  const saleOf = (w) => COLLECT[w.category] || "";
  const printsLeft = (w) => { const e = EDITIONS.find((x) => x.id === w.id); return (e && e.available) || w.prints || ""; };
  const forSale = (w) => !w.status || w.status === "available";
  const collectCard = (w) => {
    const print = w.category === "digital";
    const state = forSale(w) ? [print ? printsLeft(w) : "Available", COLLECT.price || "Price on request"].filter(Boolean).join(" · ") : STATUS[w.status] || "";
    const action = forSale(w)
      ? `<a class="meta buy" href="${esc(mailto((print ? "Signed print: " : "Inquiry: ") + ref(w)))}">${print ? "Reserve a print →" : "Inquire →"}</a>`
      : "";
    return `
    <article class="card collect-card">
      <a href="${workUrl(w)}">
        <img src="${esc(thumb(w.image))}" data-full="${esc(w.image)}"${dims(w.image)} alt="${esc(altText(w))}" loading="lazy" decoding="async">
        <div class="cap"><span class="t">${esc(titleYear(w))}</span></div>
      </a>
      ${!print && w.medium ? `<p class="meta muted sale" style="margin-bottom:0">${esc([w.medium, w.size].filter(Boolean).join(", "))}</p>` : ""}
      <p class="meta muted sale">${esc([saleOf(w), state].filter(Boolean).join(" · "))}</p>
      ${action}
    </article>`;
  };

  const fill = (el, html, emptyText) => { el.innerHTML = html || `<p class="empty">${esc(emptyText)}</p>`; };

  /* ---------- Homepage catalogue: selected works first, then the rest
     (data-count="all" shows every work, a number shows that many) ---------- */
  const selEl = $('[data-render="selected"]');
  if (selEl) {
    const all = [...WORKS.filter((w) => w.selected), ...WORKS.filter((w) => !w.selected)];
    const picks = selEl.dataset.count === "all" ? all : all.slice(0, +selEl.dataset.count || 12);
    fill(selEl, picks.map(card).join(""), "Selected works will appear here.");
  }

  /* Homepage "Collect" band: available paintings first, then editions */
  const bandEl = $('[data-render="editions-band"]');
  if (bandEl) bandEl.innerHTML = [
    ...WORKS.filter((w) => w.category !== "digital" && forSale(w)).map((w) => ({ title: w.title, image: w.image, href: "collect.html#paintings" })),
    ...WORKS.filter((w) => w.category === "digital").sort(() => Math.random() - 0.5).map((w) => ({ title: w.title + " — signed print", image: w.image, href: "collect.html#prints" })),
  ].slice(0, 3).map((x) =>
    `<a href="${x.href}"><img src="${esc(thumb(x.image))}" data-full="${esc(x.image)}"${dims(x.image)} alt="${esc(x.title)}" loading="lazy" decoding="async"></a>`).join("");

  /* ---------- Works page: filters and grid / index views ---------- */
  const worksEl = $('[data-render="works"]');
  if (worksEl) {
    const filters = { "": () => true, paintings: (w) => w.category === "painting", paper: (w) => w.category === "paper", digital: (w) => w.category === "digital" };
    const empty = { "": "Works will appear here.", paintings: "Paintings will appear here.", paper: "Works on paper will appear here soon.", digital: "Digital works will appear here soon." };
    let view = "grid";
    const draw = () => {
      const key = location.hash.replace("#", "");
      const f = filters[key] ? key : "";
      const list = WORKS.filter(filters[f]);
      $$("[data-filter]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.filter === f)));
      $$("[data-view]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.view === view)));
      worksEl.className = view === "grid" ? "grid four" : "index";
      fill(worksEl, list.map(view === "grid" ? card : indexRow).join(""), empty[f]);
      reveal();
    };
    $$("[data-filter]").forEach((b) => b.addEventListener("click", () => {
      history.replaceState(null, "", b.dataset.filter ? "#" + b.dataset.filter : location.pathname + location.search);
      draw();
    }));
    $$("[data-view]").forEach((b) => b.addEventListener("click", () => { view = b.dataset.view; draw(); }));
    window.addEventListener("hashchange", draw);
    draw();
  }

  /* ---------- Collect page: paintings, works on paper, signed prints ---------- */
  $$('[data-render="collect"]').forEach((el) => {
    const cat = el.dataset.cat;
    const list = WORKS.filter((w) => w.category === cat).sort((a, b) => forSale(b) - forSale(a));
    fill(el, list.map(collectCard).join(""), el.dataset.empty || "Coming soon.");
  });
  $$('[data-count]').forEach((el) => {
    const list = WORKS.filter((w) => w.category === el.dataset.count);
    const free = list.filter(forSale).length;
    el.textContent = !list.length ? "Coming soon" : el.dataset.count === "digital" ? list.length + " works" : free + (free === 1 ? " available" : " available");
  });
  $$('[data-cover]').forEach((el) => {
    const list = WORKS.filter((w) => w.category === el.dataset.cover);
    const w = list[Math.floor(Math.random() * list.length)];
    if (w) el.innerHTML = `<img src="${esc(thumb(w.image))}" data-full="${esc(w.image)}" alt="" loading="lazy" decoding="async">`;
  });
  const edEl = $('[data-render="editions"]');
  if (edEl) fill(edEl, EDITIONS.map(editionCard).join(""), "Editions will appear here.");

  /* ---------- Works shown in an exhibition ---------- */
  $$('[data-render="show-works"]').forEach((el) => {
    const s = SHOWS.find((x) => x.id === el.dataset.show) || { id: el.dataset.show };
    const list = showWorks(s);
    fill(el, list.map(card).join(""), "Works from this exhibition will appear here.");
  });


  /* ---------- Exhibitions: list, "On view now", CV ---------- */
  const listEl = $('[data-render="shows"]');
  if (listEl) listEl.innerHTML = SHOWS.map((s) => {
    const inner = `<span class="meta">${esc(s.year)}</span>
      <span><span class="t">${esc(s.title)}</span><br><span class="meta muted">${esc([s.place, s.dates, s.kind].filter(Boolean).join(" \u00b7 "))}</span></span>
      <span class="muted">${esc(s.city)}</span>
      ${s.poster ? `<span class="poster-thumb" data-zoom="${esc(s.poster)}" title="View poster"><img src="${esc(thumb(s.poster))}" data-full="${esc(s.poster)}" alt="${esc("Poster: " + s.title)}" loading="lazy"></span>` : "<span></span>"}`;
    return `<li><a href="${esc(showUrl(s))}">${inner}</a></li>`;
  }).join("");
  $$('[data-render="on-view"]').forEach((viewEl) => {
    const now = SHOWS.filter((s) => s.onView);
    if (!now.length) { viewEl.closest("section")?.remove(); return; }
    viewEl.innerHTML = now.map((s) => {
      const name = s.place || s.title;
      const map = mapUrl(s);
      return `<li><div>
        <span class="meta">Now</span>
        <span><span class="t">${esc(name)}</span><br>
          <span class="meta muted">${esc(s.onView)}</span>
          ${s.about ? `<br><span class="muted about-venue">${esc(s.about)}</span>` : ""}
          ${s.address ? `<br><span class="meta">${esc(s.address)}</span><br><a class="meta" href="${esc(map)}" target="_blank" rel="noopener">Open in Google Maps \u2192</a>` : ""}
          ${s.id ? `<br><a class="meta" href="${esc(showUrl(s))}">The exhibition \u2192</a>` : ""}</span>
        <span class="muted">${esc(s.city)}</span></div></li>`;
    }).join("");
  });
  const cvEl = $('[data-render="cv-shows"]');
  if (cvEl) {
    const groups = [["Solo exhibitions", (s) => /solo/i.test(s.kind)], ["Group exhibitions", (s) => /group/i.test(s.kind)], ["Exhibitions", (s) => !/solo|group/i.test(s.kind || "")]];
    cvEl.innerHTML = groups.map(([name, test]) => {
      const list = SHOWS.filter(test);
      return list.length ? `<dt class="meta muted">${name}</dt>` + list.map((s) =>
        `<dd><span class="meta">${esc(s.year)}</span><span>${esc([s.title, s.place, s.city].filter(Boolean).join(", "))}</span></dd>`).join("") : "";
    }).join("");
  }

  /* ---------- One exhibition: description, photos, works ---------- */
  const showEl = $('[data-render="exhibition"]');
  if (showEl) {
    const id = new URLSearchParams(location.search).get("id") || location.hash.replace("#", "");
    const i = SHOWS.findIndex((s) => s.id === id);
    const s = SHOWS[i];
    if (!s) {
      showEl.innerHTML = `<div class="page-head"><h1>Exhibition not found</h1><p><a href="exhibitions.html">See all exhibitions \u2192</a></p></div>`;
    } else {
      const prev = SHOWS[(i - 1 + SHOWS.length) % SHOWS.length];
      const next = SHOWS[(i + 1) % SHOWS.length];
      const works = showWorks(s);
      const text = [].concat(s.text || []).filter(Boolean);
      const map = mapUrl(s);
      const name = [s.title, s.place].filter(Boolean).join(", ");
      showEl.innerHTML = `
        <article class="show">
          <header>
            <div>
              <p class="meta muted" style="margin:0">${esc(s.kind || "Exhibition")}<br>${esc(s.year)}</p>
              ${s.poster ? `<div data-zoom-group><img class="show-poster" src="${esc(thumb(s.poster))}" data-full="${esc(s.poster)}"${dims(s.poster)} alt="${esc("Poster: " + name)}" data-zoom="${esc(s.poster)}"></div>` : ""}
            </div>
            <div>
              <h1>${esc(s.title)}</h1>
              <p class="meta" style="margin:0">${esc([s.city, s.dates].filter(Boolean).join(" \u00b7 "))}</p>
              ${s.place || s.address ? `<p class="meta muted">${esc([s.place, s.address].filter(Boolean).join(" \u00b7 "))}${map ? ` \u00b7 <a href="${esc(map)}" target="_blank" rel="noopener">Map \u2192</a>` : ""}</p>` : ""}
              ${s.onView ? `<p class="meta on-now"><span class="dot" aria-hidden="true"></span>On view now \u2014 ${esc(s.onView)}</p>` : ""}
              <div class="measure" style="margin-top:28px">
                ${text.map((p) => `<p>${esc(p)}</p>`).join("")}
                ${s.about && !text.length ? `<p class="muted">${esc(s.about)}</p>` : ""}
                ${(s.notes || []).filter(Boolean).map((p) => `<p class="muted">${esc(p)}</p>`).join("")}
              </div>
            </div>
          </header>
          ${(s.photos || []).length ? `<h2>Photos</h2>
          <div class="show-photos" data-zoom-group>${s.photos.map((src) =>
            `<img src="${esc(thumb(src))}" data-full="${esc(src)}"${dims(src)} alt="${esc("Exhibition view, " + name)}" loading="lazy" decoding="async" data-zoom="${esc(src)}">`).join("")}</div>` : ""}
          ${works.length ? `<h2>${s.onView ? "Works on view" : "Works shown"}</h2><div class="grid">${works.map(card).join("")}</div>` : ""}
          <nav class="pager" aria-label="More exhibitions">
            <a href="${esc(showUrl(prev))}">\u2190 ${esc(prev.title)}</a>
            <a href="exhibitions.html">All exhibitions</a>
            <a href="${esc(showUrl(next))}">${esc(next.title)} \u2192</a>
          </nav>
        </article>`;
      document.title = `${s.title} \u2014 ${[s.place, s.city].filter(Boolean).join(", ")} | ${SITE.artist || "Pullis"}`;
      $('meta[name="description"]')?.setAttribute("content", `${s.kind || "Exhibition"} by ${SITE.artist || "Pullis"}: ${name}, ${[s.city, s.dates].filter(Boolean).join(", ")}.${text[0] ? " " + text[0] : ""}`.slice(0, 300));
    }
  }

  /* ---------- Single artwork page ---------- */
  const workEl = $('[data-render="work"]');
  if (workEl) {
    const id = document.body.dataset.work || new URLSearchParams(location.search).get("id") || location.hash.replace("#", "");
    const ready = workEl.dataset.static === id;   // the builder already wrote this work into the page
    const i = WORKS.findIndex((w) => w.id === id);
    const w = WORKS[i];
    if (!w) {
      workEl.innerHTML = `<div class="page-head"><h1>Work not found</h1><p>This work may have moved. <a href="works.html">See all works →</a></p></div>`;
    } else {
      const prev = WORKS[(i - 1 + WORKS.length) % WORKS.length];
      const next = WORKS[(i + 1) % WORKS.length];
      const status = STATUS[w.status] || "";
      const ask = forSale(w) || w.status === "reserved";
      const print = w.category === "digital" && forSale(w);
      const sale = forSale(w) ? [saleOf(w), print ? printsLeft(w) : "Available"].filter(Boolean).join(" · ") : "";
      const price = forSale(w) ? COLLECT.price || "Price on request" : "";
      // the work's characteristics, one labelled line each
      const kind = { painting: "Painting", paper: "Work on paper", digital: "Digital work" }[w.category] || "";
      const specs = [
        ["Technique", w.medium && w.medium !== kind ? w.medium : w.medium || kind],
        ["Size", w.size],
        ["Date", w.date ? new Date(w.date + "T12:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : ""],
        ["Year", w.date ? "" : w.year],
        ["Edition", w.category === "digital" ? (COLLECT.digital || "") : saleOf(w)],
      ].filter((r) => r[1]);
      const imageHTML = `
        <div class="work-image" data-zoom-group>
          <button type="button" data-zoom="${esc(w.image)}" aria-label="Enlarge image"><img src="${esc(w.image)}" alt="${esc(altText(w))}" fetchpriority="high"></button>
        </div>`;
      const restHTML = `
        <div class="work-info">
          <div>
            <p class="meta muted" style="margin:0 0 10px">${esc(w.no)}</p>
            <h1>${esc(w.title)}</h1>
            <dl class="meta specs">${specs.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join("")}<div><dt>Availability</dt><dd>${esc(forSale(w) ? (print ? printsLeft(w) || "Available" : "Available") : status || "On request")}</dd></div>${price ? `<div><dt>Price</dt><dd>${esc(price)}</dd></div>` : ""}</dl>
            <a class="inquire" href="${esc(mailto((print ? "Signed print: " : ask ? "Inquiry: " : "About: ") + ref(w)))}">${print ? "Reserve a signed print →" : ask ? "Inquire about this work →" : "Ask about this work →"}</a>
            ${forSale(w) ? `<p class="meta muted" style="margin:14px 0 0"><a href="collect.html">How to collect →</a></p>` : ""}
            <p class="inquire-note meta muted">${esc(SITE.email)}</p>
          </div>
          <div class="measure">${w.text ? `<p>${esc(w.text)}</p>` : ""}</div>
        </div>
        ${(w.more || []).length ? `<div class="work-more" data-zoom-group>${w.more.map((src) =>
          `<img src="${esc(src)}" alt="${esc(altText(w) + " — further view")}" loading="lazy" data-zoom="${esc(src)}">`).join("")}</div>` : ""}
        <nav class="pager" aria-label="More works">
          <a href="${workUrl(prev)}">← ${esc(prev.title)}</a>
          <a href="works.html">All works</a>
          <a href="${workUrl(next)}">${esc(next.title)} →</a>
        </nav>`;
      /* The text always comes fresh from works.js; a picture already on the page is kept, so nothing flickers */
      const shown = $(".work-image img", workEl);
      if (ready && shown && shown.getAttribute("src") === w.image) {
        [...workEl.children].forEach((c) => { if (!c.classList.contains("work-image")) c.remove(); });
        workEl.insertAdjacentHTML("beforeend", restHTML);
      } else {
        workEl.innerHTML = imageHTML + restHTML;
      }

      /* Browse with the arrow keys, or swipe on the picture */
      const go = (x) => { location.href = workUrl(x); };
      document.addEventListener("keydown", (e) => {
        if (e.altKey || e.metaKey || e.ctrlKey || $("dialog.zoom[open]") || /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || "")) return;
        if (e.key === "ArrowRight") go(next);
        if (e.key === "ArrowLeft") go(prev);
      });
      const pic = $(".work-image", workEl);
      let sx = null, sy = 0;
      pic?.addEventListener("touchstart", (e) => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
      pic?.addEventListener("touchend", (e) => {
        if (sx === null) return;
        const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
        sx = null;
        if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) go(dx < 0 ? next : prev);
      });

      if (!ready) {
      document.title = `${titleYear(w)} — ${w.medium || "Artwork"} | ${SITE.artist || "Pullis"}`;
      const desc = `${titleYear(w)}${w.medium ? ", " + w.medium.toLowerCase() : ""}${w.size ? ", " + w.size : ""}, by ${SITE.artist}. ${status}.`;
      $('meta[name="description"]')?.setAttribute("content", desc);
      const ld = document.createElement("script");
      ld.type = "application/ld+json";
      ld.textContent = JSON.stringify({
        "@context": "https://schema.org", "@type": "VisualArtwork", name: w.title,
        creator: { "@type": "Person", name: SITE.artist }, dateCreated: w.year || undefined,
        artMedium: w.medium || undefined, image: new URL(w.image, location.href).href, url: location.href
      });
      document.head.appendChild(ld);
      }
    }
  }

  /* ---------- Zoom view: click any image marked data-zoom ----------
     Arrows, keyboard and swipe move to the next picture of the same group. */
  const dlg = document.createElement("dialog");
  dlg.className = "zoom";
  dlg.innerHTML = `<button class="close" type="button">Close</button>
    <button class="arrow prev" type="button" aria-label="Previous">‹</button>
    <img alt="">
    <button class="arrow next" type="button" aria-label="Next">›</button>
    <div class="bar meta"><span class="cap"></span><span class="count"></span></div>`;
  document.body.appendChild(dlg);
  const zImg = $("img", dlg), zCap = $(".cap", dlg), zCount = $(".count", dlg);
  let group = [], pos = 0, swiped = false;
  const altOf = (t) => (t.querySelector?.("img") || t).alt || "";
  const show = (n, animate) => {
    pos = (n + group.length) % group.length;
    const t = group[pos];
    const set = () => {
      zImg.src = t.dataset.zoom;
      zImg.alt = altOf(t);
      zCap.textContent = altOf(t).replace(/ by .*$/, "").replace(/ — limited edition print$/, "");
      zCount.textContent = group.length > 1 ? `${pos + 1} / ${group.length}` : "";
      [pos - 1, pos + 1].forEach((k) => { const g = group[(k + group.length) % group.length]; if (g) new Image().src = g.dataset.zoom; });
    };
    if (!animate) return set();
    zImg.classList.add("swap");
    setTimeout(() => { set(); (zImg.decode ? zImg.decode() : Promise.resolve()).catch(() => {}).then(() => zImg.classList.remove("swap")); }, 160);
  };
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-zoom]");
    if (!t || !dlg.showModal) return;
    e.preventDefault();
    group = $$("[data-zoom]", t.closest("[data-zoom-group]") || document);
    dlg.classList.toggle("single", group.length < 2);
    show(group.indexOf(t));
    dlg.showModal();
  });
  dlg.addEventListener("click", (e) => {
    if (swiped) { swiped = false; return; }
    if (e.target.closest(".prev")) return show(pos - 1, true);
    if (e.target.closest(".next")) return show(pos + 1, true);
    dlg.close();
  });
  dlg.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") show(pos + 1, true);
    if (e.key === "ArrowLeft") show(pos - 1, true);
  });
  let zx = null, zy = 0;
  dlg.addEventListener("touchstart", (e) => { swiped = false; zx = e.touches[0].clientX; zy = e.touches[0].clientY; }, { passive: true });
  dlg.addEventListener("touchend", (e) => {
    if (zx === null) return;
    const dx = e.changedTouches[0].clientX - zx, dy = e.changedTouches[0].clientY - zy;
    zx = null;
    if (group.length > 1 && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) { swiped = true; show(pos + (dx < 0 ? 1 : -1), true); }
  });

  /* ---------- Smooth page changes: the artwork glides from the grid to its page ---------- */
  const clearArt = () => $$("img").forEach((i) => { if (i.style.viewTransitionName) i.style.viewTransitionName = ""; });
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a || !workIdOf(a.getAttribute("href")) || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button) return;
    const im = a.querySelector("img");
    if (!im || $(".work-image")) return;
    clearArt();
    im.style.viewTransitionName = "art";
  });
  window.addEventListener("pagereveal", (e) => {
    if (!e.viewTransition || $(".work-image")) return;
    const from = window.navigation?.activation?.from?.url;
    if (!from) return;
    const id = workIdOf(from);
    if (!id) return;
    const a = $$("a[href]").find((x) => workIdOf(x.getAttribute("href")) === id);
    const im = a?.querySelector("img");
    clearArt();
    if (im) { im.style.viewTransitionName = "art"; e.viewTransition.finished.finally(clearArt); }
  });
  window.addEventListener("pageshow", (e) => { if (e.persisted) setTimeout(clearArt, 600); });

  reveal();
}
