import { build as esbuild } from "esbuild";
import { mkdir, readFile, rm, writeFile } from "fs/promises";
import path from "path";
import { pathToFileURL } from "url";

const OUT = path.resolve("dist/public");
const escape = (s: string) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

/** Writes one HTML file per page, plus sitemap.xml. Runs after the Vite build. */
export async function prerender() {
  const bundle = path.resolve("dist/prerender.mjs");
  await esbuild({
    entryPoints: ["client/src/prerender.tsx"],
    outfile: bundle,
    bundle: true,
    platform: "node",
    format: "esm",
    jsx: "automatic",
    alias: { "@": path.resolve("client/src") },
    external: ["react", "react-dom", "wouter", "framer-motion", "lucide-react"],
    logLevel: "warning",
  });
  const { pages, SITE_URL, SITE_NAME } = (await import(pathToFileURL(bundle).href)) as typeof import("../client/src/prerender");
  await rm(bundle);

  const template = await readFile(path.join(OUT, "index.html"), "utf-8");
  const put = (html: string, find: string | RegExp, value: string) => {
    if (html.search(find) < 0) throw new Error(`Prerender: ${find} is missing from index.html`);
    return html.replace(find, () => value);
  };

  for (const page of pages) {
    const title = escape(`${page.title} | ${SITE_NAME}`);
    const description = escape(page.description);
    const url = SITE_URL + page.path;
    const crumbs = page.crumbs.length
      ? `\n    <script type="application/ld+json">${JSON.stringify({
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: page.crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: SITE_URL + c.path })),
        }).replace(/</g, "\\u003c")}</script>`
      : "";
    let html = put(template, /<title>.*?<\/title>/, `<title>${title}</title>`);
    html = put(html, /<meta name="description"[^>]*>/, `<meta name="description" content="${description}" />
    <link rel="canonical" href="${url}" />
    <meta property="og:title" content="${title}" />
    <meta property="og:description" content="${description}" />
    <meta property="og:url" content="${url}" />
    <meta property="og:type" content="website" />${crumbs}`);
    html = put(html, '<div id="root"></div>', `<div id="root">${page.html}</div>`);
    const dir = path.join(OUT, page.path);
    await mkdir(dir, { recursive: true });
    await writeFile(path.join(dir, "index.html"), html);
  }

  const urls = pages.map((p) => `  <url><loc>${SITE_URL}${p.path}</loc></url>`).join("\n");
  await writeFile(path.join(OUT, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`);
  console.log(`prerendered ${pages.length} pages`);
}
