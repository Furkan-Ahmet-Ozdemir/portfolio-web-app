import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import {
  getNotFoundSeo,
  getSeoRoutes,
  matchSeoRoute,
  type SeoRoute,
} from "@/seo/routes";

const SITE_URL = __SITE_URL__;
const routes = getSeoRoutes(SITE_URL);
const notFound = getNotFoundSeo(SITE_URL);

function setMeta(
  attribute: "name" | "property",
  key: string,
  content: string,
) {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`,
  );
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute("content", content);
}

function applySeo(route: SeoRoute) {
  document.title = route.title;
  setMeta("name", "title", route.title);
  setMeta("name", "description", route.description);
  setMeta("name", "keywords", route.keywords);
  setMeta("name", "robots", route.robots);
  setMeta("property", "og:type", route.ogType);
  setMeta("property", "og:title", route.title);
  setMeta("property", "og:description", route.description);
  setMeta("name", "twitter:title", route.title);
  setMeta("name", "twitter:description", route.description);

  const canonicalUrl =
    route.canonicalPath === null
      ? null
      : `${SITE_URL}${route.canonicalPath}`;
  let canonical = document.head.querySelector<HTMLLinkElement>(
    'link[rel="canonical"]',
  );

  if (canonicalUrl) {
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;
    setMeta("property", "og:url", canonicalUrl);
    setMeta("name", "twitter:url", canonicalUrl);
  } else {
    canonical?.remove();
    document.head.querySelector('meta[property="og:url"]')?.remove();
    document.head.querySelector('meta[name="twitter:url"]')?.remove();
  }

  let jsonLd = document.getElementById("seo-jsonld");
  if (!jsonLd) {
    jsonLd = document.createElement("script");
    jsonLd.id = "seo-jsonld";
    jsonLd.setAttribute("type", "application/ld+json");
    document.head.appendChild(jsonLd);
  }
  jsonLd.textContent = JSON.stringify(route.jsonLd);
}

/** Keeps title, meta tags, canonical URL, and JSON-LD in sync on navigation. */
const RouteSeo = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    applySeo(matchSeoRoute(pathname, routes) ?? notFound);
  }, [pathname]);

  return null;
};

export default RouteSeo;
