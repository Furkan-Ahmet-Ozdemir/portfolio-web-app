import { copyFileSync, existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv, type Plugin } from "vite";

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

function siteFilesPlugin(siteUrl: string): Plugin {
  let isBuild = false;

  return {
    name: "portfolio-site-files",
    configResolved(config) {
      isBuild = config.command === "build";
    },
    transformIndexHtml(html) {
      return html.replaceAll("%SITE_URL%", siteUrl);
    },
    generateBundle() {
      const lastmod = new Date().toISOString().slice(0, 10);
      const routes = ["", "projects", "experience", "certifications", "contact"];
      const urls = routes.map((route) =>
        route ? `${siteUrl}/${route}` : `${siteUrl}/`,
      );

      this.emitFile({
        type: "asset",
        fileName: "robots.txt",
        source: `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`,
      });

      const urlEntries = urls
        .map(
          (url) =>
            `  <url>\n    <loc>${url}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${url === `${siteUrl}/` ? "1.0" : "0.7"}</priority>\n  </url>`,
        )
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
      if (existsSync(indexFile)) {
        // GitHub Pages serves 404.html for unknown paths; serving the SPA shell
        // there lets BrowserRouter handle deep links on refresh/direct visits.
        copyFileSync(indexFile, path.join(outDir, "404.html"));
      }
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
    plugins: [react(), tailwindcss(), siteFilesPlugin(siteUrl)],
    resolve: {
      alias: {
        "@": path.resolve(ROOT_DIR, "./src"),
      },
    },
  };
});
