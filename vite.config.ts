import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv, type Plugin } from "vite";
import {
  getNotFoundSeo,
  getSeoRoutes,
  type SeoRoute,
} from "./src/seo/routes";

const ROOT_DIR = fileURLToPath(new URL(".", import.meta.url));
const FALLBACK_SITE_URL =
  "https://furkan-ahmet-ozdemir.github.io/portfolio-web-app";

type Env = Record<string, string | undefined>;

function normalizeBase(value: string): string {
  const trimmed = value.trim();
  const withLeading = trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
  return withLeading.endsWith("/") ? withLeading : `${withLeading}/`;
}

function readCname(): string | null {
  const cnamePath = path.resolve(ROOT_DIR, "public/CNAME");
  if (!existsSync(cnamePath)) return null;

  const cname = readFileSync(cnamePath, "utf8")
    .trim()
    .replace(/^https?:\/\//i, "")
    .replace(/\/+$/, "");
  return cname || null;
}

function resolveBaseUrl(
  command: "build" | "serve",
  isPreview: boolean,
  env: Env,
  cname: string | null,
): string {
  if (env.VITE_BASE_PATH?.trim()) return normalizeBase(env.VITE_BASE_PATH);
  // `vite dev` always serves from the root; `vite preview` mirrors the build.
  if (command !== "build" && !isPreview) return "/";
  if (cname) return "/";

  // GitHub Actions exposes GITHUB_REPOSITORY as "owner/repo".
  const repo = env.GITHUB_REPOSITORY?.split("/")[1];
  return repo ? normalizeBase(repo) : "/";
}

function resolveSiteUrl(env: Env, cname: string | null): string {
  if (env.VITE_SITE_URL?.trim()) {
    return env.VITE_SITE_URL.trim().replace(/\/+$/, "");
  }
  if (cname) return `https://${cname}`;

  const [owner, repo] = (env.GITHUB_REPOSITORY ?? "").split("/");
  if (owner && repo) {
    return `https://${owner.toLowerCase()}.github.io/${repo}`;
  }
  return FALLBACK_SITE_URL;
}

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function escapeXml(value: string): string {
  return escapeHtml(value);
}

/** Literal replacement that never interprets `$&`, `$'` etc. in values. */
function fillToken(html: string, token: string, value: string): string {
  return html.replaceAll(token, () => value);
}

function renderSeoHtml(
  template: string,
  route: SeoRoute,
  siteUrl: string,
): string {
  const canonicalUrl =
    route.canonicalPath === null
      ? `${siteUrl}/`
      : `${siteUrl}${route.canonicalPath}`;

  let html = template;
  html = fillToken(html, "%SEO_TITLE%", escapeHtml(route.title));
  html = fillToken(html, "%SEO_DESCRIPTION%", escapeHtml(route.description));
  html = fillToken(html, "%SEO_KEYWORDS%", escapeHtml(route.keywords));
  html = fillToken(html, "%SEO_ROBOTS%", escapeHtml(route.robots));
  html = fillToken(html, "%SEO_CANONICAL%", escapeHtml(canonicalUrl));
  html = fillToken(html, "%SEO_OG_TYPE%", escapeHtml(route.ogType));
  html = fillToken(
    html,
    "%SEO_JSONLD%",
    JSON.stringify(route.jsonLd).replaceAll("<", "\\u003c"),
  );

  // 404 pages have no canonical URL.
  if (route.canonicalPath === null) {
    html = html.replace(/\s*<link rel="canonical"[^>]*>/, "");
  }

  return html;
}

function writeHtmlFile(outDir: string, fileName: string, html: string) {
  const target = path.join(outDir, fileName);
  mkdirSync(path.dirname(target), { recursive: true });
  writeFileSync(target, html, "utf8");
}

function siteFilesPlugin(siteUrl: string, env: Env): Plugin {
  const verificationTags = [
    {
      name: "google-site-verification",
      content:
        env.GOOGLE_SITE_VERIFICATION?.trim() ||
        env.VITE_GOOGLE_SITE_VERIFICATION?.trim(),
    },
    {
      name: "msvalidate.01",
      content:
        env.BING_SITE_VERIFICATION?.trim() ||
        env.VITE_BING_SITE_VERIFICATION?.trim(),
    },
  ].filter(
    (tag): tag is { name: string; content: string } => Boolean(tag.content),
  );

  let isBuild = false;

  return {
    name: "portfolio-site-files",
    configResolved(config) {
      isBuild = config.command === "build";
    },
    transformIndexHtml(html) {
      let output = fillToken(html, "%SITE_URL%", siteUrl);

      if (verificationTags.length) {
        const tags = verificationTags
          .map(
            (tag) =>
              `<meta name="${tag.name}" content="${escapeHtml(tag.content)}" />`,
          )
          .join("\n    ");
        output = output.replace("</head>", `    ${tags}\n  </head>`);
      }

      // Dev server has no post-build step, so fill SEO tags with home values.
      if (!isBuild) {
        output = renderSeoHtml(output, getSeoRoutes(siteUrl)[0], siteUrl);
      }

      return output;
    },
    generateBundle() {
      const lastmod = new Date().toISOString().slice(0, 10);
      const routes = getSeoRoutes(siteUrl);
      const indexableRoutes = routes.filter(
        (route) => route.includeInSitemap && route.canonicalPath !== null,
      );

      this.emitFile({
        type: "asset",
        fileName: "robots.txt",
        source: `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
      });

      const urlEntries = indexableRoutes
        .map((route) => {
          const url = `${siteUrl}${route.canonicalPath}`;
          return [
            "  <url>",
            `    <loc>${escapeXml(url)}</loc>`,
            `    <lastmod>${lastmod}</lastmod>`,
            `    <changefreq>${route.changefreq}</changefreq>`,
            `    <priority>${route.priority}</priority>`,
            "  </url>",
          ].join("\n");
        })
        .join("\n");

      this.emitFile({
        type: "asset",
        fileName: "sitemap.xml",
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlEntries}\n</urlset>\n`,
      });
    },
    closeBundle() {
      if (!isBuild) return;

      const outDir = path.resolve(ROOT_DIR, "dist");
      const indexFile = path.join(outDir, "index.html");
      if (!existsSync(indexFile)) return;

      const template = readFileSync(indexFile, "utf8");
      const routes = getSeoRoutes(siteUrl);

      for (const route of routes) {
        const html = renderSeoHtml(template, route, siteUrl);
        if (route.path === "/") {
          writeHtmlFile(outDir, "index.html", html);
        } else {
          // GitHub Pages serves /projects from projects/index.html, etc.
          writeHtmlFile(outDir, `${route.path.slice(1)}/index.html`, html);
        }
      }

      // Unknown paths and SPA fallbacks: GitHub Pages returns this file with a
      // 404 status, and the client-side router renders NotFound.
      const notFoundHtml = renderSeoHtml(
        template,
        getNotFoundSeo(siteUrl),
        siteUrl,
      );
      writeHtmlFile(outDir, "404.html", notFoundHtml);
    },
  };
}

// https://vite.dev/config/
export default defineConfig(({ command, mode, isPreview }) => {
  const fileEnv = loadEnv(mode, ROOT_DIR, "VITE_");
  const env = { ...fileEnv, ...process.env } as Env;
  const cname = readCname();
  const base = resolveBaseUrl(command, Boolean(isPreview), env, cname);
  const siteUrl = resolveSiteUrl(env, cname);

  return {
    base,
    define: {
      __SITE_URL__: JSON.stringify(siteUrl),
    },
    plugins: [react(), tailwindcss(), siteFilesPlugin(siteUrl, env)],
    resolve: {
      alias: {
        "@": path.resolve(ROOT_DIR, "./src"),
      },
    },
  };
});
