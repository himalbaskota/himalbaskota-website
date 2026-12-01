# himalbaskota.com.np

Personal portfolio for Himal Baskota — Database Specialist | Data, Analytics & Automation.

A dependency-free static site: one content file, one build script, plain HTML/CSS/JS output.

## Edit content

All text lives in **`src/content.mjs`** — profile, hero, capabilities, services, experience, skills, about, and projects.
Search for `⚠ CONFIRM` to find every placeholder that must be verified before launch.

| Want to…                         | Do this |
| -------------------------------- | ------- |
| Add a project                    | Add an object to `projects` (copy an existing one, give it a new `slug`). Set `featured: true` to show it on the home page (first 3). |
| Update a job                     | Edit `experience` (newest first). |
| Use a real CV PDF                | Put the PDF in `src/static/assets/`, set `site.cvPdf` to e.g. `"/assets/Himal-Baskota-CV.pdf"`. Otherwise "Download CV" opens the printable `/cv/` page. |
| Make the contact form deliver    | Create a free form endpoint (e.g. Formspree / Web3Forms) and paste its URL into `site.formEndpoint`. Without it, the form opens the visitor's email app. |
| Add GitHub                       | Uncomment the GitHub line in `site.social`. |
| Hide location                    | `site.showLocation = false`. |
| Change the portrait              | Replace `src/static/assets/img/himal-baskota.webp`. |
| Change colours / fonts           | Design tokens at the top of `src/static/assets/css/styles.css`. |

## Run locally

Requires Node.js 18+ (no `npm install` needed).

```
node build.mjs     # builds ./dist
node serve.mjs     # preview at http://localhost:4321
```

## Deploy (GitHub Pages)

Every push to `main` builds and publishes the site with `.github/workflows/deploy.yml`.

One-time setup:
1. Repository → Settings → Pages → Build and deployment → Source: **GitHub Actions**.
2. Same page → Custom domain → `himalbaskota.com.np` → Save, then tick **Enforce HTTPS** once it's available.
3. At your domain's DNS provider, point the domain at GitHub Pages:
   - `A` records for `himalbaskota.com.np` → `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - `CNAME` record for `www` → `himalbaskota.github.io`

Until the custom domain is set, the site is served at `https://himalbaskota.github.io/himalbaskota-website/`;
the workflow passes that sub-folder to the build as `BASE_PATH`, so links still work.
(`src/static/_headers` is only used by hosts such as Cloudflare/Netlify; GitHub Pages ignores it.)

## What's included

Home, About, Experience, Projects (search + filter), 4 case-study pages, Skills, Contact (validated form + honeypot), printable CV, custom 404,
light/dark theme, sitemap.xml, robots.txt, canonical URLs, Open Graph/Twitter cards (`assets/img/og.png`), Person/WebSite structured data,
favicon + touch icon, security headers (`_headers`), keyboard-accessible menu, visible focus states, reduced-motion support.
