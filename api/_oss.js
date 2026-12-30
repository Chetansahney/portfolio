/* Merged pull requests per organisation, counted through GitHub's search API.
   Shared by api/oss-card.js (the chart in the GitHub profile README) and
   api/oss.js (the cards on this site). The leading underscore keeps Vercel from
   serving this file as an endpoint.

   Public data only, so no token is needed. Set GITHUB_TOKEN in Vercel to get a
   higher rate limit. Keep ORGS and EXCLUDE in step with .github/scripts/oss.py
   in Chetansahney/Chetansahney. */

export const OWNER = 'Chetansahney';
const EXCLUDE = new Set(['baranylcn/ronnyx']);

/* GitHub owner -> name shown, best known first; ties in the chart keep this order */
const ORGS = {
  'kubernetes-client': 'Kubernetes',
  microsoft: 'Microsoft',
  googleapis: 'Google', google: 'Google', 'google-deepmind': 'Google',
  aws: 'AWS', awslabs: 'AWS', boto: 'AWS', 'aws-cloudformation': 'AWS', 'aws-powertools': 'AWS',
  meta: 'Meta', react: 'Meta',
  apache: 'Apache',
  Netflix: 'Netflix',
  uber: 'Uber',
  NVIDIA: 'NVIDIA',
  redis: 'Redis',
  python: 'CPython',
  pytorch: 'PyTorch',
  'pandas-dev': 'pandas',
  scipy: 'SciPy',
  'lance-format': 'Lance',
  statsmodels: 'statsmodels',
  sktime: 'sktime',
  'pymc-devs': 'PyMC',
  'scikit-learn-contrib': 'scikit-learn-contrib',
  spotify: 'Spotify', slackapi: 'Slack', twilio: 'Twilio', tableau: 'Tableau',
  ClickHouse: 'ClickHouse', sveltejs: 'Svelte', 'ant-design': 'Ant Design',
  'ray-project': 'Ray', openvinotoolkit: 'OpenVINO', jenkinsci: 'Jenkins', ceph: 'Ceph',
};

async function searchPage(page) {
  const q = `is:pr is:merged author:${OWNER} -user:${OWNER} archived:false`;
  const url = `https://api.github.com/search/issues?${new URLSearchParams({ q, per_page: '100', page: String(page), sort: 'created', order: 'desc' })}`;
  const headers = { Accept: 'application/vnd.github+json', 'User-Agent': 'oss-card' };
  if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  const res = await fetch(url, { headers, signal: AbortSignal.timeout(7000) });
  if (!res.ok) throw new Error(`GitHub search: ${res.status}`);
  const data = await res.json();
  if (data.incomplete_results) throw new Error('GitHub search: incomplete results');
  return data;
}

export async function mergedPrs() {
  // Two pages at once: it is slow at times, and one page no longer holds them all
  const pages = await Promise.all([searchPage(1), searchPage(2)]);
  const last = Math.min(10, Math.ceil(pages[0].total_count / 100)); // search stops at 1,000 results
  for (let page = 3; page <= last; page += 1) pages.push(await searchPage(page));
  return pages
    .flatMap((p) => p.items)
    .map((it) => ({ repo: it.repository_url.split('/repos/')[1], title: it.title, href: it.html_url }))
    .filter((pr) => !EXCLUDE.has(pr.repo));
}

/* { orgs: [{ name, prs }] best known first, other: [pr], projects } */
export function group(prs) {
  const byName = new Map([...new Set(Object.values(ORGS))].map((name) => [name, []]));
  const other = [];
  for (const pr of prs) (byName.get(ORGS[pr.repo.split('/')[0]]) ?? other).push(pr);
  return {
    orgs: [...byName].filter(([, list]) => list.length).map(([name, list]) => ({ name, prs: list })),
    other,
    projects: new Set(prs.map((pr) => pr.repo)).size,
  };
}

/* Repositories with the most merged pull requests first */
export function reposOf(prs) {
  const counts = new Map();
  for (const { repo } of prs) counts.set(repo, (counts.get(repo) ?? 0) + 1);
  return [...counts].sort((a, b) => b[1] - a[1]).map(([repo]) => repo);
}
