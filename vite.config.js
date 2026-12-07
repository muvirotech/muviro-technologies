import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
  const { SITE_URL } = loadEnv(mode, process.cwd(), "SITE_URL");
  const siteUrl = SITE_URL?.trim() ? new URL(SITE_URL.trim()) : null;

  if (siteUrl && (
    !["http:", "https:"].includes(siteUrl.protocol) ||
    siteUrl.username || siteUrl.password ||
    siteUrl.pathname !== "/" || siteUrl.search || siteUrl.hash
  )) {
    throw new Error("SITE_URL must be an HTTP(S) origin, such as https://example.com.");
  }

  const origin = siteUrl?.origin;

  return {
    plugins: [
      {
        name: "site-metadata",
        transformIndexHtml(html) {
          if (!origin) return html;

          return {
            html: html.replaceAll('content="/og-image.png"', `content="${origin}/og-image.png"`),
            tags: [
              { tag: "link", attrs: { rel: "canonical", href: `${origin}/` }, injectTo: "head" },
              { tag: "meta", attrs: { property: "og:url", content: `${origin}/` }, injectTo: "head" }
            ]
          };
        },
        generateBundle() {
          const sitemap = origin ? `\nSitemap: ${origin}/sitemap.xml\n` : "";
          this.emitFile({
            type: "asset",
            fileName: "robots.txt",
            source: `User-agent: *\nAllow: /\n${sitemap}`
          });

          if (origin) {
            this.emitFile({
              type: "asset",
              fileName: "sitemap.xml",
              source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${origin}/</loc></url>\n</urlset>\n`
            });
          }
        }
      }
    ]
  };
});
