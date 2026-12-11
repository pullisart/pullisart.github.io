/* =========================================================
   PULLISART — Studio page only: the desktop
   Folders and documents are built from works.js (WORKS, EDITIONS,
   EXHIBITIONS), so new works and shows appear here by themselves.
   Windows open, move (drag the title bar), resize (bottom-right corner)
   and close (the round button, or Esc).
   ========================================================= */
(function () {
  "use strict";

  const desk = document.querySelector("[data-desk]");
  if (!desk) return;
  const WORKS = (window.WORKS || []).filter((w) => w && w.id && w.image);
  const EDITIONS = window.EDITIONS || [];
  const SHOWS = window.EXHIBITIONS || [];
  const SITE = window.SITE || {};
  const header = document.querySelector(".site-header");

  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const thumb = (src) => (/\.jpe?g$/i.test(src || "") ? "t-" + src : src);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const small = () => window.matchMedia("(max-width: 700px)").matches;
  const mail = (subject) => "mailto:" + (SITE.email || "") + "?subject=" + encodeURIComponent(subject);
  const img = (src, alt, extra = "") => `<img src="${esc(thumb(src))}" data-full="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async" ${extra}>`;

  const setHeader = () => document.documentElement.style.setProperty("--header-h", (header ? header.offsetHeight : 64) + "px");
  setHeader();
  window.addEventListener("resize", setHeader);

  /* ---------- Icons ---------- */
  const FOLDER = `<svg viewBox="0 0 64 56" aria-hidden="true"><path d="M2 8a4 4 0 0 1 4-4h16l5 5h31a4 4 0 0 1 4 4v3H2z" fill="var(--folder-back, #9e9a92)"/><rect x="2" y="13" width="60" height="41" rx="4" fill="var(--folder-front, #c9c5bc)"/></svg>`;
  const DOC = `<svg viewBox="0 0 64 56" aria-hidden="true"><path d="M16 1h22l12 12v41a1 1 0 0 1-1 1H16a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1z" fill="var(--doc, #ebe8e1)" stroke="var(--doc-line, #c9c5bc)"/><path d="M38 1v11a1 1 0 0 0 1 1h11" fill="var(--doc-line, #c9c5bc)"/><path d="M21 24h22M21 30h22M21 36h22M21 42h14" stroke="var(--doc-line, #8b8d94)" stroke-width="2"/></svg>`;
  const byCat = (c) => WORKS.filter((w) => w.category === c);
  /* The little picture on each folder is picked at random from what the folder holds */
  const any = (list) => list[Math.floor(Math.random() * list.length)];
  const posters = SHOWS.filter((s) => s.poster).map((s) => s.poster);
  const POOLS = {
    paintings: byCat("painting").map((w) => w.image),
    paper: byCat("paper").map((w) => w.image),
    digital: byCat("digital").map((w) => w.image),
    editions: EDITIONS.map((e) => e.image).filter(Boolean),
    exhibitions: posters,
  };
  const pickPeek = (id) => any(POOLS[id] || []);

  const ICONS = [
    { id: "paintings", label: "Paintings", kind: "folder", peek: pickPeek("paintings"), open: () => folder("paintings", "Paintings", byCat("painting")) },
    { id: "paper", label: "Works on paper", kind: "folder", peek: pickPeek("paper"), open: () => folder("paper", "Works on paper", byCat("paper")) },
    { id: "digital", label: "Digital works", kind: "folder", peek: pickPeek("digital"), open: () => folder("digital", "Digital works", byCat("digital")) },
    { id: "editions", label: "Editions", kind: "folder", peek: pickPeek("editions"), open: () => editionsFolder() },
    { id: "exhibitions", label: "Exhibitions", kind: "folder", peek: pickPeek("exhibitions"), open: () => showsFolder() },
    { id: "about", label: "About me.txt", kind: "doc", open: () => aboutDoc() },
    { id: "collect", label: "How to collect.txt", kind: "doc", open: () => collectDoc() },
    { id: "contact", label: "Contact.txt", kind: "doc", open: () => contactDoc() },
  ];

  const iconsEl = desk.querySelector("[data-render='desk-icons']");
  iconsEl.innerHTML = ICONS.map((ic) => `<li><button type="button" class="icon" data-icon="${ic.id}">
      <span class="icon-art">${ic.kind === "doc" ? DOC : FOLDER}${ic.peek ? `<img class="icon-peek" src="${esc(thumb(ic.peek))}" alt="" loading="lazy">` : ""}${ic.kind === "folder" && ic.peek ? `<svg viewBox="0 0 64 56" aria-hidden="true" class="icon-front"><rect x="2" y="21" width="60" height="33" rx="4" fill="#c9c5bc"/></svg>` : ""}</span>
      <span class="icon-label">${esc(ic.label)}</span></button></li>`).join("");
  /* ...and keeps changing, now and then, among the same group */
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    iconsEl.querySelectorAll("[data-icon]").forEach((btn) => {
      const pool = POOLS[btn.dataset.icon] || [];
      const im = btn.querySelector(".icon-peek");
      if (!im || pool.length < 2) return;
      let current = pool.find((src) => im.src.endsWith(thumb(src)));
      const change = () => {
        let next = any(pool);
        if (next === current) next = pool[(pool.indexOf(next) + 1) % pool.length];
        const pre = new Image();
        pre.onload = () => {
          im.classList.add("swap");
          setTimeout(() => { im.src = pre.src; current = next; im.classList.remove("swap"); }, 350);
        };
        pre.src = thumb(next);
        setTimeout(change, 3200 + Math.random() * 4200);
      };
      setTimeout(change, 2000 + Math.random() * 4000);
    });
  }

  iconsEl.addEventListener("click", (e) => {
    const b = e.target.closest("[data-icon]");
    if (!b) return;
    const ic = ICONS.find((x) => x.id === b.dataset.icon);
    if (ic) ic.open();
  });

  /* ---------- Windows ---------- */
  const layer = desk.querySelector("[data-windows]");
  const open = new Map();   // key -> window element
  let top = 10, count = 0;

  const focusWin = (win) => {
    win.style.zIndex = ++top;
    layer.querySelectorAll(".win").forEach((x) => x.classList.toggle("back", x !== win));
  };
  const markIcons = () => desk.querySelectorAll("[data-icon]").forEach((b) => b.classList.toggle("open", open.has(b.dataset.icon)));

  const closeWin = (win) => {
    if (!win || win.classList.contains("closing")) return;
    open.delete(win.dataset.key);
    markIcons();
    win.classList.add("closing");
    setTimeout(() => win.remove(), 160);
    const rest = [...layer.querySelectorAll(".win:not(.closing)")].sort((a, b) => b.style.zIndex - a.style.zIndex);
    if (rest[0]) focusWin(rest[0]);
  };

  const makeWin = (key, title, html, opts = {}) => {
    if (open.has(key)) { focusWin(open.get(key)); return open.get(key); }
    const W = desk.clientWidth, H = desk.clientHeight;
    const w = Math.min(opts.w || 560, W - 32), h = Math.min(opts.h || 440, H - 60);
    const step = (count++ % 7) * 26;
    // windows open in the free space to the right of the icons
    const left = small() ? 8 : iconsEl.getBoundingClientRect().right - desk.getBoundingClientRect().left + 24;
    const x = clamp(left + (W - left - w) / 2 - 50 + step + (opts.dx || 0), Math.min(left, W - w - 8), W - w - 8);
    const y = clamp((H - h) / 2 - 30 + step + (opts.dy || 0), 8, H - h - 44);
    const win = document.createElement("section");
    win.className = "win";
    win.dataset.key = key;
    win.setAttribute("aria-label", title);
    win.style.cssText = `left:${x}px; top:${y}px; width:${w}px; height:${h}px;`;
    win.innerHTML = `<div class="win-bar"><button type="button" class="win-close" aria-label="Close ${esc(title)}"></button><span class="win-title">${esc(title)}</span>${opts.info ? `<span class="win-info meta">${esc(opts.info)}</span>` : ""}</div><div class="win-body">${html}</div>`;
    layer.appendChild(win);
    open.set(key, win);
    markIcons();
    focusWin(win);
    win.addEventListener("pointerdown", () => focusWin(win));
    win.querySelector(".win-close").addEventListener("click", () => closeWin(win));
    drag(win);
    return win;
  };

  /* move a window by its title bar */
  const drag = (win) => {
    const bar = win.querySelector(".win-bar");
    let d = null;
    bar.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 || e.target.closest("button") || small()) return;
      d = { id: e.pointerId, ox: e.clientX - win.offsetLeft, oy: e.clientY - win.offsetTop };
      bar.setPointerCapture(e.pointerId);
    });
    bar.addEventListener("pointermove", (e) => {
      if (!d || e.pointerId !== d.id) return;
      const W = desk.clientWidth, H = desk.clientHeight;
      win.style.left = clamp(e.clientX - d.ox, -win.offsetWidth + 80, W - 80) + "px";
      win.style.top = clamp(e.clientY - d.oy, 0, H - 38) + "px";
    });
    const end = (e) => { if (d && e.pointerId === d.id) d = null; };
    bar.addEventListener("pointerup", end);
    bar.addEventListener("pointercancel", end);
  };

  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || document.querySelector("dialog.zoom[open]")) return;
    const wins = [...layer.querySelectorAll(".win:not(.closing)")].sort((a, b) => b.style.zIndex - a.style.zIndex);
    if (wins[0]) closeWin(wins[0]);
  });

  /* ---------- Folder windows ---------- */
  const fileList = (items) => items.length
    ? `<ul class="files">${items.map((x) => `<li><button type="button" class="file" data-open="${esc(x.key)}"><span class="file-thumb">${img(x.image, x.title)}</span><span class="file-name">${esc(x.title)}</span></button></li>`).join("")}</ul>`
    : "";

  const wireFiles = (win, items) => win.addEventListener("click", (e) => {
    const b = e.target.closest("[data-open]");
    if (!b) return;
    const x = items.find((i) => i.key === b.dataset.open);
    if (x) x.open();
  });

  const folder = (key, title, list) => {
    const items = list.map((w) => ({ key: w.id, title: w.title || "Untitled", image: w.image, open: () => viewWork(w) }));
    const body = items.length ? fileList(items) : `<p class="empty-folder">Works on paper are on their way.<br>This folder fills up soon.</p>`;
    const win = makeWin(key, title, body, { w: 680, h: 480, info: items.length + (items.length === 1 ? " item" : " items") });
    wireFiles(win, items);
  };

  const editionsFolder = () => {
    const items = EDITIONS.map((e) => ({ key: "ed-" + e.id, title: e.title, image: e.image, open: () => viewEdition(e) }));
    const win = makeWin("editions", "Editions", `<p class="meta muted">Limited prints, in editions of two.</p>` + fileList(items), { w: 640, h: 440, info: items.length + " items" });
    wireFiles(win, items);
  };

  const showsFolder = () => {
    const rows = SHOWS.map((s, i) => `<li><button type="button" data-show="${i}"><span class="meta">${esc(s.year)}</span><span><span>${esc(s.title)}</span><br><span class="meta muted">${esc([s.place, s.city, s.dates].filter(Boolean).join(" · "))}</span></span></button></li>`).join("");
    const win = makeWin("exhibitions", "Exhibitions", `<ul class="rows">${rows}</ul><p style="margin-top:1.4em"><a href="exhibitions.html">All exhibitions page →</a></p>`, { w: 600, h: 460, info: SHOWS.length + " shows" });
    win.addEventListener("click", (e) => {
      const b = e.target.closest("[data-show]");
      if (b) viewShow(SHOWS[+b.dataset.show]);
    });
  };

  /* ---------- One work, one edition, one show ---------- */
  const viewWork = (w) => {
    const facts = [w.medium, w.year, w.size].filter(Boolean).join(" · ");
    const status = { available: "Available", reserved: "Reserved", collection: "Private collection", nfs: "Not for sale" }[w.status] || "";
    makeWin("w-" + w.id, (w.image || "").replace(/\.[a-z]+$/i, "") + ".jpg", `<div class="viewer">
        <div class="viewer-img"><img src="${esc(w.image)}" alt="${esc((w.title || "Untitled") + " by " + (SITE.artist || "Pullis"))}" data-zoom="${esc(w.image)}" decoding="async"></div>
        <div class="viewer-cap"><div><span class="t">${esc(w.title || "Untitled")}</span><br><span class="meta muted">${esc([facts, status].filter(Boolean).join(" · "))}</span></div>
          <div class="links meta"><a href="work.html?id=${encodeURIComponent(w.id)}">Open page →</a><a href="${esc(mail("Inquiry: " + (w.title || "Untitled")))}">Inquire</a></div></div>
      </div>`, { w: 520, h: 560, dx: 120, dy: 20 });
  };

  const viewEdition = (e) => {
    makeWin("e-" + e.id, e.title + " — edition", `<div class="viewer">
        <div class="viewer-img"><img src="${esc(e.image)}" alt="${esc(e.title + " — limited edition print by " + (SITE.artist || "Pullis"))}" data-zoom="${esc(e.image)}" decoding="async"></div>
        <div class="viewer-cap"><div><span class="t">${esc(e.title)}</span><br><span class="meta muted">${esc([e.edition, e.available].filter(Boolean).join(" · "))}</span></div>
          <div class="links meta"><a href="collect.html#editions">Collect →</a><a href="${esc(mail("Edition: " + e.title + (e.no ? " (" + e.no + ")" : "")))}">Reserve</a></div></div>
      </div>`, { w: 480, h: 540, dx: 120, dy: 20 });
  };

  const viewShow = (s) => {
    makeWin("s-" + (s.title || ""), s.title, `<div class="doc">
        <p class="meta muted">${esc([s.kind, s.year].filter(Boolean).join(" · "))}</p>
        <p><strong style="font-weight:500">${esc(s.title)}</strong><br>${esc([s.place, s.city].filter(Boolean).join(", "))}<br>${esc(s.dates || "")}</p>
        ${s.onView ? `<p>${esc(s.onView)}.</p>` : ""}
        ${s.about ? `<p class="muted">${esc(s.about)}</p>` : ""}
        ${s.address ? `<p class="meta">${esc(s.address)}</p>` : ""}
        ${s.poster ? `<p><img src="${esc(thumb(s.poster))}" data-full="${esc(s.poster)}" data-zoom="${esc(s.poster)}" alt="${esc("Poster: " + s.title)}" style="max-width:220px;cursor:zoom-in;box-shadow:0 0 0 1px var(--frame)"></p>` : ""}
      </div>`, { w: 460, h: 520, dx: 140, dy: 30 });
  };

  /* ---------- Text documents ---------- */
  const aboutDoc = () => makeWin("about", "About me.txt", `<div class="doc">
      <p>Hello.</p>
      <p>I am Pullis, an abstract artist working in acrylic on canvas, drawing on paper and digital media.</p>
      <p>My work starts from small things: a detail noticed on the street, a shape at the edge of a room, a passing feeling. I rarely know what a work means when I begin. The meaning arrives while I paint.</p>
      <p>I came back to art by asking what had made me happy as a child. The answer was simple: to invent, to draw, to make without rules.</p>
      <p><a href="about.html">Read more</a><span class="caret" aria-hidden="true"></span></p>
    </div>`, { w: 460, h: 440, dx: -120, dy: -20 });

  const collectDoc = () => makeWin("collect", "How to collect.txt", `<div class="doc">
      <p>Paintings and limited prints can be bought directly from me.</p>
      <ol>
        <li>Choose a painting or a print.</li>
        <li>Write to me with its title: you will receive the price, more photographs and its availability.</li>
        <li>We arrange payment and shipping by email.</li>
        <li>In Taipei you can see works in person at Ohashicho and Infinito Cucina.</li>
      </ol>
      <p><a href="collect.html">Open the Collect page</a> · <a href="${esc(mail("Collecting a work by Pullis"))}">Write to me</a><span class="caret" aria-hidden="true"></span></p>
    </div>`, { w: 460, h: 420, dx: -60, dy: 10 });

  const contactDoc = () => makeWin("contact", "Contact.txt", `<div class="doc">
      <p>Thanks for stopping by the studio.</p>
      <p>Write to me: <a href="mailto:${esc(SITE.email || "")}">${esc(SITE.email || "")}</a></p>
      <p>${SITE.instagram ? `<a href="${esc(SITE.instagram)}" target="_blank" rel="noopener">Instagram</a>` : ""}${SITE.x ? ` · <a href="${esc(SITE.x)}" target="_blank" rel="noopener">X</a>` : ""}</p>
      <p>Studio visits in Taipei by appointment.</p>
      <p>Pullis<span class="caret" aria-hidden="true"></span></p>
    </div>`, { w: 420, h: 340, dx: 60, dy: -40 });

  /* ---------- The line at the bottom: date and time in the studio ---------- */
  const dateEl = desk.querySelector("[data-desk-date]");
  if (dateEl) {
    let fmt;
    try { fmt = new Intl.DateTimeFormat("en-GB", { timeZone: SITE.timeZone || "Asia/Taipei", weekday: "long", day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit", hour12: false }); } catch (e) { fmt = null; }
    const tick = () => { dateEl.textContent = fmt ? fmt.format(new Date()).replace(" at ", ", ") : ""; };
    tick();
    setInterval(tick, 15000);
  }

  /* Open a window straight away from the address, e.g. studio.html#digital */
  const start = ICONS.find((i) => "#" + i.id === location.hash);
  if (start) start.open();
})();
