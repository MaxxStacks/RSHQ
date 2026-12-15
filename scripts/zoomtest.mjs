import { chromium } from 'playwright';
const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 3840, height: 2160 } });
await p.goto('http://localhost:3100/', { waitUntil: 'networkidle' });
await p.addStyleTag({ content: 'html{zoom:2.2} .hero{max-height:none}' });
await p.waitForTimeout(1500);
console.log(await p.evaluate(() => { const h = document.querySelector('.hero').getBoundingClientRect(); const s = document.querySelector('.hero-scene').getBoundingClientRect(); const t = document.querySelector('.hero h1').getBoundingClientRect(); return JSON.stringify({ hero: [h.width, h.height], scene: [s.x, s.y, s.width, s.height], h1: [t.x, t.y, t.width], dpr: devicePixelRatio, iw: innerWidth }); }));
await p.screenshot({ path: 'qa/scene-iter/zoomtest.png' }); await b.close();
