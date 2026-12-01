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

## Deploy (Cloudflare Pages — same host as dirghayuastro.pages.dev)

1. Push this folder to a GitHub repository.
2. Cloudflare dashboard → Workers & Pages → Create → Pages → connect the repo.
3. Build command: `node build.mjs` · Build output directory: `dist`.
4. Custom domains → add `himalbaskota.com.np` (and `www.` with a redirect). Keep your existing DNS unless you deliberately move it.

Alternatively run `node build.mjs` locally and drag the `dist` folder into Cloudflare Pages → "Upload assets".

## What's included

Home, About, Experience, Projects (search + filter), 4 case-study pages, Skills, Contact (validated form + honeypot), printable CV, custom 404,
light/dark theme, sitemap.xml, robots.txt, canonical URLs, Open Graph/Twitter cards (`assets/img/og.png`), Person/WebSite structured data,
favicon + touch icon, security headers (`_headers`), keyboard-accessible menu, visible focus states, reduced-motion support.
