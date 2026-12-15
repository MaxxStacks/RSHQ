import { chromium } from 'playwright';
const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 412, height: 823 }, deviceScaleFactor: 2 });
const p = await ctx.newPage(); const cdp = await ctx.newCDPSession(p);
await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 });
await cdp.send('Network.emulateNetworkConditions', { offline: false, latency: 150, downloadThroughput: 1.6e6 / 8, uploadThroughput: 750e3 / 8 });
await p.addInitScript(() => { window.__lcp = []; new PerformanceObserver((l) => l.getEntries().forEach((e) => window.__lcp.push({ t: Math.round(e.startTime), el: e.element ? e.element.tagName + '.' + e.element.className + ' ' + (e.url || '').slice(-40) + ' ' + (e.element.textContent || '').slice(0, 30) : '?', size: e.size }))).observe({ type: 'largest-contentful-paint', buffered: true }); });
await p.goto('http://localhost:3100' + (process.argv[2] || '/'), { waitUntil: 'load' }); await p.waitForTimeout(4000);
console.log(JSON.stringify(await p.evaluate(() => window.__lcp), null, 1));
await b.close();
