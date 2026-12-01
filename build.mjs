// Static site generator — no dependencies. Run:  node build.mjs   → outputs ./dist
import { mkdirSync, writeFileSync, cpSync, rmSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import * as C from "./src/content.mjs";

const root = dirname(fileURLToPath(import.meta.url));
const out = join(root, "dist");
const { site } = C;
const year = new Date().getFullYear();

const esc = (s = "") => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const cvHref = site.cvPdf || "/cv/";
const cvAttrs = site.cvPdf ? ` download` : "";
const linkedin = site.social.find((s) => s.label === "LinkedIn");

// ── Icons ────────────────────────────────────────────────────────────────────
const icon = {
  arrow: `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  arrowUp: `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  ne: `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  download: `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 20h14" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  mail: `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m4 7 8 6 8-6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  sun: `<svg class="i sun" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  moon: `<svg class="i moon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>`,
  pin: `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="9.5" r="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>`,
  LinkedIn: `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5ZM3 9.75h4V21H3V9.75Zm6.5 0h3.8v1.6h.06c.53-1 1.84-2.06 3.79-2.06 4.05 0 4.8 2.67 4.8 6.13V21h-4v-4.98c0-1.19-.02-2.72-1.66-2.72-1.66 0-1.91 1.3-1.91 2.63V21h-4V9.75Z"/></svg>`,
  Instagram: `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="17.3" cy="6.7" r="1.1" fill="currentColor"/></svg>`,
  GitHub: `<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.9-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.6 9.6 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>`,
};

// ── Layout ───────────────────────────────────────────────────────────────────
const nav = [
  ["About", "/about/"],
  ["Experience", "/experience/"],
  ["Projects", "/projects/"],
  ["Skills", "/skills/"],
  ["Contact", "/contact/"],
];

const header = (path) => `
<a class="skip" href="#main">Skip to content</a>
<header class="hdr" data-hdr>
  <div class="wrap hdr__in">
    <a class="brand" href="/" aria-label="${esc(site.name)} — home">
      <span class="brand__mark" aria-hidden="true">${site.initials}</span>
      <span class="brand__name">${esc(site.name)}</span>
    </a>
    <nav class="nav" aria-label="Primary">
      <ul class="nav__list" id="nav-list">
        ${nav.map(([l, h]) => `<li><a href="${h}"${path.startsWith(h) ? ' aria-current="page"' : ""}>${l}</a></li>`).join("")}
        <li class="nav__cv-m"><a class="btn btn--primary" href="${cvHref}"${cvAttrs}>${icon.download}Download CV</a></li>
      </ul>
    </nav>
    <div class="hdr__actions">
      <button class="iconbtn" type="button" data-theme-toggle aria-label="Switch colour theme">${icon.sun}${icon.moon}</button>
      <a class="btn btn--primary btn--sm hdr__cv" href="${cvHref}"${cvAttrs}>${icon.download}<span>Download CV</span></a>
      <button class="iconbtn menu" type="button" aria-controls="nav-list" aria-expanded="false" data-menu aria-label="Open menu"><span></span><span></span></button>
    </div>
  </div>
  <div class="progress" aria-hidden="true"><span data-progress></span></div>
</header>`;

const socialLinks = (cls = "") =>
  site.social.map((s) => `<a class="${cls}" href="${s.url}" target="_blank" rel="noopener me">${icon[s.label] || icon.ne}<span>${s.label}</span></a>`).join("");

const footer = () => `
<footer class="ftr">
  <div class="wrap">
    <div class="ftr__top">
      <div>
        <p class="ftr__name">${esc(site.name)}</p>
        <p class="ftr__role">${esc(site.positioning)}</p>
      </div>
      <div class="ftr__links">
        <a href="mailto:${site.email}">${icon.mail}<span>${site.email}</span></a>
        ${socialLinks()}
      </div>
    </div>
    <div class="ftr__bottom">
      <p>© ${year} ${esc(site.name)}. All rights reserved.</p>
      <nav aria-label="Footer"><a href="/about/">About</a><a href="/projects/">Projects</a><a href="/contact/">Contact</a></nav>
      <a class="totop" href="#top">Back to top ${icon.arrowUp}</a>
    </div>
  </div>
</footer>`;

const page = ({ path, title, description = site.description, body, ld, bodyClass = "" }) => {
  const url = site.domain + path;
  const fullTitle = title ? `${title} — ${site.name}` : site.title;
  return `<!doctype html>
<html lang="en" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(fullTitle)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#10243A">
<meta name="author" content="${esc(site.name)}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(site.name)}">
<meta property="og:title" content="${esc(fullTitle)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${site.domain}/assets/img/og.png">
<meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(fullTitle)}">
<meta name="twitter:description" content="${esc(description)}">
<meta name="twitter:image" content="${site.domain}/assets/img/og.png">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/img/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800&family=IBM+Plex+Mono:wght@400;500&display=swap">
<link rel="stylesheet" href="/assets/css/styles.css">
<link rel="stylesheet" href="/assets/css/effects.css">
<script>(function(){try{var t=localStorage.getItem('theme');if(!t)t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.dataset.theme=t}catch(e){}})()</script>
${ld ? `<script type="application/ld+json">${JSON.stringify(ld)}</script>` : ""}
<script src="/assets/js/site.js" defer></script>
</head>
<body id="top" class="${bodyClass}">
${header(path)}
<main id="main">
${body}
</main>
${footer()}
</body>
</html>`;
};

// ── Components ───────────────────────────────────────────────────────────────
const eyebrow = (t) => `<p class="eyebrow">${esc(t)}</p>`;
const sectionHead = (eb, title, extra = "") => `<div class="shead reveal">${eyebrow(eb)}<h2>${title}</h2>${extra}</div>`;

const flowMini = (steps, pair) => {
  const node = (s, i) => `<span class="flow__node${i === steps.length - 1 ? " is-out" : ""}">${esc(s)}</span>`;
  const rest = pair ? steps.slice(2) : steps;
  const off = pair ? 2 : 0;
  return `
<div class="flow flow--mini" aria-hidden="true">
  ${pair ? `<div class="flow__pair">${node(steps[0], 0)}${node(steps[1], 1)}</div><span class="flow__merge"></span>` : ""}
  ${rest.map((s, i) => `${i > 0 ? '<span class="flow__line"></span>' : ""}${node(s, i + off)}`).join("")}
</div>`;
};

const flowFull = (steps) => `
<ol class="flow flow--full" aria-label="Workflow">
  ${steps.map((s, i) => `<li class="flow__step${i === steps.length - 1 ? " is-out" : ""}"><span class="flow__n">${String(i + 1).padStart(2, "0")}</span><span class="flow__t">${esc(s)}</span></li>`).join("")}
</ol>`;

// Split text into animated words
const words = (text, start = 0) =>
  text.split(/(\s+)/).filter(Boolean).map((t) => (/^\s+$/.test(t) ? " " : `<span class="w"><span style="--i:${start++}">${esc(t)}</span></span>`)).join("");

// Animated pipeline diagram (horizontal for desktop, vertical for phones)
const pipelineSvg = (layout) => {
  const H = layout === "h";
  const N = H
    ? {
        vb: "0 0 1100 400",
        core: [20, 32, 210, 68, "Network / Core", "usage records"],
        med: [20, 166, 210, 68, "Mediation", "processed events"],
        bill: [20, 300, 210, 68, "Billing", "rated aggregates"],
        val: [410, 166, 190, 68, "Validate", "completeness · format"],
        rec: [650, 166, 190, 68, "Reconcile", "rules · tolerances"],
        ok: [890, 72, 190, 68, "Matched", "ready to report"],
        ex: [890, 260, 190, 68, "Exceptions", "listed for review"],
      }
    : {
        vb: "0 0 360 640",
        core: [6, 10, 110, 60, "Core", "usage"],
        med: [125, 10, 110, 60, "Mediation", "events"],
        bill: [244, 10, 110, 60, "Billing", "aggregates"],
        val: [90, 170, 180, 62, "Validate", "completeness"],
        rec: [90, 330, 180, 62, "Reconcile", "rules · tolerance"],
        ok: [6, 500, 165, 62, "Matched", "ready to report"],
        ex: [189, 500, 165, 62, "Exceptions", "for review"],
      };
  const out = (n) => (H ? [n[0] + n[2], n[1] + n[3] / 2] : [n[0] + n[2] / 2, n[1] + n[3]]);
  const inn = (n) => (H ? [n[0], n[1] + n[3] / 2] : [n[0] + n[2] / 2, n[1]]);
  const curve = (a, b) => {
    const [x1, y1] = out(a), [x2, y2] = inn(b);
    return H ? `M${x1} ${y1} C${(x1 + x2) / 2} ${y1}, ${(x1 + x2) / 2} ${y2}, ${x2} ${y2}` : `M${x1} ${y1} C${x1} ${(y1 + y2) / 2}, ${x2} ${(y1 + y2) / 2}, ${x2} ${y2}`;
  };
  const edges = [
    ["core", "val", "a", 0],
    ["med", "val", "a", 0.6],
    ["bill", "val", "a", 1.2],
    ["val", "rec", "a", 0.3],
    ["rec", "ok", "a", 0.9],
    ["rec", "ex", "x", 2.1],
  ];
  const id = (i) => `pl-${layout}-${i}`;
  const node = (k, cls = "") => {
    const [x, y, w, h, t, s] = N[k];
    return `<g class="pl-node ${cls}" transform="translate(${x} ${y})"><rect width="${w}" height="${h}" rx="14"/><text x="${w / 2}" y="${h / 2 - 3}" class="pl-t">${t}</text><text x="${w / 2}" y="${h / 2 + 16}" class="pl-s">${s}</text></g>`;
  };
  return `<svg class="pl pl--${layout}" viewBox="${N.vb}" role="img" aria-label="Reconciliation pipeline: network, mediation and billing sources are validated, reconciled against rules, then split into matched records ready to report and exceptions listed for review.">
  <defs><radialGradient id="glow-${layout}"><stop offset="0" stop-color="currentColor" stop-opacity=".55"/><stop offset="1" stop-color="currentColor" stop-opacity="0"/></radialGradient></defs>
  ${edges.map(([a, b, kind], i) => `<path id="${id(i)}" class="pl-edge pl-edge--${kind}" d="${curve(N[a], N[b])}"/>`).join("")}
  ${edges
    .map(([, , kind, beg], i) =>
      [0, 1.5].map((off) => `<g class="pl-pkt pl-pkt--${kind}"><circle r="9" fill="url(#glow-${layout})"/><circle r="3.6"/><animateMotion dur="3s" begin="-${(beg + off).toFixed(1)}s" repeatCount="indefinite" rotate="auto" keyPoints="0;1" keyTimes="0;1" calcMode="spline" keySplines=".45 0 .55 1"><mpath href="#${id(i)}"/></animateMotion></g>`).join("")
    )
    .join("")}
  ${node("core", "is-src")}${node("med", "is-src")}${node("bill", "is-src")}${node("val")}${node("rec", "is-core")}${node("ok", "is-ok")}${node("ex", "is-ex")}
</svg>`;
};

const projectCard = (p, i) => `
<article class="pcard spot reveal" style="--d:${i * 80}ms">
  <div class="pcard__vis">${flowMini(p.flow, p.category === "Automation" || p.category === "Reconciliation")}</div>
  <div class="pcard__body">
    <p class="meta"><span>${esc(p.category)}</span><span>${esc(p.status)}</span></p>
    <h3><a class="pcard__link" href="/projects/${p.slug}/">${esc(p.title)}</a></h3>
    <p class="pcard__problem">${esc(p.problem)}</p>
    <ul class="tags" aria-label="Tools">${p.tools.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
    <span class="pcard__cta" aria-hidden="true">Read case study ${icon.arrow}</span>
  </div>
</article>`;

const timeline = (items, full = false) => `
<ol class="tl">
  ${items
    .map(
      (e) => `
  <li class="tl__item reveal">
    <div class="tl__when"><span class="mono">${esc(e.period)}</span>${e.current ? '<span class="pill">Current</span>' : ""}</div>
    <div class="tl__what">
      <h3>${esc(e.title)}</h3>
      <p class="tl__org">${esc(e.org)}${e.place ? `<span class="tl__place">${icon.pin}${esc(e.place)}</span>` : ""}</p>
      <p>${esc(e.summary)}</p>
      ${full ? `<ul class="ticks">${e.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul><ul class="tags">${e.tags.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
    </div>
  </li>`
    )
    .join("")}
</ol>`;

const facts = () => `<dl class="facts">${C.facts.map((f, i) => `<div class="facts__item reveal" style="--d:${i * 70}ms"><dt>${esc(f.k)}</dt><dd>${esc(f.v)}</dd></div>`).join("")}</dl>`;

const credList = (items) => `<ol class="creds">${items.map((e, i) => `<li class="creds__item spot reveal" style="--d:${(i % 3) * 70}ms"><span class="mono">${esc(e.period || e.year)}</span><h3>${esc(e.title)}</h3><p>${esc(e.org)}${e.place ? ` · ${esc(e.place)}` : ""}</p></li>`).join("")}</ol>`;

const buildLinks = (b) => `<div class="bcard__links">${b.live ? `<a href="${b.live}" target="_blank" rel="noopener">Live site ${icon.ne}<span class="sr"> for ${esc(b.title)}</span></a>` : ""}${b.repo ? `<a href="${b.repo}" target="_blank" rel="noopener">${icon.GitHub}Code<span class="sr"> for ${esc(b.title)}</span></a>` : ""}</div>`;
const buildCard = (b, i) => `
<article class="bcard spot reveal" style="--d:${(i % 3) * 70}ms">
  <div class="bcard__meta"><span class="badge badge--${b.type.toLowerCase()}">${esc(b.type)}</span><span class="mono">${esc(b.year)}</span></div>
  <h3>${esc(b.title)}</h3>
  <p>${esc(b.text)}</p>
  <ul class="tags">${b.tools.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
  ${buildLinks(b)}
</article>`;
const spotlight = (b) => `
<div class="spotlight reveal">
  <div class="spotlight__copy">
    <p class="eyebrow eyebrow--light">Recent solo project · ${esc(b.year)}</p>
    <h3>${esc(b.title)}</h3>
    <p>${esc(b.text)}</p>
    <ul class="tags tags--light">${b.tools.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>
    <div class="spotlight__actions">
      ${b.live ? `<a class="btn btn--light" href="${b.live}" target="_blank" rel="noopener">Visit the live site ${icon.ne}</a>` : ""}
      ${b.repo ? `<a class="btn btn--ghost-light" href="${b.repo}" target="_blank" rel="noopener">${icon.GitHub}View the code</a>` : ""}
    </div>
  </div>
  <div class="spotlight__vis" aria-hidden="true">
    <div class="browser"><div class="browser__bar"><i></i><i></i><i></i><span>${esc((b.live || "").replace(/^https?:\/\//, ""))}</span></div>
      <div class="browser__body"><div class="sky"><span></span><span></span><span></span><span></span><span></span><span></span><span></span></div><div class="browser__h"></div><div class="browser__l"></div><div class="browser__l s"></div><div class="browser__cta"></div></div>
    </div>
  </div>
</div>`;
const gh = site.social.find((s) => s.label === "GitHub");

const ctaPanel = () => `
<section class="section">
  <div class="wrap">
    <div class="cta reveal">
      <div class="cta__glow" aria-hidden="true"></div>
      <p class="eyebrow eyebrow--light">Let’s talk</p>
      <h2>Have a data or automation challenge?</h2>
      <p class="cta__lede">Whether it’s a reconciliation that never quite adds up, a report rebuilt by hand every month, or a role where reliable data matters—I’d be glad to hear about it.</p>
      <div class="cta__actions">
        <a class="btn btn--light" href="/contact/">${icon.mail}Get in touch</a>
        ${linkedin ? `<a class="btn btn--ghost-light" href="${linkedin.url}" target="_blank" rel="noopener">${icon.LinkedIn}Connect on LinkedIn</a>` : ""}
      </div>
    </div>
  </div>
</section>`;

const pageHero = (eb, title, lede) => `
<section class="phero">
  <div class="wrap">
    ${eyebrow(eb)}
    <h1 class="reveal">${title}</h1>
    ${lede ? `<p class="lede reveal">${lede}</p>` : ""}
  </div>
</section>`;

const personLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      name: site.name,
      jobTitle: site.role,
      url: site.domain,
      image: site.domain + site.portrait,
      sameAs: site.social.map((s) => s.url),
      ...(site.showLocation ? { address: { "@type": "PostalAddress", addressLocality: "Kathmandu", addressCountry: "NP" } } : {}),
      alumniOf: [{ "@type": "CollegeOrUniversity", name: "Coventry University (Softwarica College of IT & E-Commerce)" }, { "@type": "CollegeOrUniversity", name: "National College of Computer Studies (Tribhuvan University)" }],
      worksFor: { "@type": "Organization", name: "Ncell Pvt. Ltd." },
      knowsAbout: ["Cloudera Impala", "Hive", "Fraud management", "SQL", "Data reconciliation", "Revenue assurance", "Reporting automation", "Python", "Analytics"],
    },
    { "@type": "WebSite", name: site.name, url: site.domain },
  ],
};

// ── Pages ────────────────────────────────────────────────────────────────────
const pages = {};

pages["/"] = page({
  path: "/",
  title: "",
  ld: personLd,
  bodyClass: "home",
  body: `
<section class="hero" data-hero>
  <div class="hero__grid-bg" aria-hidden="true"></div>
  <canvas class="hero__canvas" aria-hidden="true" data-flowfield></canvas>
  <div class="wrap hero__in">
    <div class="hero__copy">
      <p class="eyebrow reveal"><span class="dot" aria-hidden="true"></span>${esc(C.hero.eyebrow)}</p>
      <h1 class="hero__title">${words(C.hero.headline[0] + " " + C.hero.headline[1])}<em>${words(C.hero.headline[2], 4)}</em> ${words(C.hero.headline[3].trim(), 6)}</h1>
      <p class="lede reveal" style="--d:120ms">${esc(C.hero.lede)}</p>
      <div class="hero__actions reveal" style="--d:180ms">
        <a class="btn btn--primary btn--lg" href="#work">Explore my work ${icon.arrow}</a>
        <a class="btn btn--secondary btn--lg" href="${cvHref}"${cvAttrs}>${icon.download}Download CV</a>
      </div>
      ${site.showLocation ? `<p class="hero__loc reveal" style="--d:240ms">${icon.pin}Based in ${esc(site.location)}</p>` : ""}
    </div>
    <div class="hero__visual reveal" style="--d:120ms" data-tilt>
      <figure class="portrait">
        <svg class="orbit" viewBox="0 0 200 200" aria-hidden="true">
          <circle cx="100" cy="100" r="98" class="orbit__ring"/>
          <circle cx="100" cy="100" r="86" class="orbit__ring orbit__ring--2"/>
          <g class="orbit__spin"><circle cx="100" cy="2" r="2.6" class="orbit__dot"/><circle cx="198" cy="100" r="1.6" class="orbit__dot"/></g>
          <g class="orbit__spin orbit__spin--rev"><circle cx="100" cy="186" r="2" class="orbit__dot orbit__dot--alt"/></g>
        </svg>
        <div class="portrait__frame">
          <img src="${site.portrait}" alt="Portrait of ${esc(site.name)} in a navy blazer, smiling, in a bright office" width="1024" height="917" fetchpriority="high">
        </div>
        <figcaption class="portrait__tag mono"><span>${esc(site.name)}</span><span>${esc(site.role)}</span></figcaption>
      </figure>
      <div class="qcard" aria-hidden="true">
        <div class="qcard__bar"><i></i><i></i><i></i><span>reconcile.sql</span></div>
<pre><code><span class="ln" style="--i:0"><b>SELECT</b> source, period,</span><span class="ln" style="--i:1">       <b>SUM</b>(usage) <b>AS</b> total</span><span class="ln" style="--i:2"><b>FROM</b>   validated_usage</span><span class="ln" style="--i:3"><b>WHERE</b>  status = <s>'trusted'</s></span><span class="ln" style="--i:4"><b>GROUP BY</b> source, period;<i class="caret"></i></span></code></pre>
        <div class="qcard__ok"><span class="ok-dot"></span>0 unexplained variances</div>
      </div>
    </div>
  </div>
</section>

<section class="trust" aria-label="Core capabilities">
  <div class="wrap">
    <div class="trust__viewport">
      <div class="trust__track">
        <ul class="trust__list">${C.capabilities.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
        <ul class="trust__list trust__list--dup" aria-hidden="true">${C.capabilities.map((c) => `<li>${esc(c)}</li>`).join("")}</ul>
      </div>
    </div>
  </div>
</section>

<section class="section section--facts" aria-label="At a glance">
  <div class="wrap">${facts()}</div>
</section>

<section class="section" id="work">
  <div class="wrap">
    ${sectionHead("Selected work", "Case studies in reliable data", `<a class="link-arrow" href="/projects/">All projects ${icon.arrow}</a>`)}
    <div class="pgrid">
      ${C.projects.filter((p) => p.featured).slice(0, 3).map(projectCard).join("")}
    </div>
    ${C.builds.find((b) => b.featured) ? spotlight(C.builds.find((b) => b.featured)) : ""}
  </div>
</section>

<section class="section section--flush pipeline">
  <div class="wrap">
    ${sectionHead("How data moves", "From scattered sources to one trusted answer")}
    <div class="pipeline__stage reveal">
      <div class="pipeline__bg" aria-hidden="true"></div>
      ${pipelineSvg("h")}${pipelineSvg("v")}
    </div>
    <ol class="pipeline__steps">
      <li class="reveal" style="--d:0ms"><span class="mono">01 · Collect</span><p>Pull usage from network, mediation and billing through approved, read-only connections.</p></li>
      <li class="reveal" style="--d:80ms"><span class="mono">02 · Validate</span><p>Check completeness, duplicates and formats before any number is compared.</p></li>
      <li class="reveal" style="--d:160ms"><span class="mono">03 · Reconcile</span><p>Align on shared dimensions and apply explicit rules and tolerances.</p></li>
      <li class="reveal" style="--d:240ms"><span class="mono">04 · Report</span><p>Publish matched totals and a clear exception list a reviewer can trace.</p></li>
    </ol>
  </div>
</section>

<section class="section section--tint">
  <div class="wrap">
    ${sectionHead("What I do", "Four things I do well, every day")}
    <div class="svc">
      ${C.services
        .map(
          (s, i) => `
      <article class="svc__item spot reveal" style="--d:${i * 70}ms">
        <span class="svc__n mono">${String(i + 1).padStart(2, "0")}</span>
        <h3>${esc(s.title)}</h3>
        <ul>${s.lines.map((l) => `<li>${esc(l)}</li>`).join("")}</ul>
      </article>`
        )
        .join("")}
    </div>
  </div>
</section>

<section class="section">
  <div class="wrap split">
    <div class="split__side">
      ${sectionHead("Experience", "A career forged in data", `<a class="link-arrow" href="/experience/">Full experience ${icon.arrow}</a>`)}
    </div>
    <div class="split__main">${timeline(C.experience.slice(0, 3))}</div>
  </div>
</section>

<section class="section section--dark">
  <div class="wrap">
    ${sectionHead("Working principles", "How I approach every dataset")}
    <ol class="prin">
      ${C.principles
        .map(
          (p, i) => `
      <li class="prin__item spot reveal" style="--d:${i * 70}ms">
        <span class="prin__n">${String(i + 1).padStart(2, "0")}</span>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.text)}</p>
      </li>`
        )
        .join("")}
    </ol>
  </div>
</section>

${ctaPanel()}`,
});

pages["/about/"] = page({
  path: "/about/",
  title: "About",
  description: `About ${site.name} — a database and data operations professional working in telecom revenue assurance, reconciliation and automation.`,
  ld: personLd,
  body: `
${pageHero("About", "Turning sprawling enterprise data into intelligence you can trust.", "")}
<section class="section section--flush">
  <div class="wrap about">
    <figure class="about__photo reveal">
      <img src="${site.portrait}" alt="Portrait of ${esc(site.name)}" width="1024" height="917" loading="lazy">
    </figure>
    <div class="about__text prose">
      <p class="lede reveal">${esc(C.about.intro)}</p>
      ${C.about.story.map((p) => `<p class="reveal">${esc(p)}</p>`).join("")}
    </div>
  </div>
</section>
<section class="section section--tint">
  <div class="wrap">
    ${sectionHead("Approach", "How I work")}
    <ol class="steps">
      ${C.about.approach.map((a, i) => `<li class="steps__item spot reveal" style="--d:${i * 70}ms"><span class="mono">${String(i + 1).padStart(2, "0")}</span><h3>${esc(a.k)}</h3><p>${esc(a.v)}</p></li>`).join("")}
    </ol>
  </div>
</section>
<section class="section">
  <div class="wrap">
    ${sectionHead("Interests", "What keeps me curious")}
    <ul class="chips reveal">
      ${C.about.interests.map((t) => (t.includes("Dirghayu") ? `<li><a href="https://dirghayuastro.pages.dev" target="_blank" rel="noopener">${esc(t)} ${icon.ne}</a></li>` : `<li>${esc(t)}</li>`)).join("")}
    </ul>
  </div>
</section>
${ctaPanel()}`,
});

pages["/experience/"] = page({
  path: "/experience/",
  title: "Experience",
  description: `Experience of ${site.name} across database querying, revenue assurance, fraud management and reporting automation.`,
  body: `
${pageHero("Experience", "A career forged in code, refined in data.", "From crafting React interfaces and .NET solutions to safeguarding revenue assurance at Nepal’s leading telecom operator—every role has sharpened the precision I bring to enterprise data.")}
<section class="section section--flush">
  <div class="wrap narrow">${timeline(C.experience, true)}</div>
</section>
<section class="section section--tint">
  <div class="wrap">
    ${sectionHead("Education", "From BIM to a Master’s in Data Science")}
    ${credList(C.education)}
  </div>
</section>
<section class="section">
  <div class="wrap">
    ${sectionHead("Training & certifications", "Continuous learning, on record")}
    ${credList(C.certifications)}
    <div class="langs reveal"><h3 class="mono">Languages</h3><ul class="chips">${C.languages.map((l) => `<li>${esc(l)}</li>`).join("")}</ul></div>
  </div>
</section>
${ctaPanel()}`,
});

const categories = [...new Set(C.projects.map((p) => p.category))];
pages["/projects/"] = page({
  path: "/projects/",
  title: "Projects",
  description: `Case studies by ${site.name}: reconciliation automation, reporting workflows, SQL tooling and analytics.`,
  body: `
${pageHero("Projects", "Proof of work, crafted with care.", "Telecom work is presented without internal names, schemas, customer data or unpublished metrics. Each case study follows context → approach → validation → outcome.")}
<section class="section section--flush">
  <div class="wrap">
    <div class="filters reveal" role="search">
      <label class="search"><span class="sr">Search projects</span>
        <svg class="i" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="m16 16 4 4" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
        <input type="search" placeholder="Search by title or tool…" data-search>
      </label>
      <div class="seg" role="group" aria-label="Filter by category">
        <button type="button" aria-pressed="true" data-filter="all">All</button>
        ${categories.map((c) => `<button type="button" aria-pressed="false" data-filter="${esc(c)}">${esc(c)}</button>`).join("")}
      </div>
    </div>
    <p class="sr" aria-live="polite" data-count></p>
    <div class="pgrid pgrid--index" data-grid>
      ${C.projects.map((p, i) => `<div class="pwrap" data-cat="${esc(p.category)}" data-text="${esc((p.title + " " + p.tools.join(" ") + " " + p.problem).toLowerCase())}">${projectCard(p, i)}</div>`).join("")}
    </div>
    <p class="empty" data-empty hidden>No projects match that search. <button type="button" class="linkbtn" data-reset>Clear filters</button></p>
  </div>
</section>
<section class="section section--tint" id="builds">
  <div class="wrap">
    ${sectionHead("Beyond the day job", "Solo, team & academic builds", gh ? `<a class="link-arrow" href="${gh.url}" target="_blank" rel="noopener">All repositories on GitHub ${icon.arrow}</a>` : "")}
    ${C.builds.find((b) => b.featured) ? spotlight(C.builds.find((b) => b.featured)) : ""}
    <div class="bgrid">${C.builds.filter((b) => !b.featured).map(buildCard).join("")}</div>
  </div>
</section>
${ctaPanel()}`,
});

C.projects.forEach((p, i) => {
  const prev = C.projects[(i - 1 + C.projects.length) % C.projects.length];
  const next = C.projects[(i + 1) % C.projects.length];
  const block = (n, h, inner) => `<section class="cs__block reveal" aria-labelledby="h-${n}"><p class="cs__k mono">${n}</p><div><h2 id="h-${n}">${h}</h2>${inner}</div></section>`;
  pages[`/projects/${p.slug}/`] = page({
    path: `/projects/${p.slug}/`,
    title: p.title,
    description: p.subtitle,
    ld: { "@context": "https://schema.org", "@type": "CreativeWork", name: p.title, description: p.subtitle, author: { "@type": "Person", name: site.name } },
    body: `
<article class="cs">
  <header class="phero cs__hero">
    <div class="wrap">
      <a class="back" href="/projects/">← All projects</a>
      ${eyebrow(p.category + " · Case study")}
      <h1 class="reveal">${esc(p.title)}</h1>
      <p class="lede reveal">${esc(p.subtitle)}</p>
      <dl class="glance reveal">
        <div><dt>Category</dt><dd>${esc(p.category)}</dd></div>
        <div><dt>Year</dt><dd>${esc(p.year)}</dd></div>
        <div><dt>Role</dt><dd>${esc(p.role)}</dd></div>
        <div><dt>Publication</dt><dd>${esc(p.status)}</dd></div>
        ${p.repo ? `<div><dt>Code</dt><dd><a href="${p.repo}" target="_blank" rel="noopener">GitHub ${icon.ne}</a></dd></div>` : ""}<div class="glance__tools"><dt>Tools</dt><dd><ul class="tags">${p.tools.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></dd></div>
      </dl>
    </div>
  </header>
  <div class="wrap cs__body">
    ${block("01", "Context", `<p>${esc(p.context)}</p>`)}
    ${block("02", "Challenge", `<p>${esc(p.challenge)}</p>`)}
    ${block("03", "Approach", `<p>${esc(p.approach)}</p>${flowFull(p.flow)}`)}
    ${block("04", "Implementation", `<ul class="ticks">${p.implementation.map((x) => `<li>${esc(x)}</li>`).join("")}</ul>`)}
    ${block("05", "Validation", `<p>${esc(p.validation)}</p>`)}
    ${block("06", "Outcome", `<p class="cs__outcome">${esc(p.outcome)}</p>`)}
    ${block("07", "What I learned", `<p>${esc(p.learned)}</p>`)}
  </div>
  <nav class="wrap pn" aria-label="More projects">
    <a href="/projects/${prev.slug}/"><span class="mono">← Previous</span><strong>${esc(prev.short)}</strong></a>
    <a href="/projects/${next.slug}/" class="pn__next"><span class="mono">Next →</span><strong>${esc(next.short)}</strong></a>
  </nav>
</article>
${ctaPanel()}`,
  });
});

pages["/skills/"] = page({
  path: "/skills/",
  title: "Skills",
  description: `Technical and professional skills of ${site.name}: SQL, reconciliation, Python automation, PySpark and telecom domain knowledge.`,
  body: `
${pageHero("Skills", "A toolkit built for precision.", "From big-data SQL engines to test automation and analytics—the technologies I wield in real work and completed projects.")}
<section class="section section--flush">
  <div class="wrap">
    <div class="sk">
      ${C.skills.map((g, i) => `<article class="sk__group spot reveal" style="--d:${(i % 3) * 70}ms"><h2>${esc(g.group)}</h2>${g.level ? `<p class="sk__lvl mono${g.level === "Expert" ? " is-expert" : ""}">${esc(g.level)}</p>` : ""}<ul class="tags tags--lg">${g.items.map((t) => `<li>${esc(t)}</li>`).join("")}</ul></article>`).join("")}
    </div>
  </div>
</section>
${ctaPanel()}`,
});

pages["/contact/"] = page({
  path: "/contact/",
  title: "Contact",
  description: `Contact ${site.name} about database, reconciliation, reporting or automation work.`,
  body: `
${pageHero("Contact", "Let’s start a conversation.", "Questions about a role, a data problem or a collaboration—send a note and I’ll reply as soon as I can.")}
<section class="section section--flush">
  <div class="wrap contact">
    <form class="form reveal" data-form data-endpoint="${esc(site.formEndpoint)}" data-email="${esc(site.email)}" novalidate>
      <div class="field">
        <label for="f-name">Name</label>
        <input id="f-name" name="name" autocomplete="name" required aria-describedby="e-name">
        <p class="err" id="e-name" hidden>Please enter your name.</p>
      </div>
      <div class="field">
        <label for="f-email">Email</label>
        <input id="f-email" name="email" type="email" autocomplete="email" required aria-describedby="e-email">
        <p class="err" id="e-email" hidden>Please enter a valid email address.</p>
      </div>
      <div class="field">
        <label for="f-topic">Topic <span class="opt">(optional)</span></label>
        <select id="f-topic" name="topic">
          <option>Job opportunity</option><option>Data or automation project</option><option>Collaboration</option><option>Something else</option>
        </select>
      </div>
      <div class="field">
        <label for="f-msg">Message</label>
        <textarea id="f-msg" name="message" rows="6" required aria-describedby="e-msg"></textarea>
        <p class="err" id="e-msg" hidden>Please write a short message (at least 10 characters).</p>
      </div>
      <div class="hp" aria-hidden="true"><label for="f-web">Leave this empty</label><input id="f-web" name="website" tabindex="-1" autocomplete="off"></div>
      <button class="btn btn--primary btn--lg" type="submit">Send message ${icon.arrow}</button>
      <p class="form__status" role="status" aria-live="polite" data-status></p>
    </form>
    <aside class="contact__side reveal" style="--d:100ms">
      <h2 class="h3">Direct</h2>
      <a class="clink" href="mailto:${site.email}">${icon.mail}<span><small>Email</small>${site.email}</span></a>
      ${site.showPhone ? `<a class="clink" href="tel:${site.phone.replace(/s/g, "")}"><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 3h3l1.5 5-2 1.5a12 12 0 0 0 5.5 5.5l1.5-2 5 1.5v3A2.5 2.5 0 0 1 18.5 20 15.5 15.5 0 0 1 4 5.5 2.5 2.5 0 0 1 6.5 3Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg><span><small>Phone</small>${esc(site.phone)}</span></a>` : ""}
      ${site.social.map((s) => `<a class="clink" href="${s.url}" target="_blank" rel="noopener me">${icon[s.label] || icon.ne}<span><small>${s.label}</small>${s.url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}</span></a>`).join("")}
      ${site.showLocation ? `<p class="contact__loc">${icon.pin}${esc(site.location)} · Nepal Time (UTC+5:45)</p>` : ""}
    </aside>
  </div>
</section>`,
});

pages["/cv/"] = page({
  path: "/cv/",
  title: "CV",
  description: `Curriculum vitae of ${site.name}.`,
  bodyClass: "cvpage",
  body: `
<section class="section section--flush cvwrap">
  <div class="wrap narrow">
    <div class="cvbar noprint"><p>Printable CV — use <strong>Save as PDF</strong> in the print dialog.</p><button class="btn btn--primary" type="button" onclick="window.print()">${icon.download}Save as PDF</button></div>
    <div class="cv">
      <header class="cv__head">
        <div><h1>${esc(site.name)}</h1><p>${esc(site.positioning)}</p></div>
        <p class="cv__contact mono">${site.email}<br>${site.showPhone ? esc(site.phone) + "<br>" : ""}${site.social.filter((s) => s.label !== "Instagram").map((s) => s.url.replace(/^https?:\/\/(www\.)?/, "")).join("<br>")}${site.showLocation ? `<br>${esc(site.location)}` : ""}</p>
      </header>
      <section><h2>Profile</h2><p>${esc(C.about.intro)}</p></section>
      <section><h2>Experience</h2>
        ${C.experience.map((e) => `<div class="cv__item"><div class="cv__row"><h3>${esc(e.title)}</h3><span class="mono">${esc(e.period)}</span></div><p class="cv__org">${esc(e.org)}${e.place ? " · " + esc(e.place) : ""}</p><ul>${e.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`).join("")}
      </section>
      <section><h2>Selected projects</h2>
        ${C.projects.map((p) => `<div class="cv__item"><div class="cv__row"><h3>${esc(p.title)}</h3><span class="mono">${esc(p.tools.join(" · "))}</span></div><p>${esc(p.outcome)}</p></div>`).join("")}
      </section>
      <section><h2>Personal, team &amp; academic projects</h2><ul>${C.builds.map((b) => `<li><strong>${esc(b.title)}</strong> (${esc(b.type)}, ${esc(b.year)}) — ${esc(b.tools.join(", "))}${b.live ? ` · ${b.live.replace(/^https?:\/\//, "")}` : ""}</li>`).join("")}</ul></section>
      <section><h2>Education</h2>
        ${C.education.map((e) => `<div class="cv__item"><div class="cv__row"><h3>${esc(e.title)}</h3><span class="mono">${esc(e.period)}</span></div><p class="cv__org">${esc(e.org)} · ${esc(e.place)}</p></div>`).join("")}
      </section>
      <section><h2>Skills</h2>${C.skills.map((g) => `<p><strong>${esc(g.group)}</strong>${g.level ? ` (${esc(g.level)})` : ""}: ${esc(g.items.join(", "))}</p>`).join("")}</section>
      <section><h2>Training &amp; certifications</h2><ul>${C.certifications.map((c) => `<li>${esc(c.title)} — ${esc(c.org)}, ${esc(c.year)}</li>`).join("")}</ul></section>
      <section><h2>Languages</h2><p>${esc(C.languages.join(" · "))}</p></section>
    </div>
  </div>
</section>`,
});

pages["/404.html"] = page({
  path: "/404.html",
  title: "Page not found",
  description: "This page could not be found.",
  body: `
<section class="nf">
  <div class="wrap">
    <p class="mono nf__code">ERROR 404 · 0 rows returned</p>
    <h1>This page didn’t reconcile.</h1>
    <p class="lede">The link may be out of date, or the page has moved. Everything else is right where it should be.</p>
    <div class="hero__actions"><a class="btn btn--primary btn--lg" href="/">Back to home ${icon.arrow}</a><a class="btn btn--secondary btn--lg" href="/projects/">View projects</a></div>
  </div>
</section>`,
});

// ── Write ────────────────────────────────────────────────────────────────────
// BASE_PATH lets the site run from a sub-folder (e.g. username.github.io/repo/) before the
// custom domain is connected. Empty when served from a domain root.
const base = (process.env.BASE_PATH || "").replace(/\/+$/, "");
const rebase = (html) => (base ? html.replace(/((?:href|src|action)=")\/(?!\/)/g, `$1${base}/`) : html);
rmSync(out, { recursive: true, force: true });
cpSync(join(root, "src", "static"), out, { recursive: true });
for (const [p, html] of Object.entries(pages)) {
  const file = p.endsWith(".html") ? join(out, p) : join(out, p, "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, rebase(html));
}
const urls = Object.keys(pages).filter((p) => !p.endsWith(".html") && p !== "/cv/");
writeFileSync(
  join(out, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${site.domain}${u}</loc></url>`).join("\n")}\n</urlset>\n`
);
writeFileSync(join(out, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${site.domain}/sitemap.xml\n`);
console.log(`Built ${Object.keys(pages).length} pages → dist/`);
