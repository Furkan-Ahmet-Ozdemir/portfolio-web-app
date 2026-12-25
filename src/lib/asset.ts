const ABSOLUTE_URL = /^(?:[a-z][a-z\d+\-.]*:|\/\/)/i;

/**
 * Resolve a public asset path against Vite's configured base URL so assets keep
 * working on a custom domain and on a GitHub Pages project path alike.
 */
export function assetUrl(path: string): string {
  if (!path) return path;
  if (ABSOLUTE_URL.test(path) || path.startsWith("#")) return path;

  const base = import.meta.env.BASE_URL;
  return `${base}${path.replace(/^\/+/, "")}`;
}
