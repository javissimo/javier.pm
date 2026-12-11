import type { APIRoute } from "astro";
import { url } from "../content/site";

// Two pages, each the translation of the other.
export const GET: APIRoute = ({ site }) => {
  const pages = { en: new URL(url("/"), site).href, es: new URL(url("/es/"), site).href };
  const today = new Date().toISOString().slice(0, 10);
  const alternates = [
    ...Object.entries(pages).map(([lang, href]) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${href}"/>`),
    `    <xhtml:link rel="alternate" hreflang="x-default" href="${pages.en}"/>`,
  ].join("\n");
  const entries = Object.values(pages)
    .map((href) => `  <url>\n    <loc>${href}</loc>\n    <lastmod>${today}</lastmod>\n${alternates}\n  </url>`)
    .join("\n");
  const body = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${entries}\n</urlset>\n`;
  return new Response(body, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
};
