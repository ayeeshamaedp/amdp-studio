/* =========================================================================
   AMDP — studio-style portfolio behaviour (all pages)
   Each page sets <body data-page="..."> and this file builds what it needs.
   ========================================================================= */
(() => {
  const S = window.SITE, ST = window.STUDIO;
  const PAGE = document.body.dataset.page;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const esc = (t = "") => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const link = (k) => S.links[k] || S.links.behance;
  const linkify = (t) => esc(t).replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, '<a href="$2">$1</a>');
  const projectBySlug = (slug) => slug === ST.caseStudy.slug ? Object.assign({ isCase: true }, ST.caseStudy) : S.projects.find((p) => p.slug === slug);
  const works = ST.works.map(projectBySlug).filter(Boolean);
  const blurb = (p) => p.blurb || ST.blurbs[p.slug] || "";
  const altImg = (p) => (p.isCase ? p.cover : (p.items.find((it) => it.src !== p.cover && !it.film) || p.items[0]).src);

  /* ============================================================ shell: nav, footer, clock */
  const here = location.pathname.replace(/\.html$/, "").replace(/\/$/, "") || "/";
  const navLinks = [["/about", "About me"], ["/services", "What I do"], ["/works", "Works"], ["/contact", "Get in touch"]];
  $("#nav-slot").outerHTML = `
    <header class="nav" id="nav">
      <a class="logo" href="/" aria-label="Home">amdp<i>®</i></a>
      <nav class="links" id="links">${navLinks.map(([h, t]) => `<a href="${h}"${here.startsWith(h) ? ' aria-current="page"' : ""}>${t}</a>`).join("")}</nav>
      <button class="menu-btn" id="menuBtn" aria-expanded="false" aria-controls="links">Menu</button>
    </header>`;
  $("#footer-slot").outerHTML = `
    <footer class="footer cells" id="contact">
      ${PAGE === "contact" ? "" : `<div class="say">
        <p class="say-hi">Say hi,</p>
        <a class="say-mail" href="mailto:${esc(S.email)}">${esc(S.email)}</a>
        <a class="say-phone" href="${S.phoneHref}">${esc(S.phone)}</a>
      </div>`}
      <div class="mark-game">
        <div class="mark-copy">
          <h3>Leave with a mark</h3>
          <p>Slash across the folded sheet. Every cut repeats eight times when it opens.</p>
          <div class="mark-btns"><button id="unfold" class="btn solid">Unfold</button><button id="cutForMe" class="btn">Cut for me</button></div>
        </div>
        <canvas id="paper" width="560" height="560" aria-label="Paper cutting game"></canvas>
      </div>
      <div class="foot-socials">${ST.socials.map((s) => `<a href="${link(s.key)}" target="_blank" rel="noopener">${esc(s.label)}</a>`).join("")}</div>
      <div class="wordmark">${[...ST.wordmark].map((ch) => `<span>${ch === " " ? "&nbsp;" : esc(ch)}</span>`).join("")}</div>
      <p class="legal">© ${new Date().getFullYear()} Ayeesha Mae Panotolan · Quezon City, Philippines</p>
    </footer>`;

  const nav = $("#nav"), menuBtn = $("#menuBtn");
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("menu-open");
    menuBtn.textContent = open ? "Close" : "Menu";
    menuBtn.setAttribute("aria-expanded", open);
    document.body.style.overflow = open ? "hidden" : "";
  });

  // live clock, bottom right (like the reference)
  const lc = $("#liveClock");
  const tickClock = () => { lc.textContent = `${ST.city}. ${new Date().toLocaleTimeString("en-GB", { timeZone: ST.timeZone, hour12: false })}`; };
  tickClock(); setInterval(tickClock, 1000);

  // loader (once per visit) + page-leave fade
  const loader = $("#loader");
  const firstVisit = !sessionStorage.getItem("amdp-seen");
  const ready = () => { loader.classList.add("done"); document.body.classList.add("ready"); sessionStorage.setItem("amdp-seen", "1"); };
  if (firstVisit) { addEventListener("load", () => setTimeout(ready, 350)); setTimeout(ready, 1600); }
  else { loader.classList.add("quick"); requestAnimationFrame(() => requestAnimationFrame(ready)); }
  document.addEventListener("click", (e) => {
    const a = e.target.closest("a[href]");
    if (!a || a.target === "_blank" || e.metaKey || e.ctrlKey || e.shiftKey) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || url.pathname === location.pathname) return;
    e.preventDefault();
    document.body.classList.add("leaving");
    setTimeout(() => (location.href = url.href), reduce ? 0 : 320);
  });
  addEventListener("pageshow", (e) => { if (e.persisted) document.body.classList.remove("leaving"); });

  // reveal on scroll
  const rv = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("seen"); rv.unobserve(e.target); } }), { threshold: 0.12 });
  const observeReveals = () => $$(".reveal:not(.seen), .work:not(.seen), .w-tile:not(.seen)").forEach((el) => rv.observe(el));

  /* ============================================================ cloth "flags" */
  class Flag {
    constructor(canvas, src, opts = {}) {
      this.c = canvas; this.ctx = canvas.getContext("2d");
      this.o = Object.assign({ amp: 0.035, freq: 4.2, speed: 1.6, strips: 70, seed: Math.random() * 10, alpha: 1 }, opts);
      this.img = new Image(); this.img.decoding = "async";
      this.img.onload = () => { this.ready = true; this.resize(); this.draw(0); };
      this.img.src = src; this.visible = true;
    }
    resize() { const r = this.c.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); this.c.width = Math.max(2, Math.round(r.width * d)); this.c.height = Math.max(2, Math.round(r.height * d)); }
    draw(t) {
      if (!this.ready) return;
      const { ctx, c, img, o } = this, W = c.width, H = c.height;
      const pad = H * o.amp * 1.6, ih = H - pad * 2;
      const ir = img.width / img.height, cr = W / ih;
      let sw = img.width, sh = img.height, sx = 0, sy = 0;
      if (ir > cr) { sw = img.height * cr; sx = (img.width - sw) / 2; } else { sh = img.width / cr; sy = (img.height - sh) / 2; }
      ctx.clearRect(0, 0, W, H); ctx.globalAlpha = o.alpha;
      const n = o.strips, dw = W / n, dsw = sw / n, time = t * 0.001 * o.speed + o.seed;
      for (let i = 0; i < n; i++) {
        const u = i / n, ph = u * o.freq - time, pin = Math.min(1, u * 1.6 + 0.08);
        const dy = Math.sin(ph) * H * o.amp * pin, st = 1 + Math.cos(ph) * 0.02 * pin, y = pad + dy - (ih * (st - 1)) / 2;
        ctx.drawImage(img, sx + i * dsw, sy, dsw + 0.5, sh, i * dw, y, dw + 0.6, ih * st);
        const shade = Math.cos(ph) * pin;
        ctx.fillStyle = shade > 0 ? `rgba(255,255,255,${shade * 0.16})` : `rgba(0,0,0,${-shade * 0.2})`;
        ctx.fillRect(i * dw, y, dw + 0.6, ih * st);
      }
      ctx.globalAlpha = 1;
    }
  }
  const flags = [];
  const flagIO = new IntersectionObserver((es) => es.forEach((e) => { const f = flags.find((x) => x.c === e.target); if (f) f.visible = e.isIntersecting; }));
  const makeFlag = (canvas, src, opts) => { const f = new Flag(canvas, src, opts); flags.push(f); flagIO.observe(canvas); return f; };
  const frame = (t) => { flags.forEach((f) => f.visible && f.draw(t)); requestAnimationFrame(frame); };
  if (!reduce) requestAnimationFrame(frame);
  addEventListener("resize", () => flags.forEach((f) => f.resize()));

  /* ============================================================ reels strip (home + works) */
  const buildReels = () => {
    const chips = $("#chips"), strip = $("#reelStrip"); if (!strip) return;
    let filter = "ALL";
    chips.innerHTML = S.reelFilters.filter((f) => f === "ALL" || S.reels.some((r) => r.cat === f)).map((f) => `<button class="chip${f === "ALL" ? " on" : ""}" data-f="${f}">${esc(f)}</button>`).join("");
    const render = () => {
      strip.innerHTML = S.reels.filter((r) => filter === "ALL" || r.cat === filter).map((r) => `
        <a class="reel" href="https://www.instagram.com/reel/${r.post}/" target="_blank" rel="noopener">
          <div class="cv"><img src="assets/reel-${r.post.replace(/[^A-Za-z0-9]/g, "_")}.webp" alt="Reel by @${esc(r.handle)}" loading="lazy" draggable="false" />
            <span class="cat">${esc(r.cat)}</span>${r.likes ? `<span class="stats">♥ ${esc(r.likes)} · 💬 ${esc(r.comments)}</span>` : ""}</div>
          <p>@${esc(r.handle)}<span>View on Instagram ↗</span></p>
        </a>`).join("");
      strip.scrollLeft = 0;
    };
    chips.addEventListener("click", (e) => { const b = e.target.closest(".chip"); if (!b) return; filter = b.dataset.f; $$(".chip", chips).forEach((c) => c.classList.toggle("on", c === b)); render(); });
    render();
    let sd = null;
    strip.addEventListener("pointerdown", (e) => { if (e.pointerType === "mouse") sd = { x: e.clientX, l: strip.scrollLeft, moved: false }; });
    addEventListener("pointermove", (e) => { if (!sd) return; const dx = e.clientX - sd.x; if (Math.abs(dx) > 4) { sd.moved = true; strip.classList.add("dragging"); } strip.scrollLeft = sd.l - dx; });
    addEventListener("pointerup", () => setTimeout(() => { sd = null; strip.classList.remove("dragging"); }, 0));
    strip.addEventListener("click", (e) => { if (sd?.moved) e.preventDefault(); }, true);
  };

  /* ============================================================ hover cards for {{keywords}} */
  const termify = (t) => esc(t).replace(/\{\{([^}]+)\}\}/g, (_, k) => `<span class="term" tabindex="0">${k}<span class="term-pop">${esc(ST.terms[k] || "")}</span></span>`);

  /* ============================================================ HOME */
  if (PAGE === "index") {
    // cursor-reactive dot field
    const dc = $("#dots"), dctx = dc.getContext("2d");
    let mx = -999, my = -999, dW = 0, dH = 0;
    const sizeDots = () => { const r = dc.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); dW = r.width; dH = r.height; dc.width = dW * d; dc.height = dH * d; dctx.setTransform(d, 0, 0, d, 0, 0); };
    sizeDots(); addEventListener("resize", sizeDots);
    $("#hero").addEventListener("pointermove", (e) => { const r = dc.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; });
    $("#hero").addEventListener("pointerleave", () => { mx = my = -999; });
    let dotsOn = true;
    new IntersectionObserver(([e]) => (dotsOn = e.isIntersecting)).observe(dc);
    const drawDots = () => {
      if (dotsOn) {
        dctx.clearRect(0, 0, dW, dH);
        const g = 22, R = 170;
        for (let y = g / 2; y < dH; y += g) for (let x = g / 2; x < dW; x += g) {
          const d = Math.hypot(x - mx, y - my), k = Math.max(0, 1 - d / R);
          const push = k * k * 6, ang = Math.atan2(y - my, x - mx);
          dctx.fillStyle = `rgba(0,0,0,${0.08 + k * 0.42})`;
          dctx.beginPath(); dctx.arc(x + Math.cos(ang) * push, y + Math.sin(ang) * push, 1 + k * 1.3, 0, 6.283); dctx.fill();
        }
      }
      requestAnimationFrame(drawDots);
    };
    reduce ? setTimeout(drawDots, 0) : requestAnimationFrame(drawDots);

    // hero flags (the front one is see-through, so the headline reads through it)
    const flagsEl = $("#flags");
    ST.heroImages.forEach((src, i) => {
      const w = document.createElement("div"); w.className = "flag"; w.innerHTML = "<canvas></canvas>"; flagsEl.appendChild(w);
      makeFlag($("canvas", w), src, { seed: i * 1.7, amp: 0.03 + i * 0.006, speed: 1.1 + i * 0.2, alpha: i === 2 ? 0.9 : 1 });
    });
    const tilt = (x, y) => $$(".flag", flagsEl).forEach((f, i) => { const k = (i + 1) * 0.6; f.style.transform = `translate3d(${x * 14 * k}px, ${y * 10 * k}px, 0) rotateY(${-18 + x * 10}deg) rotateX(${6 - y * 6}deg) rotateZ(${-4 + i * 3}deg)`; });
    tilt(0, 0);
    if (!reduce) addEventListener("pointermove", (e) => tilt(e.clientX / innerWidth - 0.5, e.clientY / innerHeight - 0.5), { passive: true });
    if (reduce) setTimeout(() => flags.forEach((f) => f.draw(0)), 600);
    $("#heroTitle").innerHTML = ST.hero.split(" ").map((w, i) => `<span class="w" style="transition-delay:${0.25 + i * 0.05}s">${esc(w)}</span>`).join(" ");

    $("#statement").innerHTML = linkify(ST.statement);

    // services accordion
    const svcEl = $("#services");
    svcEl.innerHTML = ST.services.map((s, i) => `
      <div class="svc" data-i="${i}">
        <button class="svc-head" aria-expanded="false"><h2><span class="n">0${i + 1}</span>${esc(s.title)}</h2><small>[view details]</small></button>
        <div class="svc-body"><div><div class="svc-inner">
          <div class="svc-flag"><canvas></canvas></div>
          <div><ul class="svc-list">${s.items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul><a class="svc-more" href="/services#${s.id}">get more details</a></div>
        </div></div></div>
      </div>`).join("");
    $$(".svc", svcEl).forEach((el) => {
      const head = $(".svc-head", el), s = ST.services[+el.dataset.i];
      head.addEventListener("click", () => {
        const open = !el.classList.contains("open");
        $$(".svc.open", svcEl).forEach((o) => { if (o !== el) { o.classList.remove("open"); $(".svc-head", o).setAttribute("aria-expanded", "false"); $("small", o).textContent = "[view details]"; } });
        el.classList.toggle("open", open); head.setAttribute("aria-expanded", open);
        $("small", el).textContent = open ? "[close]" : "[view details]";
        if (open && !el.flag) { el.flag = makeFlag($(".svc-flag canvas", el), s.img, { amp: 0.05, speed: 1.4 }); setTimeout(() => el.flag.resize(), 750); }
      });
    });

    // works: hover reveals the description; a "View project" pill follows the cursor
    $("#workList").innerHTML = works.map((p) => `
      <div class="work-row">
        <a class="work" href="/works/${p.slug}">
          <img class="w-a" src="${p.cover}" alt="${esc(p.title)}" loading="lazy" />
          <img class="w-b" src="${altImg(p)}" alt="" loading="lazy" aria-hidden="true" />
          <h3>${esc(p.title)}</h3>
          <span class="pill">View project</span>
        </a>
        <h3 class="w-out" aria-hidden="true">${esc(p.title)}</h3>
        <div class="w-info"><span class="arr">↗</span><p class="w-tags">${esc((p.tileTags || p.tags).replace(/ · /g, ", ").toLowerCase().replace(/(^|, )\w/g, (m) => m.toUpperCase()))}</p><p>${esc(blurb(p))}</p></div>
      </div>`).join("");
    if (fine) $$(".work").forEach((card) => {
      const pill = $(".pill", card);
      card.addEventListener("pointermove", (e) => { const r = card.getBoundingClientRect(); pill.style.transform = `translate(${e.clientX - r.left}px, ${e.clientY - r.top}px) translate(-50%, -50%)`; });
    });
    buildReels();
  }

  /* ============================================================ ABOUT */
  if (PAGE === "about") {
    $("#aboutIntro").innerHTML = linkify(ST.aboutIntro);
    $("#aboutMore").textContent = ST.aboutMore;
    $("#personIcons").innerHTML = `
      <a href="${link("linkedin")}" target="_blank" rel="noopener" aria-label="LinkedIn"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7"/></svg></a>
      <a href="${link("behance")}" target="_blank" rel="noopener" aria-label="Behance"><svg viewBox="0 0 24 24"><path d="M3 7h5a2.5 2.5 0 0 1 0 5H3zM3 12h5.5a2.5 2.5 0 0 1 0 5H3zM14 8h5M13.5 14h7a3.5 3.5 0 1 0-1 2.5"/></svg></a>
      <a href="mailto:${esc(S.email)}" aria-label="Email"><svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg></a>`;
    $("#roles").innerHTML = S.roles.slice(0, 7).map((r) => `<li class="reveal"><span class="d">${esc(r.dates)}</span><div><b>${esc(r.title)}</b><span>${esc(r.company)} · ${esc(r.where)}</span></div></li>`).join("");
    const ed = S.education[0];
    $("#facts").innerHTML = [{ h: "Education", p: `${ed.title} — ${ed.sub} (${ed.meta})` }, { h: "Leadership", p: S.expertise[0].text }, { h: "AI & Automation", p: S.expertise[2].text }, { h: "Tools", p: S.expertise[4].text }]
      .map((f) => `<div class="reveal"><h4>${esc(f.h)}</h4><p>${esc(f.p)}</p></div>`).join("");

    // sketch → mark, driven by scroll
    $("#markText").textContent = ST.markText;
    $("#markArt").innerHTML = `
      <svg viewBox="0 0 600 600" aria-label="amdp mark">
        <defs><filter id="pencil"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="5"/></filter></defs>
        <circle class="m-ring s" cx="300" cy="300" r="250" filter="url(#pencil)"/>
        <circle class="m-ring s two" cx="303" cy="298" r="246" filter="url(#pencil)"/>
        ${[0, 1, 2, 3, 4].map((i) => `<line class="m-guide s" x1="${70 + i * 6}" y1="${180 + i * 60}" x2="${530 - i * 6}" y2="${180 + i * 60}" filter="url(#pencil)"/>`).join("")}
        <text class="m-word s" x="300" y="345" text-anchor="middle" filter="url(#pencil)">amdp</text>
        <circle class="m-fill" cx="300" cy="300" r="250"/>
        <text class="m-solid" x="300" y="345" text-anchor="middle">amdp</text>
        <text class="m-reg" x="455" y="250">®</text>
      </svg>`;
    const sec = $("#markSec"), art = $("#markArt"), mt = $("#markText");
    const onMark = () => {
      const r = sec.getBoundingClientRect(), total = r.height - innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / Math.max(1, total)));
      art.style.setProperty("--draw", Math.min(1, p / 0.55));
      art.style.setProperty("--solid", Math.min(1, Math.max(0, (p - 0.55) / 0.3)));
      mt.textContent = p > 0.62 ? ST.markText2 : ST.markText;
    };
    addEventListener("scroll", onMark, { passive: true }); onMark();

    // time-zone overlap chart (my hours shown in the visitor's time)
    const visTZ = Intl.DateTimeFormat().resolvedOptions().timeZone;
    const offsetH = (tz) => { const d = new Date(); const a = new Date(d.toLocaleString("en-US", { timeZone: tz })); const b = new Date(d.toLocaleString("en-US", { timeZone: "UTC" })); return (a - b) / 3600000; };
    const diff = offsetH(visTZ) - offsetH(ST.timeZone);   // visitor minus Manila
    const [ws, we] = ST.workHours;
    const mine = new Set(), yours = new Set();
    for (let h = ws; h < we; h++) mine.add(((h + diff) % 24 + 24) % 24 | 0);
    for (let h = 9; h < 18; h++) yours.add(h);
    const overlap = [...mine].filter((h) => yours.has(h)).sort((a, b) => a - b);
    const fmt = (h) => { const hh = ((h % 24) + 24) % 24; return `${hh % 12 || 12}${hh < 12 ? " am" : " pm"}`; };
    const same = Math.abs(diff) < 0.01;
    $("#tzSub").textContent = same
      ? "You’re in the same time zone as me — we share the whole working day."
      : `Quezon City is home. For you in ${visTZ.replace(/_/g, " ").split("/").pop()}, I’m ${Math.abs(diff)} hour${Math.abs(diff) === 1 ? "" : "s"} ${diff > 0 ? "behind" : "ahead"}, so work keeps moving while you’re offline.`;
    const row = (label, set, cls) => `<p class="tz-l">${label}</p><div class="tz-row">${Array.from({ length: 24 }, (_, h) => `<i class="${set.has(h) ? cls : ""}${overlap.includes(h) ? " ov" : ""}"></i>`).join("")}</div>`;
    $("#tz").innerHTML = row("My day, shown in your time", mine, "on") + row("Your working day", yours, "on2") +
      `<div class="tz-axis"><span>12 am</span><span>4 am</span><span>8 am</span><span>12 pm</span><span>4 pm</span><span>8 pm</span><span>12 am</span></div>` +
      (overlap.length ? `<div class="tz-box" style="--a:${overlap[0]};--n:${overlap.length}"><span>${overlap.length} hours together</span></div>` : "");
    $("#tzNote").textContent = overlap.length
      ? `We overlap from ${fmt(overlap[0])} to ${fmt(overlap[overlap.length - 1] + 1)} your time, about ${overlap.length} hours a day.`
      : "Our days don’t overlap much, so I work async and reply first thing in my morning.";
    $("#clientsWhere").textContent = ST.clientsWhere;
    $("#howRemote").textContent = ST.howRemote;
  }

  /* ============================================================ SERVICES */
  if (PAGE === "services") {
    $("#svcPage").innerHTML = ST.services.map((s) => `
      <section class="sv cells" id="${s.id}">
        <h1 class="sv-title reveal">${esc(s.title)}</h1>
        <p class="sv-intro reveal">${termify(s.intro)}</p>
        <div class="sv-rows">${s.rows.map((r) => `
          <div class="sv-row">
            <button class="sv-row-head" aria-expanded="false"><b>${esc(r.name)}</b><span class="ln">${esc(r.line)}</span><span class="price">Quote on request</span><span class="det">Details <i>+</i></span></button>
            <div class="sv-row-body"><div><p>${esc(r.details)}</p><a class="btn" href="/contact?interest=${encodeURIComponent(s.title)}">Ask about ${esc(r.name.toLowerCase())}</a></div></div>
          </div>`).join("")}</div>
        <div class="sv-also"><h4>Also available</h4><p>${esc(s.also)} Priced on request.</p></div>
        <div class="sv-recent-head"><span>[Recent works]</span><a href="/works">view more</a></div>
        <div class="sv-recent">${s.works.map(projectBySlug).filter(Boolean).map((p) => `
          <a class="w-tile" href="/works/${p.slug}"><img src="${p.cover}" alt="${esc(p.title)}" loading="lazy" /><h3>${esc(p.title)}</h3></a>`).join("")}</div>
      </section>`).join("");
    $$(".sv-row-head").forEach((b) => b.addEventListener("click", () => {
      const row = b.parentElement, open = !row.classList.contains("open");
      row.classList.toggle("open", open); b.setAttribute("aria-expanded", open); $("i", b).textContent = open ? "–" : "+";
    }));
    if (location.hash) setTimeout(() => $(location.hash)?.scrollIntoView({ behavior: "smooth" }), 500);
  }

  /* ============================================================ WORKS */
  if (PAGE === "works") {
    $("#worksGrid").innerHTML = works.map((p) => `
      <a class="w-tile" href="/works/${p.slug}"><img src="${p.cover}" alt="${esc(p.title)}" loading="lazy" /><h3>${esc(p.title)}</h3></a>`).join("");
    buildReels();
  }

  /* ============================================================ PROJECT */
  if (PAGE === "project") {
    const slug = (location.pathname.match(/\/works\/([\w-]+)/) || [])[1] || new URLSearchParams(location.search).get("slug") || works[0].slug;
    const p = projectBySlug(slug);
    const root = $("#projectPage");
    if (!p) {
      root.innerHTML = `<section class="pj-missing"><h1>That project isn’t here.</h1><a class="btn" href="/works">See all works</a></section>`;
    } else {
      document.title = `${p.title} — Ayeesha Mae Panotolan`;
      const i = works.findIndex((w) => w.slug === p.slug), next = works[(i + 1) % works.length];
      const items = p.isCase ? [] : p.items;
      const hero = p.isCase ? p.cover : (items.find((it) => it.src === p.cover) ? p.cover : items[0].src);
      const rest = items.filter((it) => it.src !== hero);
      // pair images two by two; an odd last one spans full width; pairs become little carousels on phones
      const pairs = []; for (let k = 0; k < rest.length; k += 2) pairs.push(rest.slice(k, k + 2));
      const tags = (p.tags || "").split(" · ").map((t) => t.charAt(0) + t.slice(1).toLowerCase());
      root.innerHTML = `
        <section class="pj-hero"><img src="${hero}" alt="${esc(p.title)}" /></section>
        <section class="pj-meta cells">
          <h1 class="pj-title reveal">${esc(p.title)}</h1>
          <div class="pj-table reveal">
            ${p.isCase ? `<span>Client :</span><span>${esc(p.client)}</span><span>Role :</span><span>${esc(p.role)}</span><span>Website :</span><span><a href="${link("caseStudyLive")}" target="_blank" rel="noopener">whichrealestateagent.com.au ↗</a></span>` : `<span>Pieces :</span><span>${items.length}</span>`}
            <span>Tags :</span><span>${tags.map(esc).join("<br>")}</span>
            <p class="pj-desc">${esc(blurb(p))}</p>
            ${p.isCase ? `<div class="pj-actions"><a class="btn" href="${link("caseStudyLive")}" target="_blank" rel="noopener">View live website ↗</a><a class="btn" href="${link("caseStudyFigma")}" target="_blank" rel="noopener">Figma case study ↗</a></div>` : ""}
          </div>
        </section>
        ${p.isCase ? `<section class="pj-site"><p class="pj-cap">Scroll inside the window to explore the site.</p><div class="pj-browser"><div class="pj-bar"><i></i><i></i><i></i><span>whichrealestateagent.com.au</span></div><div class="pj-scroll"><img src="${p.cover}" alt="whichrealestateagent.com.au home page" /></div></div></section>` :
          p.layout === "grid" ? `<section class="pj-grid">${rest.map((it) => `<figure class="reveal"><img src="${it.src}" alt="${esc(p.title)}" loading="lazy" /></figure>`).join("")}</section>` :
          `<section class="pj-pairs">${pairs.map((pair) => `
            <div class="pj-wrap"><div class="pj-pair${pair.length === 1 ? " one" : ""}">${pair.map((it) => `<figure class="reveal${it.film ? " film" : ""}"><img src="${it.src}" alt="${esc(p.title)}" loading="lazy" />${it.film ? "<span>FILM STILL</span>" : ""}</figure>`).join("")}</div>
              ${pair.length > 1 ? `<div class="pj-dots"><i class="on"></i><i></i></div>` : ""}</div>`).join("")}</section>`}
        <section class="pj-next"><span>Next project</span><a href="/works/${next.slug}"><img src="${next.cover}" alt="" /><b>${esc(next.title)} →</b></a></section>`;
      // phone carousels: update dots as the pair scrolls sideways
      $$(".pj-wrap").forEach((wrap) => {
        const pair = $(".pj-pair", wrap), dots = $$(".pj-dots i", wrap); if (!dots.length) return;
        pair.addEventListener("scroll", () => { const k = Math.round(pair.scrollLeft / pair.clientWidth); dots.forEach((d, j) => d.classList.toggle("on", j === k)); }, { passive: true });
      });
    }
  }

  /* ============================================================ CONTACT */
  if (PAGE === "contact") {
    const m = $("#cMail"); m.textContent = S.email; m.href = "mailto:" + S.email;
    const ph = $("#cPhone"); ph.textContent = S.phone; ph.href = S.phoneHref;
    const pre = new URLSearchParams(location.search).get("interest");
    $("#cChips").innerHTML = ST.interests.map((t) => `<button type="button" class="c-chip${pre && t.toLowerCase().includes(pre.split(" ")[0].toLowerCase()) ? " on" : ""}">+ ${esc(t)}</button>`).join("");
    $$(".c-chip").forEach((c) => c.addEventListener("click", () => c.classList.toggle("on")));
    $("#cForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const f = e.target, name = f.name.value.trim(), email = f.email.value.trim();
      if (!name || !/^\S+@\S+\.\S+$/.test(email)) { f.classList.add("tried"); (name ? f.email : f.name).focus(); return; }
      const picks = $$(".c-chip.on").map((c) => c.textContent.replace("+ ", ""));
      const body = `Hi Ayeesha,\n\n${f.message.value.trim()}\n\nInterested in: ${picks.join(", ") || "—"}\n\n${name}\n${email}`;
      location.href = `mailto:${S.email}?subject=${encodeURIComponent("New project — " + name)}&body=${encodeURIComponent(body)}`;
    });
  }

  /* ============================================================ "Leave with a mark" paper game (every page) */
  (() => {
    const cv = $("#paper"); if (!cv) return;
    const ctx = cv.getContext("2d"), btnUnfold = $("#unfold"), btnCut = $("#cutForMe"), SIZE = 560;
    const d = Math.min(devicePixelRatio || 1, 2); cv.width = cv.height = SIZE * d; ctx.setTransform(d, 0, 0, d, 0, 0);
    let cuts = [], cur = null, open = 0, target = 0, anim = 0;
    const paper = "#e3d9be", paperDark = "#cfc3a3", F = { ox: 90, oy: 470, s: 380 };
    const toLocal = (e) => { const r = cv.getBoundingClientRect(); const x = ((e.clientX - r.left) / r.width) * SIZE, y = ((e.clientY - r.top) / r.height) * SIZE; return [(x - F.ox) / F.s, (y - F.oy) / F.s]; };
    const wedge = (c) => { c.beginPath(); c.moveTo(0, 0); c.lineTo(1, 0); c.lineTo(1, -1); c.closePath(); };
    const strokeCuts = (c, w) => { c.lineCap = c.lineJoin = "round"; c.lineWidth = w; cuts.forEach((pl) => { if (pl.length < 2) return; c.beginPath(); c.moveTo(pl[0][0], pl[0][1]); pl.forEach((q) => c.lineTo(q[0], q[1])); c.stroke(); }); };
    const layer = document.createElement("canvas"); layer.width = layer.height = SIZE * 2; const lc = layer.getContext("2d");
    const SYM = [[1,0,0,1],[0,1,1,0],[-1,0,0,1],[0,1,-1,0],[1,0,0,-1],[0,-1,1,0],[-1,0,0,-1],[0,-1,-1,0]];
    const draw = () => {
      lc.setTransform(1, 0, 0, 1, 0, 0); lc.clearRect(0, 0, layer.width, layer.height);
      const k = layer.width / SIZE, p = open;
      if (p < 1) { lc.save(); lc.globalAlpha = 1 - p; lc.setTransform(k * F.s, 0, 0, k * F.s, k * F.ox, k * F.oy); wedge(lc); const g = lc.createLinearGradient(0, 0, 1, -1); g.addColorStop(0, paper); g.addColorStop(1, paperDark); lc.fillStyle = g; lc.fill(); lc.globalCompositeOperation = "destination-out"; lc.save(); wedge(lc); lc.clip(); strokeCuts(lc, 0.045); lc.restore(); lc.restore(); }
      if (p > 0) { const s = 150 + p * 60; lc.save(); lc.globalAlpha = p; lc.setTransform(k * s, 0, 0, k * s, k * SIZE / 2, k * SIZE / 2); lc.fillStyle = paper; lc.fillRect(-1, -1, 2, 2); lc.globalCompositeOperation = "destination-out"; SYM.forEach(([a, b, c2, dd]) => { lc.save(); lc.transform(a, b, c2, dd, 0, 0); wedge(lc); lc.clip(); strokeCuts(lc, 0.045); lc.restore(); }); lc.restore(); }
      ctx.clearRect(0, 0, SIZE, SIZE); ctx.save(); ctx.shadowColor = "rgba(0,0,0,.18)"; ctx.shadowBlur = 30; ctx.shadowOffsetY = 14; ctx.drawImage(layer, 0, 0, SIZE, SIZE); ctx.restore();
      if (p === 0 && !cuts.length) { ctx.fillStyle = "rgba(0,0,0,.35)"; ctx.font = "500 13px Satoshi, sans-serif"; ctx.fillText("drag across the paper ✂", F.ox + F.s * 0.42, F.oy - 18); }
    };
    const animate = () => { cancelAnimationFrame(anim); const step = () => { open += (target - open) * 0.12; if (Math.abs(target - open) < 0.003) open = target; draw(); if (open !== target) anim = requestAnimationFrame(step); }; step(); };
    cv.addEventListener("pointerdown", (e) => { if (target !== 0) return; cur = [toLocal(e)]; cuts.push(cur); cv.setPointerCapture(e.pointerId); });
    cv.addEventListener("pointermove", (e) => { if (!cur) return; cur.push(toLocal(e)); draw(); });
    const end = () => { cur = null; }; cv.addEventListener("pointerup", end); cv.addEventListener("pointercancel", end);
    btnUnfold.addEventListener("click", () => { target = target ? 0 : 1; btnUnfold.textContent = target ? "Fold again" : "Unfold"; if (!target) cuts = []; animate(); });
    btnCut.addEventListener("click", () => {
      cuts = []; const n = 3 + Math.floor(Math.random() * 3);
      for (let i = 0; i < n; i++) { const pl = [], x0 = 0.15 + Math.random() * 0.8, y0 = -Math.random() * x0, ang = Math.random() * 6.283, len = 0.25 + Math.random() * 0.35, bend = (Math.random() - 0.5) * 2; for (let j = 0; j <= 14; j++) { const t = j / 14, a = ang + bend * t; pl.push([x0 + Math.cos(a) * len * t, y0 + Math.sin(a) * len * t]); } cuts.push(pl); }
      target = 0; open = 0; draw(); setTimeout(() => { target = 1; btnUnfold.textContent = "Fold again"; animate(); }, 500);
    });
    document.fonts?.ready.then(draw); draw();
  })();

  observeReveals();
})();
