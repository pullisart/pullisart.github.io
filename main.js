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
  const STATUS = { available: "Available", reserved: "Reserved", collection: "Private collection", nfs: "Not for sale" };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (v) => String(v ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const titleYear = (w) => w.title + (w.year ? ", " + w.year : "");
  const workUrl = (w) => "work.html?id=" + encodeURIComponent(w.id);
  const altText = (w) => w.alt || [w.title + " by " + (SITE.artist || "the artist"), w.medium].filter(Boolean).join(", ");
  const ref = (x) => x.title + (x.no ? " (" + x.no + ")" : "");
  const mailto = (subject) => "mailto:" + (SITE.email || "") + "?subject=" + encodeURIComponent(subject);

  /* ---------- Site-wide details (email, social links, year) ---------- */
  $$('[data-site="email"]').forEach((a) => { a.href = "mailto:" + SITE.email; a.textContent = SITE.email; });
  $$('[data-site="instagram"]').forEach((a) => { a.href = SITE.instagram || "#"; });
  $$('[data-site="x"]').forEach((a) => { a.href = SITE.x || "#"; });
  $$('[data-site="year"]').forEach((el) => { el.textContent = new Date().getFullYear(); });
  $$('[data-site="shop"]').forEach((a) => { if (SITE.shop) a.href = SITE.shop; else a.closest("[data-optional]")?.remove(); });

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
        <img src="${esc(w.image)}" alt="${esc(altText(w))}" loading="lazy" decoding="async">
        <div class="cap">
          <span class="t">${esc(titleYear(w))}</span>
          ${w.status && w.status !== "available" ? `<span class="s meta muted">${esc(STATUS[w.status] || "")}</span>` : ""}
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
      <span class="meta muted">${esc(STATUS[w.status] || "")}</span>
    </a>`;

  const editionCard = (e) => {
    const facts = [e.edition, e.available, e.price].filter(Boolean).join(" · ");
    return `
    <article class="card">
      <img src="${esc(e.image)}" alt="${esc(e.title + " — limited edition print by " + (SITE.artist || "the artist"))}" loading="lazy" decoding="async" data-zoom="${esc(e.image)}" style="cursor:zoom-in">
      <div class="cap"><span class="t">${esc(titleYear(e))}</span><span class="s meta muted">${esc(e.no)}</span></div>
      ${facts ? `<p class="meta muted" style="margin:4px 0 0">${esc(facts)}</p>` : ""}
      <a class="meta" href="${esc(mailto("Edition: " + ref(e)))}">Reserve this edition →</a>
    </article>`;
  };

  const fill = (el, html, emptyText) => { el.innerHTML = html || `<p class="empty">${esc(emptyText)}</p>`; };

  /* ---------- Homepage ---------- */
  const heroEl = $('[data-render="hero"]');
  if (heroEl) {
    const w = WORKS.find((x) => x.id === SITE.hero) || WORKS.find((x) => x.selected) || WORKS[0];
    if (w) {
      const caption = [titleYear(w), [w.medium, w.size].filter(Boolean).join(", ")].filter(Boolean).join(" — ");
      heroEl.innerHTML = `
        <a href="${workUrl(w)}"><img src="${esc(w.image)}" alt="${esc(altText(w))}" fetchpriority="high"></a>
        <figcaption class="meta muted">${esc(caption)}</figcaption>`;
    }
  }
  const selEl = $('[data-render="selected"]');
  if (selEl) fill(selEl, WORKS.filter((w) => w.selected).slice(0, 9).map(card).join(""), "Selected works will appear here.");

  const bandEl = $('[data-render="editions-band"]');
  if (bandEl) bandEl.innerHTML = EDITIONS.slice(0, 3).map((e) =>
    `<a href="editions.html"><img src="${esc(e.image)}" alt="${esc(e.title + " — limited edition print")}" loading="lazy"></a>`).join("");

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
      worksEl.className = view === "grid" ? "grid" : "index";
      fill(worksEl, list.map(view === "grid" ? card : indexRow).join(""), empty[f]);
    };
    $$("[data-filter]").forEach((b) => b.addEventListener("click", () => {
      history.replaceState(null, "", b.dataset.filter ? "#" + b.dataset.filter : location.pathname + location.search);
      draw();
    }));
    $$("[data-view]").forEach((b) => b.addEventListener("click", () => { view = b.dataset.view; draw(); }));
    window.addEventListener("hashchange", draw);
    draw();
  }

  /* ---------- Editions page ---------- */
  const edEl = $('[data-render="editions"]');
  if (edEl) fill(edEl, EDITIONS.map(editionCard).join(""), "Editions will appear here.");

  /* ---------- Works shown in an exhibition ---------- */
  $$('[data-render="show-works"]').forEach((el) => {
    const list = WORKS.filter((w) => (w.exhibitions || []).includes(el.dataset.show));
    fill(el, list.map(card).join(""), "Works from this exhibition will appear here.");
  });


  /* ---------- Exhibitions: list, "On view now", CV ---------- */
  const listEl = $('[data-render="shows"]');
  if (listEl) listEl.innerHTML = SHOWS.map((s) => {
    const inner = `<span class="meta">${esc(s.year)}</span>
      <span><span class="t">${esc(s.title)}</span><br><span class="meta muted">${esc([s.place, s.dates, s.kind].filter(Boolean).join(" \u00b7 "))}</span></span>
      <span class="muted">${esc(s.city)}</span>
      ${s.poster ? `<span class="poster-thumb" data-zoom="${esc(s.poster)}" title="View poster"><img src="${esc(s.poster)}" alt="${esc("Poster: " + s.title)}" loading="lazy"></span>` : "<span></span>"}`;
    return `<li>${s.link ? `<a href="${esc(s.link)}">${inner}</a>` : `<div>${inner}</div>`}</li>`;
  }).join("");
  $$('[data-render="on-view"]').forEach((viewEl) => {
    const now = SHOWS.filter((s) => s.onView);
    if (!now.length) { viewEl.closest("section")?.remove(); return; }
    viewEl.innerHTML = now.map((s) => {
      const name = s.place || s.title;
      const map = s.address ? "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(name.replace(/^[^A-Za-z]+/, "") + ", " + s.address) : "";
      return `<li><div>
        <span class="meta">Now</span>
        <span><span class="t">${esc(name)}</span><br>
          <span class="meta muted">${esc(s.onView)}</span>
          ${s.about ? `<br><span class="muted about-venue">${esc(s.about)}</span>` : ""}
          ${s.address ? `<br><span class="meta">${esc(s.address)}</span><br><a class="meta" href="${esc(map)}" target="_blank" rel="noopener">Open in Google Maps \u2192</a>` : ""}</span>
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

  /* ---------- Single artwork page ---------- */
  const workEl = $('[data-render="work"]');
  if (workEl) {
    const id = new URLSearchParams(location.search).get("id") || location.hash.replace("#", "");
    const i = WORKS.findIndex((w) => w.id === id);
    const w = WORKS[i];
    if (!w) {
      workEl.innerHTML = `<div class="page-head"><h1>Work not found</h1><p>This work may have moved. <a href="works.html">See all works →</a></p></div>`;
    } else {
      const prev = WORKS[(i - 1 + WORKS.length) % WORKS.length];
      const next = WORKS[(i + 1) % WORKS.length];
      const status = STATUS[w.status] || "";
      const ask = w.status === "available" || w.status === "reserved";
      const lines = [w.year, w.medium, w.size].filter(Boolean).map((v) => `<dd>${esc(v)}</dd>`).join("");
      workEl.innerHTML = `
        <div class="work-image" data-zoom-group>
          <button type="button" data-zoom="${esc(w.image)}" aria-label="Enlarge image"><img src="${esc(w.image)}" alt="${esc(altText(w))}" fetchpriority="high"></button>
        </div>
        <div class="work-info">
          <div>
            <p class="meta muted" style="margin:0 0 10px">${esc(w.no)}</p>
            <h1>${esc(w.title)}</h1>
            <dl class="meta"><dt>Details</dt>${lines}${status ? `<dd class="muted">${esc(status)}</dd>` : ""}</dl>
            <a class="inquire" href="${esc(mailto((ask ? "Inquiry: " : "About: ") + ref(w)))}">${ask ? "Inquire about this work →" : "Ask about this work →"}</a>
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

  /* ---------- Zoom view: click any image marked data-zoom ---------- */
  const dlg = document.createElement("dialog");
  dlg.className = "zoom";
  dlg.innerHTML = `<button class="close" type="button">Close</button><img alt="">`;
  document.body.appendChild(dlg);
  const zImg = $("img", dlg);
  let group = [], pos = 0;
  const show = (n) => { pos = (n + group.length) % group.length; zImg.src = group[pos].dataset.zoom; zImg.alt = group[pos].querySelector("img")?.alt || group[pos].alt || ""; };
  document.addEventListener("click", (e) => {
    const t = e.target.closest("[data-zoom]");
    if (!t || !dlg.showModal) return;
    e.preventDefault();
    group = $$("[data-zoom]", t.closest("[data-zoom-group]") || document);
    show(group.indexOf(t));
    dlg.showModal();
  });
  dlg.addEventListener("click", () => dlg.close());
  dlg.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") show(pos + 1);
    if (e.key === "ArrowLeft") show(pos - 1);
  });
}
