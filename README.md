# Furkan Ahmet Özdemir — Portfolio Web App

Portfolio of Furkan Ahmet Özdemir (Software Engineer – Backend Developer). Built on the design, layout, and animations of [CharanMunur/Portfolio](https://github.com/CharanMunur/Portfolio) and converted into a **fully static** React + TypeScript application. Configured to run on GitHub Pages, both on a custom domain and from a project subpath (`username.github.io/repo-name`).

All site content is in English and comes from the CV: work experience, education, certifications, skills, contact details, and real GitHub projects (`stream-platform`, `go-book-store`, `Laravel-Rent-A-Car`, `Spring-vet`).

---

## What Changed?

Server-side code and paid/third-party dependencies from the original project were removed, and the content and some sections were adapted to the portfolio owner:

- **Removed:** Supabase visitor counter and database connection, fingerprint tracking, Vercel Serverless Functions (`api/`), `vercel.json`, Umami analytics script, related environment variables, and unused dependencies.
- **Removed:** Visitor counter component and unused files such as `skeleton`, `rim-button`, `mode-toggle`, `separator`, and `avatar`.
- **Removed / Replaced:** The original author's open-source contributions, blog posts, music player and track, the "Stargazer" promo popup (and the bottom-right project promo popup), quotes, avatars, project images, and social links.
- **New sections:** Open Source → **Experience** (vertical timeline + `/experience`, `/experience/:slug`); Blogs → **Education & Certifications** (`/certifications`). The Experience section is currently hidden from the homepage and navbar (routes and data are kept for later, marked `noindex`, and excluded from the sitemap).
- **Kept:** Hero, Skills, Projects + detail pages, GitHub Activity, Quotes (`QuoteSection`), Contact, dark/light/system theme support, animations, routing, and responsive layout.
- **New:** GitHub data is no longer fetched from GitHub APIs on each visit; it is read from a static `public/data/github.json` file refreshed daily at 10:00 Türkiye time (07:00 UTC) by GitHub Actions.
- **New:** SEO metadata and structured data are generated per route at build time (`src/seo/routes.ts`); see [SEO](#seo).

---

## Tech Stack

- **Framework & Build:** React 19, Vite 8, TypeScript
- **Styling & UI:** Tailwind CSS v4, Radix UI, class-variance-authority
- **Animation:** `motion/react`, `framer-motion`, Lenis (smooth scrolling)
- **Routing:** React Router 7
- **Theming:** `next-themes` (system / light / dark)
- **Data:** Static GitHub JSON (`public/data/github.json`, refreshed daily) + 3-hour browser cache
- **Package Manager:** npm (Node.js >= 22.12)
- **Deployment:** GitHub Actions + GitHub Pages

---

## Routes

- `/` — Home (Hero, Skills, Projects, Education & Certifications, GitHub Activity, Quote)
- `/projects` — All projects
- `/projects/:slug` — Project detail
- `/experience` — All experience entries (kept for later; currently hidden and `noindex`)
- `/experience/:slug` — Experience detail (kept for later; currently hidden and `noindex`)
- `/certifications` — Education, certifications, and languages
- `/contact` — Contact details and social links

The build generates a static HTML file for every route (for example `projects/index.html` and `projects/stream-platform/index.html`) with its own title, description, canonical URL, Open Graph/Twitter tags, and JSON-LD. GitHub Pages serves those files directly for deep links and refreshes. Unknown paths fall back to `404.html` (served with a 404 status), where the client-side router renders the NotFound page.

---

## How Does the GitHub Data Work?

1. `.github/workflows/deploy.yml` runs once a day at 10:00 Türkiye time (`0 7 * * *` UTC), on every push to `main`, and manually (`workflow_dispatch`). The activity widget is sourced from `@faozdemir` by default.
2. On scheduled or manual runs, `node scripts/fetch-github.mjs` runs:
   - Contribution calendar: `https://github-contributions-api.jogruber.de/v4/<username>?y=last`
   - Repositories: `https://api.github.com/users/<username>/repos?type=owner&sort=pushed&per_page=100`
   - No authentication (token/secret) is required; only public endpoints are used.
   - If either source fails, the values already in `github.json` are kept.
   - If the content has not changed, the file is left untouched; `generatedAt` is only refreshed when the content actually changes, so no empty commits are created.
   - When there is a change, the workflow commits `public/data/github.json` (that push, made with the default `GITHUB_TOKEN`, does not trigger another workflow run; the build and deploy continue in the same run).
3. Browser side (`src/lib/githubData.ts`):
   - Reads `data/github.json` using `BASE_URL`; no GitHub API calls are made per visit.
   - Shares the data between `localStorage` and an in-memory cache for **3 hours**; no new request is made before that expires.
   - Shows a placeholder/skeleton while loading; if loading fails, the last successful cached data keeps being displayed.

To refresh the data locally:

```bash
npm run fetch:github
# or for a specific user:
node scripts/fetch-github.mjs --username faozdemir
```

Username resolution order: `--username` → `GITHUB_USERNAME` environment variable → `username` already in `github.json`. In the workflow, if `vars.GITHUB_USERNAME` is not set, `faozdemir` is used.

---

## Local Development

### Prerequisites

- [Node.js](https://nodejs.org) 22.12 or newer (npm is included)

### Setup

```bash
npm install
npm run dev       # http://localhost:5173
```

Other commands:

```bash
npm run build         # tsc -b && vite build → dist/
npm run preview       # preview dist/
npm run lint          # ESLint
npm run fetch:github  # refresh GitHub data
```

No environment variables are required. Optionally, define these in `.env` or `.env.local`:

```env
# Subpath prefix (default: /<repo-name> at build time if there is no CNAME, otherwise /)
VITE_BASE_PATH=/portfolio-web-app
# Canonical/OG/sitemap URL (default: derived from CNAME or the GitHub repository)
VITE_SITE_URL=https://example.com
# Username for the GitHub activity data
GITHUB_USERNAME=faozdemir
# Optional search-engine verification meta tag values
VITE_GOOGLE_SITE_VERIFICATION=
VITE_BING_SITE_VERIFICATION=
```

---

## Deploying to GitHub Pages

1. Push the repository to GitHub (`main` branch).
2. In repository settings, under **Settings → Pages → Build and deployment → Source**, choose **GitHub Actions**.
3. Every push to `main`, the scheduled job, and manual runs execute the `.github/workflows/deploy.yml` workflow; the site goes live at `https://<username>.github.io/<repo-name>/`.

The workflow attempts to enable GitHub Pages automatically with GitHub Actions as the source (`enablement: true` in `actions/configure-pages`). If your repository settings require it, enable it manually once under **Settings → Pages → Build and deployment → Source → GitHub Actions** and re-run the workflow.

Workflow permissions: `contents: write` (for committing the data), `pages: write`, and `id-token: write` (for the Pages deployment). You do not need to enable **Read and write permissions** separately in settings; permissions are declared in the workflow file.

### Custom Domain

1. Add your domain as a single line in `public/CNAME` (for example `example.com` or `www.example.com`).
2. Point your DNS records to GitHub Pages (for an apex domain use `A` records `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`; for `www` use a `CNAME` record pointing to `<username>.github.io`).
3. Enter the domain under repository **Settings → Pages** and enable **Enforce HTTPS**.

When `public/CNAME` exists, `vite.config.ts` automatically sets the base path to `/` and derives the site URL for the canonical link, `sitemap.xml`, and `robots.txt` from `https://<CNAME>`. With a custom domain instead of a subpath, you do not need to set `VITE_BASE_PATH` / `VITE_SITE_URL`. If either variable is explicitly set, it takes precedence over the value derived from `CNAME`.

---

## SEO

- **Static per-route HTML:** `vite.config.ts` writes `index.html` plus a folder per route (for example `dist/projects/index.html`, `dist/certifications/index.html`, `dist/projects/<slug>/index.html`) with route-specific `<title>`, meta description, canonical URL, Open Graph/Twitter tags, and JSON-LD. `src/components/RouteSeo.tsx` keeps these tags in sync during client-side navigation.
- **Structured data:** `src/seo/routes.ts` generates a schema.org `@graph` with `Person`, `WebSite`, `ProfilePage`/`WebPage`/`CollectionPage`/`ContactPage`, and `BreadcrumbList` entries. `Person.alternateName` includes `Furkan Özdemir`, `Ahmet Özdemir`, and ASCII variants; `sameAs` links the GitHub and LinkedIn profiles.
- **Name variants in metadata:** The homepage title/description target **Furkan Ahmet Özdemir** and **Furkan Özdemir**; other pages repeat the full name in their titles and descriptions. "Ahmet Özdemir" is covered by the full-name substring, `alternateName`, and meta keywords.
- **Sitemap and robots:** `sitemap.xml` lists every indexable route (home, projects and project details, certifications, contact) with trailing-slash URLs matching the generated pages. Hidden Experience routes are excluded from the sitemap and marked `noindex, follow` until the section is re-enabled in `src/seo/routes.ts`.
- **Search engine verification:** Add the verification token from Google Search Console as the repository variable `GOOGLE_SITE_VERIFICATION` (and/or Bing's token as `BING_SITE_VERIFICATION`). The workflow passes both to the build, which injects the corresponding `<meta>` tag. For local builds, define `VITE_GOOGLE_SITE_VERIFICATION` / `VITE_BING_SITE_VERIFICATION` in `.env.local`.
- **After deploying:** In Google Search Console add the `faozdemir.com.tr` property, verify it (meta tag above or a DNS TXT record), submit `https://faozdemir.com.tr/sitemap.xml`, and use URL Inspection to request indexing for the homepage and main pages. Do the same in Bing Webmaster Tools (it can import from Search Console). Make sure the LinkedIn and GitHub profiles link to the site, and keep HTTPS enforced in GitHub Pages settings.
- **Reality check:** The site can be fully crawlable, but ranking first for a common name like "Ahmet Özdemir" is not guaranteed and depends on competition, Search Console status, backlinks, and HTTPS. For the less common full name "Furkan Ahmet Özdemir", the unique domain plus `Person` structured data and profile `sameAs` links give the best chance.

To test the subpath behavior in a local build:

```powershell
$env:GITHUB_REPOSITORY = "Furkan-Ahmet-Ozdemir/portfolio-web-app"; npm run build
```

---

## Project Structure

```
.
├── .github/workflows/deploy.yml # daily 10:00 TRT data refresh + build + Pages deploy
├── public/
│   ├── CNAME                    # Custom domain (faozdemir.com.tr) — base path becomes /
│   ├── data/github.json         # Generated static GitHub data (committed automatically)
│   ├── images/                  # avatar.jpg, og-image.png
│   ├── projects/                # Project cover images
│   ├── social/                  # Social icons
│   ├── tech/                    # Technology icons
│   └── favicon.svg
├── scripts/
│   └── fetch-github.mjs         # Static GitHub data collector (no token required)
├── src/
│   ├── components/
│   │   ├── ui/                  # Radix + CVA based primitives
│   │   ├── helpers/             # FadeIn, TechIcon, SocialIcon, ScrollToTop, SmoothScroll, SkillRow, CompanyMark, ...
│   │   └── *.tsx                # Hero, Navbar, RouteSeo, Stats, GitHubStars, Footer, ...
│   ├── data/                    # Portfolio content (projects, experience, credentials, tech, socials, quote, site)
│   ├── hooks/useGitHubActivity.ts
│   ├── lib/
│   │   ├── asset.ts             # BASE_URL-aware asset path resolver
│   │   ├── githubData.ts        # Static JSON reader, 3-hour cache, stale fallback
│   │   ├── motionVariants.ts
│   │   └── utils.ts
│   ├── pages/                   # Route pages (Projects, ProjectDetail, Experience, ExperienceDetail, Credentials, Contact, NotFound)
│   ├── providers/theme-provider.tsx
│   ├── seo/routes.ts            # Per-route titles, descriptions, JSON-LD, sitemap settings
│   ├── App.tsx
│   ├── main.tsx                 # BrowserRouter (basename = BASE_URL) and routes
│   └── index.css                # Theme tokens, animations, typography
├── vite.config.ts               # base, site URL, route HTML generation, robots/sitemap, 404.html
├── index.html                   # Shared head template (%SEO_*%, %SITE_URL%, %BASE_URL%)
├── rules.md                     # Design/architecture guidelines (from the original template)
├── LICENSE                      # Apache-2.0 (this repository)
└── LICENSE-MIT                  # MIT license of the original project
```

---

## Content Customization

| What? | Where? |
| --- | --- |
| Name, bio, avatar, labels, social icons | `src/components/Hero.tsx`, `src/data/socials.ts` |
| Site-wide details (name, handle, email, resume path) | `src/data/site.ts` |
| Navbar handle (`@furkanahmetozdemir`) and footer name | `src/components/Navbar.tsx`, `src/components/Footer.tsx` |
| Page titles, descriptions, keywords, JSON-LD, sitemap settings | `src/seo/routes.ts` (head template in `index.html`) |
| Runtime title/canonical/meta updates on navigation | `src/components/RouteSeo.tsx` |
| Projects and their images | `src/data/projects.ts`, `public/projects/` |
| Work experience | `src/data/experience.ts` |
| Education, certifications, and languages | `src/data/credentials.ts`, `src/components/CredentialsGroups.tsx` |
| Skills and their icons | `src/data/tech.ts`, `public/tech/` |
| Quotes | `src/data/quote.ts`, `src/components/QuoteSection.tsx` |
| GitHub activity account | `GITHUB_USERNAME` repository variable (default `faozdemir`) or `node scripts/fetch-github.mjs --username <user>` |
| Repository whose star count is shown | `src/data/site.ts` (`githubRepo`) |
| Custom domain | `public/CNAME` |

Notes:

- Image paths in `src/data/*.ts` can be root-relative such as `/projects/...` or `/tech/...`; components like `TechIcon`, `SocialIcon`, `ProjectCard`, `ProjectDetail`, and `ExperienceDetail` resolve them with `assetUrl()` (`src/lib/asset.ts`), which prepends `BASE_URL`. Use `assetUrl()` whenever you reference a static file in a new component; it is not needed for external URLs generated by `next-themes` and similar libraries.
- For route links, use React Router's `<Link to="/...">` instead of `<a href="/...">`; otherwise links break on subpath deployments.
- After adding `public/CNAME`, the `%SITE_URL%`, `%SEO_*%`, and `%BASE_URL%` placeholders in `index.html` are filled in automatically at build time (the `%SEO_*%` values are replaced per generated route).
- The Hero's **Resume** button is hidden while `resume` in `src/data/site.ts` is empty. To re-enable it, place a PDF under `public/` and set `resume` to its path (for example `"/Furkan-Ahmet-Ozdemir-CV.pdf"`).

---

## License and Attribution

This project is derived from [CharanMunur/Portfolio](https://github.com/CharanMunur/Portfolio). The original project is licensed under the **MIT** license, and its copyright notice is kept in the `LICENSE-MIT` file. Original changes in this repository are released under **Apache-2.0** (`LICENSE`).
