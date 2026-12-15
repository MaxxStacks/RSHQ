import { chromium } from 'playwright';
const b = await chromium.launch(); const out = [];
for (const path of ['/', '/fr', '/services/seo', '/plans', '/visibility-audit', '/tools/schema-checker', '/insights/seo-geo-aeo-aio-explained', '/industries/rv-dealerships', '/solutions', '/contact'])
  for (const w of [360, 390, 768, 1024]) {
    const p = await b.newPage({ viewport: { width: w, height: 800 } });
    await p.goto('http://localhost:3100' + path, { waitUntil: 'networkidle' });
    const o = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (o > 0) out.push(`${path} @${w}: +${o}px`);
    await p.close();
  }
console.log(out.length ? out.join('\n') : 'no page-level horizontal overflow on 10 routes x 4 widths');
await b.close();
