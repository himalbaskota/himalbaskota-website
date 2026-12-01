(() => {
  const d = document, root = d.documentElement;
  root.classList.add("js");

  // Theme toggle
  const tbtn = d.querySelector("[data-theme-toggle]");
  const setLabel = () => tbtn && tbtn.setAttribute("aria-label", root.dataset.theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
  setLabel();
  tbtn?.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
    setLabel();
  });

  // Sticky header border
  const hdr = d.querySelector("[data-hdr]");
  const onScroll = () => hdr?.classList.toggle("is-stuck", scrollY > 8);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();

  // Mobile menu
  const mbtn = d.querySelector("[data-menu]"), list = d.getElementById("nav-list");
  const close = () => { list?.classList.remove("is-open"); mbtn?.setAttribute("aria-expanded", "false"); mbtn?.setAttribute("aria-label", "Open menu"); };
  mbtn?.addEventListener("click", () => {
    const open = !list.classList.contains("is-open");
    list.classList.toggle("is-open", open);
    mbtn.setAttribute("aria-expanded", String(open));
    mbtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    if (open) list.querySelector("a")?.focus();
  });
  d.addEventListener("keydown", (e) => { if (e.key === "Escape" && list?.classList.contains("is-open")) { close(); mbtn.focus(); } });
  d.addEventListener("click", (e) => { if (list?.classList.contains("is-open") && !e.target.closest(".nav, [data-menu]")) close(); });
  matchMedia("(min-width: 901px)").addEventListener("change", close);

  // Reveal on scroll
  const els = d.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const io = new IntersectionObserver((entries) => entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    els.forEach((el) => io.observe(el));
  } else els.forEach((el) => el.classList.add("in"));

  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches;

  // Scroll progress bar
  const bar = d.querySelector("[data-progress]");
  if (bar) {
    let ticking = false;
    const upd = () => { const max = root.scrollHeight - innerHeight; bar.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`; ticking = false; };
    addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(upd); } }, { passive: true });
    upd();
  }

  // Pointer spotlight on cards
  if (finePointer) {
    d.addEventListener("pointermove", (e) => {
      const el = e.target.closest?.(".spot");
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    }, { passive: true });
  }

  // Portrait tilt
  const tilt = d.querySelector("[data-tilt]");
  if (tilt && finePointer && !reduce) {
    const fig = tilt.querySelector(".portrait");
    tilt.addEventListener("pointermove", (e) => {
      const r = tilt.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      fig.style.setProperty("--ry", `${(x * 7).toFixed(2)}deg`);
      fig.style.setProperty("--rx", `${(-y * 7).toFixed(2)}deg`);
    });
    tilt.addEventListener("pointerleave", () => { fig.style.setProperty("--ry", "0deg"); fig.style.setProperty("--rx", "0deg"); });
  }

  // Pause SVG (SMIL) packet animations for reduced motion
  if (reduce) d.querySelectorAll("svg.pl").forEach((s) => s.pauseAnimations?.());

  // Hero flow field — data points streaming in from many lanes and converging
  const cv = d.querySelector("[data-flowfield]");
  if (cv && cv.getContext) {
    const ctx = cv.getContext("2d");
    let w = 0, h = 0, parts = [], raf = 0, visible = true, accent = "#176B87";
    const readAccent = () => { accent = getComputedStyle(root).getPropertyValue("--accent").trim() || accent; };
    const LANES = 11;
    const spawn = (anywhere) => ({ x: anywhere ? Math.random() * w : -20 - Math.random() * 80, lane: Math.floor(Math.random() * LANES), speed: 0.5 + Math.random() * 0.9, big: Math.random() < 0.14, ph: Math.random() * 6.28 });
    const conv = () => (w > 900 ? 0.74 : 0.92);
    const yAt = (x, lane, ph) => {
      const t = Math.max(0, Math.min(x / (w * conv()), 1));
      const spread = 1 - t * t * 0.92;
      const base = h * 0.46 + ((lane + 0.5) / LANES - 0.5) * h * 1.05 * spread;
      return base + Math.sin(x * 0.006 + lane + ph * 0.15) * 14 * spread;
    };
    const resize = () => {
      const dpr = Math.min(devicePixelRatio || 1, 2);
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = w * dpr; cv.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.round(Math.min(110, Math.max(36, (w * h) / 9000)));
      parts = Array.from({ length: n }, () => spawn(true));
      readAccent(); draw(false);
    };
    const draw = (move) => {
      ctx.clearRect(0, 0, w, h);
      // faint lanes
      ctx.strokeStyle = accent; ctx.lineWidth = 1;
      for (let l = 0; l < LANES; l++) {
        ctx.globalAlpha = 0.07; ctx.beginPath();
        for (let x = 0; x <= w * conv(); x += 16) { const y = yAt(x, l, 0); x ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
        ctx.stroke();
      }
      ctx.fillStyle = accent;
      for (const p of parts) {
        if (move) { p.x += p.speed; if (p.x > w * conv() + 10) Object.assign(p, spawn(false)); }
        const y = yAt(p.x, p.lane, 0);
        const edge = Math.min(1, Math.max(0, p.x / 80), Math.max(0, (w * conv() - p.x) / 120));
        ctx.globalAlpha = (p.big ? 0.85 : 0.45) * edge;
        ctx.beginPath(); ctx.arc(p.x, y, p.big ? 2.4 : 1.4, 0, 6.283); ctx.fill();
        if (p.big) { ctx.globalAlpha = 0.12 * edge; ctx.beginPath(); ctx.arc(p.x, y, 7, 0, 6.283); ctx.fill(); }
      }
      // convergence glow
      const gx = w * conv(), gy = h * 0.46, g = ctx.createRadialGradient(gx, gy, 0, gx, gy, 90);
      g.addColorStop(0, accent); g.addColorStop(1, "transparent");
      ctx.globalAlpha = 0.16; ctx.fillStyle = g; ctx.fillRect(gx - 90, gy - 90, 180, 180);
      ctx.globalAlpha = 1;
    };
    const loop = () => { draw(true); raf = visible ? requestAnimationFrame(loop) : 0; };
    resize();
    addEventListener("resize", () => { cancelAnimationFrame(raf); resize(); if (!reduce && visible) raf = requestAnimationFrame(loop); });
    new MutationObserver(() => { readAccent(); if (reduce) draw(false); }).observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    if (!reduce) {
      new IntersectionObserver(([en]) => { visible = en.isIntersecting; if (visible && !raf) raf = requestAnimationFrame(loop); }).observe(cv);
      d.addEventListener("visibilitychange", () => { visible = !d.hidden; if (visible && !raf) raf = requestAnimationFrame(loop); });
    }
  }

  // Projects filter
  const grid = d.querySelector("[data-grid]");
  if (grid) {
    const items = [...grid.querySelectorAll(".pwrap")];
    const input = d.querySelector("[data-search]"), btns = [...d.querySelectorAll("[data-filter]")];
    const empty = d.querySelector("[data-empty]"), count = d.querySelector("[data-count]");
    let cat = "all";
    const apply = () => {
      const q = (input.value || "").trim().toLowerCase();
      let n = 0;
      items.forEach((it) => {
        const show = (cat === "all" || it.dataset.cat === cat) && (!q || it.dataset.text.includes(q));
        it.hidden = !show; if (show) { n++; it.querySelector(".reveal")?.classList.add("in"); }
      });
      empty.hidden = n > 0;
      count.textContent = `${n} project${n === 1 ? "" : "s"} shown`;
    };
    btns.forEach((b) => b.addEventListener("click", () => { cat = b.dataset.filter; btns.forEach((x) => x.setAttribute("aria-pressed", String(x === b))); apply(); }));
    input.addEventListener("input", apply);
    d.querySelector("[data-reset]")?.addEventListener("click", () => { input.value = ""; btns[0].click(); input.focus(); });
  }

  // Contact form
  const form = d.querySelector("[data-form]");
  if (form) {
    const status = form.querySelector("[data-status]");
    const rules = {
      name: (v) => v.trim().length > 0,
      email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
      message: (v) => v.trim().length >= 10,
    };
    const check = (el) => {
      const ok = rules[el.name](el.value);
      el.setAttribute("aria-invalid", String(!ok));
      d.getElementById(el.getAttribute("aria-describedby")).hidden = ok;
      return ok;
    };
    Object.keys(rules).forEach((n) => form[n].addEventListener("blur", () => form[n].value && check(form[n])));
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      status.className = "form__status"; status.textContent = "";
      const bad = Object.keys(rules).map((n) => form[n]).filter((el) => !check(el));
      if (bad.length) { bad[0].focus(); status.classList.add("bad"); status.textContent = "Please fix the highlighted fields."; return; }
      if (form.website.value) return; // honeypot
      const data = Object.fromEntries(new FormData(form));
      delete data.website;
      const endpoint = form.dataset.endpoint;
      if (!endpoint) {
        const body = `${data.message}\n\n— ${data.name} (${data.email})`;
        location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent(data.topic + " — via website")}&body=${encodeURIComponent(body)}`;
        status.classList.add("ok"); status.textContent = "Your email app should open with the message ready to send.";
        return;
      }
      const btn = form.querySelector("[type=submit]"); btn.disabled = true;
      try {
        const r = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(data) });
        if (!r.ok) throw new Error();
        form.reset(); status.classList.add("ok"); status.textContent = "Thank you — your message has been sent. I’ll reply soon.";
      } catch {
        status.classList.add("bad"); status.textContent = `Sorry, the message couldn’t be sent. Please email ${form.dataset.email} directly.`;
      } finally { btn.disabled = false; }
    });
  }
})();
