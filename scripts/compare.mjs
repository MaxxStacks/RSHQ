// Reference-vs-render comparison: side-by-side, 50% overlay and difference images.
// usage: node scripts/compare.mjs <render.png> <outPrefix> [reference.png]
import sharp from 'sharp';
const [render, outPrefix, ref = '../RSHQ-Clean-Slate-Production-Handoff/rshq-production-handoff/references/00-master-hero.png'] = process.argv.slice(2);
const meta = await sharp(ref).metadata();
const W = meta.width, H = meta.height;
const a = await sharp(ref).resize(W, H).removeAlpha().raw().toBuffer();
const b = await sharp(render).resize(W, H, { fit: 'fill' }).removeAlpha().raw().toBuffer();
const over = Buffer.alloc(a.length), diff = Buffer.alloc(a.length);
let sum = 0;
for (let i = 0; i < a.length; i++) { over[i] = (a[i] + b[i]) >> 1; const d = Math.abs(a[i] - b[i]); diff[i] = Math.min(255, d * 2); sum += d; }
const raw = { raw: { width: W, height: H, channels: 3 } };
await sharp(over, raw).png().toFile(`${outPrefix}-overlay.png`);
await sharp(diff, raw).png().toFile(`${outPrefix}-diff.png`);
await sharp({ create: { width: W, height: H * 2, channels: 3, background: '#000' } })
  .composite([{ input: await sharp(a, raw).png().toBuffer(), top: 0, left: 0 }, { input: await sharp(b, raw).png().toBuffer(), top: H, left: 0 }])
  .png().toFile(`${outPrefix}-sbs.png`);
console.log('mean abs diff (0-255, informational only):', (sum / a.length).toFixed(2));

