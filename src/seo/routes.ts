import { certifications, education } from "../data/credentials";
import { experiences } from "../data/experience";
import { projects, projectSlug } from "../data/projects";
import { siteConfig } from "../data/site";

export interface SeoRoute {
  /** Normalized route path without a trailing slash, e.g. "/projects". */
  path: string;
  /** Canonical path with a trailing slash (matches the generated static page), or null. */
  canonicalPath: string | null;
  title: string;
  description: string;
  keywords: string;
  robots: string;
  ogType: "website" | "profile" | "article";
  jsonLd: Record<string, unknown>;
  includeInSitemap: boolean;
  priority: string;
  changefreq: "daily" | "weekly" | "monthly";
}

const INDEX = "index, follow, max-image-preview:large";
const NOINDEX = "noindex, follow";

const HOME_TITLE = `${siteConfig.name} | ${siteConfig.role}`;
const HOME_DESCRIPTION =
  "Portfolio of Furkan Ahmet Özdemir (Furkan Özdemir) — Software Engineer & Backend Developer building scalable Java, Spring Boot, Kafka, and cloud systems.";
const PERSON_DESCRIPTION =
  "Furkan Ahmet Özdemir — Software Engineer and Backend Developer with 2+ years of production experience building scalable backend services with Java, Spring Boot, Kotlin, Kafka, and cloud services.";

const BASE_KEYWORDS = [
  "Furkan Ahmet Özdemir",
  "Furkan Özdemir",
  "Ahmet Özdemir",
  "Furkan Ahmet Ozdemir",
  "Furkan Ozdemir",
  "portfolio",
  "Software Engineer",
  "Backend Developer",
  "Java",
  "Spring Boot",
  "Kotlin",
  "Microservices",
  "Kafka",
  "GraphQL",
  "PostgreSQL",
  "Redis",
  "AWS",
  "Docker",
  "Go",
  "React",
].join(", ");

const ALTERNATE_NAMES = [
  "Furkan Özdemir",
  "Furkan Ahmet Ozdemir",
  "Furkan Ozdemir",
  "Ahmet Özdemir",
  "Ahmet Ozdemir",
];

function truncate(text: string, maxLength = 158): string {
  const normalized = text.replace(/\s+/g, " ").trim();
  if (normalized.length <= maxLength) return normalized;

  const cut = normalized.slice(0, maxLength - 1);
  const lastSpace = cut.lastIndexOf(" ");
  const base = (lastSpace > maxLength * 0.6 ? cut.slice(0, lastSpace) : cut)
    .replace(/[,.;:\s]+$/, "");
  return `${base}…`;
}

function canonicalPathFor(path: string): string {
  return path === "/" ? "/" : `${path}/`;
}

function organization(name: string) {
  return { "@type": "Organization", name };
}

function buildWebsite(siteUrl: string) {
  return {
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: `${siteUrl}/`,
    name: `${siteConfig.name} — Portfolio`,
    alternateName: ["Furkan Ahmet Özdemir", "Furkan Özdemir", "Ahmet Özdemir"],
    description: HOME_DESCRIPTION,
    inLanguage: "en",
    publisher: { "@id": `${siteUrl}/#person` },
    author: { "@id": `${siteUrl}/#person` },
  };
}

function buildPerson(siteUrl: string) {
  const institutions = Array.from(
    new Set(education.map((entry) => entry.institution)),
  );

  return {
    "@type": "Person",
    "@id": `${siteUrl}/#person`,
    name: siteConfig.name,
    givenName: "Furkan",
    additionalName: "Ahmet",
    familyName: "Özdemir",
    alternateName: ALTERNATE_NAMES,
    url: `${siteUrl}/`,
    mainEntityOfPage: `${siteUrl}/`,
    image: {
      "@type": "ImageObject",
      url: `${siteUrl}/images/avatar.jpg`,
      width: 400,
      height: 400,
    },
    jobTitle: siteConfig.role,
    description: PERSON_DESCRIPTION,
    worksFor: organization("FreshDirect"),
    alumniOf: institutions.map((name) => ({
      "@type": "CollegeOrUniversity",
      name,
    })),
    knowsAbout: [
      "Java",
      "Spring Boot",
      "Kotlin",
      "Microservices",
      "Apache Kafka",
      "GraphQL",
      "PostgreSQL",
      "Oracle Database",
      "Redis",
      "Elasticsearch",
      "Amazon Web Services",
      "Google Cloud Platform",
      "Docker",
      "Go",
      "React",
      "Software Engineering",
      "Backend Development",
    ],
    knowsLanguage: ["Turkish", "English"],
    hasCredential: certifications.map((certification) => ({
      "@type": "EducationalOccupationalCredential",
      name: certification.title,
      credentialCategory: "certification",
      recognizedBy: organization(certification.issuer),
    })),
    email: siteConfig.email,
    sameAs: [siteConfig.githubUrl, siteConfig.linkedinUrl],
  };
}

interface Breadcrumb {
  name: string;
  url: string;
}

interface PageGraphOptions {
  type: string;
  /** Canonical path including the trailing slash, e.g. "/projects/". */
  canonicalPath: string;
  name: string;
  description: string;
  mainEntity?: Record<string, unknown>;
  breadcrumbs?: Breadcrumb[];
}

function buildPageGraph(
  siteUrl: string,
  page: PageGraphOptions,
): Record<string, unknown> {
  const url = `${siteUrl}${page.canonicalPath}`;
  const pageId = `${url}#webpage`;

  const nodes: Record<string, unknown>[] = [
    buildWebsite(siteUrl),
    buildPerson(siteUrl),
    {
      "@type": page.type,
      "@id": pageId,
      url,
      name: page.name,
      description: page.description,
      isPartOf: { "@id": `${siteUrl}/#website` },
      about: { "@id": `${siteUrl}/#person` },
      inLanguage: "en",
      primaryImageOfPage: {
        "@type": "ImageObject",
        url: `${siteUrl}/images/og-image.png`,
        width: 1200,
        height: 630,
      },
      ...(page.mainEntity
        ? { mainEntity: page.mainEntity }
        : { mainEntity: { "@id": `${siteUrl}/#person` } }),
    },
  ];

  if (page.breadcrumbs?.length) {
    nodes.push({
      "@type": "BreadcrumbList",
      "@id": `${pageId}#breadcrumb`,
      itemListElement: page.breadcrumbs.map((crumb, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: crumb.name,
        item: crumb.url,
      })),
    });
  }

  return { "@context": "https://schema.org", "@graph": nodes };
}

function baseRoute(
  route: Omit<SeoRoute, "canonicalPath" | "keywords" | "ogType"> &
    Partial<Pick<SeoRoute, "canonicalPath" | "keywords" | "ogType">>,
): SeoRoute {
  return {
    canonicalPath: canonicalPathFor(route.path),
    keywords: BASE_KEYWORDS,
    ogType: "website",
    ...route,
  };
}

export function getSeoRoutes(siteUrl: string): SeoRoute[] {
  const home: Breadcrumb = { name: "Home", url: `${siteUrl}/` };
  const projectsCrumb: Breadcrumb = {
    name: "Projects",
    url: `${siteUrl}/projects/`,
  };
  const certificationsCrumb: Breadcrumb = {
    name: "Certifications",
    url: `${siteUrl}/certifications/`,
  };
  const contactCrumb: Breadcrumb = {
    name: "Contact",
    url: `${siteUrl}/contact/`,
  };
  const experienceCrumb: Breadcrumb = {
    name: "Experience",
    url: `${siteUrl}/experience/`,
  };

  const homeRoute = baseRoute({
    path: "/",
    canonicalPath: "/",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    robots: INDEX,
    jsonLd: buildPageGraph(siteUrl, {
      type: "ProfilePage",
      canonicalPath: "/",
      name: HOME_TITLE,
      description: HOME_DESCRIPTION,
    }),
    includeInSitemap: true,
    priority: "1.0",
    changefreq: "weekly",
  });

  const projectsTitle = `Projects | ${siteConfig.name} — Backend Developer`;
  const projectsDescription = truncate(
    `Open-source projects by Furkan Ahmet Özdemir (Furkan Özdemir), Backend Developer — ${projects.map((project) => project.name).join(", ")}.`,
  );
  const projectsRoute = baseRoute({
    path: "/projects",
    title: projectsTitle,
    description: projectsDescription,
    robots: INDEX,
    jsonLd: buildPageGraph(siteUrl, {
      type: "CollectionPage",
      canonicalPath: "/projects/",
      name: projectsTitle,
      description: projectsDescription,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: projects.map((project, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: project.name,
          url: `${siteUrl}/projects/${projectSlug(project.name)}/`,
        })),
      },
      breadcrumbs: [home, projectsCrumb],
    }),
    includeInSitemap: true,
    priority: "0.8",
    changefreq: "monthly",
  });

  const projectRoutes = projects.map((project): SeoRoute => {
    const slug = projectSlug(project.name);
    const path = `/projects/${slug}`;
    const canonicalPath = canonicalPathFor(path);
    const url = `${siteUrl}${canonicalPath}`;
    const title = `${project.name} | ${siteConfig.name}`;
    const description = truncate(
      `${project.name} by Furkan Ahmet Özdemir — ${project.description}`,
    );
    const techNames = project.techStack.map((item) => item.name);

    return baseRoute({
      path,
      title,
      description,
      keywords: [project.name, ...techNames, BASE_KEYWORDS].join(", "),
      robots: INDEX,
      ogType: "article",
      jsonLd: buildPageGraph(siteUrl, {
        type: "WebPage",
        canonicalPath,
        name: title,
        description,
        mainEntity: {
          "@type": "SoftwareSourceCode",
          "@id": `${url}#software`,
          name: project.name,
          description: project.about,
          codeRepository: project.githubLink,
          programmingLanguage: techNames,
          author: { "@id": `${siteUrl}/#person` },
        },
        breadcrumbs: [
          home,
          projectsCrumb,
          { name: project.name, url },
        ],
      }),
      includeInSitemap: true,
      priority: "0.6",
      changefreq: "monthly",
    });
  });

  const certificationsTitle = `Education & Certifications | ${siteConfig.name}`;
  const certificationsDescription = truncate(
    "Education and certifications of Furkan Ahmet Özdemir (Furkan Özdemir) — Karabük University, Oracle Academy, BTK Academy, Coderspace, and languages.",
  );
  const certificationsRoute = baseRoute({
    path: "/certifications",
    title: certificationsTitle,
    description: certificationsDescription,
    keywords: [
      "Furkan Ahmet Özdemir",
      "Furkan Özdemir",
      "Education",
      "Certifications",
      "Karabük University",
      "Oracle Academy",
      "BTK Academy",
      "Coderspace",
      BASE_KEYWORDS,
    ].join(", "),
    robots: INDEX,
    jsonLd: buildPageGraph(siteUrl, {
      type: "CollectionPage",
      canonicalPath: "/certifications/",
      name: certificationsTitle,
      description: certificationsDescription,
      mainEntity: {
        "@type": "ItemList",
        itemListElement: certifications.map((certification, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: `${certification.title} — ${certification.issuer}`,
        })),
      },
      breadcrumbs: [home, certificationsCrumb],
    }),
    includeInSitemap: true,
    priority: "0.7",
    changefreq: "monthly",
  });

  const contactTitle = `Contact | ${siteConfig.name}`;
  const contactDescription = truncate(
    "Contact Furkan Ahmet Özdemir (Furkan Özdemir), Software Engineer and Backend Developer, by email, GitHub, or LinkedIn.",
  );
  const contactRoute = baseRoute({
    path: "/contact",
    title: contactTitle,
    description: contactDescription,
    robots: INDEX,
    jsonLd: buildPageGraph(siteUrl, {
      type: "ContactPage",
      canonicalPath: "/contact/",
      name: contactTitle,
      description: contactDescription,
      breadcrumbs: [home, contactCrumb],
    }),
    includeInSitemap: true,
    priority: "0.7",
    changefreq: "monthly",
  });

  // Experience routes stay available, but the section is hidden from the site
  // for now: keep it out of the sitemap and ask search engines not to index it.
  const experienceTitle = `Experience | ${siteConfig.name}`;
  const experienceDescription =
    "Professional experience of Furkan Ahmet Özdemir — backend and full-stack software engineering roles.";
  const experienceRoute = baseRoute({
    path: "/experience",
    title: experienceTitle,
    description: experienceDescription,
    robots: NOINDEX,
    jsonLd: buildPageGraph(siteUrl, {
      type: "WebPage",
      canonicalPath: "/experience/",
      name: experienceTitle,
      description: experienceDescription,
      breadcrumbs: [home, experienceCrumb],
    }),
    includeInSitemap: false,
    priority: "0.0",
    changefreq: "monthly",
  });

  const experienceDetailRoutes = experiences.map((experience): SeoRoute => {
    const path = `/experience/${experience.slug}`;
    const canonicalPath = canonicalPathFor(path);
    const title = `${experience.role} at ${experience.company} | ${siteConfig.name}`;
    const description = truncate(
      `${experience.role} at ${experience.company} (${experience.period}) — ${experience.summary}`,
    );

    return baseRoute({
      path,
      title,
      description,
      robots: NOINDEX,
      jsonLd: buildPageGraph(siteUrl, {
        type: "WebPage",
        canonicalPath,
        name: title,
        description,
        breadcrumbs: [
          home,
          experienceCrumb,
          {
            name: `${experience.role} at ${experience.company}`,
            url: `${siteUrl}${canonicalPath}`,
          },
        ],
      }),
      includeInSitemap: false,
      priority: "0.0",
      changefreq: "monthly",
    });
  });

  return [
    homeRoute,
    projectsRoute,
    ...projectRoutes,
    certificationsRoute,
    contactRoute,
    experienceRoute,
    ...experienceDetailRoutes,
  ];
}

export function getNotFoundSeo(siteUrl: string): SeoRoute {
  const title = `Page Not Found | ${siteConfig.name}`;
  const description =
    "The page you requested could not be found on the portfolio of Furkan Ahmet Özdemir.";

  return {
    path: "/404",
    canonicalPath: null,
    title,
    description,
    keywords: BASE_KEYWORDS,
    robots: NOINDEX,
    ogType: "website",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: title,
      description,
      isPartOf: { "@id": `${siteUrl}/#website` },
      about: { "@id": `${siteUrl}/#person` },
    },
    includeInSitemap: false,
    priority: "0.0",
    changefreq: "monthly",
  };
}

export function normalizePathname(pathname: string): string {
  const trimmed = pathname.replace(/\/+$/, "");
  if (!trimmed) return "/";
  return trimmed.startsWith("/") ? trimmed : `/${trimmed}`;
}

export function matchSeoRoute(
  pathname: string,
  routes: SeoRoute[],
): SeoRoute | null {
  const path = normalizePathname(pathname);
  return routes.find((route) => route.path === path) ?? null;
}
