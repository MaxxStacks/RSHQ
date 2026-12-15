import { chromium } from 'playwright';
const b = await chromium.launch();
for (const path of ['/plans', '/fr']) {
  const p = await b.newPage({ viewport: { width: 360, height: 800 } });
  await p.goto('http://localhost:3100' + path, { waitUntil: 'networkidle' });
  console.log(path, await p.evaluate(() => {
    const vw = innerWidth; const res = [];
    for (const e of document.querySelectorAll('body *')) {
      const r = e.getBoundingClientRect(); if (r.right <= vw + 1) continue;
      let clipped = false; for (let a = e.parentElement; a && a !== document.body && a !== document.documentElement; a = a.parentElement) { const o = getComputedStyle(a).overflowX; if (o === 'auto' || o === 'hidden' || o === 'scroll' || o === 'clip') { clipped = true; break; } }
      if (!clipped) res.push(`${e.tagName.toLowerCase()}.${String(e.className).slice(0, 50)} right=${Math.round(r.right)} text=${(e.textContent || '').trim().slice(0, 30)}`);
    }
    return res.slice(0, 6).join('\n  ');
  }));
  await p.close();
}
await b.close();
