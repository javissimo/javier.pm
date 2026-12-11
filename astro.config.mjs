import { defineConfig } from "astro/config";

export default defineConfig({
  site: "https://javier.pm",
  build: {
    // One small stylesheet for the whole site: inlining it saves the only render-blocking request.
    inlineStylesheets: "always",
  },
});
