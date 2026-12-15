/* =========================================================
   PULLISART — Studio: a personal desktop
   Black desk, the stickman as wallpaper, icons you can drag anywhere,
   windows that open, move, resize and close, a browser that searches the
   whole site, and a trash bin that never deletes anything.
   Content comes from works.js, so new works appear here by themselves.
   ========================================================= */
(function () {
  "use strict";

  /* ---------- The desktop icons ----------
     They start neatly in a grid, in this order (the Trash sits in the bottom-right corner).
     Visitors can then drag them anywhere, like on a real desktop; "Tidy up" puts them back.
     art:  leave "" to use the drawn icon, or put the file name of your own
           artwork (for example "icon-paintings.png", uploaded next to this file). */
  const DESKTOP = [
    { id: "portfolio",   label: "Portfolio",          art: "" },
    { id: "paintings",   label: "Paintings",          art: "" },
    { id: "paper",       label: "Works on paper",     art: "" },
    { id: "prints",      label: "Prints",             art: "" },
    { id: "exhibitions", label: "Exhibitions",        art: "" },
    { id: "archive",     label: "Archive",            art: "" },
    { id: "about",       label: "About me.txt",       art: "" },
    { id: "cv",          label: "CV.pdf",             art: "" },
    { id: "journal",     label: "Journal.txt",        art: "" },
    { id: "collect",     label: "How to collect.txt", art: "" },
    { id: "contact",     label: "Contact.txt",        art: "" },
    { id: "browser",     label: "Browser",            art: "" },
    { id: "trash",       label: "Trash",              art: "" },
  ];

  /* What the trash says when someone drops an icon in it */
  const TRASH_LINES = ["Nice try.", "Art never disappears.", "Nothing can be deleted here."];

  /* Double-click the empty desk: the stickman moves and says one of these (from the artist's statement) */
  const WORDS = [
    "The meaning arrives while I paint.",
    "To invent, to draw, to make without rules.",
    "I don't think art should be defined.",
    "Everyone can make it their own.",
  ];

  const desk = document.querySelector("[data-desk]");
  if (!desk) return;
  const WORKS = (window.WORKS || []).filter((w) => w && w.id && w.image);
  const EDITIONS = (window.EDITIONS || []).filter((e) => e && e.image);
  const SHOWS = window.EXHIBITIONS || [];
  const SITE = window.SITE || {};

  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const thumb = (src) => (/\.jpe?g$/i.test(src || "") ? "t-" + src.replace(/\.jpe?g$/i, ".webp") : src);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const rand = (a, b) => a + Math.random() * (b - a);
  const any = (list) => list[Math.floor(Math.random() * list.length)];
  const shuffled = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const narrow = () => window.matchMedia("(max-width: 700px)").matches;
  const touchy = window.matchMedia("(hover: none)").matches;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mail = (subject) => "mailto:" + (SITE.email || "") + "?subject=" + encodeURIComponent(subject);
  const ART = SITE.artist || "Pullis";
  const byCat = (c) => WORKS.filter((w) => w.category === c);
  const img = (src, alt, cls = "") => `<img src="${esc(thumb(src))}" data-full="${esc(src)}" alt="${esc(alt)}" ${cls ? `class="${cls}"` : ""} loading="lazy" decoding="async">`;
  document.addEventListener("error", (e) => {
    const i = e.target;
    if (i.tagName === "IMG" && i.dataset.full && !i.dataset.fell) { i.dataset.fell = "1"; i.src = i.dataset.full; }
  }, true);

  /* ---------- Top bar: hint and clock ---------- */
  const hint = document.querySelector("[data-hint]");
  if (hint) hint.textContent = touchy ? "Tap an icon to open it · drag icons anywhere" : "Double-click an icon to open it · drag icons anywhere";
  const clock = document.querySelector("[data-clock]");
  if (clock) {
    // the time in the capital of the visitor's country (see places.js)
    const place = window.visitorPlace ? window.visitorPlace(SITE.city || "Taipei", SITE.timeZone || "Asia/Taipei") : { city: SITE.city || "Taipei", timeZone: SITE.timeZone || "Asia/Taipei" };
    let fmt;
    try { fmt = new Intl.DateTimeFormat("en-GB", { timeZone: place.timeZone, weekday: "short", day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", hour12: false }); } catch (e) { fmt = null; }
    const tick = () => { if (fmt) clock.textContent = fmt.format(new Date()).replace(",", "") + " · " + place.city; };
    tick(); setInterval(tick, 15000);
  }

  /* ---------- Icons: folders and documents, like a classic desktop ---------- */
  const FOLDER = '<svg class="fd" viewBox="0 0 64 56" aria-hidden="true"><path d="M2 8a4 4 0 0 1 4-4h16l5 5h31a4 4 0 0 1 4 4v3H2z" fill="#9e9a92"/><rect x="2" y="13" width="60" height="41" rx="4" fill="#c9c5bc"/></svg>';
  const FRONT = '<svg class="fd" viewBox="0 0 64 56" aria-hidden="true"><rect x="2" y="21" width="60" height="33" rx="4" fill="#c9c5bc"/><rect x="2" y="21" width="60" height="1.2" fill="#d9d5cd"/></svg>';
  const doc = (extra = "") => `<svg class="fd" viewBox="0 0 64 56" aria-hidden="true"><path d="M16 1h22l12 12v41a1 1 0 0 1-1 1H16a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1z" fill="#ebe8e1"/><path d="M38 1v11a1 1 0 0 0 1 1h11" fill="#c9c5bc"/>${extra || '<path d="M21 24h22M21 30h22M21 36h22M21 42h14" stroke="#8b8d94" stroke-width="2"/>'}</svg>`;
  const ICON = {
    cv: doc('<path d="M21 20h22M21 26h22M21 32h14" stroke="#8b8d94" stroke-width="2"/><rect x="21" y="40" width="22" height="10" rx="1.5" fill="#c8453a"/><text x="32" y="47.6" text-anchor="middle" font-family="Helvetica, Arial, sans-serif" font-size="7" font-weight="700" fill="#fff">PDF</text>'),
    journal: doc('<path d="M21 22h22M21 28h22M21 34h22M21 40h16" stroke="#8b8d94" stroke-width="2"/><path d="M33 47c3-4 5 2 8-1s3 1 4 0" stroke="#3d5bd9" stroke-width="1.6" fill="none" stroke-linecap="round"/>'),
    about: doc('<path d="M21 22h22M21 28h22M21 34h16" stroke="#8b8d94" stroke-width="2"/><image href="pullis-symbol.svg" x="31" y="36" width="13" height="16"/>'),
    collect: doc('<path d="M21 22h22M21 28h22M21 34h22" stroke="#8b8d94" stroke-width="2"/><circle cx="25" cy="44" r="3" fill="#8b8d94"/><path d="M31 44h12" stroke="#8b8d94" stroke-width="2"/>'),
    contact: doc('<rect x="21" y="22" width="22" height="15" rx="1.5" fill="none" stroke="#8b8d94" stroke-width="2"/><path d="M21.5 23l10.5 8 10.5-8" fill="none" stroke="#8b8d94" stroke-width="2"/><path d="M21 44h22" stroke="#8b8d94" stroke-width="2"/>'),
    browser: '<svg class="fd" viewBox="0 0 64 56" aria-hidden="true"><defs><linearGradient id="bg-b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a3f4a"/><stop offset="1" stop-color="#15171c"/></linearGradient></defs><circle cx="32" cy="28" r="26" fill="#ebe8e1"/><circle cx="32" cy="28" r="23" fill="url(#bg-b)"/><g stroke="#ebe8e1" stroke-width="1" opacity=".75">' +
      Array.from({ length: 24 }, (_, i) => { const a = (i / 24) * Math.PI * 2, r1 = i % 6 ? 20 : 18; return `<line x1="${(32 + Math.cos(a) * r1).toFixed(1)}" y1="${(28 + Math.sin(a) * r1).toFixed(1)}" x2="${(32 + Math.cos(a) * 22).toFixed(1)}" y2="${(28 + Math.sin(a) * 22).toFixed(1)}"/>`; }).join("") +
      '</g><path d="M32 28 44 14 35 31z" fill="#e8634a"/><path d="M32 28 20 42 29 25z" fill="#ebe8e1"/><circle cx="32" cy="28" r="1.8" fill="#15171c"/></svg>',
    trash: '<svg class="fd" viewBox="0 0 64 56" aria-hidden="true"><defs><linearGradient id="bg-t" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#9a978f"/><stop offset=".5" stop-color="#d8d4cb"/><stop offset="1" stop-color="#9a978f"/></linearGradient></defs><path d="M16 12h32l-3 42H19z" fill="url(#bg-t)" opacity=".92"/><rect x="13" y="7" width="38" height="6" rx="2" fill="#c9c5bc"/><rect x="27" y="3" width="10" height="5" rx="1.5" fill="#9e9a92"/><path d="M24 18l1.5 31M32 18v31M40 18l-1.5 31" stroke="#7d7a73" stroke-width="1.6" stroke-linecap="round"/></svg>',
  };
  const paintings = byCat("painting"), digital = byCat("digital"), paper = byCat("paper");
  const selected = WORKS.filter((w) => w.selected);
  const posters = SHOWS.filter((s) => s.poster).map((s) => s.poster);

  /* The little picture in each folder comes from what the folder holds, at random */
  const POOLS = {
    portfolio: (selected.length ? selected : WORKS).map((w) => w.image),
    paintings: paintings.map((w) => w.image),
    paper: paper.map((w) => w.image),
    prints: digital.map((w) => w.image),
    archive: WORKS.map((w) => w.image),
    exhibitions: posters,
  };
  const artFor = (ic) => {
    if (ic.art) return `<img class="own" src="${esc(ic.art)}" alt="">`;
    if (POOLS[ic.id]) {
      const pool = POOLS[ic.id];
      return FOLDER + (pool.length ? `<img class="peek" src="${esc(thumb(any(pool)))}" alt="">` : "") + FRONT;
    }
    return ICON[ic.id] || doc();
  };

  /* ---------- Place the icons ---------- */
  const layer = document.createElement("div");
  layer.dataset.icons = "";
  desk.appendChild(layer);
  const winLayer = document.createElement("div");
  desk.appendChild(winLayer);

  const KEY = "pullis.studio.icons.v2." + (narrow() ? "narrow" : "wide");
  let saved = {};
  try { saved = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { saved = {}; }
  const savePositions = () => {
    const out = {};
    icons.forEach((ic) => { if (ic.moved) out[ic.id] = [ic.fx, ic.fy]; });
    try { localStorage.setItem(KEY, JSON.stringify(out)); } catch (e) { /* private mode */ }
  };

  /* The grid: on a computer, columns from the top left; on a phone, rows of four.
     Returns the centre of grid cell number i as a share of the desk. */
  const gridSpot = (i) => {
    const W = desk.clientWidth, H = desk.clientHeight;
    if (narrow()) {
      const cols = 4, cw = W / cols, ch = 118;
      return [((i % cols) + 0.5) * cw / W, (16 + Math.floor(i / cols) * ch + ch / 2) / H];
    }
    const cw = 112, ch = 116, top = 18, left = 18;
    const perCol = Math.max(1, Math.floor((H - top * 2) / ch));
    return [(left + Math.floor(i / perCol) * cw + cw / 2) / W, (top + (i % perCol) * ch + ch / 2) / H];
  };
  const cornerSpot = () => {
    const W = desk.clientWidth, H = desk.clientHeight;
    return narrow() ? [(W - W / 8) / W, (H - 70) / H] : [(W - 18 - 56) / W, (H - 18 - 58) / H];
  };

  const icons = DESKTOP.map((d) => {
    const el = document.createElement("button");
    el.type = "button";
    el.className = "ico";
    el.dataset.id = d.id;
    el.setAttribute("aria-label", d.label);
    el.innerHTML = `<span class="ico-art">${artFor(d)}</span><span class="ico-label">${esc(d.label)}</span>`;
    layer.appendChild(el);
    const mine = saved[d.id];
    return { ...d, el, fx: mine ? mine[0] : 0, fy: mine ? mine[1] : 0, moved: !!mine };
  });
  const trash = icons.find((i) => i.id === "trash");

  // icons nobody has moved stay in the grid, also when the window changes size
  const toGrid = () => {
    let n = 0;
    icons.forEach((ic) => {
      if (ic.moved) return;
      [ic.fx, ic.fy] = ic === trash ? cornerSpot() : gridSpot(n++);
    });
  };

  /* A new little picture in every folder each time the studio opens,
     also when coming back with the browser's Back button */
  const reshuffle = () => icons.forEach((ic) => {
    const pool = POOLS[ic.id] || [];
    const im = ic.el.querySelector(".peek");
    if (im && pool.length > 1) im.src = thumb(any(pool));
  });
  window.addEventListener("pageshow", (e) => { if (e.persisted) reshuffle(); });

  const place = (ic) => {
    const W = desk.clientWidth, H = desk.clientHeight;
    const w = ic.el.offsetWidth || 96, h = ic.el.offsetHeight || 96;
    const x = clamp(ic.fx * W - w / 2, 4, W - w - 4), y = clamp(ic.fy * H - h / 2, 4, H - h - 4);
    ic.el.style.left = x + "px";
    ic.el.style.top = y + "px";
  };
  const placeAll = () => { toGrid(); icons.forEach(place); };
  placeAll();
  window.addEventListener("resize", placeAll);

  /* "Tidy up" in the top bar puts every icon back in the grid */
  const tidy = document.querySelector("[data-tidy]");
  if (tidy) tidy.addEventListener("click", () => {
    icons.forEach((ic) => { ic.moved = false; ic.el.classList.add("returning"); });
    placeAll();
    savePositions();
    setTimeout(() => icons.forEach((ic) => ic.el.classList.remove("returning")), 600);
  });

  /* ---------- Selecting, dragging, opening ---------- */
  const select = (list) => icons.forEach((ic) => ic.el.classList.toggle("sel", list.includes(ic)));
  const overTrash = (ic) => {
    if (ic === trash) return false;
    const a = ic.el.getBoundingClientRect(), t = trash.el.getBoundingClientRect();
    const cx = a.left + a.width / 2, cy = a.top + a.height / 2;
    return cx > t.left - 10 && cx < t.right + 10 && cy > t.top - 10 && cy < t.bottom + 10;
  };

  icons.forEach((ic) => {
    const el = ic.el;
    let d = null;
    el.addEventListener("pointerdown", (e) => {
      if (e.button !== 0) return;
      e.stopPropagation();
      if (!el.classList.contains("sel")) select([ic]);
      d = { id: e.pointerId, sx: e.clientX, sy: e.clientY, ox: el.offsetLeft, oy: el.offsetTop, moved: false, type: e.pointerType };
      el.setPointerCapture(e.pointerId);
    });
    el.addEventListener("pointermove", (e) => {
      if (!d || e.pointerId !== d.id) return;
      const dx = e.clientX - d.sx, dy = e.clientY - d.sy;
      if (!d.moved && Math.hypot(dx, dy) < (d.type === "touch" ? 9 : 4)) return;
      if (!d.moved) { d.moved = true; el.classList.add("dragging"); }
      const W = desk.clientWidth, H = desk.clientHeight;
      el.style.left = clamp(d.ox + dx, -20, W - el.offsetWidth + 20) + "px";
      el.style.top = clamp(d.oy + dy, -10, H - el.offsetHeight + 10) + "px";
      trash.el.classList.toggle("hot", overTrash(ic));
    });
    const end = (e) => {
      if (!d || e.pointerId !== d.id) return;
      const wasDrag = d.moved, type = d.type;
      d = null;
      el.classList.remove("dragging");
      trash.el.classList.remove("hot");
      if (wasDrag) {
        if (e.type === "pointerup" && overTrash(ic)) { intoTrash(ic); return; }
        const W = desk.clientWidth, H = desk.clientHeight;
        ic.moved = true;
        ic.fx = (el.offsetLeft + el.offsetWidth / 2) / W;
        ic.fy = (el.offsetTop + el.offsetHeight / 2) / H;
        savePositions();
      }
      ic.dragged = wasDrag;
    };
    el.addEventListener("pointerup", end);
    el.addEventListener("pointercancel", end);
    el.addEventListener("dblclick", () => openIcon(ic));
    // phones and tablets: one tap opens (on "click", so the tap cannot fall through into the new window)
    el.addEventListener("click", (e) => {
      if (ic.dragged) { ic.dragged = false; return; }
      if (e.detail !== 0 && (e.pointerType === "touch" || e.pointerType === "pen" || touchy)) openIcon(ic);
    });
    el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openIcon(ic); } });
    el.addEventListener("focus", () => select([ic]));
  });

  /* Drawing a selection rectangle on the empty desk, like old computers */
  let mq = null;
  desk.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || e.target !== desk && !e.target.classList.contains("os-wall") && e.target !== layer) return;
    select([]);
    if (e.pointerType !== "mouse") return;
    const r = desk.getBoundingClientRect();
    mq = { x: e.clientX - r.left, y: e.clientY - r.top, el: document.createElement("div") };
    mq.el.className = "marquee";
    desk.appendChild(mq.el);
  });
  window.addEventListener("pointermove", (e) => {
    if (!mq) return;
    const r = desk.getBoundingClientRect();
    const x = e.clientX - r.left, y = e.clientY - r.top;
    const L = Math.min(x, mq.x), T = Math.min(y, mq.y), Wd = Math.abs(x - mq.x), Hd = Math.abs(y - mq.y);
    Object.assign(mq.el.style, { left: L + "px", top: T + "px", width: Wd + "px", height: Hd + "px" });
    select(icons.filter((ic) => { const a = ic.el; return a.offsetLeft < L + Wd && a.offsetLeft + a.offsetWidth > L && a.offsetTop < T + Hd && a.offsetTop + a.offsetHeight > T; }));
  });
  window.addEventListener("pointerup", () => { if (mq) { mq.el.remove(); mq = null; } });

  /* ---------- Easter egg: the stickman wakes up ---------- */
  const wall = desk.querySelector(".os-wall");
  desk.addEventListener("dblclick", (e) => {
    if (e.target !== desk && e.target !== wall && e.target !== layer) return;
    if (wall && !still) { wall.classList.remove("wave"); void wall.offsetWidth; wall.classList.add("wave"); setTimeout(() => wall.classList.remove("wave"), 1700); }
    const r = desk.getBoundingClientRect();
    toast(any(WORDS), e.clientX - r.left, e.clientY - r.top);
  });

  /* ---------- Notes ---------- */
  const toast = (text, x, y) => {
    const t = document.createElement("div");
    t.className = "os-toast";
    t.textContent = text;
    desk.appendChild(t);
    const W = desk.clientWidth;
    t.style.left = clamp(x - t.offsetWidth / 2, 8, W - t.offsetWidth - 8) + "px";
    t.style.top = Math.max(8, y - 54) + "px";
    setTimeout(() => t.remove(), 2300);
  };

  /* ---------- Easter egg: the trash never deletes anything ---------- */
  const intoTrash = (ic) => {
    const el = ic.el;
    const home = () => { place(ic); };
    const tr = trash.el.getBoundingClientRect(), dr = desk.getBoundingClientRect();
    const tx = tr.left - dr.left + tr.width / 2, ty = tr.top - dr.top;
    const say = () => toast(any(TRASH_LINES), tx, ty);
    const mode = still ? "bounce" : any(["bounce", "explode", "vanish"]);

    if (mode === "bounce") {
      el.classList.add("returning");
      home();
      say();
      setTimeout(() => el.classList.remove("returning"), 600);
    } else if (mode === "explode") {
      const a = el.querySelector(".ico-art").getBoundingClientRect();
      const cx = a.left - dr.left + a.width / 2, cy = a.top - dr.top + a.height / 2;
      el.classList.add("gone");
      for (let k = 0; k < 34; k++) {
        const b = document.createElement("span");
        b.className = "bit";
        const s = rand(3, 7);
        Object.assign(b.style, { left: cx + rand(-18, 18) + "px", top: cy + rand(-18, 18) + "px", width: s + "px", height: s + "px" });
        desk.appendChild(b);
        const ang = rand(0, Math.PI * 2), dist = rand(40, 150);
        const anim = b.animate([
          { transform: "translate(0,0) rotate(0)", opacity: 1 },
          { transform: `translate(${Math.cos(ang) * dist}px, ${Math.sin(ang) * dist + 30}px) rotate(${rand(-180, 180)}deg)`, opacity: 0 },
        ], { duration: rand(550, 950), easing: "cubic-bezier(.2,.7,.3,1)", fill: "forwards" });
        anim.onfinish = () => b.remove();
      }
      say();
      setTimeout(() => { home(); el.classList.remove("gone"); el.classList.add("back"); setTimeout(() => el.classList.remove("back"), 500); }, 1100);
    } else {
      el.classList.add("gone");
      say();
      setTimeout(() => { home(); el.classList.remove("gone"); el.classList.add("back"); setTimeout(() => el.classList.remove("back"), 500); }, 2000);
    }
  };

  /* ---------- Windows ---------- */
  const open = new Map();
  let z = 100, count = 0;
  const focusWin = (w) => {
    w.style.zIndex = ++z;
    winLayer.querySelectorAll(".w").forEach((x) => x.classList.toggle("idle", x !== w));
  };
  const closeWin = (w) => {
    if (!w || w.classList.contains("closing")) return;
    open.delete(w.dataset.key);
    w.classList.add("closing");
    setTimeout(() => w.remove(), 150);
    const rest = [...winLayer.querySelectorAll(".w:not(.closing)")].sort((a, b) => b.style.zIndex - a.style.zIndex);
    if (rest[0]) focusWin(rest[0]);
  };
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || document.querySelector("dialog.zoom[open]")) return;
    const top = [...winLayer.querySelectorAll(".w:not(.closing)")].sort((a, b) => b.style.zIndex - a.style.zIndex)[0];
    if (top) closeWin(top);
  });

  const win = (key, title, html, o = {}) => {
    if (open.has(key)) { const w = open.get(key); focusWin(w); return w; }
    const W = desk.clientWidth, H = desk.clientHeight;
    const w = Math.min(o.w || 560, W - 24), h = Math.min(o.h || 440, H - 24);
    const step = (count++ % 6) * 28;
    const x = clamp((W - w) / 2 + rand(-70, 70) + step - 60, 8, W - w - 8);
    const y = clamp((H - h) / 2 + rand(-40, 30) + step - 50, 8, H - h - 8);
    const el = document.createElement("section");
    el.className = "w";
    el.dataset.key = key;
    el.setAttribute("aria-label", title);
    el.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px;visibility:hidden`;
    el.innerHTML = `<div class="w-bar"><button type="button" class="w-close" aria-label="Close ${esc(title)}"></button><span class="w-stripes"></span><span class="w-title">${esc(title)}</span><span class="w-stripes"></span>${o.info ? `<span class="w-info">${esc(o.info)}</span>` : ""}</div><div class="w-body">${html}</div>`;
    winLayer.appendChild(el);
    open.set(key, el);
    focusWin(el);
    el.addEventListener("pointerdown", () => focusWin(el));
    el.querySelector(".w-close").addEventListener("click", () => closeWin(el));
    dragWin(el);
    // the outline grows from the icon into the window
    const from = o.from && o.from.getBoundingClientRect();
    if (from && !still && !narrow()) {
      const dr = desk.getBoundingClientRect();
      const zr = document.createElement("div");
      zr.className = "zoomrect";
      desk.appendChild(zr);
      const a = zr.animate([
        { left: from.left - dr.left + "px", top: from.top - dr.top + "px", width: from.width + "px", height: from.height + "px" },
        { left: x + "px", top: y + "px", width: w + "px", height: h + "px" },
      ], { duration: 240, easing: "cubic-bezier(.3,.7,.3,1)" });
      a.onfinish = () => { zr.remove(); el.style.visibility = ""; };
    } else {
      el.style.visibility = "";
    }
    return el;
  };

  const dragWin = (el) => {
    const bar = el.querySelector(".w-bar");
    let d = null;
    bar.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 || e.target.closest("button") || narrow()) return;
      d = { id: e.pointerId, ox: e.clientX - el.offsetLeft, oy: e.clientY - el.offsetTop };
      bar.setPointerCapture(e.pointerId);
    });
    bar.addEventListener("pointermove", (e) => {
      if (!d || e.pointerId !== d.id) return;
      el.style.left = clamp(e.clientX - d.ox, -el.offsetWidth + 90, desk.clientWidth - 90) + "px";
      el.style.top = clamp(e.clientY - d.oy, 0, desk.clientHeight - 30) + "px";
    });
    const end = (e) => { if (d && e.pointerId === d.id) d = null; };
    bar.addEventListener("pointerup", end);
    bar.addEventListener("pointercancel", end);
  };

  /* ---------- What each icon opens ---------- */
  const iconEl = (id) => (icons.find((i) => i.id === id) || {}).el;
  const PRICE = (window.COLLECT || {}).price || "Price on request";
  const statusOf = (w) => ({ reserved: "Reserved", sold: "Sold", collection: "Private collection", nfs: "Not for sale" }[w.status] || PRICE);
  const catName = { painting: "Painting", paper: "Work on paper", digital: "Digital work" };

  const gallery = (key, title, list, o = {}) => {
    const body = list.length
      ? `<ul class="gal">${list.map((w, i) => `<li><button type="button" data-i="${i}"><span class="th">${img(w.image, w.title || "Untitled")}</span><span class="nm">${esc(w.title || "Untitled")}</span><span class="sb">${esc(o.sub ? o.sub(w) : statusOf(w))}</span></button></li>`).join("")}</ul>${o.after || ""}`
      : `<p class="gal-empty">${esc(o.empty || "Nothing here yet.")}</p>`;
    const el = win(key, title, body, { w: 700, h: 500, info: list.length + (list.length === 1 ? " item" : " items"), from: o.from });
    el.addEventListener("click", (e) => {
      const b = e.target.closest("[data-i]");
      if (b) (o.open || viewWork)(list[+b.dataset.i]);
      const a = e.target.closest("[data-win]");
      if (a) { e.preventDefault(); OPEN[a.dataset.win] && OPEN[a.dataset.win](); }
    });
    return el;
  };

  const viewWork = (w) => {
    const facts = [w.medium, w.year, w.size].filter(Boolean).join(" · ");
    win("w-" + w.id, w.id + ".jpg", `<div class="view">
      <div class="view-img"><img src="${esc(w.image)}" alt="${esc((w.title || "Untitled") + " by " + ART)}" data-zoom="${esc(w.image)}" decoding="async"></div>
      <div class="view-cap"><div><span class="t">${esc(w.title || "Untitled")}</span><br><span class="m">${esc([facts, statusOf(w)].filter(Boolean).join(" · "))}</span></div>
      <div class="links"><a href="work.html?id=${encodeURIComponent(w.id)}">Open page →</a><a href="${esc(mail("Inquiry: " + (w.title || "Untitled")))}">Inquire</a></div></div></div>`, { w: 520, h: 580 });
  };

  const COLLECT = window.COLLECT || {};
  const printsLeft = (w) => { const e = EDITIONS.find((x) => x.id === w.id); return (e && e.available) || w.prints || ""; };
  const viewPrint = (w) => {
    win("p-" + w.id, (w.title || "Untitled") + " — signed print", `<div class="view">
      <div class="view-img"><img src="${esc(w.image)}" alt="${esc((w.title || "Untitled") + ", signed print by " + ART)}" data-zoom="${esc(w.image)}" decoding="async"></div>
      <div class="view-cap"><div><span class="t">${esc(w.title || "Untitled")}</span><br><span class="m">${esc([COLLECT.digital || "Signed print, edition of 2", printsLeft(w), PRICE].filter(Boolean).join(" · "))}</span></div>
      <div class="links"><a href="work.html?id=${encodeURIComponent(w.id)}">Open page →</a><a href="${esc(mail("Signed print: " + (w.title || "Untitled")))}">Reserve a print</a></div></div></div>`, { w: 500, h: 560 });
  };

  const viewEdition = (e) => {
    win("e-" + e.id, e.title + " — print", `<div class="view">
      <div class="view-img"><img src="${esc(e.image)}" alt="${esc(e.title + " — limited edition print by " + ART)}" data-zoom="${esc(e.image)}" decoding="async"></div>
      <div class="view-cap"><div><span class="t">${esc(e.title)}</span><br><span class="m">${esc([e.no, e.edition, e.available].filter(Boolean).join(" · "))}</span></div>
      <div class="links"><a href="collect.html#editions">Collect →</a><a href="${esc(mail("Edition: " + e.title + (e.no ? " (" + e.no + ")" : "")))}">Reserve</a></div></div></div>`, { w: 500, h: 560 });
  };

  const viewShow = (s) => {
    win("s-" + s.title, s.title, `<div class="txt">
      <p class="m" style="font-family:var(--mono);font-size:12px;color:var(--muted)">${esc([s.kind, s.year].filter(Boolean).join(" · "))}</p>
      <p>${esc(s.title)}<br>${esc([s.place, s.city].filter(Boolean).join(", "))}<br>${esc(s.dates || "")}</p>
      ${s.onView ? `<p>${esc(s.onView)}.</p>` : ""}${s.about ? `<p style="color:var(--muted)">${esc(s.about)}</p>` : ""}
      ${s.address ? `<p style="font-family:var(--mono);font-size:12px">${esc(s.address)}</p>` : ""}
      ${s.poster ? `<p><img src="${esc(thumb(s.poster))}" data-full="${esc(s.poster)}" data-zoom="${esc(s.poster)}" alt="${esc("Poster: " + s.title)}" style="max-width:240px;cursor:zoom-in"></p>` : ""}
      <p>${s.id ? `<a href="exhibition.html?id=${encodeURIComponent(s.id)}">The exhibition →</a><br>` : ""}<a href="exhibitions.html">All exhibitions →</a></p></div>`, { w: 460, h: 540 });
  };

  const contactHtml = (intro) => `<div class="txt">
      ${intro}
      <p>Email<br><a href="mailto:${esc(SITE.email || "")}">${esc(SITE.email || "")}</a></p>
      <p>Elsewhere<br>${SITE.instagram ? `<a href="${esc(SITE.instagram)}" target="_blank" rel="noopener">Instagram</a>` : ""}${SITE.x ? ` · <a href="${esc(SITE.x)}" target="_blank" rel="noopener">X</a>` : ""}</p>
      <p>In person<br>Studio visits in Taipei by appointment. Works are on permanent view at Ohashicho and Infinito Cucina, Taipei.</p>
      <a class="btn" href="${esc(mail("Hello from the studio"))}">Write to ${esc(ART)}</a></div>`;

  const OPEN = {
    portfolio: () => gallery("portfolio", "Portfolio", selected.length ? selected : WORKS.slice(0, 12), { from: iconEl("portfolio"), after: `<p style="margin-top:22px"><a href="#" data-win="archive">The whole archive →</a></p>` }),
    paintings: () => gallery("paintings", "Paintings", paintings, { from: iconEl("paintings") }),
    paper: () => gallery("paper", "Works on paper", paper, { empty: "Works on paper are on their way.", from: iconEl("paper"),
      after: `<p style="margin-top:22px;max-width:32em">Original drawings in watercolour and markers on F4 paper, each one 1/1. <a href="collect.html#paper">How to collect →</a></p>` }),
    digital: () => gallery("digital", "Digital works", digital, { from: iconEl("portfolio") }),
    prints: () => gallery("prints", "Prints", digital, { from: iconEl("prints"), open: viewPrint, sub: (w) => ["30 × 40 cm · edition of 2", printsLeft(w), PRICE].filter(Boolean).join(" · "),
      after: `<p style="margin-top:22px;max-width:32em">Every digital work is printed at 30 × 40 cm in an edition of two, each print signed by the artist. <a href="collect.html#prints">How to collect →</a></p>` }),
    archive: () => {
      const tabs = [["", "All"], ["painting", "Paintings"], ["paper", "Paper"], ["digital", "Digital"]];
      const rows = (c) => {
        const list = WORKS.filter((w) => !c || w.category === c);
        return list.length ? list.map((w) => `<li><button type="button" data-id="${esc(w.id)}"><span class="k">${esc(w.no || (catName[w.category] || "").split(" ")[0])}</span><span>${esc(w.title || "Untitled")}</span><span class="s">${esc([w.year, statusOf(w)].filter(Boolean).join(" · "))}</span></button></li>`).join("") : `<li class="row"><span></span><span style="color:var(--muted)">Nothing here yet.</span><span></span></li>`;
      };
      const el = win("archive", "Archive", `<div class="tabs">${tabs.map(([c, n], i) => `<button type="button" data-tab="${c}" aria-pressed="${i === 0}">${n}</button>`).join("")}</div><ul class="lst" data-rows>${rows("")}</ul>`, { w: 620, h: 520, info: WORKS.length + " works", from: iconEl("archive") });
      el.addEventListener("click", (e) => {
        const t = e.target.closest("[data-tab]");
        if (t) { el.querySelectorAll("[data-tab]").forEach((b) => b.setAttribute("aria-pressed", b === t)); el.querySelector("[data-rows]").innerHTML = rows(t.dataset.tab); return; }
        const b = e.target.closest("[data-id]");
        if (b) { const w = WORKS.find((x) => x.id === b.dataset.id); if (w) viewWork(w); }
      });
    },
    exhibitions: () => {
      const el = win("exhibitions", "Exhibitions", `<ul class="lst">${SHOWS.map((s, i) => `<li><button type="button" data-s="${i}"><span class="k">${esc(s.year)}</span><span>${esc(s.title)}<br><span class="k">${esc([s.place, s.city].filter(Boolean).join(", "))}</span></span><span class="s">${esc(s.dates || "")}</span></button></li>`).join("")}</ul>`, { w: 640, h: 460, info: SHOWS.length + " shows", from: iconEl("exhibitions") });
      el.addEventListener("click", (e) => { const b = e.target.closest("[data-s]"); if (b) viewShow(SHOWS[+b.dataset.s]); });
    },
    about: () => win("about", "About me.txt", `<div class="txt">
      <img class="sig" src="pullis-symbol.svg" alt="">
      <p>${esc(ART)} is an abstract artist working in acrylic on canvas, drawing on paper and digital media.</p>
      <p>The work starts from small things: a detail noticed on the street, a shape at the edge of a room, a passing feeling. Line, point and colour carry these moments into the painting, where their meaning takes form during the making rather than before it.</p>
      <p>After years of setting drawing aside, ${esc(ART)} returned to it with a simple question: what made me happy as a child? The practice that followed is built on attention, play and the freedom to break conventional moulds.</p>
      <p><a href="about.html">The full page →</a><span class="caret" aria-hidden="true"></span></p></div>`, { w: 480, h: 520, from: iconEl("about") }),
    cv: () => {
      const solo = SHOWS.filter((s) => /solo/i.test(s.kind || ""));
      const other = SHOWS.filter((s) => !/solo/i.test(s.kind || ""));
      const list = (arr) => `<ul class="lst">${arr.map((s) => `<li class="row"><span class="k">${esc(s.year)}</span><span>${esc(s.title)}<br><span class="k">${esc([s.place, s.city].filter(Boolean).join(", "))}</span></span><span class="s"></span></li>`).join("")}</ul>`;
      const now = SHOWS.filter((s) => s.onView).map((s) => s.place || s.title);
      win("cv", "CV.pdf", `<div class="txt">
        <p>${esc(ART)}<br><span style="color:var(--muted)">Abstract artist · acrylic on canvas, drawing on paper, digital media</span></p>
        ${solo.length ? `<h3>Solo exhibitions</h3>${list(solo)}` : ""}${other.length ? `<h3>Exhibitions</h3>${list(other)}` : ""}
        ${now.length ? `<h3>Permanent display</h3><p>${esc(now.join(", "))}, Taipei</p>` : ""}
        <h3>On request</h3><p>A full CV and high-resolution images for press.</p>
        <a class="btn" href="${esc(mail("CV and press images"))}">Ask for the full CV</a></div>`, { w: 560, h: 560, from: iconEl("cv") });
    },
    journal: () => win("journal", "Journal.txt", `<div class="txt">
      <p style="font-family:var(--mono);font-size:12px;color:var(--muted)">${esc(new Date().getFullYear())}</p>
      <p>Notes from the studio will live here: days of work, small things noticed on the way, drawings before they become paintings.</p>
      <p>The first page is still blank.<span class="caret" aria-hidden="true"></span></p></div>`, { w: 440, h: 320, from: iconEl("journal") }),
    collect: () => {
      const originals = WORKS.filter((w) => w.category !== "digital" && (!w.status || w.status === "available"));
      const el = win("collect", "How to collect.txt", `<div class="txt">
        <p>Every work here can be collected, directly from me.</p>
        <p>Paintings: originals in acrylic, or acrylic and markers, on canvas. One of a kind.<br>Works on paper: original drawings in watercolour and markers on F4 paper, 1/1.<br>Digital works: signed prints, 30 × 40 cm, two of each.</p>
        ${originals.length ? `<h3>Originals available now</h3><ul class="gal">${originals.map((w, i) => `<li><button type="button" data-a="${i}"><span class="th">${img(w.image, w.title)}</span><span class="nm">${esc(w.title)}</span></button></li>`).join("")}</ul>` : ""}
        <h3>How it works</h3>
        <p>1. Choose a painting, a drawing or a print.<br>2. Write with its title: you receive the price, more photographs and availability.<br>3. Payment and shipping are arranged directly, by email.</p>
        <p>Prices on request. <a href="#" data-win="prints">See the prints →</a></p>
        <a class="btn" href="collect.html">Open the Collect page</a></div>`, { w: 560, h: 580, from: iconEl("collect") });
      el.addEventListener("click", (e) => {
        const b = e.target.closest("[data-a]");
        if (b) viewWork(originals[+b.dataset.a]);
        const a = e.target.closest("[data-win]");
        if (a) { e.preventDefault(); OPEN[a.dataset.win](); }
      });
    },
    contact: () => win("contact", "Contact.txt", contactHtml(`<p>Thanks for stopping by the studio.</p>`), { w: 440, h: 460, from: iconEl("contact") }),
    trash: () => win("trash", "Trash", contactHtml(`<p>The trash is empty. Nothing here ever gets thrown away.</p><p style="color:var(--muted)">But since you looked: here is how to reach me.</p>`), { w: 440, h: 500, info: "0 items", from: iconEl("trash") }),
    browser: () => browser(),
  };
  const openIcon = (ic) => { select([ic]); (OPEN[ic.id] || (() => {}))(); };

  /* ---------- The browser: search the whole site ---------- */
  const norm = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const INDEX = [
    ...WORKS.map((w) => ({ k: catName[w.category] || "Artwork", t: w.title || "Untitled", s: [w.medium, w.year, w.category === "digital" ? "signed print, edition of 2" : statusOf(w)].filter(Boolean).join(" · "), img: w.image, go: () => viewWork(w), q: [w.title, w.medium, w.category, catName[w.category], w.year, w.no, statusOf(w), w.category === "digital" ? "print prints signed edition shop collect buy" : "original shop collect buy", "artwork work"].join(" ") })),
    ...SHOWS.map((s) => ({ k: "Exhibition", t: s.title, s: [s.place, s.city, s.dates].filter(Boolean).join(" · "), img: s.poster, go: () => viewShow(s), q: [s.title, s.place, s.city, s.dates, s.year, s.kind, "exhibition show"].join(" ") })),
    { k: "Category", t: "Paintings", s: paintings.length + " works", go: OPEN.paintings, q: "paintings painting canvas acrylic category" },
    { k: "Category", t: "Works on paper", s: paper.length ? paper.length + " works" : "Coming soon", go: OPEN.paper, q: "works on paper drawings drawing category" },
    { k: "Category", t: "Digital works", s: digital.length + " works", go: OPEN.digital, q: "digital works category" },
    { k: "Archive", t: "Archive", s: "Every work, as a list", go: OPEN.archive, q: "archive all works list index catalogue" },
    { k: "Studio", t: "Portfolio", s: "Selected works", go: OPEN.portfolio, q: "portfolio selected works" },
    { k: "Studio", t: "About", s: "Who is Pullis", go: OPEN.about, q: "about biography bio artist statement who" },
    { k: "Studio", t: "CV", s: "Exhibitions and more", go: OPEN.cv, q: "cv resume curriculum" },
    { k: "Studio", t: "Journal", s: "Notes from the studio", go: OPEN.journal, q: "journal notes blog diary" },
    { k: "Studio", t: "Contact", s: SITE.email || "", go: OPEN.contact, q: "contact email mail instagram write social" },
    { k: "Page", t: "Home", s: "pullisart.com", go: () => { location.href = "index.html"; }, q: "home homepage start" },
    { k: "Page", t: "Works", s: "The catalogue, with filters", go: () => { location.href = "works.html"; }, q: "works catalogue catalog page" },
    { k: "Page", t: "Collect", s: "Buy a painting or a print", go: () => { location.href = "collect.html"; }, q: "collect shop buy price purchase prints available" },
    { k: "Page", t: "Exhibitions", s: "Shows and where to see the work", go: () => { location.href = "exhibitions.html"; }, q: "exhibitions page shows on view" },
    { k: "Page", t: "About", s: "Biography and statement", go: () => { location.href = "about.html"; }, q: "about page biography statement" },
    { k: "Page", t: "Contact", s: "Write, visit, follow", go: () => { location.href = "contact.html"; }, q: "contact page" },
  ].map((r) => ({ ...r, n: norm(r.t + " " + r.s + " " + r.k + " " + r.q) }));

  const browser = () => {
    if (open.has("browser")) { focusWin(open.get("browser")); open.get("browser").querySelector("input").focus(); return; }
    const el = win("browser", "Browser", `<div class="brw">
      <label class="brw-url"><span>pullisart.com /</span><input type="search" placeholder="Search works, prints, shows, pages…" autocomplete="off" spellcheck="false" aria-label="Search the website"></label>
      <ul class="brw-res" role="listbox"></ul></div>`, { w: 620, h: 520, from: iconEl("browser") });
    const input = el.querySelector("input"), res = el.querySelector(".brw-res");
    let found = [], on = 0;
    const draw = () => {
      const words = norm(input.value).split(/\s+/).filter(Boolean);
      found = words.length ? INDEX.filter((r) => words.every((w) => r.n.includes(w))).slice(0, 60) : INDEX.filter((r) => r.k === "Category" || r.k === "Studio" || r.k === "Archive").concat(shuffled(INDEX.filter((r) => r.img && r.k !== "Exhibition")).slice(0, 6));
      on = 0;
      res.innerHTML = found.length ? found.map((r, i) => `<li><button type="button" data-r="${i}" class="${i === 0 ? "on" : ""}" role="option"><span class="ph">${r.img ? `<img src="${esc(thumb(r.img))}" alt="" loading="lazy">` : "<i></i>"}</span><span><span class="t">${esc(r.t)}</span><span class="sb">${esc(r.s)}</span></span><span class="k">${esc(r.k)}</span></button></li>`).join("") : `<li class="brw-none">Nothing found for “${esc(input.value)}”.</li>`;
    };
    const mark = () => res.querySelectorAll("[data-r]").forEach((b) => { const yes = +b.dataset.r === on; b.classList.toggle("on", yes); if (yes) b.scrollIntoView({ block: "nearest" }); });
    input.addEventListener("input", draw);
    input.addEventListener("keydown", (e) => {
      if (e.key === "ArrowDown") { e.preventDefault(); on = Math.min(found.length - 1, on + 1); mark(); }
      if (e.key === "ArrowUp") { e.preventDefault(); on = Math.max(0, on - 1); mark(); }
      if (e.key === "Enter" && found[on]) { e.preventDefault(); found[on].go(); }
    });
    res.addEventListener("click", (e) => { const b = e.target.closest("[data-r]"); if (b) found[+b.dataset.r].go(); });
    draw();
    setTimeout(() => input.focus({ preventScroll: true }), 260);
  };

  /* Open a window straight from the address, e.g. studio.html#browser */
  const start = location.hash.replace("#", "");
  if (OPEN[start]) OPEN[start]();
})();
