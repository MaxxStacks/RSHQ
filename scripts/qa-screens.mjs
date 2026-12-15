// Visual QA evidence: breakpoints + interactive states. Output: qa/screens/
import fs from 'node:fs';
import { chromium } from 'playwright';
const base = process.env.BASE || 'http://localhost:3100';
fs.mkdirSync('qa/screens', { recursive: true });
const b = await chromium.launch();
const sizes = [[360, 780, 3], [390, 844, 3], [430, 932, 3], [768, 1024, 2], [1024, 768, 2], [1280, 800, 1], [1440, 900, 1], [1672, 941, 1], [1920, 1080, 1], [2560, 1440, 1], [3840, 2160, 1]];
const log = [];
async function open(w, h, dpr = 1, rm = false) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: dpr, reducedMotion: rm ? 'reduce' : 'no-preference' });
  const p = await ctx.newPage();
  p.on('pageerror', (e) => log.push(`${w}x${h} pageerror ${e.message}`));
  return { ctx, p };
}
for (const [w, h, dpr] of sizes) {
  const { ctx, p } = await open(w, h, dpr);
  await p.goto(base + '/', { waitUntil: 'networkidle' }); await p.waitForTimeout(1700);
  const overflow = await p.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  if (overflow > 0) log.push(`${w}px horizontal overflow ${overflow}px`);
  await p.screenshot({ path: `qa/screens/hero-${w}x${h}@${dpr}x.png` });
  await ctx.close();
}
const states = async (name, w, h, fn, path = '/', rm = false) => {
  const { ctx, p } = await open(w, h, 1, rm);
  await p.goto(base + path, { waitUntil: 'networkidle' }); await p.waitForTimeout(1200);
  await fn(p); await p.waitForTimeout(900);
  await p.screenshot({ path: `qa/screens/${name}.png` });
  await ctx.close();
};
await states('menu-open-1440', 1440, 900, (p) => p.click('.burger'));
await states('menu-industries-tab-1440', 1440, 900, async (p) => { await p.click('.burger'); await p.waitForTimeout(500); await p.click('#mega-tab-Industries'); });
await states('menu-open-390', 390, 844, (p) => p.click('.burger'));
await states('dropdown-services-1920', 1920, 1080, (p) => p.click('#dd-btn-services'));
await states('search-empty-1440', 1440, 900, (p) => p.keyboard.press('Control+k'));
await states('search-query-1440', 1440, 900, async (p) => { await p.keyboard.press('Control+k'); await p.waitForTimeout(500); await p.keyboard.type('local seo'); await p.keyboard.press('ArrowDown'); });
await states('search-noresult-1440', 1440, 900, async (p) => { await p.keyboard.press('Control+k'); await p.waitForTimeout(500); await p.keyboard.type('zzqx'); });
await states('assistant-open-1440', 1440, 900, (p) => p.click('.ai-launcher'));
await states('assistant-answer-1440', 1440, 900, async (p) => { await p.click('.ai-launcher'); await p.waitForTimeout(400); await p.click('.ai-starters button >> nth=1'); await p.waitForTimeout(1500); });
await states('assistant-expanded-1440', 1440, 900, async (p) => { await p.click('.ai-launcher'); await p.waitForTimeout(300); await p.click('[aria-label="Expand panel"]'); });
await states('assistant-mobile-390', 390, 844, (p) => p.click('.ai-launcher'));
await states('hero-tooltip-1672', 1672, 941, (p) => p.hover('.platform-label >> nth=4'));
await states('backtotop-1440', 1440, 900, (p) => p.evaluate(() => window.scrollTo(0, 4200)));
await states('reduced-motion-1440', 1440, 900, async () => {}, '/', true);
await states('fr-home-1440', 1440, 900, async () => {}, '/fr');
await states('audit-result-1440', 1440, 900, async (p) => {
  await p.fill('input[name=businessName]', 'W3C'); await p.fill('input[name=website]', 'www.w3.org'); await p.selectOption('select[name=industry]', 'Other'); await p.fill('input[name=market]', 'Global');
  await p.waitForTimeout(2600); await p.click('form button[type=submit]'); await p.waitForSelector('text=Automated audit results', { timeout: 30000 }); await p.evaluate(() => document.querySelector('.panel-title')?.scrollIntoView());
}, '/visibility-audit');
// keyboard focus trap check in menu
{
  const { ctx, p } = await open(1440, 900);
  await p.goto(base + '/', { waitUntil: 'networkidle' }); await p.waitForTimeout(800);
  await p.focus('.burger'); await p.keyboard.press('Enter'); await p.waitForTimeout(600);
  let inside = true;
  for (let i = 0; i < 60; i++) { await p.keyboard.press('Tab'); inside = inside && await p.evaluate(() => !!document.activeElement?.closest('.mega')); }
  await p.keyboard.press('Escape'); await p.waitForTimeout(500);
  const restored = await p.evaluate(() => document.activeElement?.classList.contains('burger'));
  const locked = await p.evaluate(() => document.body.classList.contains('scroll-locked'));
  log.push(`menu focus trap held for 60 tabs: ${inside}; focus restored to burger: ${restored}; scroll lock released: ${!locked}`);
  await ctx.close();
}
fs.writeFileSync('qa/screens/_log.txt', log.join('\n') + '\n');
console.log(log.join('\n') || 'no issues');
await b.close();
