/* =========================================================================
   AMDP — studio-style portfolio behaviour
   ========================================================================= */
(() => {
  const S = window.SITE, ST = window.STUDIO;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (t = "") => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const link = (k) => S.links[k] || S.links.behance;

  /* ---------------------------------------------------------- loader */
  const loader = $("#loader");
  const hideLoader = () => { loader.classList.add("done"); $("#heroTitle").classList.add("in"); };
  window.addEventListener("load", () => setTimeout(hideLoader, 300));
  setTimeout(hideLoader, 1400);

  /* ---------------------------------------------------------- clock */
  const clock = $("#clock");
  const tick = () => { clock.textContent = new Date().toLocaleTimeString("en-US", { timeZone: "Asia/Manila", hour: "2-digit", minute: "2-digit" }) + " PHT"; };
  tick(); setInterval(tick, 30000);

  /* ---------------------------------------------------------- nav (mobile menu) */
  const nav = $("#nav"), menuBtn = $("#menuBtn");
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("menu-open");
    menuBtn.textContent = open ? "Close" : "Menu";
    menuBtn.setAttribute("aria-expanded", open);
  });
  $$("#links a").forEach((a) => a.addEventListener("click", () => { nav.classList.remove("menu-open"); menuBtn.textContent = "Menu"; }));

  /* ---------------------------------------------------------- cloth "flags" */
  // Draws an image in thin vertical strips, each nudged by a travelling sine wave,
  // so the picture ripples like fabric pinned on its left edge.
  class Flag {
    constructor(canvas, src, opts = {}) {
      this.c = canvas; this.ctx = canvas.getContext("2d");
      this.o = Object.assign({ amp: 0.035, freq: 4.2, speed: 1.6, strips: 70, seed: Math.random() * 10 }, opts);
      this.img = new Image(); this.img.decoding = "async";
      this.img.onload = () => { this.ready = true; this.resize(); this.draw(0); };
      this.img.src = src;
      this.visible = true;
    }
    resize() {
      const r = this.c.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
      this.c.width = Math.max(2, Math.round(r.width * d)); this.c.height = Math.max(2, Math.round(r.height * d));
    }
    draw(t) {
      if (!this.ready) return;
      const { ctx, c, img, o } = this, W = c.width, H = c.height;
      const pad = H * o.amp * 1.6, ih = H - pad * 2;
      // object-fit: cover crop
      const ir = img.width / img.height, cr = W / ih;
      let sw = img.width, sh = img.height, sx = 0, sy = 0;
      if (ir > cr) { sw = img.height * cr; sx = (img.width - sw) / 2; } else { sh = img.width / cr; sy = (img.height - sh) / 2; }
      ctx.clearRect(0, 0, W, H);
      const n = o.strips, dw = W / n, dsw = sw / n, time = t * 0.001 * o.speed + o.seed;
      for (let i = 0; i < n; i++) {
        const u = i / n, ph = u * o.freq - time;
        const pin = Math.min(1, u * 1.6 + 0.08);                 // left edge moves least
        const dy = Math.sin(ph) * H * o.amp * pin;
        const stretch = 1 + Math.cos(ph) * 0.02 * pin;
        ctx.drawImage(img, sx + i * dsw, sy, dsw + 0.5, sh, i * dw, pad + dy - (ih * (stretch - 1)) / 2, dw + 0.6, ih * stretch);
        const shade = Math.cos(ph) * pin;                         // light and shadow in the folds
        ctx.fillStyle = shade > 0 ? `rgba(255,255,255,${shade * 0.16})` : `rgba(0,0,0,${-shade * 0.2})`;
        ctx.fillRect(i * dw, pad + dy - (ih * (stretch - 1)) / 2, dw + 0.6, ih * stretch);
      }
    }
  }
  const flags = [];
  const loop = (t) => { flags.forEach((f) => f.visible && f.draw(t)); requestAnimationFrame(loop); };
  const io = new IntersectionObserver((es) => es.forEach((e) => { const f = flags.find((x) => x.c === e.target); if (f) f.visible = e.isIntersecting; }));
  const makeFlag = (canvas, src, opts) => { const f = new Flag(canvas, src, opts); flags.push(f); io.observe(canvas); return f; };
  window.addEventListener("resize", () => flags.forEach((f) => f.resize()));

  // hero flags
  const flagsEl = $("#flags");
  ST.heroImages.forEach((src, i) => {
    const wrap = document.createElement("div");
    wrap.className = "flag";
    wrap.innerHTML = "<canvas></canvas>";
    flagsEl.appendChild(wrap);
    makeFlag($("canvas", wrap), src, { seed: i * 1.7, amp: 0.03 + i * 0.006, speed: 1.1 + i * 0.2 });
  });
  const setTilt = (x, y) => $$(".flag", flagsEl).forEach((f, i) => {
    const k = (i + 1) * 0.6;
    f.style.transform = `translate3d(${x * 14 * k}px, ${y * 10 * k}px, 0) rotateY(${-18 + x * 10}deg) rotateX(${6 - y * 6}deg) rotateZ(${-4 + i * 3}deg)`;
  });
  setTilt(0, 0);
  if (!reduce) window.addEventListener("pointermove", (e) => setTilt(e.clientX / innerWidth - 0.5, e.clientY / innerHeight - 0.5), { passive: true });
  if (!reduce) requestAnimationFrame(loop); else setTimeout(() => flags.forEach((f) => f.draw(0)), 600);

  // hero title, word by word
  const ht = $("#heroTitle");
  ht.innerHTML = ST.hero.split(" ").map((w, i) => `<span class="w" style="transition-delay:${0.25 + i * 0.05}s">${esc(w)}</span>`).join(" ");

  /* ---------------------------------------------------------- statement + about */
  $("#statement").innerHTML = esc(ST.statement).replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, '<a href="$2">$1</a>');
  $("#roles").innerHTML = S.roles.slice(0, 7).map((r) => `
    <li class="reveal"><span class="d">${esc(r.dates)}</span><div><b>${esc(r.title)}</b><span>${esc(r.company)} · ${esc(r.where)}</span></div></li>`).join("");
  const ed = S.education[0];
  $("#facts").innerHTML = [
    { h: "Education", p: `${ed.title} — ${ed.sub} (${ed.meta})` },
    { h: "Leadership", p: S.expertise[0].text },
    { h: "AI & Automation", p: S.expertise[2].text },
    { h: "Tools", p: S.expertise[4].text }
  ].map((f) => `<div class="reveal"><h4>${esc(f.h)}</h4><p>${esc(f.p)}</p></div>`).join("");

  /* ---------------------------------------------------------- services accordion */
  const svcEl = $("#services");
  svcEl.innerHTML = ST.services.map((s, i) => `
    <div class="svc" data-i="${i}">
      <button class="svc-head" aria-expanded="false"><h2><span class="n">0${i + 1}</span>${esc(s.title)}</h2><small>[view details]</small></button>
      <div class="svc-body"><div><div class="svc-inner">
        <div class="svc-flag"><canvas></canvas></div>
        <div><ul class="svc-list">${s.items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul><a class="svc-more" href="${s.to}">see the work</a></div>
      </div></div></div>
    </div>`).join("");
  $$(".svc", svcEl).forEach((el) => {
    const head = $(".svc-head", el), s = ST.services[+el.dataset.i];
    head.addEventListener("click", () => {
      const open = !el.classList.contains("open");
      $$(".svc.open", svcEl).forEach((o) => { if (o !== el) { o.classList.remove("open"); $(".svc-head", o).setAttribute("aria-expanded", "false"); $("small", o).textContent = "[view details]"; } });
      el.classList.toggle("open", open);
      head.setAttribute("aria-expanded", open);
      $("small", el).textContent = open ? "[close]" : "[view details]";
      if (open && !el.flag) { el.flag = makeFlag($(".svc-flag canvas", el), s.img, { amp: 0.05, speed: 1.4 }); setTimeout(() => el.flag.resize(), 750); }
    });
  });

  /* ---------------------------------------------------------- works */
  const projectBySlug = (slug) => slug === ST.caseStudy.slug ? Object.assign({ isCase: true }, ST.caseStudy) : S.projects.find((p) => p.slug === slug);
  const works = ST.works.map(projectBySlug).filter(Boolean);
  $("#workList").innerHTML = works.map((p) => `
    <a class="work" href="#/work/${p.slug}">
      <img src="${p.cover}" alt="${esc(p.title)}" loading="lazy" />
      <span class="tg">${esc(p.tileTags || p.tags)}</span>
      <h3>${esc(p.title)}</h3>
    </a>`).join("");

  /* ---------------------------------------------------------- reels */
  let filter = "ALL";
  const chips = $("#chips"), strip = $("#reelStrip");
  chips.innerHTML = S.reelFilters.filter((f) => f === "ALL" || S.reels.some((r) => r.cat === f))
    .map((f) => `<button class="chip${f === "ALL" ? " on" : ""}" data-f="${f}">${esc(f)}</button>`).join("");
  const renderReels = () => {
    const list = S.reels.filter((r) => filter === "ALL" || r.cat === filter);
    strip.innerHTML = list.map((r) => `
      <a class="reel" href="https://www.instagram.com/reel/${r.post}/" target="_blank" rel="noopener">
        <div class="cv"><img src="assets/reel-${r.post.replace(/[^A-Za-z0-9]/g, "_")}.webp" alt="Reel by @${esc(r.handle)}" loading="lazy" draggable="false" />
          <span class="cat">${esc(r.cat)}</span>${r.likes ? `<span class="stats">♥ ${esc(r.likes)} · 💬 ${esc(r.comments)}</span>` : ""}</div>
        <p>@${esc(r.handle)}<span>View on Instagram ↗</span></p>
      </a>`).join("");
    strip.scrollLeft = 0;
  };
  chips.addEventListener("click", (e) => {
    const b = e.target.closest(".chip"); if (!b) return;
    filter = b.dataset.f; $$(".chip", chips).forEach((c) => c.classList.toggle("on", c === b)); renderReels();
  });
  renderReels();
  // drag to scroll (mouse); touch scrolls natively
  let sd = null;
  strip.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") return; sd = { x: e.clientX, l: strip.scrollLeft, moved: false }; });
  window.addEventListener("pointermove", (e) => { if (!sd) return; const dx = e.clientX - sd.x; if (Math.abs(dx) > 4) { sd.moved = true; strip.classList.add("dragging"); } strip.scrollLeft = sd.l - dx; });
  window.addEventListener("pointerup", () => { setTimeout(() => { sd = null; strip.classList.remove("dragging"); }, 0); });
  strip.addEventListener("click", (e) => { if (sd?.moved) e.preventDefault(); }, true);

  /* ---------------------------------------------------------- contact */
  const mail = $("#mail"); mail.textContent = S.email; mail.href = "mailto:" + S.email;
  const phone = $("#phone"); phone.textContent = S.phone; phone.href = S.phoneHref;
  $("#socials").innerHTML = ST.socials.map((s) => `<a href="${link(s.key)}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join("");
  $("#wordmark").innerHTML = [...ST.wordmark].map((ch) => `<span>${ch === " " ? "&nbsp;" : esc(ch)}</span>`).join("");
  $("#year").textContent = new Date().getFullYear();

  /* ---------------------------------------------------------- reveal on scroll */
  const rv = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("seen"); rv.unobserve(e.target); } }), { threshold: 0.12 });
  $$(".reveal, .work").forEach((el) => rv.observe(el));

  /* ---------------------------------------------------------- "Leave with a mark" paper game */
  (() => {
    const cv = $("#paper"), ctx = cv.getContext("2d");
    const btnUnfold = $("#unfold"), btnCut = $("#cutForMe");
    const SIZE = 560;
    const fit = () => { const d = Math.min(devicePixelRatio || 1, 2); cv.width = cv.height = SIZE * d; ctx.setTransform(d, 0, 0, d, 0, 0); };
    fit();
    let cuts = [], cur = null, open = 0, target = 0, anim = 0;
    const paper = "#e3d9be", paperDark = "#cfc3a3";
    // folded view: wedge (0,0)-(1,0)-(1,-1) drawn as a big right triangle
    const F = { ox: 90, oy: 470, s: 380 };
    const toLocal = (e) => { const r = cv.getBoundingClientRect(); const x = ((e.clientX - r.left) / r.width) * SIZE, y = ((e.clientY - r.top) / r.height) * SIZE; return [(x - F.ox) / F.s, (y - F.oy) / F.s]; };
    const wedge = (c) => { c.beginPath(); c.moveTo(0, 0); c.lineTo(1, 0); c.lineTo(1, -1); c.closePath(); };
    const strokeCuts = (c, w) => {
      c.lineCap = c.lineJoin = "round"; c.lineWidth = w;
      cuts.forEach((pl) => { if (pl.length < 2) return; c.beginPath(); c.moveTo(pl[0][0], pl[0][1]); pl.forEach((p) => c.lineTo(p[0], p[1])); c.stroke(); });
    };
    const layer = document.createElement("canvas"); layer.width = layer.height = SIZE * 2; const lc = layer.getContext("2d");
    const SYM = [[1,0,0,1],[0,1,1,0],[-1,0,0,1],[0,1,-1,0],[1,0,0,-1],[0,-1,1,0],[-1,0,0,-1],[0,-1,-1,0]];
    const draw = () => {
      lc.setTransform(1, 0, 0, 1, 0, 0); lc.clearRect(0, 0, layer.width, layer.height);
      const k = layer.width / SIZE, p = open;
      if (p < 1) { // folded
        lc.save(); lc.globalAlpha = 1 - p;
        lc.setTransform(k * F.s, 0, 0, k * F.s, k * F.ox, k * F.oy);
        wedge(lc); const g = lc.createLinearGradient(0, 0, 1, -1); g.addColorStop(0, paper); g.addColorStop(1, paperDark); lc.fillStyle = g; lc.fill();
        lc.globalCompositeOperation = "destination-out"; lc.save(); wedge(lc); lc.clip(); strokeCuts(lc, 0.045); lc.restore();
        lc.restore();
      }
      if (p > 0) { // unfolded square, cuts mirrored 8 ways
        const s = 150 + p * 60;
        lc.save(); lc.globalAlpha = p;
        lc.setTransform(k * s, 0, 0, k * s, k * SIZE / 2, k * SIZE / 2);
        lc.fillStyle = paper; lc.fillRect(-1, -1, 2, 2);
        lc.globalCompositeOperation = "destination-out";
        SYM.forEach(([a, b, c2, d]) => { lc.save(); lc.transform(a, b, c2, d, 0, 0); wedge(lc); lc.clip(); strokeCuts(lc, 0.045); lc.restore(); });
        lc.restore();
      }
      ctx.clearRect(0, 0, SIZE, SIZE);
      ctx.save(); ctx.shadowColor = "rgba(0,0,0,.18)"; ctx.shadowBlur = 30; ctx.shadowOffsetY = 14;
      ctx.drawImage(layer, 0, 0, SIZE, SIZE); ctx.restore();
      if (p === 0 && !cuts.length) { ctx.fillStyle = "rgba(0,0,0,.35)"; ctx.font = "500 13px Satoshi, sans-serif"; ctx.fillText("drag across the paper ✂", F.ox + F.s * 0.42, F.oy - 18); }
    };
    const animate = () => {
      cancelAnimationFrame(anim);
      const step = () => { open += (target - open) * 0.12; if (Math.abs(target - open) < 0.003) open = target; draw(); if (open !== target) anim = requestAnimationFrame(step); };
      step();
    };
    cv.addEventListener("pointerdown", (e) => { if (target !== 0) return; cur = [toLocal(e)]; cuts.push(cur); cv.setPointerCapture(e.pointerId); });
    cv.addEventListener("pointermove", (e) => { if (!cur) return; cur.push(toLocal(e)); draw(); });
    const end = () => { cur = null; };
    cv.addEventListener("pointerup", end); cv.addEventListener("pointercancel", end);
    btnUnfold.addEventListener("click", () => { target = target ? 0 : 1; btnUnfold.textContent = target ? "Fold again" : "Unfold"; if (!target) cuts = []; animate(); });
    btnCut.addEventListener("click", () => {
      cuts = []; const n = 3 + Math.floor(Math.random() * 3);
      for (let i = 0; i < n; i++) {
        const pl = [], x0 = 0.15 + Math.random() * 0.8, y0 = -Math.random() * x0, ang = Math.random() * Math.PI * 2, len = 0.25 + Math.random() * 0.35, bend = (Math.random() - 0.5) * 2;
        for (let j = 0; j <= 14; j++) { const t = j / 14, a = ang + bend * t; pl.push([x0 + Math.cos(a) * len * t, y0 + Math.sin(a) * len * t]); }
        cuts.push(pl);
      }
      target = 0; open = 0; draw();
      setTimeout(() => { target = 1; btnUnfold.textContent = "Fold again"; animate(); }, 500);
    });
    new ResizeObserver(() => draw()).observe(cv);
    document.fonts?.ready.then(draw);
    draw();
  })();

  /* ---------------------------------------------------------- project panel (#/work/slug) */
  const panel = $("#panel"), inner = $("#panelInner");
  let lastScroll = 0;
  const openProject = (slug) => {
    const p = projectBySlug(slug); if (!p) return false;
    const i = works.findIndex((w) => w.slug === slug), next = works[(i + 1) % works.length];
    let gallery;
    if (p.isCase) {
      gallery = `<div class="p-gallery"><figure class="site-shot"><img src="${p.cover}" alt="whichrealestateagent.com.au" /></figure></div>`;
    } else {
      const grid = p.layout === "grid";
      gallery = `<div class="p-gallery${grid ? " grid" : ""}">${p.items.map((it, k) => `
        <figure style="aspect-ratio:${it.film ? "16/9" : it.w ? `${it.w}/${it.h}` : `1040/${it.h}`}"><img src="${it.src}" alt="${esc(p.title)} — ${k + 1}" loading="${k < 2 ? "eager" : "lazy"}" />${it.film ? '<span class="film">FILM STILL</span>' : ""}</figure>`).join("")}</div>`;
    }
    inner.innerHTML = `
      <button class="p-close" data-close>Close ✕</button>
      <p class="p-tags">${esc(p.tags)}</p>
      <h2 class="p-title">${esc(p.title)}</h2>
      ${p.blurb ? `<p class="p-blurb">${esc(p.blurb)}</p>` : `<p class="p-blurb">${p.items.length} pieces · scroll to view the full set.</p>`}
      ${p.isCase ? `<div class="p-meta"><div><small>ROLE</small>${esc(p.role)}</div><div><small>CLIENT</small>${esc(p.client)}</div></div>
        <div class="p-actions"><a class="btn" href="${link("caseStudyLive")}" target="_blank" rel="noopener">View live website ↗</a><a class="btn" href="${link("caseStudyFigma")}" target="_blank" rel="noopener">Figma case study ↗</a></div>` : ""}
      ${gallery}
      <div class="p-next"><span>Next project</span><a href="#/work/${next.slug}">${esc(next.title)} →</a></div>`;
    if (!panel.classList.contains("open")) lastScroll = scrollY;
    panel.classList.add("open"); panel.setAttribute("aria-hidden", "false"); panel.scrollTop = 0;
    document.body.style.overflow = "hidden";
    document.title = `${p.title} — Ayeesha Mae Panotolan`;
    return true;
  };
  const closeProject = () => {
    panel.classList.remove("open"); panel.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    document.title = "Ayeesha Mae Panotolan — Marketing & Creative Director";
  };
  const route = () => {
    const m = location.hash.match(/^#\/work\/([\w-]+)/);
    if (m && openProject(m[1])) return;
    if (panel.classList.contains("open")) { closeProject(); if (!location.hash || location.hash === "#works") scrollTo({ top: lastScroll, behavior: "instant" }); }
  };
  panel.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) location.hash = "works"; });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && panel.classList.contains("open")) location.hash = "works"; });
  window.addEventListener("hashchange", route);
  route();
})();
