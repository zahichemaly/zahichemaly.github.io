/* Zahi Chemaly · portfolio. Vanilla JS, no build step. */
(() => {
  "use strict";

  const D = window.PORTFOLIO;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => Array.from(el.querySelectorAll(s));
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = matchMedia("(hover: hover) and (pointer: fine)").matches;
  const isMac = /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent);
  const GH = `https://github.com/${D.github}`;
  const repoUrl = (r) => `${GH}/${r}`;
  const color = (lang) => D.langColors[lang] || "#8b8b96";
  const esc = (s) =>
    String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  /* ---------------------------------------------------------------- icons */

  const svg = (d, extra = "") =>
    `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" ${extra}>${d}</svg>`;
  const I = {
    right: svg('<path d="M5 12h14M13 6l6 6-6 6"/>'),
    upRight: svg('<path d="M7 17 17 7M8 7h9v9"/>'),
    star: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m12 2.8 2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.3l-5.6 2.9 1.1-6.3-4.6-4.4 6.3-.9z"/></svg>',
    hash: svg('<path d="M5 9h14M5 15h14M10 3 8 21M16 3l-2 18"/>'),
    code: svg('<path d="m8 6-6 6 6 6M16 6l6 6-6 6"/>'),
    copy: svg('<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>'),
    download: svg('<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>'),
    github:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.54-3.87-1.54-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.18 1.84 1.18 3.1 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z"/></svg>',
    linkedin:
      '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>',
  };

  /* ------------------------------------------------------------- card art */

  const ART = {
    syncer: `
<svg class="art-svg" viewBox="0 0 520 270" aria-hidden="true">
  <text x="260" y="24" text-anchor="middle">YOUR GOOGLE DRIVE</text>
  <path class="s" d="M232 100h56a20 20 0 0 0 2-39.9a28 28 0 0 0-53.6-6a22 22 0 0 0-4.4 45.9z"/>
  <path class="d" d="M252 90V72m-6 6 6-6 6 6M268 72v18m-6-6 6 6 6-6"/>
  <path class="d wire" d="M190 152C222 152 226 120 244 102"/>
  <path class="d wire" d="M276 102C294 120 298 152 330 152"/>
  <circle class="packet-o" r="4"><animateMotion dur="2.6s" repeatCount="indefinite" calcMode="spline" keyPoints="0;1" keyTimes="0;1" keySplines=".45 0 .55 1" path="M190 152C222 152 226 120 244 102"/></circle>
  <circle class="packet-l" r="4"><animateMotion dur="2.6s" begin="-1.3s" repeatCount="indefinite" calcMode="spline" keyPoints="0;1" keyTimes="0;1" keySplines=".45 0 .55 1" path="M276 102C294 120 298 152 330 152"/></circle>
  <g>
    <rect class="bg" x="40" y="118" width="150" height="96" rx="12"/>
    <rect class="s" x="40" y="118" width="150" height="96" rx="12"/>
    <circle class="f" cx="56" cy="132" r="3"/><circle class="f" cx="66" cy="132" r="3"/><circle class="f" cx="76" cy="132" r="3"/>
    <rect class="f" x="56" y="148" width="64" height="7" rx="3.5"/>
    <rect class="f" x="56" y="163" width="92" height="7" rx="3.5"/>
    <rect class="f" x="56" y="178" width="46" height="7" rx="3.5"/>
    <rect class="chip" x="124" y="184" width="54" height="20" rx="6"/>
    <text class="t-o" x="151" y="198" text-anchor="middle">SAVE</text>
    <path class="d" d="M115 214v18M90 232h50"/>
  </g>
  <g>
    <rect class="bg" x="330" y="118" width="150" height="96" rx="12"/>
    <rect class="s" x="330" y="118" width="150" height="96" rx="12"/>
    <circle class="f" cx="346" cy="132" r="3"/><circle class="f" cx="356" cy="132" r="3"/><circle class="f" cx="366" cy="132" r="3"/>
    <rect class="f" x="346" y="148" width="64" height="7" rx="3.5"/>
    <rect class="f" x="346" y="163" width="92" height="7" rx="3.5"/>
    <rect class="f" x="346" y="178" width="46" height="7" rx="3.5"/>
    <rect class="chip" x="406" y="184" width="62" height="20" rx="6"/>
    <text class="t-l" x="437" y="198" text-anchor="middle">SYNCED</text>
    <path class="d" d="M405 214v18M380 232h50"/>
  </g>
  <text x="115" y="258" text-anchor="middle">DESKTOP</text>
  <text x="405" y="258" text-anchor="middle">LAPTOP</text>
</svg>`,

    phone: `
<svg class="art-svg icon-art phone-art" viewBox="0 0 240 300" aria-hidden="true">
  <rect class="bg" x="60" y="8" width="124" height="268" rx="22"/>
  <rect class="s" x="60" y="8" width="124" height="268" rx="22"/>
  <rect class="f" x="104" y="18" width="36" height="7" rx="3.5"/>
  <rect class="f" x="72" y="36" width="100" height="18" rx="9"/>
  <circle class="d" cx="83" cy="45" r="4"/><path class="d" d="m86 48 3 3"/>
  <rect x="72" y="62" width="30" height="11" rx="5.5" fill="rgba(255,122,26,.25)"/>
  <rect x="106" y="62" width="38" height="11" rx="5.5" fill="rgba(196,245,66,.2)"/>
  <rect class="f" x="148" y="62" width="24" height="11" rx="5.5"/>
  <rect x="72" y="82" width="48" height="66" rx="8" fill="url(#g-c1)"/>
  <rect x="124" y="82" width="48" height="66" rx="8" fill="url(#g-c2)"/>
  <rect class="f" x="72" y="153" width="38" height="5" rx="2.5"/>
  <rect class="f" x="124" y="153" width="30" height="5" rx="2.5"/>
  <rect x="72" y="166" width="48" height="66" rx="8" fill="url(#g-c3)"/>
  <rect x="124" y="166" width="48" height="66" rx="8" fill="url(#g-c4)"/>
  <rect class="f" x="72" y="237" width="34" height="5" rx="2.5"/>
  <rect class="f" x="124" y="237" width="40" height="5" rx="2.5"/>
  <rect class="f" x="102" y="262" width="40" height="4" rx="2"/>
  <g class="float"><rect class="chip" x="152" y="98" width="72" height="26" rx="13"/><text class="t-l" x="188" y="115" text-anchor="middle">★ 8.71</text></g>
  <g class="float b"><rect class="chip" x="16" y="194" width="76" height="26" rx="13"/><text class="t-o" x="54" y="211" text-anchor="middle">~ 40 h</text></g>
</svg>`,

    layers: `
<svg class="art-svg icon-art" viewBox="0 0 64 64" aria-hidden="true">
  <path class="s" d="m32 8 24 12-24 12L8 20z"/>
  <path class="s" d="m8 32 24 12 24-12" opacity=".7"/>
  <path class="s" d="m8 44 24 12 24-12" opacity=".4"/>
  <circle class="fl blink" cx="32" cy="20" r="2"/>
</svg>`,

    calendar: `
<svg class="art-svg icon-art" viewBox="0 0 64 64" aria-hidden="true">
  <rect class="s" x="8" y="12" width="48" height="44" rx="8"/>
  <path class="s" d="M8 24h48M22 6v11M42 6v11"/>
  <path class="s" d="M28 32v14l12-7z"/>
  <circle class="fo blink" cx="54" cy="13" r="4"/>
</svg>`,

    chain: `
<svg class="art-svg icon-art wide-art" viewBox="0 0 220 84" aria-hidden="true">
  <path class="d wire" d="M56 36h30M134 36h30"/>
  <rect class="s" x="8" y="12" width="48" height="48" rx="11"/>
  <rect class="s" x="86" y="12" width="48" height="48" rx="11"/>
  <rect class="s" x="164" y="12" width="48" height="48" rx="11"/>
  <path class="d" d="M20 28h24M20 36h16M20 44h20M176 28h24M176 36h16M176 44h20"/>
  <path class="hl-path" d="M110 26v20M100 36h20"/>
  <text x="32" y="80" text-anchor="middle">#041</text>
  <text x="110" y="80" text-anchor="middle">#042</text>
  <text x="188" y="80" text-anchor="middle">#043</text>
</svg>`,

    logs: `
<svg class="art-svg icon-art" viewBox="0 0 64 64" aria-hidden="true">
  <rect class="s" x="5" y="10" width="40" height="46" rx="7"/>
  <path class="d" d="M13 22h18M13 30h24M13 38h14M13 46h20"/>
  <path class="s" d="M55 48V20m-7 7 7-7 7 7"/>
</svg>`,

    pipeline: `
<svg class="art-svg icon-art wide-art" viewBox="0 0 200 72" aria-hidden="true">
  <path class="d wire" d="M38 28h48M114 28h48"/>
  <circle class="s" cx="24" cy="28" r="14"/>
  <circle class="s" cx="100" cy="28" r="14"/>
  <circle class="s" cx="176" cy="28" r="14"/>
  <path class="s" d="m20 23-5 5 5 5M28 23l5 5-5 5"/>
  <rect class="s" x="94" y="27" width="12" height="9" rx="2"/><path class="s" d="M97 27v-3a3 3 0 0 1 6 0v3"/>
  <path class="s" d="M176 34V22m-6 5 6-6 6 6"/>
  <text x="24" y="64" text-anchor="middle">BUILD</text>
  <text x="100" y="64" text-anchor="middle">SIGN</text>
  <text x="176" y="64" text-anchor="middle">PUBLISH</text>
</svg>`,

    git: `
<svg class="art-svg icon-art wide-art" viewBox="0 0 200 76" aria-hidden="true">
  <path class="d" d="M8 52h184"/>
  <path class="s" d="M40 52c18 0 18-30 36-30h48c18 0 18 30 36 30"/>
  <circle class="node" cx="20" cy="52" r="5"/><circle class="node" cx="40" cy="52" r="5"/>
  <circle class="node" cx="76" cy="22" r="5"/><circle class="node" cx="100" cy="22" r="5"/><circle class="node" cx="124" cy="22" r="5"/>
  <circle class="fl" cx="160" cy="52" r="5.5"/><circle class="node" cx="184" cy="52" r="5"/>
  <text x="8" y="72">MAIN</text>
  <text x="76" y="9">FEATURE/YOU</text>
</svg>`,

    network: `
<svg class="art-svg icon-art wide-art" viewBox="0 0 180 92" aria-hidden="true">
  <path class="d" d="M16 46 62 16l48 30 50 28M62 16l98 2"/>
  <path class="hl-path" d="m16 46 46 30 48-30 50-28"/>
  <circle class="packet-l" r="3"><animateMotion dur="2.8s" repeatCount="indefinite" path="m16 46 46 30 48-30 50-28"/></circle>
  <circle class="node" cx="16" cy="46" r="6"/><circle class="node" cx="62" cy="16" r="6"/><circle class="node" cx="62" cy="76" r="6"/>
  <circle class="node" cx="110" cy="46" r="6"/><circle class="node" cx="160" cy="18" r="6"/>
  <circle class="bg" cx="160" cy="74" r="7"/><circle class="x" cx="160" cy="74" r="7"/><path class="x" d="m157 71 6 6m0-6-6 6"/>
</svg>`,

    chat: `
<svg class="art-svg icon-art wide-art" viewBox="0 0 220 100" aria-hidden="true">
  <rect class="s" x="10" y="6" width="124" height="28" rx="14"/>
  <rect class="f" x="24" y="17" width="84" height="6" rx="3"/>
  <rect x="92" y="40" width="118" height="26" rx="13" fill="url(#g-accent)" opacity=".18"/>
  <rect class="s" x="92" y="40" width="118" height="26" rx="13"/>
  <rect x="106" y="50" width="70" height="6" rx="3" fill="rgba(255,255,255,.28)"/>
  <rect class="s" x="10" y="72" width="58" height="22" rx="11"/>
  <circle class="fl blink" cx="27" cy="83" r="3"/><circle class="fl blink b" cx="39" cy="83" r="3"/><circle class="fl blink c" cx="51" cy="83" r="3"/>
</svg>`,
  };

  /* ------------------------------------------------------------ rendering */

  const cardHTML = (p, i) => {
    const links = (p.links || [])
      .map(
        (l) =>
          `<a class="mini-btn${l.primary ? " primary" : ""}" href="${l.url}" target="_blank" rel="noopener">${l.primary ? I.download : I.github}${l.label}</a>`
      )
      .join("");
    return `
<article class="card spot reveal ${p.size || ""}" data-cats="${p.cats.join(" ")}" style="--d:${((i % 4) * 0.07).toFixed(2)}s">
  <a class="card-link" href="${repoUrl(p.repo)}" target="_blank" rel="noopener" aria-label="${esc(p.name)} on GitHub"></a>
  <div class="card-top">
    <span class="lang"><i class="dot" style="--c:${color(p.lang)}"></i>${p.lang}</span>
    <span class="card-top-r">
      <span class="stars" data-repo="${p.repo}" title="GitHub stars"${p.stars ? "" : " hidden"}>${I.star}<b>${p.stars}</b></span>
      <span class="arrow" aria-hidden="true">${I.right}</span>
    </span>
  </div>
  <div class="card-art">${ART[p.art] || ""}</div>
  <div class="card-body">
    ${p.badge ? `<span class="badge${p.badgeWarm ? " warm" : ""}"${p.repo === "playnite-syncer" ? " data-release" : ""}>${p.badge}</span>` : ""}
    <h3>${p.name}</h3>
    <p>${p.desc}</p>
    ${p.highlights ? `<ul class="hl">${p.highlights.map((h) => `<li>${h}</li>`).join("")}</ul>` : ""}
    <div class="tags">${p.tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div>
    ${links ? `<div class="card-actions">${links}</div>` : ""}
  </div>
</article>`;
  };

  const grid = $("#projects");
  grid.innerHTML = D.projects.map(cardHTML).join("");

  const filtersEl = $("#filters");
  filtersEl.innerHTML = D.filters
    .map((f) => {
      const n = f.id === "all" ? D.projects.length : D.projects.filter((p) => p.cats.includes(f.id)).length;
      return `<button class="filter" type="button" data-filter="${f.id}" aria-pressed="${f.id === "all"}">${f.label}<span class="count">${n}</span></button>`;
    })
    .join("");

  $("#archive").innerHTML = D.archive
    .map(
      (a) => `
<li class="reveal"><a class="archive-row" href="${repoUrl(a.repo)}" target="_blank" rel="noopener">
  <span class="name">${a.name}</span>
  <span class="desc">${a.desc}</span>
  <span class="lang"><i class="dot" style="--c:${color(a.lang)}"></i>${a.lang}</span>
  ${I.upRight}
</a></li>`
    )
    .join("");

  // Seamless marquee: clone the group once.
  const group = $(".marquee-group");
  if (group) {
    const clone = group.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    group.parentNode.appendChild(clone);
  }

  // Keyboard hint labels.
  $$("[data-mod]").forEach((el) => (el.textContent = isMac ? "⌘" : "Ctrl"));
  const yearEl = $("#year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* -------------------------------------------------------------- filters */

  filtersEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter");
    if (!btn || btn.getAttribute("aria-pressed") === "true") return;
    $$(".filter", filtersEl).forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    applyFilter(btn.dataset.filter);
  });

  function applyFilter(cat) {
    const cards = $$(".card", grid);
    const first = new Map(cards.map((c) => [c, c.hidden ? null : c.getBoundingClientRect()]));
    cards.forEach((c) => {
      c.hidden = !(cat === "all" || c.dataset.cats.split(" ").includes(cat));
    });
    if (reduce) return;
    cards.forEach((c) => {
      if (c.hidden) return;
      c.classList.add("in");
      const f = first.get(c);
      const l = c.getBoundingClientRect();
      if (!f) {
        c.animate([{ opacity: 0, transform: "scale(.94)" }, { opacity: 1, transform: "none" }], {
          duration: 550,
          easing: "cubic-bezier(.22,1,.36,1)",
        });
        return;
      }
      const dx = f.left - l.left;
      const dy = f.top - l.top;
      if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
      c.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }], {
        duration: 650,
        easing: "cubic-bezier(.22,1,.36,1)",
      });
    });
  }

  /* ----------------------------------------------------------- scrambler */

  const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%+=/<>";
  function scramble(el) {
    if (reduce || el.dataset.scrambled) return;
    el.dataset.scrambled = "1";
    const final = el.textContent;
    const q = [...final].map((ch, i) => ({ ch, end: (8 + i * 1.8 + Math.random() * 10) | 0 }));
    let frame = 0;
    let n = 0;
    const tick = () => {
      if (n++ % 2) return requestAnimationFrame(tick);
      let out = "";
      let done = 0;
      for (const c of q) {
        if (c.ch === " " || frame >= c.end) {
          out += c.ch;
          done++;
        } else out += GLYPHS[(Math.random() * GLYPHS.length) | 0];
      }
      el.textContent = out;
      frame += 2;
      if (done < q.length) requestAnimationFrame(tick);
      else el.textContent = final;
    };
    tick();
  }

  /* --------------------------------------------------------------- reveal */

  let statsShown = false;
  const revealIO = new IntersectionObserver(
    (entries) => {
      for (const en of entries) {
        if (!en.isIntersecting) continue;
        const el = en.target;
        revealIO.unobserve(el);
        el.classList.add("in");
        if (el.matches(".kicker")) scramble($(".lbl", el) || el);
        if (el.matches(".stats")) {
          statsShown = true;
          $$("[data-stat]", el).forEach((s) => countTo(s, +s.dataset.target, 0));
        }
        if (el.matches(".reveal")) {
          const delay = parseFloat(getComputedStyle(el).getPropertyValue("--d")) || 0;
          setTimeout(() => el.classList.remove("reveal", "in"), 1100 + delay * 1000);
        }
      }
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0 }
  );
  $$(".reveal, .kicker, .stats, .langbar").forEach((el) => revealIO.observe(el));

  // Hero intro.
  requestAnimationFrame(() => {
    $(".hero-title")?.classList.add("in");
    $$(".hero-anim").forEach((el) => el.classList.add("in"));
    setTimeout(() => scramble($(".eyebrow .lbl")), 350);
  });

  /* ------------------------------------------------------------ word swap */

  (function heroSwap() {
    const box = $(".swap");
    const word = $(".swap-word");
    if (!box || !word) return;
    const words = D.heroWords;
    let i = 0;
    const fit = () => (box.style.width = word.getBoundingClientRect().width + "px");
    fit();
    document.fonts?.ready.then(fit);
    addEventListener("resize", fit);
    if (reduce || words.length < 2) return;
    setInterval(() => {
      if (document.hidden) return;
      word.classList.add("out");
      setTimeout(() => {
        i = (i + 1) % words.length;
        word.textContent = words[i];
        word.classList.remove("out");
        word.classList.add("pre");
        fit();
        void word.offsetWidth;
        word.classList.remove("pre");
      }, 430);
    }, 2800);
  })();

  /* ---------------------------------------------------------- hero field */

  (function field() {
    const canvas = $("#field");
    const hero = $("#home");
    if (!canvas || !canvas.getContext) return;
    const ctx = canvas.getContext("2d");
    let w = 0;
    let h = 0;
    let dots = [];
    let raf = 0;
    let running = false;
    let visible = true;
    let t = 0;
    const P = { x: -1e4, y: -1e4, tx: 0, ty: 0, active: false, last: 0 };
    const G = [110, 110, 124];
    const O = [255, 122, 26];
    const L = [196, 245, 66];
    const grays = Array.from({ length: 51 }, (_, k) => `rgba(150,150,166,${(k / 50).toFixed(2)})`);

    function build() {
      const r = canvas.getBoundingClientRect();
      if (Math.abs(r.width - w) < 1 && Math.abs(r.height - h) < 120 && dots.length) return;
      w = r.width;
      h = r.height;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const gap = w < 720 ? 22 : 28;
      const cols = Math.ceil(w / gap) + 2;
      const rows = Math.ceil(h / gap) + 2;
      const ox = (w - (cols - 1) * gap) / 2;
      const oy = (h - (rows - 1) * gap) / 2;
      dots = [];
      for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) dots.push({ x: ox + i * gap, y: oy + j * gap, ox: 0, oy: 0 });
      if (P.x < -1e3) {
        P.x = P.tx = w * 0.7;
        P.y = P.ty = h * 0.45;
      }
    }

    function draw() {
      t += 0.012;
      if (!P.active || performance.now() - P.last > 2500) {
        P.active = false;
        P.tx = w * (0.62 + 0.26 * Math.sin(t * 0.55));
        P.ty = h * (0.48 + 0.3 * Math.sin(t * 0.83 + 1.2));
      }
      P.x += (P.tx - P.x) * 0.09;
      P.y += (P.ty - P.y) * 0.09;

      ctx.clearRect(0, 0, w, h);
      const R = Math.max(150, Math.min(260, w * 0.2));
      const R2 = R * R;
      for (let n = 0; n < dots.length; n++) {
        const d = dots[n];
        const wave = Math.sin(d.x * 0.0065 + t * 1.4) * Math.cos(d.y * 0.008 - t * 1.1);
        const vx = d.x - P.x;
        const vy = d.y - P.y;
        const dist2 = vx * vx + vy * vy;
        let k = 0;
        let tx = 0;
        let ty = 0;
        if (dist2 < R2) {
          const dist = Math.sqrt(dist2) || 1;
          k = 1 - dist / R;
          const push = k * k * 30;
          tx = (vx / dist) * push;
          ty = (vy / dist) * push;
        }
        d.ox += (tx - d.ox) * 0.16;
        d.oy += (ty - d.oy) * 0.16;
        const x = d.x + d.ox + wave * 1.5;
        const y = d.y + d.oy;
        const a = Math.min(1, 0.09 + (wave + 1) * 0.075 + k * 0.85);

        if (k > 0.02) {
          const m = Math.min(1, Math.max(0, x / w));
          const mix = Math.min(1, k * 1.7);
          const cr = G[0] + (O[0] + (L[0] - O[0]) * m - G[0]) * mix;
          const cg = G[1] + (O[1] + (L[1] - O[1]) * m - G[1]) * mix;
          const cb = G[2] + (O[2] + (L[2] - O[2]) * m - G[2]) * mix;
          ctx.fillStyle = `rgba(${cr | 0},${cg | 0},${cb | 0},${a.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(x, y, 0.9 + k * 2.2, 0, 6.2832);
          ctx.fill();
        } else if (wave > 0.93) {
          ctx.fillStyle = `rgba(255,140,60,${((wave - 0.93) * 6).toFixed(3)})`;
          ctx.fillRect(x - 1, y - 1, 2, 2);
        } else {
          ctx.fillStyle = grays[Math.round(a * 50)];
          ctx.fillRect(x - 0.75, y - 0.75, 1.5, 1.5);
        }
      }
      if (running) raf = requestAnimationFrame(draw);
    }

    const start = () => {
      if (running || reduce) return;
      running = true;
      raf = requestAnimationFrame(draw);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(raf);
    };

    build();
    if (reduce) return draw();

    new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      visible && !document.hidden ? start() : stop();
    }).observe(hero);
    document.addEventListener("visibilitychange", () => (document.hidden ? stop() : visible && start()));
    let rt;
    addEventListener("resize", () => {
      clearTimeout(rt);
      rt = setTimeout(build, 150);
    });
    addEventListener(
      "pointermove",
      (e) => {
        const r = canvas.getBoundingClientRect();
        P.tx = e.clientX - r.left;
        P.ty = e.clientY - r.top;
        P.active = true;
        P.last = performance.now();
      },
      { passive: true }
    );
  })();

  /* ------------------------------------------------- nav, progress, glow */

  const links = $$(".nav-links a");
  const pill = $(".nav-pill");
  function movePill(a) {
    if (!pill) return;
    if (!a) return (pill.style.opacity = "0");
    pill.style.opacity = "1";
    pill.style.width = a.offsetWidth + "px";
    pill.style.transform = `translateX(${a.offsetLeft}px)`;
  }
  const sectionIO = new IntersectionObserver(
    (entries) => {
      for (const en of entries) {
        if (!en.isIntersecting) continue;
        let active;
        links.forEach((l) => {
          const on = l.getAttribute("href") === "#" + en.target.id;
          l.classList.toggle("active", on);
          if (on) active = l;
        });
        movePill(active);
      }
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  ["home", "work", "stack", "about", "contact"].forEach((id) => {
    const s = document.getElementById(id);
    if (s) sectionIO.observe(s);
  });
  addEventListener("resize", () => movePill($(".nav-links a.active")));

  const progress = $(".progress");
  let scrollTick = false;
  addEventListener(
    "scroll",
    () => {
      if (scrollTick) return;
      scrollTick = true;
      requestAnimationFrame(() => {
        const max = document.documentElement.scrollHeight - innerHeight;
        progress.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
        scrollTick = false;
      });
    },
    { passive: true }
  );

  /* -------------------------------------- spotlight, tilt, magnetic buttons */

  if (fine && !reduce) {
    const glow = $(".glow");
    const spots = $$(".spot");
    let mx = 0;
    let my = 0;
    let pending = false;
    addEventListener(
      "pointermove",
      (e) => {
        mx = e.clientX;
        my = e.clientY;
        if (pending) return;
        pending = true;
        requestAnimationFrame(() => {
          pending = false;
          glow.classList.add("on");
          glow.style.transform = `translate3d(${mx}px, ${my}px, 0)`;
          for (const el of spots) {
            const r = el.getBoundingClientRect();
            if (r.bottom < -300 || r.top > innerHeight + 300) continue;
            el.style.setProperty("--mx", `${mx - r.left}px`);
            el.style.setProperty("--my", `${my - r.top}px`);
          }
        });
      },
      { passive: true }
    );
    document.addEventListener("pointerleave", () => glow.classList.remove("on"));

    $$(".card").forEach((card) => {
      const amt = card.classList.contains("xl") ? 2.5 : 5;
      card.addEventListener("pointermove", (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform = `perspective(1100px) rotateX(${(-py * amt).toFixed(2)}deg) rotateY(${(px * amt).toFixed(2)}deg)`;
      });
      card.addEventListener("pointerleave", () => (card.style.transform = ""));
    });

    $$(".magnetic").forEach((el) => {
      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        el.style.transform = `translate(${x * 0.2}px, ${y * 0.3}px)`;
      });
      el.addEventListener("pointerleave", () => (el.style.transform = ""));
    });
  }

  /* --------------------------------------------------------------- stats */

  function countTo(el, to, from) {
    const start = from ?? (+el.dataset.val || 0);
    el.dataset.val = to;
    const suffix = el.dataset.suffix || "";
    if (reduce) return (el.textContent = to + suffix);
    const t0 = performance.now();
    const dur = 1600;
    const step = (now) => {
      const k = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - k, 4);
      el.textContent = Math.round(start + (to - start) * e) + suffix;
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  function setStat(key, value) {
    const el = $(`[data-stat="${key}"]`);
    if (!el || !Number.isFinite(value)) return;
    el.dataset.target = value;
    if (statsShown) countTo(el, value);
  }
  setStat("years", new Date().getFullYear() - D.githubSince);

  /* ---------------------------------------------------------- language bar */

  const FALLBACK_LANGS = { "C#": 6, Kotlin: 6, Python: 4, Java: 2, TypeScript: 1, PHP: 1, Ruby: 1, HTML: 1 };
  function renderLangs(counts) {
    const bar = $("#langbar");
    const legend = $("#legend");
    if (!bar || !legend) return;
    let entries = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    if (entries.length > 7) {
      const rest = entries.slice(6).reduce((s, [, n]) => s + n, 0);
      entries = [...entries.slice(0, 6), ["Other", rest]];
    }
    const total = entries.reduce((s, [, n]) => s + n, 0) || 1;
    bar.innerHTML = entries
      .map(([l, n], i) => `<span class="seg" style="--w:${n};--c:${color(l)};--d:${(i * 0.08).toFixed(2)}s" title="${esc(l)}: ${n}"></span>`)
      .join("");
    legend.innerHTML = entries
      .map(([l, n]) => `<li><i class="dot" style="--c:${color(l)}"></i>${esc(l)} <b>${Math.round((n / total) * 100)}%</b></li>`)
      .join("");
  }
  renderLangs(FALLBACK_LANGS);

  /* ------------------------------------------------------- GitHub (live) */

  async function gh(path, map) {
    const key = "gh:" + path;
    try {
      const c = JSON.parse(sessionStorage.getItem(key) || "null");
      if (c && Date.now() - c.t < 10 * 60 * 1000) return c.v;
    } catch {}
    const res = await fetch("https://api.github.com" + path, { headers: { Accept: "application/vnd.github+json" } });
    if (!res.ok) throw new Error("GitHub API " + res.status);
    let v = await res.json();
    if (map) v = map(v);
    try {
      sessionStorage.setItem(key, JSON.stringify({ t: Date.now(), v }));
    } catch {}
    return v;
  }

  const shortAgo = (iso) => {
    const s = (Date.now() - new Date(iso).getTime()) / 1000;
    if (s < 60) return "now";
    if (s < 3600) return Math.floor(s / 60) + "m";
    if (s < 86400) return Math.floor(s / 3600) + "h";
    if (s < 604800) return Math.floor(s / 86400) + "d";
    if (s < 2629800) return Math.floor(s / 604800) + "w";
    if (s < 31557600) return Math.floor(s / 2629800) + "mo";
    return Math.floor(s / 31557600) + "y";
  };
  const rtf = typeof Intl !== "undefined" && Intl.RelativeTimeFormat ? new Intl.RelativeTimeFormat("en", { numeric: "auto" }) : null;
  const longAgo = (iso) => {
    const s = (new Date(iso).getTime() - Date.now()) / 1000;
    const units = [["year", 31557600], ["month", 2629800], ["week", 604800], ["day", 86400], ["hour", 3600], ["minute", 60]];
    for (const [u, sec] of units) if (Math.abs(s) >= sec) return rtf ? rtf.format(Math.round(s / sec), u) : shortAgo(iso) + " ago";
    return "just now";
  };

  gh(`/users/${D.github}/repos?per_page=100&type=owner`, (list) =>
    list.map((r) => ({ n: r.name, s: r.stargazers_count, l: r.language, f: r.fork }))
  )
    .then((repos) => {
      const byName = new Map(repos.map((r) => [r.n.toLowerCase(), r]));
      $$(".stars[data-repo]").forEach((el) => {
        const r = byName.get(el.dataset.repo.toLowerCase());
        if (!r) return;
        $("b", el).textContent = r.s;
        el.hidden = r.s < 1;
      });
      const own = repos.filter((r) => !r.f);
      setStat("repos", own.length);
      setStat("stars", own.reduce((s, r) => s + r.s, 0));
      const langs = {};
      own.forEach((r) => r.l && (langs[r.l] = (langs[r.l] || 0) + 1));
      setStat("langs", Object.keys(langs).length);
      if (Object.keys(langs).length) renderLangs(langs);
      const note = $("#lang-note");
      if (note) note.textContent = `Live from the GitHub API · primary language of ${own.length} original repos`;
    })
    .catch(() => {});

  gh(`/repos/${D.github}/playnite-syncer/releases/latest`, (r) => ({ tag: r.tag_name }))
    .then((r) => {
      const badge = $("[data-release]");
      if (badge && r.tag) badge.textContent = `${r.tag} · latest release`;
    })
    .catch(() => {});

  const EVENT_TYPES = new Set(["PushEvent", "CreateEvent", "ReleaseEvent", "PullRequestEvent", "IssuesEvent", "WatchEvent", "ForkEvent", "PublicEvent"]);
  gh(`/users/${D.github}/events/public?per_page=40`, (list) =>
    list
      .filter((e) => EVENT_TYPES.has(e.type))
      .slice(0, 12)
      .map((e) => {
        const p = e.payload || {};
        return {
          type: e.type,
          repo: e.repo && e.repo.name,
          at: e.created_at,
          size: p.size ?? p.distinct_size ?? (p.commits ? p.commits.length : null),
          ref: p.ref,
          refType: p.ref_type,
          msg: p.commits && p.commits.length ? p.commits[p.commits.length - 1].message : null,
          tag: p.release && p.release.tag_name,
          action: p.action,
          num: p.number,
          merged: p.pull_request && p.pull_request.merged,
        };
      })
  )
    .then(renderActivity)
    .catch(() => renderActivity(null));

  function repoLink(full) {
    const name = full && full.startsWith(D.github + "/") ? full.slice(D.github.length + 1) : full;
    return `<a href="https://github.com/${esc(full)}" target="_blank" rel="noopener">${esc(name)}</a>`;
  }

  function eventLine(e) {
    const repo = repoLink(e.repo);
    const branch = e.ref ? String(e.ref).replace("refs/heads/", "") : "";
    switch (e.type) {
      case "PushEvent": {
        const n = Number(e.size) || 0;
        const commits = n ? `${n} commit${n > 1 ? "s" : ""} to ` : "to ";
        const msg = e.msg ? ` <span class="msg">— ${esc(String(e.msg).split("\n")[0].slice(0, 90))}</span>` : branch ? ` <span class="msg">(${esc(branch)})</span>` : "";
        return `<span class="verb">push</span> ${commits}${repo}${msg}`;
      }
      case "CreateEvent":
        if (e.refType === "repository") return `<span class="verb o">create</span> new repository ${repo}`;
        return `<span class="verb o">${esc(e.refType || "create")}</span> ${esc(e.ref || "")} in ${repo}`;
      case "ReleaseEvent":
        return `<span class="verb o">release</span> ${esc(e.tag || "")} of ${repo}`;
      case "PullRequestEvent":
        return `<span class="verb">pr</span> ${e.merged ? "merged" : esc(e.action || "")} #${esc(e.num || "")} in ${repo}`;
      case "IssuesEvent":
        return `<span class="verb">issue</span> ${esc(e.action || "")} in ${repo}`;
      case "WatchEvent":
        return `<span class="verb o">star</span> ${repo}`;
      case "ForkEvent":
        return `<span class="verb o">fork</span> ${repo}`;
      case "PublicEvent":
        return `<span class="verb o">open-source</span> ${repo}`;
      default:
        return "";
    }
  }

  function renderActivity(events) {
    const list = $("#activity");
    if (!list) return;
    const head = `<li><span class="t">~</span><span class="ev"><span class="prompt">$</span> gh activity --user ${esc(D.github)}</span></li>`;
    const tail = (d) => `<li style="--d:${d}s"><span class="t">~</span><span class="ev"><span class="prompt">$</span> <span class="caret"></span></span></li>`;
    if (!events || !events.length) {
      list.innerHTML =
        head +
        `<li style="--d:.1s"><span class="t">!</span><span class="ev">GitHub didn't answer just now. Everything is on <a href="${GH}" target="_blank" rel="noopener">github.com/${esc(D.github)}</a></span></li>` +
        tail(0.2);
      return;
    }
    events = events.slice().sort((a, b) => new Date(b.at) - new Date(a.at));
    const rows = events
      .slice(0, 7)
      .map((e, i) => {
        const line = eventLine(e);
        return line ? `<li style="--d:${(0.08 * (i + 1)).toFixed(2)}s"><span class="t">${shortAgo(e.at)}</span><span class="ev">${line}</span></li>` : "";
      })
      .join("");
    list.innerHTML = head + rows + tail(0.7);

    const push = events.find((e) => e.type === "PushEvent");
    const chip = $("#live-status");
    if (push && chip) {
      const name = push.repo.split("/").pop();
      chip.href = `https://github.com/${push.repo}`;
      $(".txt", chip).innerHTML = `Latest push to <b>${esc(name)}</b> · ${esc(longAgo(push.at))}`;
    }
  }

  /* ------------------------------------------------------ command palette */

  const palette = $("#palette");
  const pInput = $("#palette-input");
  const pList = $("#palette-list");
  let lastFocus = null;
  let items = [];
  let sel = 0;

  const go = (hash) => {
    closePalette();
    const target = document.querySelector(hash);
    if (target) target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
  };
  const openUrl = (url) => {
    closePalette();
    window.open(url, "_blank", "noopener");
  };
  const toast = (msg) => {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toast.t);
    toast.t = setTimeout(() => el.classList.remove("show"), 2200);
  };
  const copyLink = async () => {
    closePalette();
    const url = location.origin + location.pathname;
    try {
      await navigator.clipboard.writeText(url);
      toast("Link copied to clipboard");
    } catch {
      toast(url);
    }
  };

  const COMMANDS = [
    ...[
      ["Selected work", "#work"],
      ["Toolbox", "#stack"],
      ["About", "#about"],
      ["Contact", "#contact"],
      ["Back to top", "#home"],
    ].map(([title, h]) => ({ group: "Go to", title, icon: I.hash, run: () => go(h) })),
    ...D.projects.map((p) => ({ group: "Projects", title: p.name, hint: p.lang, icon: I.code, run: () => openUrl(repoUrl(p.repo)) })),
    { group: "Links", title: "GitHub profile", hint: `@${D.github}`, icon: I.github, run: () => openUrl(GH) },
    { group: "Links", title: "LinkedIn", hint: "in/" + D.github, icon: I.linkedin, run: () => openUrl(D.linkedin) },
    { group: "Links", title: "Source code of this site", icon: I.code, run: () => openUrl(repoUrl(`${D.github}.github.io`)) },
    { group: "Actions", title: "Copy link to this site", icon: I.copy, run: copyLink },
  ];

  function fuzzy(q, text) {
    const t = text.toLowerCase();
    if (!q) return 1;
    const idx = t.indexOf(q);
    if (idx > -1) return 100 - idx;
    let i = 0;
    for (const ch of t) if (ch === q[i] && ++i === q.length) return 1;
    return 0;
  }

  function renderPalette() {
    const q = pInput.value.trim().toLowerCase();
    items = COMMANDS.map((c) => {
      const meta = `${c.group} ${c.hint || ""}`.toLowerCase();
      return { c, s: Math.max(fuzzy(q, c.title), q && meta.includes(q) ? 0.5 : 0) };
    }).filter((x) => x.s > 0);
    if (q) items.sort((a, b) => b.s - a.s);
    items = items.map((x) => x.c);
    sel = Math.min(sel, Math.max(0, items.length - 1));
    if (!items.length) {
      pList.innerHTML = `<div class="palette-empty">No results for “${esc(pInput.value)}”</div>`;
      pInput.removeAttribute("aria-activedescendant");
      return;
    }
    let html = "";
    let group = "";
    items.forEach((c, i) => {
      if (!q && c.group !== group) {
        group = c.group;
        html += `<div class="palette-group" role="presentation">${group}</div>`;
      }
      html += `<div class="palette-item" role="option" id="pi-${i}" data-i="${i}" aria-selected="${i === sel}">${c.icon}<span>${esc(c.title)}</span>${c.hint ? `<span class="hint">${esc(c.hint)}</span>` : q ? `<span class="hint">${esc(c.group)}</span>` : ""}</div>`;
    });
    pList.innerHTML = html;
    pInput.setAttribute("aria-activedescendant", `pi-${sel}`);
  }

  function select(i) {
    if (!items.length) return;
    sel = (i + items.length) % items.length;
    $$(".palette-item", pList).forEach((el) => el.setAttribute("aria-selected", String(+el.dataset.i === sel)));
    pInput.setAttribute("aria-activedescendant", `pi-${sel}`);
    $(`#pi-${sel}`)?.scrollIntoView({ block: "nearest" });
  }

  function openPalette() {
    if (!palette.hidden) return;
    lastFocus = document.activeElement;
    palette.hidden = false;
    pInput.value = "";
    sel = 0;
    renderPalette();
    pInput.focus();
    document.documentElement.style.overflow = "hidden";
  }
  function closePalette() {
    if (palette.hidden) return;
    palette.hidden = true;
    document.documentElement.style.overflow = "";
    lastFocus?.focus?.({ preventScroll: true });
  }

  pInput.addEventListener("input", () => {
    sel = 0;
    renderPalette();
  });
  pInput.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") (e.preventDefault(), select(sel + 1));
    else if (e.key === "ArrowUp") (e.preventDefault(), select(sel - 1));
    else if (e.key === "Enter") (e.preventDefault(), items[sel]?.run());
    else if (e.key === "Tab") e.preventDefault();
  });
  pList.addEventListener("click", (e) => {
    const it = e.target.closest(".palette-item");
    if (it) items[+it.dataset.i]?.run();
  });
  pList.addEventListener("pointermove", (e) => {
    const it = e.target.closest(".palette-item");
    if (it && +it.dataset.i !== sel) select(+it.dataset.i);
  });
  palette.addEventListener("click", (e) => e.target === palette && closePalette());
  $$("[data-open-palette]").forEach((b) => b.addEventListener("click", openPalette));

  document.addEventListener("keydown", (e) => {
    const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName) || document.activeElement?.isContentEditable;
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      palette.hidden ? openPalette() : closePalette();
    } else if (e.key === "/" && !typing && palette.hidden) {
      e.preventDefault();
      openPalette();
    } else if (e.key === "Escape" && !palette.hidden) {
      closePalette();
    }
  });

  /* ------------------------------------------------------------- console */

  console.log(
    "%c● ●%c  Hey, fellow dev.\n\nThis site is hand-written HTML, CSS and vanilla JS.\nSource: " + repoUrl(`${D.github}.github.io`),
    "color:#c4f542;font-size:18px;font-weight:bold",
    "color:#ff7a1a;font-size:13px"
  );
})();
