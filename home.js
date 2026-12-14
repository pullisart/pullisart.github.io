/* =========================================================
   PULLISART — homepage only: the studio table
   Each visit picks works at random from the whole catalogue (WORKS in
   works.js) and lays them out like loose prints on a table. Visitors can
   drag and throw them; a simple click opens the work.
   Nothing here needs editing: new works appear on the table by themselves.
   ========================================================= */
(function () {
  "use strict";

  const surface = document.querySelector('[data-render="table"]');
  if (!surface) return;
  const table = surface.parentElement;
  const header = document.querySelector(".site-header");
  const WORKS = (window.WORKS || []).filter((w) => w && w.id && w.image);
  const SITE = window.SITE || {};
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const thumb = (src) => (/\.jpe?g$/i.test(src || "") ? "t-" + src.replace(/\.jpe?g$/i, ".webp") : src);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const rand = (a, b) => a + Math.random() * (b - a);
  const shuffled = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  /* The table fills the screen under the header */
  const setHeader = () => document.documentElement.style.setProperty("--header-h", (header ? header.offsetHeight : 64) + "px");
  setHeader();

  let W = 0, H = 0;
  let pieces = [];
  let top = 1;          // z-order: the last print touched comes to the front
  let raf = 0, last = 0;

  /* How many prints, and how big (as a share of the table width) */
  const plan = () => {
    if (W < 600) return { n: 6, min: 0.26, max: 0.37, maxH: 0.32 };
    if (W < 1000) return { n: 9, min: 0.16, max: 0.25, maxH: 0.38 };
    return { n: Math.round(clamp((W * H) / 100000, 10, 16)), min: 0.085, max: 0.15, maxH: 0.42 };
  };

  /* Pick works, avoiding the ones shown on the last visit when possible */
  const pick = (n) => {
    let previous = [];
    try { previous = JSON.parse(localStorage.getItem("pullis.table") || "[]"); } catch (e) { previous = []; }
    const fresh = WORKS.filter((w) => previous.indexOf(w.id) === -1);
    const pool = fresh.length >= n ? fresh : WORKS;
    const chosen = shuffled(pool).slice(0, n);
    try { localStorage.setItem("pullis.table", JSON.stringify(chosen.map((w) => w.id))); } catch (e) { /* private mode */ }
    return chosen;
  };

  /* Spread the prints out: each one goes where it is farthest from the others
     (with a little randomness), so the table looks balanced but never the same */
  const place = (items) => {
    const barSpace = 44;
    const placed = [];
    items
      .map((p, i) => ({ p, i }))
      .sort((a, b) => b.p.w * b.p.h - a.p.w * a.p.h)
      .forEach(({ p }) => {
        let best = null, bestScore = -Infinity;
        const mx = W * 0.02, my = H * 0.03;
        for (let k = 0; k < 40; k++) {
          const x = rand(mx, Math.max(mx, W - p.w - mx));
          const y = rand(my, Math.max(my, H - p.h - my - barSpace));
          const cx = x + p.w / 2, cy = y + p.h / 2;
          let score = Infinity;
          for (const q of placed) {
            const d = Math.hypot(cx - (q.x + q.w / 2), cy - (q.y + q.h / 2));
            score = Math.min(score, d - 0.55 * ((p.w + p.h) / 2 + (q.w + q.h) / 2) / 2);
          }
          if (!placed.length) score = Math.hypot(cx - W / 2, cy - H / 2) * -0.2 + rand(0, 40);
          score += rand(0, 18);
          if (score > bestScore) { bestScore = score; best = { x, y }; }
        }
        p.x = best.x; p.y = best.y;
        placed.push(p);
      });
  };

  const render = (p) => {
    p.el.style.transform = `translate3d(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px, 0) rotate(${p.r.toFixed(2)}deg)`;
  };

  /* ---------- Lay out a new table ---------- */
  const deal = () => {
    W = surface.clientWidth; H = surface.clientHeight;
    if (!W || !H || !WORKS.length) return;
    const pl = plan();
    surface.textContent = "";
    pieces = pick(Math.min(pl.n, WORKS.length)).map((w, i) => {
      const fw = pl.min + (pl.max - pl.min) * Math.pow(Math.random(), 1.5);
      const d = (window.SIZES || {})[w.image];
      const ratio = d ? d[1] / d[0] : 2000 / 1414;  // from sizes.js; corrected when the image loads
      let width = fw * W;
      if (width * ratio > pl.maxH * H) width = (pl.maxH * H) / ratio;
      const el = document.createElement("a");
      el.className = "piece";
      el.href = "work.html?id=" + encodeURIComponent(w.id);
      el.setAttribute("draggable", "false");
      el.style.width = width.toFixed(1) + "px";
      el.style.setProperty("--d", reduce ? "0ms" : Math.min(i * 55, 700) + "ms");
      const title = w.title || "Untitled";
      el.innerHTML = `<img src="${esc(thumb(w.image))}" data-full="${esc(w.image)}" alt="${esc(title + (w.medium ? " — " + w.medium.toLowerCase() : "") + " by " + (SITE.artist || "Pullis"))}" draggable="false" decoding="async"><span class="piece-cap meta">${esc(title)}</span>`;
      const p = { el, w: width, h: width * ratio, fw, ratio, x: 0, y: 0, r: 0, base: reduce ? 0 : rand(-5, 5), rTarget: 0, vx: 0, vy: 0, drag: null, wasDrag: false };
      p.r = p.rTarget = p.base;
      el.style.zIndex = ++top;
      return p;
    });
    place(pieces);
    pieces.forEach((p) => {
      render(p);
      surface.appendChild(p.el);
      bind(p);
      const img = p.el.querySelector("img");
      const show = () => {
        if (img.naturalWidth) { p.ratio = img.naturalHeight / img.naturalWidth; p.h = p.w * p.ratio; }
        p.el.classList.add("in");
      };
      if (img.complete && img.naturalWidth) show();
      else { img.addEventListener("load", show, { once: true }); img.addEventListener("error", () => { if (img.dataset.full && !img.dataset.fell) { img.dataset.fell = "1"; img.src = img.dataset.full; } }); }
    });
  };

  /* ---------- Motion: one loop for every print that is moving ---------- */
  const FRICTION = 0.9958;        // per millisecond: prints glide, then settle
  const BOUNCE = 0.35;
  const bounds = (p) => ({ minX: -0.3 * p.w, maxX: W - 0.7 * p.w, minY: -0.3 * p.h, maxY: H - 0.7 * p.h });

  const tick = (t) => {
    const dt = Math.min(32, t - (last || t)) || 16;
    last = t;
    let busy = false;
    for (const p of pieces) {
      let moved = false;
      if (!p.drag) {
        if (Math.abs(p.vx) > 0.005 || Math.abs(p.vy) > 0.005) {
          p.x += p.vx * dt; p.y += p.vy * dt;
          const f = Math.pow(FRICTION, dt);
          p.vx *= f; p.vy *= f;
          moved = true;
        } else { p.vx = p.vy = 0; }
        const b = bounds(p);
        if (p.x < b.minX) { p.x = b.minX; p.vx = Math.abs(p.vx) * BOUNCE; moved = true; }
        if (p.x > b.maxX) { p.x = b.maxX; p.vx = -Math.abs(p.vx) * BOUNCE; moved = true; }
        if (p.y < b.minY) { p.y = b.minY; p.vy = Math.abs(p.vy) * BOUNCE; moved = true; }
        if (p.y > b.maxY) { p.y = b.maxY; p.vy = -Math.abs(p.vy) * BOUNCE; moved = true; }
        p.rTarget = p.base;
      } else {
        moved = true;
      }
      if (Math.abs(p.rTarget - p.r) > 0.02) {
        p.r += (p.rTarget - p.r) * (1 - Math.pow(0.82, dt / 16));
        moved = true;
      }
      if (moved) { render(p); busy = true; }
      else if (p.el.style.willChange) p.el.style.willChange = "";
    }
    raf = busy ? requestAnimationFrame(tick) : 0;
    if (!busy) last = 0;
  };
  const wake = () => { if (!raf) raf = requestAnimationFrame(tick); };

  /* ---------- Drag and throw ---------- */
  const bind = (p) => {
    const el = p.el;
    el.addEventListener("dragstart", (e) => e.preventDefault());
    el.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 || p.drag) return;
      el.setPointerCapture(e.pointerId);
      const now = performance.now();
      p.drag = { id: e.pointerId, ox: e.clientX - p.x, oy: e.clientY - p.y, sx: e.clientX, sy: e.clientY, moved: false, hist: [{ x: e.clientX, y: e.clientY, t: now }] };
      p.vx = p.vy = 0;
      p.wasDrag = false;
      el.style.zIndex = ++top;
      el.style.willChange = "transform";
      el.classList.add("lift");
      wake();
    });
    el.addEventListener("pointermove", (e) => {
      const d = p.drag;
      if (!d || e.pointerId !== d.id) return;
      const now = performance.now();
      if (!d.moved && Math.hypot(e.clientX - d.sx, e.clientY - d.sy) > 6) d.moved = true;
      p.x = e.clientX - d.ox;
      p.y = e.clientY - d.oy;
      d.hist.push({ x: e.clientX, y: e.clientY, t: now });
      while (d.hist.length > 2 && now - d.hist[0].t > 90) d.hist.shift();
      const a = d.hist[0], b = d.hist[d.hist.length - 1];
      const vx = b.t > a.t ? (b.x - a.x) / (b.t - a.t) : 0;
      if (!reduce) p.rTarget = p.base + clamp(vx * 5, -7, 7);   // the paper leans as it moves
      wake();
    });
    const release = (e) => {
      const d = p.drag;
      if (!d || e.pointerId !== d.id) return;
      p.drag = null;
      el.classList.remove("lift");
      p.wasDrag = d.moved;
      if (d.moved && !reduce && e.type === "pointerup") {
        const now = performance.now();
        const recent = d.hist.filter((h) => now - h.t < 90);
        const a = recent[0] || d.hist[0], b = d.hist[d.hist.length - 1];
        const dt = Math.max(16, now - a.t);
        let vx = (b.x - a.x) / dt, vy = (b.y - a.y) / dt;
        const s = Math.hypot(vx, vy), max = 3.2;
        if (s > max) { vx *= max / s; vy *= max / s; }
        p.vx = vx; p.vy = vy;
        p.base = clamp(p.base + clamp(vx * 3, -4, 4), -12, 12);  // a throw turns the print a little
      }
      wake();
    };
    el.addEventListener("pointerup", release);
    el.addEventListener("pointercancel", release);
    /* A drag is not a click: only a simple click opens the work */
    el.addEventListener("click", (e) => { if (p.wasDrag) { e.preventDefault(); p.wasDrag = false; } });
  };

  /* ---------- Screen size changes: keep the composition, scaled ---------- */
  let rt = 0;
  window.addEventListener("resize", () => {
    clearTimeout(rt);
    rt = setTimeout(() => {
      setHeader();
      const nw = surface.clientWidth, nh = surface.clientHeight;
      if (!W || !H || !nw || !nh || (nw === W && nh === H)) return;
      const sx = nw / W, sy = nh / H;
      W = nw; H = nh;
      const pl = plan();
      pieces.forEach((p) => {
        let width = p.fw * W;
        if (width * p.ratio > pl.maxH * H) width = (pl.maxH * H) / p.ratio;
        p.x *= sx; p.y *= sy; p.w = width; p.h = width * p.ratio;
        p.el.style.width = width.toFixed(1) + "px";
        render(p);
      });
      wake();
    }, 120);
  });

  /* ---------- Shuffle: a new table without reloading ---------- */
  const shuffleBtn = document.querySelector("[data-shuffle]");
  if (shuffleBtn) shuffleBtn.addEventListener("click", () => { cancelAnimationFrame(raf); raf = 0; deal(); });

  deal();
})();

/* =========================================================
   Homepage: the three kinds of work as decks of cards.
   Four works lie on each deck; hovering fans them out, a click opens
   the catalogue on that kind of work.
   ========================================================= */
(function () {
  "use strict";
  const el = document.querySelector('[data-render="decks"]');
  if (!el) return;
  const WORKS = (window.WORKS || []).filter((w) => w && w.id && w.image);
  const esc = (s) => String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const thumb = (src) => (/\.jpe?g$/i.test(src || "") ? "t-" + src.replace(/\.jpe?g$/i, ".webp") : src);
  const shuffled = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  const DECKS = [
    { cat: "painting", hash: "paintings", name: "Paintings", soon: "Coming soon" },
    { cat: "paper", hash: "paper", name: "Works on paper", soon: "Coming soon" },
    { cat: "digital", hash: "digital", name: "Digital works", soon: "Coming soon" },
  ];
  // resting angle and offset of the four cards, and where they go when the deck fans out
  const REST = [[-10, -24, 8], [-4, -8, 2], [3, 8, 0], [9, 22, 6]];       // already a small fan
  const FAN = [[-17, -66, 14], [-6, -22, 0], [6, 22, 0], [17, 66, 14]];   // wide open on hover

  el.innerHTML = DECKS.map((d) => {
    const list = WORKS.filter((w) => w.category === d.cat);
    const four = shuffled(list).slice(0, 4);                      // four works at random, new on every visit
    const jit = (v, n) => (v + (Math.random() * 2 - 1) * n).toFixed(1);  // and each card lies a little differently
    const sheets = [0, 1, 2, 3].map((i) => {
      const w = four[i - (4 - four.length)];
      const [r, x, y] = [jit(REST[i][0], 3), jit(REST[i][1], 4), jit(REST[i][2], 4)];
      const [fr, fx, fy] = [jit(FAN[i][0], 3), jit(FAN[i][1], 6), jit(FAN[i][2], 4)];
      const style = `--r:${r}deg;--x:${x}px;--y:${y}px;--fr:${fr}deg;--fx:${fx}px;--fy:${fy}px;z-index:${i + 1}`;
      return w
        ? `<span class="sheet" style="${style}"><img src="${esc(thumb(w.image))}" data-full="${esc(w.image)}" alt="" decoding="async"></span>`
        : `<span class="sheet blank" style="${style}"></span>`;
    }).join("");
    const label = list.length ? list.length + (list.length === 1 ? " work" : " works") : d.soon;
    return `<a class="deck" href="works.html#${d.hash}" aria-label="${esc(d.name + ", " + label)}">
      <span class="deck-stack">${sheets}</span>
      <span class="deck-label"><span class="t">${esc(d.name)}</span><span class="meta muted">${esc(label)}</span></span>
    </a>`;
  }).join("");
  // phones have no hover: the decks open by themselves when they come into view
  if (window.matchMedia("(hover: none)").matches && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => en.target.classList.toggle("fan", en.isIntersecting)), { threshold: 0.6 });
    el.querySelectorAll(".deck").forEach((d) => io.observe(d));
  }
  el.addEventListener("error", (e) => {
    const i = e.target;
    if (i.tagName === "IMG" && i.dataset.full && !i.dataset.fell) { i.dataset.fell = "1"; i.src = i.dataset.full; }
  }, true);
})();
