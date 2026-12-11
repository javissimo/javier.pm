# javier.pm

My portfolio: one page, in English (`/`) and Spanish (`/es/`). Astro, no client framework, no cookies, no analytics,
and nothing loaded from another origin.

```sh
pnpm install
pnpm run dev       # http://localhost:4321
pnpm run build     # static output in dist/
```

## Where things live

| What | Where |
| --- | --- |
| Every word on the page, both languages | `src/content/site.ts` |
| Page structure | `src/components/Home.astro` |
| The 16-QAM figure in the hero (markup and script) | `src/components/Constellation.astro` |
| Colours, type and layout | `src/styles/global.css` |
| Head, metadata and the theme switch | `src/layouts/Base.astro` |
| Social preview image | `scripts/og.html`, rendered to `public/og.png` by `pnpm run og` (needs Google Chrome) |

## The figure

The hero plots the stack as a 16-QAM constellation, the modulation of my thesis. The script draws real samples: a
random symbol plus Gaussian noise whose variance follows from the slider's SNR (mean symbol energy 10, so
`sigma² = 10 / (2 · 10^(SNR/10))`), and counts a symbol error whenever a sample lands outside its own decision
region. The labels are HTML in a 4 × 4 grid over the canvas, so they are real text. With `prefers-reduced-motion`
the figure is a still image that redraws when the slider moves.

Sections are numbered in 3-bit Gray code and the four principles in 2-bit Gray code, like the symbols.

## Theme

Every colour is a `light-dark()` pair in `:root`, so the theme is the `color-scheme` property alone. The page
follows the system until the switch is used; the choice is then kept in `localStorage` under `theme`, the only
thing the site stores.

## Fonts

Fraunces, Instrument Sans and IBM Plex Mono, latin subsets, served from `src/assets/fonts` under the SIL Open Font
License (the licence texts are beside the files).

## Deploy

GitHub Pages, through `.github/workflows/deploy.yml` on every push to `main`. `public/CNAME` names the custom
domain, `javier.pm`, whose DNS already points at GitHub Pages.
