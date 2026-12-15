# Working on harborpine-web

Guide for coding agents and new contributors. Read this before changing anything.

## What this is
The marketing website for Harbor & Pine Coffee: static HTML, Tailwind (CDN) and a little vanilla JS. No build step.

| Path | What's there |
|---|---|
| `index.html`, `menu.html`, `locations.html`, `about.html` | The four pages. Header and footer are repeated in each page; keep them identical. |
| `js/tailwind-config.js` | Brand colours and fonts for Tailwind |
| `js/main.js` | Mobile navigation toggle and footer year (all pages) |
| `js/menu-data.js`, `js/menu.js` | Menu items (prices are numbers, in pounds) and the renderer |
| `css/site.css` | Small additions on top of Tailwind. Prefer Tailwind classes. |
| `assets/img/` | Images |
| `scripts/check.mjs` | Site checks run by `npm test` and CI |

## Brand
- Colours: `pine` #1F3D33, `harbor` #1B2A41, `cream` #F5EFE6, `copper` #C97B4A (accent and buttons), `ink` #1A1A1A.
- Headings use `font-display`; body copy uses `font-body`.
- Body text must meet WCAG AA contrast (4.5:1). Don't use light greys (`stone-300` and lighter) for text on white or cream.
- British English and £ prices.

## Images
- Put images in `assets/img/`, lowercase-kebab-case names (`maple-pecan-latte.webp`).
- Photos: WebP, max 1600px wide, under 500 KB. Illustrations and icons: SVG.
- Every meaningful image needs descriptive alt text. `alt=""` is only for purely decorative images.
- Keep the 4:3 aspect ratio for section images (600×450 or 1200×900).

## Check your work
- `npm test` must pass (no install needed).
- Preview: `python3 -m http.server 8080`, then open http://localhost:8080. Check desktop (1280px) and mobile (390px) widths.
- Branch names: `ferris/<JIRA-KEY>-<short-slug>`. Commit messages and PR titles start with the Jira key, e.g. `HPC-3: Fix Order ahead link`.
