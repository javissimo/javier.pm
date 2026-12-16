# javier.pm

My portfolio: one page, in English (`/`) and Spanish (`/es/`). Astro, no client framework, no cookies. Third-party
requests: PostHog's cookieless analytics on the EU cloud (`src/components/PostHog.astro`), and Cal.com's booking
pop-up, loaded only when a visitor points at or focuses the call button (`src/components/CallButton.astro`).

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
| The two product showcases (markup) and their screens, logos | `src/components/Showcase.astro`, `src/assets/showcase/` |
| Colours, type and layout | `src/styles/global.css` |
| Head and metadata | `src/layouts/Base.astro` |
| Search and AI crawlers: `robots.txt`, `sitemap.xml`, `llms.txt` (built from the content) | `src/pages/*.ts` |
| Structured data (WebSite, ProfilePage, Person) and meta tags | `src/layouts/Base.astro` |
| The portrait in the hero, a 1-bit dither | `src/assets/portrait/hello.png`, made by `scripts/portrait/make.sh` from a photo kept out of the repository |
| The portrait's loose dots and the grains it trades with the headline | `src/scripts/grains.ts`, and the script in `src/components/Home.astro` |
| The booking button and its Cal.com pop-up | `src/components/CallButton.astro` |
| Social preview image | `scripts/og.html`, rendered to `public/og.png` by `pnpm run og` (needs Google Chrome) |

## The showcases

inklan and Minibar360 are each shown in their own design: the product's colours, typefaces, logo, headline and
real screens, inside this site's frame. The values are set as custom properties on `.case--inklan` and
`.case--minibar360` in `global.css`. The screens are copies of files from the
products' repositories (inklan's website screens; Minibar360's reception console and installer app), resized at
build time by Astro. Logos, screens and headlines belong to their products.

## Colours

One light palette, set as custom properties in `:root`. The site itself stores nothing in the browser.

## Fonts

Fraunces, Instrument Sans and IBM Plex Mono for the site; Space Grotesk and Plus Jakarta Sans (inklan) and Inter
(Minibar360) inside the showcases. Latin subsets, served from `src/assets/fonts`, all under the SIL Open Font
License.

## Deploy

GitHub Pages, through `.github/workflows/deploy.yml` on every push to `main`, served at `https://javier.pm`. The
custom domain is set in the repository's Pages settings and verified on the GitHub account (a
`_github-pages-challenge-javissimo` TXT record in the OVH DNS zone); HTTPS is enforced.
