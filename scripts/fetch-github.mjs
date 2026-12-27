#!/usr/bin/env node
/**
 * Fetch public GitHub activity data without authentication and write it to
 * `public/data/github.json`. The scheduled GitHub Actions workflow runs this
 * once a day at 10:00 Türkiye time (07:00 UTC), and only commits when the
 * fetched content actually changes.
 *
 * Usage:
 *   node scripts/fetch-github.mjs --username <login>
 *
 * Username resolution order: --username / GITHUB_USERNAME / existing JSON /
 * default (faozdemir).
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const OUTPUT_PATH = fileURLToPath(new URL("../public/data/github.json", import.meta.url));
const CONTRIBUTIONS_API = "https://github-contributions-api.jogruber.de/v4";
const GITHUB_API = "https://api.github.com";
const REQUEST_TIMEOUT_MS = 15_000;
const TOP_REPO_LIMIT = 10;
const DEFAULT_USERNAME = "faozdemir";

function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (!arg.startsWith("--")) continue;

    const [key, inlineValue] = arg.slice(2).split("=");
    if (inlineValue !== undefined) {
      args[key] = inlineValue;
    } else if (argv[i + 1] && !argv[i + 1].startsWith("--")) {
      args[key] = argv[i + 1];
      i += 1;
    }
  }
  return args;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function fetchJson(url, headers) {
  let lastError;

  for (let attempt = 0; attempt < 2; attempt += 1) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const response = await fetch(url, { headers, signal: controller.signal });
      if (response.ok) return await response.json();

      const error = new Error(
        `HTTP ${response.status} ${response.statusText}`.trim(),
      );
      error.status = response.status;
      throw error;
    } catch (error) {
      lastError = error;
      const status = error?.status;
      const retryable =
        typeof status === "number"
          ? status >= 500
          : error instanceof Error && !(error instanceof SyntaxError);
      if (!retryable || attempt === 1) throw error;
    } finally {
      clearTimeout(timer);
    }

    await sleep(1_000);
  }

  throw lastError;
}

async function readExisting() {
  try {
    const raw = await readFile(OUTPUT_PATH, "utf8");
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch (error) {
    if (error?.code !== "ENOENT") {
      console.warn(`Existing GitHub data could not be read (${error.message}); starting fresh.`);
    }
    return null;
  }
}

function normalizeContributions(payload) {
  if (!payload || !Array.isArray(payload.contributions)) return null;

  const contributions = payload.contributions
    .filter(
      (day) =>
        day &&
        typeof day.date === "string" &&
        typeof day.count === "number" &&
        Number.isFinite(day.count),
    )
    .map((day) => ({
      date: day.date,
      count: Math.max(0, Math.floor(day.count)),
      level: [0, 1, 2, 3, 4].includes(day.level) ? day.level : 0,
    }))
    .sort((a, b) => a.date.localeCompare(b.date));

  return contributions.length > 0 ? contributions : null;
}

async function fetchContributions(username) {
  const payload = await fetchJson(
    `${CONTRIBUTIONS_API}/${encodeURIComponent(username)}?y=last`,
    { "User-Agent": "portfolio-github-refresh", Accept: "application/json" },
  );
  const contributions = normalizeContributions(payload);
  if (!contributions) throw new Error("contributions response was empty");
  return contributions;
}

function normalizeRepos(payload) {
  if (!Array.isArray(payload)) return null;

  const allRepos = payload
    .filter(
      (repo) =>
        repo &&
        typeof repo.name === "string" &&
        typeof repo.stargazers_count === "number" &&
        typeof repo.html_url === "string",
    )
    .sort(
      (a, b) =>
        b.stargazers_count - a.stargazers_count || a.name.localeCompare(b.name),
    );

  if (allRepos.length === 0) return null;

  const topRepos = allRepos
    .filter((repo) => !repo.fork && !repo.archived)
    .slice(0, TOP_REPO_LIMIT)
    .map((repo) => ({
      name: repo.name,
      count: repo.stargazers_count,
      href: repo.html_url,
      ...(repo.owner?.avatar_url ? { avatarUrl: repo.owner.avatar_url } : {}),
    }));

  const repoStars = {};
  for (const repo of [...allRepos].sort((a, b) => a.name.localeCompare(b.name))) {
    repoStars[repo.name.toLowerCase()] = repo.stargazers_count;
  }

  return { repos: topRepos, repoStars };
}

async function fetchRepos(username) {
  const payload = await fetchJson(
    `${GITHUB_API}/users/${encodeURIComponent(username)}/repos?type=owner&sort=pushed&per_page=100`,
    {
      Accept: "application/vnd.github+json",
      "User-Agent": "portfolio-github-refresh",
      "X-GitHub-Api-Version": "2022-11-28",
    },
  );
  const normalized = normalizeRepos(payload);
  if (!normalized) throw new Error("repositories response was empty");
  return normalized;
}

function canonicalContent({ username, contributions, repos, repoStars }) {
  const sortedStars = Object.fromEntries(
    Object.entries(repoStars ?? {}).sort(([a], [b]) => a.localeCompare(b)),
  );

  return JSON.stringify({ username, contributions, repos, repoStars: sortedStars });
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const previous = await readExisting();
  const username = (
    args.username ??
    process.env.GITHUB_USERNAME ??
    previous?.username ??
    DEFAULT_USERNAME
  ).trim();

  if (!username) {
    throw new Error(
      "Missing username. Pass --username <login> or set GITHUB_USERNAME.",
    );
  }

  console.log(`Refreshing GitHub activity data for @${username}...`);

  const [contributionsResult, reposResult] = await Promise.allSettled([
    fetchContributions(username),
    fetchRepos(username),
  ]);

  if (contributionsResult.status === "rejected") {
    console.warn(`Contributions fetch failed: ${contributionsResult.reason?.message ?? contributionsResult.reason}`);
  }
  if (reposResult.status === "rejected") {
    console.warn(`Repositories fetch failed: ${reposResult.reason?.message ?? reposResult.reason}`);
  }

  const contributions =
    contributionsResult.status === "fulfilled"
      ? contributionsResult.value
      : previous?.contributions ?? [];
  const freshRepos =
    reposResult.status === "fulfilled" ? reposResult.value : null;
  const repos = freshRepos?.repos ?? previous?.repos ?? [];
  const repoStars = freshRepos?.repoStars ?? previous?.repoStars ?? {};

  if (!Array.isArray(contributions) || contributions.length === 0) {
    throw new Error(
      "No contribution data is available and no previous snapshot exists to keep.",
    );
  }

  const nextContent = { username, contributions, repos, repoStars };
  const nextCanonical = canonicalContent(nextContent);
  const previousCanonical = previous ? canonicalContent(previous) : null;

  if (previous && nextCanonical === previousCanonical) {
    console.log("GitHub data is unchanged; keeping the existing snapshot.");
    return;
  }

  const output = {
    username,
    generatedAt: new Date().toISOString(),
    contributions,
    repos,
    repoStars,
  };

  await mkdir(path.dirname(OUTPUT_PATH), { recursive: true });
  await writeFile(OUTPUT_PATH, `${JSON.stringify(output, null, 2)}\n`, "utf8");

  console.log(
    `Saved ${contributions.length} contribution days and ${repos.length} top repositories to ${path.relative(process.cwd(), OUTPUT_PATH)}.`,
  );

  if (contributionsResult.status === "rejected" || reposResult.status === "rejected") {
    console.warn("Some sources failed; retained the last known values for those sections.");
  }
}

main().catch((error) => {
  console.error(`GitHub data refresh failed: ${error.message}`);
  process.exitCode = 1;
});
