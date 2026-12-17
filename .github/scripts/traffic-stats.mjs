#!/usr/bin/env node
// traffic-stats — keeps GitHub's traffic numbers for this repository beyond the 14 days GitHub holds them.
//
// GitHub shows page views, clones, referring sites and the most-viewed pages for the last 14 days only
// (Insights → Traffic). Once a day (.github/workflows/traffic-stats.yml) this reads them from the API and
// adds them to CSV files on a branch of their own (default: `stats`), in one commit.
//
// What GitHub does NOT give, here or anywhere: who viewed or cloned. The numbers are counts.
//
//   daily.csv      one row per day: views, unique visitors, clones, unique cloners
//   totals.csv     one row per capture: the 14-day totals (unique counts cannot be added up from
//                  the daily rows) and the stars, forks and watchers on that day
//   referrers.csv  per capture: the sites that sent visitors in the 14 days before it
//   paths.csv      per capture: the most-viewed pages in the 14 days before it
//
// ENV
//   GITHUB_REPOSITORY  owner/name of the repository to measure (set by GitHub Actions)
//   TRAFFIC_TOKEN      token that may read the traffic numbers: a fine-grained token for this repository
//                      with "Administration: read". Without it the run says so and ends without an error.
//   WRITE_TOKEN        token that may write to STATS_REPO (in the workflow: the run's own token)
//   STATS_REPO         where the CSV files go (default: GITHUB_REPOSITORY)
//   STATS_BRANCH       the branch they go to (default: stats); made on the first run
//
//   node traffic-stats.mjs                 # read, merge, commit
//   node traffic-stats.mjs --out=<folder>  # read, merge with the CSV files in <folder>, write them there; no commit

import { mkdirSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const API = 'https://api.github.com';

export const FILES = {
  daily: { name: 'daily.csv', header: ['date', 'views', 'unique_visitors', 'clones', 'unique_cloners'] },
  totals: { name: 'totals.csv', header: ['captured_on', 'views_14d', 'unique_visitors_14d', 'clones_14d', 'unique_cloners_14d', 'stars', 'forks', 'watchers'] },
  referrers: { name: 'referrers.csv', header: ['captured_on', 'referrer', 'views_14d', 'unique_visitors_14d'] },
  paths: { name: 'paths.csv', header: ['captured_on', 'path', 'title', 'views_14d', 'unique_visitors_14d'] },
};

// ---------- CSV ----------

// A referrer's name and a page's title come from outside. A spreadsheet runs a cell that starts with
// one of these as a formula, so such a cell gets a leading apostrophe.
const FORMULA_START = /^[=+\-@\t\r]/;
const cell = (value) => {
  let s = String(value ?? '');
  if (typeof value !== 'number' && FORMULA_START.test(s)) s = `'${s}`;
  return /[",\n\r]/.test(s) ? `"${s.replaceAll('"', '""')}"` : s;
};

export const toCsv = (header, rows) => [header, ...rows].map((r) => r.map(cell).join(',')).join('\n') + '\n';

/** Rows of a CSV text, without the header line; quoted cells may hold commas, quotes and line breaks. */
export function parseCsv(text) {
  const rows = []; let row = []; let cur = ''; let quoted = false;
  const s = String(text ?? '').replace(/^﻿/, '');
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (quoted) {
      if (c === '"' && s[i + 1] === '"') { cur += '"'; i++; } else if (c === '"') quoted = false; else cur += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(cur); cur = ''; } else if (c === '\n') { row.push(cur); rows.push(row); row = []; cur = ''; } else if (c !== '\r') cur += c;
  }
  if (cur !== '' || row.length) { row.push(cur); rows.push(row); }
  return rows.slice(1).filter((r) => r.some((x) => x !== ''));
}

// ---------- merging ----------

const dayOf = (timestamp) => String(timestamp).slice(0, 10);
const nextDay = (day) => new Date(Date.parse(`${day}T00:00:00Z`) + 86_400_000).toISOString().slice(0, 10);

/**
 * The daily rows after a capture. GitHub's numbers for a day replace the row we hold (a day's numbers can
 * still change a little afterwards). GitHub leaves out days on which nothing happened: a day inside the
 * span it answered for, with no row here yet, gets zeros; a row we already hold is never emptied.
 */
export function mergeDaily(existing, views = [], clones = []) {
  const rows = new Map(existing.map((r) => [r[0], [r[0], Number(r[1]) || 0, Number(r[2]) || 0, Number(r[3]) || 0, Number(r[4]) || 0]]));
  const days = [...views, ...clones].map((x) => dayOf(x.timestamp)).sort();
  for (let d = days[0]; d && d <= days.at(-1); d = nextDay(d)) if (!rows.has(d)) rows.set(d, [d, 0, 0, 0, 0]);
  for (const v of views) { const r = rows.get(dayOf(v.timestamp)); r[1] = v.count; r[2] = v.uniques; }
  for (const c of clones) { const r = rows.get(dayOf(c.timestamp)); r[3] = c.count; r[4] = c.uniques; }
  return [...rows.values()].sort((a, b) => a[0].localeCompare(b[0]));
}

/** `existing` without the rows of `capturedOn`, then `fresh`: a second run on one day replaces the first. */
export function replaceCapture(existing, capturedOn, fresh) {
  return [...existing.filter((r) => r[0] !== capturedOn), ...fresh].sort((a, b) => a[0].localeCompare(b[0]));
}

/** The four CSV texts after a capture. `before` holds the texts so far, by file name. */
export function buildFiles(before, { capturedOn, views, clones, referrers, paths, repo }) {
  const old = (f) => parseCsv(before[f.name]);
  return {
    [FILES.daily.name]: toCsv(FILES.daily.header, mergeDaily(old(FILES.daily), views.views, clones.clones)),
    [FILES.totals.name]: toCsv(FILES.totals.header, replaceCapture(old(FILES.totals), capturedOn, [
      [capturedOn, views.count, views.uniques, clones.count, clones.uniques, repo.stargazers_count, repo.forks_count, repo.subscribers_count],
    ])),
    [FILES.referrers.name]: toCsv(FILES.referrers.header, replaceCapture(old(FILES.referrers), capturedOn,
      referrers.map((r) => [capturedOn, r.referrer, r.count, r.uniques]))),
    [FILES.paths.name]: toCsv(FILES.paths.header, replaceCapture(old(FILES.paths), capturedOn,
      paths.map((p) => [capturedOn, p.path, p.title, p.count, p.uniques]))),
  };
}

export const README = (repo) => `# Traffic numbers of ${repo}

Written once a day by \`.github/workflows/traffic-stats.yml\` on the main branch. GitHub itself keeps
these numbers for 14 days only (Insights → Traffic); this branch keeps them from the first capture on.

They are counts. GitHub does not say who viewed or cloned a repository, to anyone.

| File | One row per | Columns |
|---|---|---|
| \`daily.csv\` | day (UTC) | views, unique visitors, clones, unique cloners |
| \`totals.csv\` | capture | the totals of the 14 days before it, and the stars, forks and watchers on that day |
| \`referrers.csv\` | capture and site | the sites that sent visitors in the 14 days before it (GitHub lists the top ten) |
| \`paths.csv\` | capture and page | the most-viewed pages in the 14 days before it (GitHub lists the top ten) |

Reading them:

- A unique visitor or cloner is counted once per day in \`daily.csv\` and once per 14 days in \`totals.csv\`,
  so the daily unique counts do not add up to the 14-day one.
- Views are pages opened on github.com. A file fetched by its raw link, the skill's zip among them, and a
  read through GitHub's API are not counted as views.
- Most clones of a public repository are made by programs, not people: compare the clones with the
  unique visitors of the same days.
- The newest day of a capture can still grow a little; the next capture corrects it.
`;

// ---------- GitHub ----------

async function gh(path, { token, method = 'GET', body, raw = false, allow404 = false } = {}) {
  const res = await fetch(`${API}${path}`, {
    method,
    headers: {
      Accept: raw ? 'application/vnd.github.raw+json' : 'application/vnd.github+json',
      'X-GitHub-Api-Version': '2022-11-28',
      'User-Agent': 'traffic-stats',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...(body ? { 'Content-Type': 'application/json' } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
    signal: AbortSignal.timeout(30_000),
  });
  if (allow404 && res.status === 404) return null;
  if (!res.ok) throw new Error(`GitHub ${method} ${path.split('?')[0]}: HTTP ${res.status}`);
  return raw ? res.text() : res.json();
}

/** What GitHub holds about the repository's traffic right now. */
export async function readTraffic(repo, token, get = gh) {
  const [views, clones, referrers, paths, info] = await Promise.all([
    get(`/repos/${repo}/traffic/views`, { token }),
    get(`/repos/${repo}/traffic/clones`, { token }),
    get(`/repos/${repo}/traffic/popular/referrers`, { token }),
    get(`/repos/${repo}/traffic/popular/paths`, { token }),
    get(`/repos/${repo}`, { token }),
  ]);
  return { views, clones, referrers, paths, repo: info };
}

/**
 * Writes `files` (name → text) to `branch` of `repo` in one commit; makes the branch, without the
 * repository's other files, when it does not exist. Returns the commit, or null when nothing changed.
 */
export async function commitFiles(repo, branch, files, { token, message, call = gh }) {
  const ref = await call(`/repos/${repo}/git/ref/heads/${branch}`, { token, allow404: true });
  const head = ref?.object?.sha ?? null;
  const baseTree = head ? (await call(`/repos/${repo}/git/commits/${head}`, { token })).tree.sha : null;
  const tree = await call(`/repos/${repo}/git/trees`, {
    token, method: 'POST',
    body: { ...(baseTree ? { base_tree: baseTree } : {}), tree: Object.entries(files).map(([path, content]) => ({ path, mode: '100644', type: 'blob', content })) },
  });
  if (tree.sha === baseTree) return null;
  const commit = await call(`/repos/${repo}/git/commits`, { token, method: 'POST', body: { message, tree: tree.sha, parents: head ? [head] : [] } });
  if (head) await call(`/repos/${repo}/git/refs/heads/${branch}`, { token, method: 'PATCH', body: { sha: commit.sha, force: false } });
  else await call(`/repos/${repo}/git/refs`, { token, method: 'POST', body: { ref: `refs/heads/${branch}`, sha: commit.sha } });
  return commit.sha;
}

// ---------- run ----------

async function main() {
  const out = process.argv.slice(2).find((a) => a.startsWith('--out='))?.slice(6);
  const repo = process.env.GITHUB_REPOSITORY;
  const trafficToken = process.env.TRAFFIC_TOKEN;
  if (!repo) throw new Error('GITHUB_REPOSITORY is not set');
  if (!trafficToken) {
    // ::notice:: shows on the run's page in GitHub Actions.
    console.log('::notice::TRAFFIC_TOKEN is not set: nothing captured. Add it under Settings → Secrets and variables → Actions.');
    return;
  }
  const statsRepo = process.env.STATS_REPO || repo;
  const branch = process.env.STATS_BRANCH || 'stats';
  const writeToken = process.env.WRITE_TOKEN;
  const capturedOn = new Date().toISOString().slice(0, 10);
  const names = Object.values(FILES).map((f) => f.name);

  const traffic = await readTraffic(repo, trafficToken);
  const before = {};
  for (const name of names) {
    if (out) before[name] = existsSync(join(out, name)) ? readFileSync(join(out, name), 'utf8') : '';
    else before[name] = (await gh(`/repos/${statsRepo}/contents/${name}?ref=${encodeURIComponent(branch)}`, { token: writeToken, raw: true, allow404: true })) ?? '';
  }
  const files = { ...buildFiles(before, { capturedOn, ...traffic }), 'README.md': README(repo) };
  console.log(`${repo}, 14 days to ${capturedOn}: ${traffic.views.count} views (${traffic.views.uniques} unique visitors), ${traffic.clones.count} clones (${traffic.clones.uniques} unique cloners)`);

  if (out) {
    mkdirSync(out, { recursive: true });
    for (const [name, text] of Object.entries(files)) writeFileSync(join(out, name), text);
    console.log(`Written to ${out}; nothing committed.`);
    return;
  }
  if (!writeToken) throw new Error('WRITE_TOKEN is not set');
  const sha = await commitFiles(statsRepo, branch, files, { token: writeToken, message: `Traffic numbers, captured ${capturedOn}` });
  console.log(sha ? `Committed ${sha.slice(0, 7)} to ${statsRepo}@${branch}.` : 'No change since the last capture.');
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  main().catch((err) => { console.error(`::error::${err.message}`); process.exit(1); });
}
