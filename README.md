# javier.pm

My portfolio: one page, in English (`/`) and Spanish (`/es/`). Astro, no client framework, no cookies. The only
third-party request is PostHog's cookieless analytics on the EU cloud (`src/components/PostHog.astro`).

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
| The two product showcases (markup) and their screens, logos | `src/components/Showcase.astro`, `src/assets/showcase/` |
| Colours, type and layout | `src/styles/global.css` |
| Head, metadata and the theme switch | `src/layouts/Base.astro` |
| Search and AI crawlers: `robots.txt`, `sitemap.xml`, `llms.txt` (built from the content) | `src/pages/*.ts` |
| Structured data (WebSite, ProfilePage, Person) and meta tags | `src/layouts/Base.astro` |
| The portrait in Contact, a 1-bit dither | `src/assets/portrait/hello.png`, made by `scripts/portrait/make.sh` from a photo kept out of the repository |
| Social preview image | `scripts/og.html`, rendered to `public/og.png` by `pnpm run og` (needs Google Chrome) |

## The figure

The hero is a small simulation of an agent factory: a spec is planned, built by agents, verified by tests, reviewed
by a person and shipped. The diagram is static SVG; the script moves the work items through it. Each station has a
service time, the tests reject a share of the builds (which go back to the agents, in red), and both queues have a
work-in-progress limit, so the line stops pulling specs when one is full. The slider sets how many agents build.
There is one reviewer, so past three or so agents the work piles up in front of the review: the point of the
figure. The constants are at the top of the script. With `prefers-reduced-motion` the figure is a still image of the
line after it has run for a while, redrawn when the slider moves.

## The showcases

inklan and Minibar360 are each shown in their own design: the product's colours, typefaces, logo, headline and
real screens, inside this site's frame. The values are set as custom properties on `.case--inklan` and
`.case--minibar360` in `global.css` and stay the same in light and dark. The screens are copies of files from the
products' repositories (inklan's website screens; Minibar360's reception console and installer app), resized at
build time by Astro. Logos, screens and headlines belong to their products.

## Theme

Every colour is a `light-dark()` pair in `:root`, so the theme is the `color-scheme` property alone. The page
follows the system until the switch is used; the choice is then kept in `localStorage` under `theme`, the only
thing the site stores.

## Fonts

Fraunces, Instrument Sans and IBM Plex Mono for the site; Space Grotesk and Plus Jakarta Sans (inklan) and Inter
(Minibar360) inside the showcases. Latin subsets, served from `src/assets/fonts`, all under the SIL Open Font
License.

## Deploy

GitHub Pages, through `.github/workflows/deploy.yml` on every push to `main`, served at `https://javier.pm`. The
custom domain is set in the repository's Pages settings and verified on the GitHub account (a
`_github-pages-challenge-javissimo` TXT record in the OVH DNS zone); HTTPS is enforced.
