import { defineConfig } from "astro/config";

// Served at the root of javier.pm. To build for another address (a preview under a path, say), set SITE_ORIGIN and
// BASE_PATH: internal links go through url() in src/content/site.ts, so they follow the base.
export default defineConfig({
  site: process.env.SITE_ORIGIN || "https://javier.pm",
  base: process.env.BASE_PATH || "/",
  build: {
    // One small stylesheet for the whole site: inlining it saves the only render-blocking request.
    inlineStylesheets: "always",
  },
});
