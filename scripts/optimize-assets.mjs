// Builds optimized delivery variants (AVIF + WebP) from masters in assets/masters.
// Masters are never served directly. Output: public/media/<id>/<id>-<w>.{avif,webp}
import fs from 'node:fs'; import path from 'node:path'; import sharp from 'sharp';
const JOBS = JSON.parse(fs.readFileSync('assets/delivery-jobs.json', 'utf8'));
const only = process.argv[2];
const manifest = fs.existsSync('content/media-manifest.json') ? JSON.parse(fs.readFileSync('content/media-manifest.json', 'utf8')) : {};
for (const job of JOBS) {
  if (only && job.id !== only) continue;
  const src = path.join('assets/masters', job.master);
  const meta = await sharp(src).metadata();
  const outDir = path.join('public/media', job.id.toLowerCase());
  fs.mkdirSync(outDir, { recursive: true });
  const variants = [];
  for (const w of job.widths.filter((w) => w <= meta.width)) {
    const base = path.join(outDir, `${job.id.toLowerCase()}-${w}`);
    const img = sharp(src).resize({ width: w });
    await img.clone().avif({ quality: job.q?.avif ?? 52, effort: 6, chromaSubsampling: '4:4:4' }).toFile(base + '.avif');
    await img.clone().webp({ quality: job.q?.webp ?? 80, effort: 6 }).toFile(base + '.webp');
    variants.push(w);
  }
  const lqip = await sharp(src).resize({ width: 24 }).blur(1.2).webp({ quality: 40 }).toBuffer();
  manifest[job.id] = {
    width: meta.width, height: meta.height, aspect: +(meta.width / meta.height).toFixed(4), variants,
    base: `/media/${job.id.toLowerCase()}/${job.id.toLowerCase()}`, lqip: `data:image/webp;base64,${lqip.toString('base64')}`,
  };
  console.log(job.id, variants.join(','));
}
fs.mkdirSync('content', { recursive: true });
fs.writeFileSync('content/media-manifest.json', JSON.stringify(manifest, null, 2));
