/* Live chart of merged pull requests per organisation, as an SVG. The GitHub
   profile README embeds it. Cached for five minutes; if GitHub can't answer, it
   serves the copy that the profile repository's Action keeps. */

import { OWNER, group, mergedPrs, reposOf } from './_oss.js';

const FALLBACK = `https://raw.githubusercontent.com/${OWNER}/${OWNER}/main/assets/oss-card.svg`;

const escape = (s) => s.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);

export function render(prs, now) {
  const { orgs, projects } = group(prs);
  const rows = orgs.map((o) => [o.name, o.prs]).sort((x, y) => y[1].length - x[1].length);

  const [w, top, rowH, barX, barW] = [820, 128, 34, 330, 410];
  const h = top + rowH * rows.length + 14;
  const most = rows[0]?.[1].length ?? 1;
  const palette = ['#bb9af7', '#7aa2f7', '#7dcfff', '#73daca', '#9ece6a', '#e0af68', '#ff9e64', '#f7768e'];
  const time = now.toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: 'UTC' });

  const bars = rows.map(([name, list], i) => {
    const y = top + i * rowH;
    const own = reposOf(list);
    let note = own.length > 1 ? `${own.length} projects` : own[0].endsWith('/python') ? own[0] : own[0].split('/')[1];
    if (note.toLowerCase() === name.toLowerCase()) note = '';
    return `<g style="animation-delay:${(0.06 * i).toFixed(2)}s">
<text x="32" y="${y + 5}" font-size="14" font-weight="600" fill="#c0caf5">${escape(name)}<tspan dx="8" font-size="11" font-weight="400" fill="#7982a9">${escape(note)}</tspan></text>
<rect x="${barX}" y="${y - 7}" width="${barW}" height="14" rx="7" fill="#24283b"/>
<rect x="${barX}" y="${y - 7}" width="${Math.max(14, (barW * list.length) / most).toFixed(1)}" height="14" rx="7" fill="${palette[i % palette.length]}"/>
<text x="${w - 32}" y="${y + 5}" font-size="13" text-anchor="end" fill="#a9b1d6">${list.length}</text>
</g>`;
  });

  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" font-family="Segoe UI, Ubuntu, Helvetica, Arial, sans-serif">
<style>g{animation:f .5s ease both}@keyframes f{from{opacity:0}}</style>
<defs><linearGradient id="t" x1="0" x2="1"><stop offset="0" stop-color="#bb9af7"/><stop offset="1" stop-color="#7aa2f7"/></linearGradient></defs>
<rect x="0.5" y="0.5" width="${w - 1}" height="${h - 1}" rx="14" fill="#1a1b27" stroke="#2f334d"/>
<text x="32" y="48" font-size="22" font-weight="700" fill="url(#t)">Merged pull requests</text>
<text x="32" y="78" font-size="14" fill="#a9b1d6">Fixes merged upstream in <tspan fill="#c0caf5" font-weight="700">${projects}</tspan> open-source projects</text>
<text x="${w - 32}" y="46" font-size="12" text-anchor="end" fill="#7982a9"><tspan fill="#9ece6a">●</tspan> Live · ${time} UTC</text>
<line x1="32" y1="98" x2="${w - 32}" y2="98" stroke="#2f334d"/>
${bars.join('\n')}
</svg>
`;
}

export default async function handler(req, res) {
  let svg;
  let seconds = 300;
  try {
    svg = render(await mergedPrs(), new Date());
  } catch (err) {
    console.error(err);
    seconds = 60;
    const saved = await fetch(FALLBACK, { signal: AbortSignal.timeout(4000) }).catch(() => null);
    if (!saved?.ok) {
      res.setHeader('Cache-Control', 'no-store');
      res.status(502).send('GitHub is unavailable');
      return;
    }
    svg = await saved.text();
  }
  res.setHeader('Content-Type', 'image/svg+xml; charset=utf-8');
  res.setHeader('Cache-Control', `public, max-age=${seconds}, s-maxage=${seconds}`);
  res.status(200).send(svg);
}
