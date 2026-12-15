// Internal link + route crawl with per-page SEO/semantics checks. Writes qa/functional/crawl.json
import fs from 'node:fs';
const base = process.env.BASE || 'http://localhost:3100';
const seen = new Map(); const queue = ['/', '/fr', '/sitemap.xml', '/robots.txt', '/search-index.json'];
const problems = [];
while (queue.length) {
  const p = queue.shift(); const key = p.split('#')[0];
  if (seen.has(key)) continue;
  const res = await fetch(base + key, { redirect: 'manual' });
  const ct = res.headers.get('content-type') || '';
  const rec = { status: res.status, robots: res.headers.get('x-robots-tag') };
  seen.set(key, rec);
  if (res.status >= 400) { problems.push(`${res.status} ${key}`); continue; }
  if (!ct.includes('text/html')) continue;
  const html = await res.text();
  const h1 = (html.match(/<h1\b/g) || []).length;
  const title = html.match(/<title>([^<]*)<\/title>/)?.[1];
  const desc = html.match(/<meta name="description" content="([^"]*)"/)?.[1];
  const canon = html.match(/<link rel="canonical" href="([^"]*)"/)?.[1];
  const lang = html.match(/<html lang="([^"]+)"/)?.[1];
  Object.assign(rec, { h1, title, descLen: desc?.length, canon, lang });
  if (h1 !== 1) problems.push(`h1=${h1} ${key}`);
  if (!title) problems.push(`no title ${key}`);
  if (!desc) problems.push(`no description ${key}`);
  if (!canon) problems.push(`no canonical ${key}`);
  for (const m of html.matchAll(/href="(\/[^"]*)"/g)) {
    const h = m[1].replace(/&amp;/g, '&');
    if (/^\/(_next|media|fonts|brand|scene)\//.test(h) || h.startsWith('//')) continue;
    const k = h.split('#')[0].split('?')[0] || '/';
    if (!seen.has(k) && !queue.includes(k)) queue.push(k);
  }
}
const pages = [...seen.entries()];
fs.writeFileSync('qa/functional/crawl.json', JSON.stringify(Object.fromEntries(pages), null, 1));
console.log('crawled', pages.length, 'urls;', pages.filter(([, r]) => r.status === 200).length, 'OK');
console.log(problems.length ? 'PROBLEMS:\n' + problems.join('\n') : 'no problems');
// French routes that must NOT exist
for (const p of ['/fr/plans', '/fr/about', '/fr/services/seo', '/fr/privacy', '/nope', '/services/not-a-service']) {
  const r = await fetch(base + p); console.log('expect 404', p, r.status);
}
