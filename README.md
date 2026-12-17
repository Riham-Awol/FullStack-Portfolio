# Riham Awol: Full-Stack Developer Portfolio

A React + Vite portfolio for web and mobile application development. It is separate from the [QA portfolio](https://riham-awol.github.io/QAPortfolio/), which is not changed by anything here.

**Live URL (after deployment):** https://riham-awol.github.io/FullStack-Portfolio/

## Pages

| Route | Content |
|---|---|
| `#/` | Hero, intro, what I build, 4 featured case studies, engineering snapshot, toolkit, process, additional projects |
| `#/projects` | All projects as tablet-screenshot tiles with filters; `#/work` redirects here |
| `#/web` | Web applications |
| `#/mobile` | Mawaddah (mobile-first), 5C Mentorship (Flutter iOS/Android), installable apps (Android TWA, PWA), responsive web |
| `#/projects/:slug` | 14-section case study for each project (architecture diagram, security, decisions, screenshots) |
| `#/skills` · `#/experience` · `#/about` · `#/contact` | Skills (used / working knowledge / learning), employment, about and process, contact form |
| `#/cv` | Printable CV, exported to `public/Riham-Awol-Full-Stack-Developer-CV.pdf` |

## Project structure

```
.github/workflows/deploy.yml   GitHub Actions: build and deploy to GitHub Pages on push to main
public/                        static files: images (WebP), CV PDF, favicon, og-image, .nojekyll
scripts/build-cv.mjs           exports the #/cv route to PDF with Playwright
src/data/projects.js           every project: facts, stack, architecture, screenshots (edit here)
src/data/profile.js            identity, experience, education, skills, process
src/components/                Layout (header/footer), ui (frames, cards, diagram, lightbox), Icon
src/pages/                     Home, Work, Web, Mobile, Project, Info (Skills/Experience/About), Contact, Cv, NotFound
src/styles/global.css          design system (colours, type, components, responsive rules)
```

## Run locally

```bash
npm install
```

```bash
npm run dev
```

## Deploy to GitHub Pages

1. Push this code to the `main` branch of `Riham-Awol/FullStack-Portfolio`.
2. On GitHub, open **Settings → Pages** and set **Source** to **GitHub Actions**.
3. The **Deploy to GitHub Pages** workflow runs on every push to `main`. You can also start it from the **Actions** tab with **Run workflow**.
4. When it finishes, the site is at `https://riham-awol.github.io/FullStack-Portfolio/`.

The build uses a relative base (`base: './'`) and hash routing (`#/projects`), so it works under any repository name and every page survives a refresh. No `404.html` trick is needed.

## Update the site

- **Projects:** edit `src/data/projects.js`. Add screenshots to `public/img/<project>/` as `.webp`. Set `client: true` and `clientName` on paid client work: it gets the "Paid client project" badge and the *Paid client work* filter. Desktop + phone mockups live in `public/img/responsive/`; the 3:4 tablet screenshot for each project tile lives in `public/img/tablet/<slug>.webp` (field `tablet`).
- **Profile, experience, skills:** edit `src/data/profile.js`.
- **CV:** after changing the data, run:

```bash
npm run build
```

```bash
npx vite preview --port 4173
```

Then, in a second terminal (needs Playwright with Chromium installed):

```bash
npm run cv
```

Commit and push to `main`, and the site redeploys automatically.

## Troubleshooting

- **The site shows a blank page or a 404:** check that Settings → Pages → Source is **GitHub Actions**, not "Deploy from a branch".
- **The workflow fails at `npm ci`:** make sure `package-lock.json` is committed.
- **Old content still shows:** GitHub Pages caches for a few minutes. Hard-refresh the page (Ctrl+Shift+R).
- **Images are missing:** paths must start with `./img/...` and the file must exist in `public/img/`.

## Contact form

GitHub Pages has no server, so the form does not send email itself. It validates the enquiry, then offers **Gmail**, **Outlook**, the visitor's **email app** (`mailto:`) or **Copy text**. Nothing is stored. To receive submissions directly, connect a form service (for example Formspree) and post the form there.

## Content rules

Every claim was checked against the project repositories (READMEs, docs, Prisma schemas, `package.json`). Screenshots are captures of the real applications. Projects in development are labelled as such.
