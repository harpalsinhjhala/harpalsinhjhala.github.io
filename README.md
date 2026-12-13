# Harpal Sinh Jhala · Portfolio

Static Next.js site (App Router, `output: "export"`) for GitHub Pages or Vercel.

## Where to edit what

All text lives in [`content/`](content/), one file per page section. Edit text there; components only render it.

| To change… | Edit |
|---|---|
| Name, headline, photo, email, LinkedIn, hero SQL console | [`content/profile.ts`](content/profile.ts) |
| "Fabric data engineering" section (architecture diagram, capabilities and proof) | [`content/platform.ts`](content/platform.ts) |
| Skills section | [`content/skills.ts`](content/skills.ts) |
| Projects and their case study pages (order = order on site) | [`content/projects.ts`](content/projects.ts) |
| Impact section (results by client) | [`content/impact.ts`](content/impact.ts) |
| Jobs and education | [`content/experience.ts`](content/experience.ts) |
| "How I work with AI" section | [`content/ai-workflow.ts`](content/ai-workflow.ts) |
| Awards | [`content/awards.ts`](content/awards.ts) |
| SEO title/description, navbar links, CV link | [`content/site.ts`](content/site.ts) |
| CV download | `public/resume.pdf` |
| Photos and project screenshots | `public/images/`, `public/projects/` (built by `npm run images`) |

## Folder map

```
app/              Pages: page.tsx (home), projects/[slug]/ (case studies), layout, global CSS
components/       One folder per home-page section, in page order:
  layout/           Navbar, Footer, theme toggle
  hero/             Top of page: photo card, SQL console
  platform/         Fabric data engineering: architecture diagram, capability cards
  skills/           Skills bubble chart
  projects/         Project cards, live Power BI embed, pipeline diagram
  impact/           Client impact cards, counters
  sections/         Single-file sections: Experience, AI workflow, Recognition, Contact
  ui/               Shared building blocks (Icon, Picture, Reveal…)
content/          All site text (see table above)
public/           Files served as-is: images, resume.pdf, og.png
scripts/          Build, image and screenshot helpers (see Scripts below)
.github/          GitHub Pages deploy workflow
```

Local-only, git-ignored folders: `node_modules/`, `.next/` and `out/` (build output), `shots/` (screenshots from `npm run shots`, plus old design previews), `source-images/` (original photos).

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. To check the production export:

```bash
npm run build
node scripts/serve.mjs
```

That serves `./out` on http://localhost:4173 with gzip, like GitHub Pages.

## Deploy to GitHub Pages

1. Create a public repo named `harpalsinhjhala.github.io`.
2. Push this folder to its `main` branch.
3. In the repo, open **Settings → Pages** and set **Source** to **GitHub Actions**.
4. Every push to `main` runs `.github/workflows/deploy.yml` and publishes `out/` to https://harpalsinhjhala.github.io.

Your existing project site at `/ai-sales-analytics/` keeps working alongside it.

**Vercel:** import the repo and keep the defaults. Vercel detects Next.js and serves the static export.

## Scripts

| Command | What it does |
|---|---|
| `npm run build` | `next build`, then `scripts/flatten-segments.mjs`, which copies Next 16's nested RSC prefetch files to the flat names the router requests. Without this step, static hosts return 404s on link prefetch. |
| `npm run images` | Rebuilds the AVIF/WebP photos and report previews from `source-images/*.jpg` and `public/projects/raw/*.png`. Both source folders are git-ignored, so only the optimised files are published. |
| `npm run previews` | Captures fresh 1600x900 screenshots of each Power BI report into `public/projects/raw/`. Run `npm run images` afterwards. |
| `npm run og` | Renders `public/og.png`, the 1200x630 social card. |
| `npm run shots` | Full-page screenshots at 375 / 768 / 1280 / 1920 in both themes. Fails on console errors or horizontal overflow. |
| `node scripts/check-embeds.mjs` | Confirms no Power BI or dashboard request fires before "Load live dashboard" is clicked, and that phones get the open-in-new-tab button. |
| `node scripts/lighthouse.mjs home projects/<slug>` | Mobile Lighthouse against the built site. |

`public/resume.pdf` is a copy of the CV with the phone number and Enhancv's embedded metadata removed. When you replace it, export a version without the phone number.
