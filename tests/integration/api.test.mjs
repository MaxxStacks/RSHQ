// Integration tests against a running server (BASE, default http://localhost:3100).
// Run the server with AUDIT_HOURLY_LIMIT=100 AUDIT_DOMAIN_HOURLY_LIMIT=20 for this suite.
import { test } from 'node:test';
import assert from 'node:assert/strict';
const BASE = process.env.BASE || 'http://localhost:3100';
const post = (path, body, headers = {}) => fetch(BASE + path, { method: 'POST', headers: { 'content-type': 'application/json', origin: BASE, ...headers }, body: JSON.stringify(body) });
const audit = (website, extra = {}) => post('/api/audit', { businessName: 'Test Co', website, industry: 'Other', market: 'Québec', email: 'qa@example.com', t: Date.now() - 10000, ...extra });

test('audit: public site returns factual checks', async () => {
  const r = await audit('www.w3.org');
  const d = await r.json();
  assert.equal(r.status, 200, JSON.stringify(d));
  assert.ok(d.result.checks.length >= 15);
  assert.ok(d.result.checks.every((c) => ['pass', 'warn', 'fail', 'info'].includes(c.status)));
  assert.match(d.result.scope, /does not crawl other pages/);
  assert.equal(d.result.checks.find((c) => c.id === 'https').status, 'pass');
});

for (const [name, url] of [
  ['localhost', 'http://localhost/'], ['loopback IP', 'http://127.0.0.1/'], ['cloud metadata', 'http://169.254.169.254/latest/meta-data/'],
  ['private 10/8', 'http://10.0.0.1/'], ['IPv6 loopback', 'http://[::1]/'], ['.local host', 'http://printer.local/'],
  ['DNS name resolving to 127.0.0.1', 'http://localtest.me/'], ['non-standard port', 'http://example.com:8080/'],
  ['credentials in URL', 'https://user:pass@example.com/'], ['file scheme', 'file:///etc/passwd'], ['gopher scheme', 'gopher://example.com/'],
  ['decimal IP', 'http://2130706433/'],
]) {
  test(`audit SSRF blocked: ${name}`, async () => {
    const r = await audit(url);
    assert.equal(r.status, 422, `${url} -> ${r.status}`);
  });
}

test('audit: validation errors are field-specific', async () => {
  const r = await post('/api/audit', { businessName: '', website: '', industry: 'Nope', market: '' });
  const d = await r.json();
  assert.equal(r.status, 422);
  assert.ok(d.fields.businessName && d.fields.website && d.fields.industry && d.fields.market);
});

test('audit: email is required', async () => {
  const r = await audit('example.com', { email: '' });
  assert.equal(r.status, 422);
  assert.ok((await r.json()).fields.email);
});

test('booking: validates, rejects bots and stores a valid request with its context', async () => {
  const base = { name: 'QA Tester', email: 'qa@example.com', company: 'QA Co', website: 'example.com', industry: 'Other', locations: '1', languages: 'English', interest: 'Local SEO', budget: 'Not sure yet', preferredTime: 'Any time', preferredDate: '', context: { service: 'local-seo', tier: 'essentials', addons: 'location,grid' }, t: Date.now() - 10000 };
  const none = await post('/api/booking', { t: Date.now() - 10000 });
  assert.equal(none.status, 422);
  assert.ok((await none.json()).fields.email);
  assert.equal((await post('/api/booking', { ...base })).status, 422, 'no consent');
  assert.equal((await post('/api/booking', { ...base, consent: true, locations: '3' })).status, 422, 'unknown option');
  assert.equal((await post('/api/booking', { ...base, consent: true, company_website: 'spam' })).status, 400, 'honeypot');
  const ok = await post('/api/booking', { ...base, consent: true });
  assert.equal(ok.status, 200);
  assert.ok((await ok.json()).id);
});

test('cross-origin POST is rejected', async () => {
  const r = await post('/api/contact', {}, { origin: 'https://evil.example' });
  assert.equal(r.status, 403);
});

test('contact: consent required, honeypot and time-trap reject bots, valid message stored', async () => {
  const base = { name: 'QA Tester', email: 'qa@example.com', topic: 'Other', message: 'Automated QA message, please ignore.', t: Date.now() - 10000 };
  assert.equal((await post('/api/contact', { ...base })).status, 422, 'no consent');
  assert.equal((await post('/api/contact', { ...base, consent: true, company_website: 'spam' })).status, 400, 'honeypot');
  assert.equal((await post('/api/contact', { ...base, consent: true, t: Date.now() })).status, 400, 'too fast');
  const ok = await post('/api/contact', { ...base, consent: true });
  assert.equal(ok.status, 200);
  assert.ok((await ok.json()).id);
});

test('newsletter: express consent required', async () => {
  assert.equal((await post('/api/newsletter', { email: 'qa@example.com', t: Date.now() - 9000 })).status, 422);
  assert.equal((await post('/api/newsletter', { email: 'qa@example.com', consent: true, t: Date.now() - 9000 })).status, 200);
});

test('contact: rate limit triggers 429', async () => {
  let last = 0;
  for (let i = 0; i < 8; i++) last = (await post('/api/contact', { name: 'QA', email: 'qa@example.com', topic: 'Other', message: 'rate limit probe', consent: true, t: Date.now() - 9000 })).status;
  assert.equal(last, 429);
});

test('assistant: answers from published content with internal links only', async () => {
  const r = await post('/api/assistant', { messages: [{ role: 'user', content: 'How do GEO and AEO differ?' }], page: '/' });
  assert.equal(r.status, 200);
  if ((r.headers.get('content-type') || '').includes('json')) {
    const d = await r.json();
    assert.equal(d.mode, 'local');
    assert.ok(d.text.length > 40);
    assert.ok(d.links.length > 0 && d.links.every((l) => l.href.startsWith('/')));
  }
});

test('assistant: oversized message rejected', async () => {
  const r = await post('/api/assistant', { messages: [{ role: 'user', content: 'x'.repeat(2000) }] });
  assert.equal(r.status, 422);
});

test('health exposes configuration status without secrets', async () => {
  const d = await (await fetch(BASE + '/api/health')).json();
  assert.equal(d.ok, true);
  assert.ok(!JSON.stringify(d).includes('sk-'));
});

test('staging is not indexable', async () => {
  const robots = await (await fetch(BASE + '/robots.txt')).text();
  assert.match(robots, /Disallow: \//);
  const h = (await fetch(BASE + '/')).headers.get('x-robots-tag');
  assert.match(h || '', /noindex/);
});
