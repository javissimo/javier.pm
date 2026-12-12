import type { APIRoute } from "astro";
import { copy, links, url } from "../content/site";

// A Markdown summary of the site for language models (https://llmstxt.org), built from the same content as the page
// so the two cannot drift apart.
export const GET: APIRoute = ({ site }) => {
  const t = copy.en;
  const page = (path: string) => new URL(url(path), site).href;
  const facts = (items: [string, string][]) => items.map(([key, value]) => `${key}: ${value}`).join("; ");

  const body = [
    "# Javier Peralta Muñoz",
    "",
    `> ${t.meta.description}`,
    "",
    t.about,
    "",
    t.freelance,
    "",
    "## Products",
    "",
    ...t.now.projects.map(
      (p) => `- [${p.name}](${p.link.href}): ${p.kicker}, ${p.since.replace(" –", " to present")}. ${p.summary} ${facts(p.facts)}.`,
    ),
    "",
    "## Experience",
    "",
    ...t.experience.jobs.map(
      (job) => `- ${job.years.replace(/ –$/, " to present")}: ${job.role}, ${job.company} (${job.place}).${job.text ? " " + job.text : ""}`,
    ),
    "",
    "## Skills",
    "",
    ...t.background.toolbox.items.map(([key, value]) => `- ${key}: ${value}`),
    "",
    "## Education",
    "",
    ...t.background.education.items.map((item) => `- ${item.title}, ${item.place} (${item.years})`),
    "",
    "## Languages",
    "",
    ...t.background.languages.items.map(([language, level]) => `- ${language}: ${level}`),
    "",
    "## Contact",
    "",
    `- Email, for project enquiries: ${t.contact.email}`,
    `- [LinkedIn](${links.linkedin})`,
    `- [Book a call](${links.call})`,
    "",
    "## Pages",
    "",
    `- [Portfolio, in English](${page("/")})`,
    `- [Portfolio, in Spanish](${page("/es/")})`,
    "",
  ].join("\n");

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
};
