// Runs after `vite build`. Gives every page its own file (dist/about/index.html and so on) with its own
// title, description and share tags, so search engines and link previews see the right thing without
// running the site. It also writes sitemap.xml and robots.txt. If anything goes wrong the build still
// succeeds: the site then works as before, just without the per-page files.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { createServer } from "vite";

const dist = path.resolve("dist");
const esc = (text) => String(text).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

let server;
try {
  server = await createServer({ server: { middlewareMode: true }, appType: "custom", logLevel: "error" });
  const { allRoutes, homeTitle, ogImage } = await server.ssrLoadModule("/src/lib/seo.ts");
  const { site } = await server.ssrLoadModule("/src/data/site.ts");
  const template = await readFile(path.join(dist, "index.html"), "utf8");
  const seo = /<!--seo:start-->[\s\S]*?<!--seo:end-->/;

  for (const route of allRoutes) {
    const url = site.url + (route.path === "/" ? "" : route.path);
    const tags = [
      `<title>${esc(route.title)}</title>`,
      `<meta name="description" content="${esc(route.description)}" />`,
      `<link rel="canonical" href="${url}" />`,
      `<meta property="og:type" content="website" />`,
      `<meta property="og:site_name" content="${esc(site.name)}" />`,
      `<meta property="og:title" content="${esc(route.title)}" />`,
      `<meta property="og:description" content="${esc(route.description)}" />`,
      `<meta property="og:url" content="${url}" />`,
      `<meta property="og:image" content="${ogImage}" />`,
      `<meta property="og:image:width" content="1200" />`,
      `<meta property="og:image:height" content="630" />`,
      `<meta name="twitter:card" content="summary_large_image" />`,
      `<meta name="twitter:title" content="${esc(route.title)}" />`,
      `<meta name="twitter:description" content="${esc(route.description)}" />`,
      `<meta name="twitter:image" content="${ogImage}" />`,
      ...(route.jsonLd ?? []).map((data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`),
    ].join("\n    ");
    const heading = route.title === homeTitle ? "CESS Unilag: Civil Engineering Students’ Society" : route.title.replace(` | ${site.name}`, "");
    const fallback = `<noscript><h1>${esc(heading)}</h1><p>${esc(route.description)}</p></noscript>`;
    const html = template.replace(seo, `<!--seo:start-->\n    ${tags}\n    <!--seo:end-->`).replace("<!--noscript-->", fallback);
    const file = route.path === "/" ? path.join(dist, "index.html") : path.join(dist, route.path, "index.html");
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, html);
  }

  const urls = allRoutes.map((r) => `  <url><loc>${site.url}${r.path === "/" ? "" : r.path}</loc></url>`).join("\n");
  await writeFile(path.join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  await writeFile(path.join(dist, "robots.txt"), `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${site.url}/sitemap.xml\n`);
  console.log(`prerender: wrote ${allRoutes.length} pages, sitemap.xml and robots.txt`);
} catch (error) {
  console.warn("prerender skipped:", error);
} finally {
  await server?.close();
}
