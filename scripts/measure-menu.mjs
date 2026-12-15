import { chromium } from 'playwright';
const b = await chromium.launch(); const out = [];
for (const [w, h] of [[1672, 941], [1440, 900], [1920, 1080], [2560, 1440], [1024, 768], [390, 844]]) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  await p.goto('http://localhost:3100/', { waitUntil: 'networkidle' });
  const hero = await p.evaluate(() => { const q = (s) => { const e = [...document.querySelectorAll(s)].find((x) => getComputedStyle(x).display !== 'none' && x.getBoundingClientRect().width > 0); if (!e) return null; const r = e.getBoundingClientRect(); return [Math.round(r.left), Math.round(r.top), Math.round(r.width), Math.round(r.height)]; }; return { heroSection: q('.hero'), desktopScene: q('.hero-scene'), mobileScene: q('.hero-mobile-scene'), strip: q('.service-strip'), copy: q('.hero-content h1'), support: q('.hero-support'), ctas: q('.hero-ctas') }; });
  await p.click('.burger'); await p.waitForTimeout(700);
  const feat = await p.evaluate(() => { const e = document.querySelector('.mega-feature'); const r = e.getBoundingClientRect(); const t = [...e.querySelectorAll('p,div')].map((x) => x.getBoundingClientRect()).filter((q) => q.height > 0); const top = Math.min(...t.map((q) => q.top)); return { box: [Math.round(r.width), Math.round(r.height)], textTopPct: +(((top - r.top) / r.height) * 100).toFixed(1) }; });
  out.push({ vp: `${w}x${h}`, hero, menuFeature: feat });
  await p.close();
}
console.log(JSON.stringify(out, null, 1));
await b.close();
