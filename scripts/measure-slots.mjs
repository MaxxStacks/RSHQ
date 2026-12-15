// Read-only: measures every rendered image slot and the text/UI that overlaps it.
import fs from 'node:fs';
import { chromium } from 'playwright';
const base = 'http://localhost:3100';
const pages = ['/', '/services', '/services/seo', '/industries', '/industries/rv-dealerships', '/solutions', '/plans', '/about', '/tools', '/visibility-audit', '/contact'];
const vps = [[1672, 941], [1440, 900], [1920, 1080], [390, 844]];
const b = await chromium.launch(); const out = {};
for (const [w, h] of vps) for (const path of pages) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  await p.goto(base + path, { waitUntil: 'networkidle' });
  await p.addStyleTag({ content: '.js .reveal{opacity:1!important;transform:none!important} main>.section{content-visibility:visible!important}' });
  const slots = await p.evaluate(() => {
    const res = [];
    for (const pic of document.querySelectorAll('main picture, .site-footer picture')) {
      const img = pic.querySelector('img'); const r = pic.getBoundingClientRect();
      if (!img || r.width < 2 || getComputedStyle(pic).display === 'none') continue;
      const host = pic.closest('section, aside, .mega-feature, .card, .figure-frame') || pic.parentElement;
      const sec = pic.closest('section');
      const src = img.currentSrc.split('/').pop();
      const id = (img.getAttribute('src') || '').split('/')[2];
      const wrap = pic.parentElement; const wcs = getComputedStyle(wrap);
      // text/UI overlapping the image box
      const tb = []; const rr = r;
      if (sec) for (const t of sec.querySelectorAll('h1,h2,p,ul,ol,form,.panel,.btn,.platform-label,.entity-label,nav.breadcrumbs,.eyebrow')) {
        const q = t.getBoundingClientRect(); if (q.width < 4 || q.height < 4) continue;
        if (q.right < rr.left || q.left > rr.right || q.bottom < rr.top || q.top > rr.bottom) continue;
        if (pic.contains(t)) continue; tb.push(q);
      }
      const u = tb.length ? { l: Math.min(...tb.map((q) => q.left)), t: Math.min(...tb.map((q) => q.top)), r: Math.max(...tb.map((q) => q.right)), b: Math.max(...tb.map((q) => q.bottom)) } : null;
      const pct = (v, a, s) => +(((v - a) / s) * 100).toFixed(1);
      res.push({
        section: sec?.id || sec?.className?.split(' ')[0] || host.className.split(' ')[0], mediaId: id, served: src,
        box: [Math.round(r.width), Math.round(r.height)], aspect: +(r.width / r.height).toFixed(3),
        objectPosition: getComputedStyle(img).objectPosition, wrapperOpacity: wcs.opacity,
        textUnion: u ? { left: pct(u.l, r.left, r.width), top: pct(u.t, r.top, r.height), right: pct(u.r, r.left, r.width), bottom: pct(u.b, r.top, r.height) } : null,
      });
    }
    return res;
  });
  out[`${w}x${h} ${path}`] = slots;
  await p.close();
}
fs.writeFileSync('qa/asset-slots/measured-slots.json', JSON.stringify(out, null, 1));
for (const [k, v] of Object.entries(out)) for (const s of v) console.log(k.padEnd(36), (s.mediaId || '?').padEnd(14), String(s.section).slice(0, 18).padEnd(18), s.box.join('x').padEnd(10), String(s.aspect).padEnd(6), s.textUnion ? `text ${s.textUnion.left}-${s.textUnion.right}% x, ${s.textUnion.top}-${s.textUnion.bottom}% y` : '');
await b.close();
