// Renders HERO plates from the Three.js production scene.
// usage: node scripts/render-assets.mjs desktop 1672 941 out.png
import fs from 'node:fs'; import { chromium } from 'playwright'; import { serve } from './static-serve.mjs';
const [preset = 'desktop', w = '1672', h = '941', out = 'qa/scene-desktop.png', tune = ''] = process.argv.slice(2);
const srv = await serve(4173);
const browser = await chromium.launch({ args: ['--use-angle=d3d11', '--enable-gpu', '--ignore-gpu-blocklist', '--enable-unsafe-swiftshader'] , headless: true});
const page = await browser.newPage({ viewport: { width: +w, height: +h } });
page.on('console', (m) => m.type() === 'error' && console.log('console:', m.text()));
const t = Date.now();
await page.goto(`http://localhost:4173/tools/scene-render/?w=${w}&h=${h}&preset=${preset.startsWith('kind:') ? '' : preset}${preset.startsWith('kind:') ? '&kind=' + preset.slice(5) : ''}&tune=${encodeURIComponent(tune)}`);
await page.waitForFunction(() => window.__status === 'done' || String(window.__status).startsWith('error'), null, { timeout: 120000 });
const status = await page.evaluate(() => window.__status);
if (status !== 'done') { console.error(status); process.exit(1); }
const data = await page.evaluate(() => window.__png());
fs.mkdirSync(out.replace(/[^/\\]+$/, ''), { recursive: true });
fs.writeFileSync(out, Buffer.from(data.split(',')[1], 'base64'));
const anchors = await page.evaluate(() => window.__anchors);
fs.writeFileSync(out.replace(/\.png$/, '.anchors.json'), JSON.stringify(anchors, null, 2));
console.log('rendered', out, ((Date.now() - t) / 1000).toFixed(1) + 's', JSON.stringify(anchors).slice(0, 80));
await browser.close(); srv.close();
