import { chromium } from 'playwright';
const b = await chromium.launch();
for (const [w, h] of [[360, 780], [1024, 768]]) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  await p.goto('http://localhost:3100' + (process.argv[2] || '/'), { waitUntil: 'networkidle' });
  const r = await p.evaluate((vw) => [...document.querySelectorAll('body *')].map((e) => { const b = e.getBoundingClientRect(); return { e, r: b.right, cs: getComputedStyle(e) }; })
    .filter((x) => x.r > vw + 1 && x.cs.position !== 'fixed' && x.cs.visibility !== 'hidden').map((x) => `${x.e.tagName.toLowerCase()}.${String(x.e.className).slice(0, 40)} right=${Math.round(x.r)}`).slice(0, 8), w);
  console.log(w, r.join('\n   '));
}
await b.close();
