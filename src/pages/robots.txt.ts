import type { APIRoute } from "astro";
import { url } from "../content/site";

// Everything is public, for search engines and for the crawlers of AI assistants alike.
export const GET: APIRoute = ({ site }) => {
  const sitemap = new URL(url("/sitemap.xml"), site).href;
  const body = ["User-agent: *", "Allow: /", "", `Sitemap: ${sitemap}`, ""].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
