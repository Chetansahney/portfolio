/* Live numbers for the Open Source section and the stats strip, as JSON. The
   page keeps the figures in src/lib/data.ts when this fails. */

import { group, mergedPrs, reposOf } from './_oss.js';

/* Drop prefixes such as "[BUG]", "fix(python):" or "#1299:" */
function clean(title) {
  const t = title.replace(/^(\[[^\]]+\]\s*|#\d+:\s*|(BUG|FIX|fix|feat|test)(\([^)]*\))?:\s*)+/, '').replaceAll('`', '');
  return /^[a-z]+ /.test(t) ? t[0].toUpperCase() + t.slice(1) : t;
}

export default async function handler(req, res) {
  try {
    const { orgs, other, projects } = group(await mergedPrs());
    res.setHeader('Cache-Control', 'public, max-age=60, s-maxage=300, stale-while-revalidate=3600');
    res.status(200).json({
      projects,
      orgs: orgs.map(({ name, prs }) => ({
        name,
        count: prs.length,
        repos: reposOf(prs),
        latest: prs.slice(0, 2).map(({ title, href }) => ({ title: clean(title), href })),
      })),
      other: reposOf(other),
    });
  } catch (err) {
    console.error(err);
    res.setHeader('Cache-Control', 'no-store');
    res.status(502).json({ error: 'GitHub is unavailable' });
  }
}
