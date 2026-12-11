import { defineConfig } from "astro/config";

// The deploy workflow passes the address GitHub Pages serves the site at: https://javier.pm at the root once the
// custom domain is attached, and the repository's own github.io path until then. Locally it is javier.pm's root.
export default defineConfig({
  site: process.env.SITE_ORIGIN || "https://javier.pm",
  base: process.env.BASE_PATH || "/",
  build: {
    // One small stylesheet for the whole site: inlining it saves the only render-blocking request.
    inlineStylesheets: "always",
  },
});
