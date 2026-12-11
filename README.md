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
| The agent factory figure in the hero (diagram and simulation) | `src/components/Factory.astro` |
| Colours, type and layout | `src/styles/global.css` |
| Head, metadata and the theme switch | `src/layouts/Base.astro` |
| Social preview image | `scripts/og.html`, rendered to `public/og.png` by `pnpm run og` (needs Google Chrome) |

## The figure

The hero is a small simulation of an agent factory: a spec is planned, built by agents, verified by tests, reviewed
by a person and shipped. The diagram is static SVG; the script moves the work items through it. Each station has a
service time, the tests reject a share of the builds (which go back to the agents, in red), and both queues have a
work-in-progress limit, so the line stops pulling specs when one is full. The slider sets how many agents build.
There is one reviewer, so past three or so agents the work piles up in front of the review: the point of the
figure. The constants are at the top of the script. With `prefers-reduced-motion` the figure is a still image of the
line after it has run for a while, redrawn when the slider moves.

## Theme

Every colour is a `light-dark()` pair in `:root`, so the theme is the `color-scheme` property alone. The page
follows the system until the switch is used; the choice is then kept in `localStorage` under `theme`, the only
thing the site stores.

## Fonts

Fraunces, Instrument Sans and IBM Plex Mono, latin subsets, served from `src/assets/fonts` under the SIL Open Font
License (the licence texts are beside the files).

## Deploy

GitHub Pages, through `.github/workflows/deploy.yml` on every push to `main`. The workflow asks Pages for the
address it serves the site at and builds for it (`SITE_ORIGIN`, `BASE_PATH` in `astro.config.mjs`): the root of
`javier.pm` once the custom domain is attached in the repository's Pages settings, and
`javissimo.github.io/javier.pm/` until then. Internal links go through `url()` in `src/content/site.ts` so both work.
