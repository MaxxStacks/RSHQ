// Visibility audit engine: factual, automated checks of ONE public homepage plus
// its robots.txt and XML sitemap. No scores, no estimates, no fabricated findings.
//
// SSRF defences: scheme allow-list (http/https), default ports only, no credentials,
// hostname must be a public DNS name (no IP literals, localhost, .local/.internal),
// every resolved address must be public unicast, the TCP connection is pinned to the
// validated address (prevents DNS rebinding), each redirect hop is re-validated,
// and requests are bounded in time (8 s), size (1.5 MB) and hops (4).
import dns from 'node:dns/promises';
import http from 'node:http';
import https from 'node:https';
import net from 'node:net';

export type CheckStatus = 'pass' | 'warn' | 'fail' | 'info';
export interface Check { id: string; group: string; label: string; status: CheckStatus; detail: string }
export interface AuditResult {
  requestedUrl: string; finalUrl: string; fetchedAt: string; responseMs: number; httpStatus: number;
  redirects: string[]; checks: Check[]; scope: string;
}

const L = (fr: boolean, en: string, frText: string) => (fr ? frText : en);

export class AuditError extends Error { constructor(public code: string, message: string) { super(message); } }

const MAX_BYTES = 1_500_000;
const TIMEOUT = 8000;
const UA = 'RankSniperHQ-VisibilityAudit/1.0 (+automated single-page check)';

export function normalizeUrl(input: string, fr = false): URL {
  let raw = input.trim();
  if (!/^[a-z][a-z0-9+.-]*:\/\//i.test(raw)) raw = 'https://' + raw;
  let u: URL;
  try { u = new URL(raw); } catch { throw new AuditError('invalid-url', L(fr, 'That does not look like a valid website address.', 'Cela ne ressemble pas à une adresse de site Web valide.')); }
  if (!['http:', 'https:'].includes(u.protocol)) throw new AuditError('scheme', L(fr, 'Only http and https websites can be audited.', 'Seuls les sites http et https peuvent être audités.'));
  if (u.username || u.password) throw new AuditError('credentials', L(fr, 'Addresses containing credentials are not accepted.', 'Les adresses contenant des identifiants ne sont pas acceptées.'));
  if (u.port && !['80', '443'].includes(u.port)) throw new AuditError('port', L(fr, 'Only websites on standard ports (80/443) can be audited.', 'Seuls les sites sur les ports standards (80/443) peuvent être audités.'));
  const host = u.hostname.toLowerCase().replace(/\.$/, '');
  if (net.isIP(host.replace(/^\[|\]$/g, ''))) throw new AuditError('ip-literal', L(fr, 'Please enter a domain name rather than an IP address.', 'Veuillez entrer un nom de domaine plutôt qu’une adresse IP.'));
  if (!host.includes('.') || /(^|\.)(localhost|local|internal|intranet|lan|home|corp|test|invalid|example)$/.test(host)) throw new AuditError('host', L(fr, 'Please enter a public website domain.', 'Veuillez entrer le domaine d’un site Web public.'));
  u.hash = '';
  return u;
}

function ipv4Private(ip: string) {
  const [a, b] = ip.split('.').map(Number);
  return a === 0 || a === 10 || a === 127 || a >= 224 || (a === 100 && b >= 64 && b <= 127) || (a === 169 && b === 254) ||
    (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || (a === 192 && b === 0) || (a === 198 && (b === 18 || b === 19)) ||
    (a === 192 && b === 88) || (a === 198 && b === 51) || (a === 203 && b === 0);
}
export function isPublicAddress(ip: string) {
  if (net.isIPv4(ip)) return !ipv4Private(ip);
  const v = ip.toLowerCase();
  if (v === '::' || v === '::1') return false;
  const mapped = v.match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/);
  if (mapped) return !ipv4Private(mapped[1]);
  if (/^(fc|fd|fe8|fe9|fea|feb|ff)/.test(v)) return false; // ULA, link-local, multicast
  if (v.startsWith('64:ff9b:') || v.startsWith('2001:db8') || v.startsWith('2002:') || v.startsWith('100::')) return false;
  return true;
}

async function resolvePublic(host: string, fr = false) {
  let addrs: { address: string; family: number }[];
  try { addrs = await dns.lookup(host, { all: true, verbatim: true }); } catch { throw new AuditError('dns', L(fr, 'That domain could not be resolved. Check the spelling and try again.', 'Ce domaine est introuvable. Vérifiez l’orthographe et réessayez.')); }
  if (!addrs.length) throw new AuditError('dns', L(fr, 'That domain could not be resolved.', 'Ce domaine est introuvable.'));
  if (addrs.some((a) => !isPublicAddress(a.address))) throw new AuditError('private', L(fr, 'That address resolves to a private or reserved network and cannot be audited.', 'Cette adresse pointe vers un réseau privé ou réservé et ne peut pas être auditée.'));
  return addrs[0];
}

interface Fetched { status: number; headers: http.IncomingHttpHeaders; body: string; url: URL; ms: number; truncated: boolean }

async function fetchPinned(u: URL, accept = 'text/html,application/xhtml+xml', fr = false): Promise<Fetched> {
  const addr = await resolvePublic(u.hostname, fr);
  const lib = u.protocol === 'https:' ? https : http;
  const t0 = Date.now();
  return new Promise((resolve, reject) => {
    const req = lib.request({
      protocol: u.protocol, hostname: u.hostname, port: u.port || (u.protocol === 'https:' ? 443 : 80), path: u.pathname + u.search, method: 'GET',
      servername: u.hostname,
      // Pin the socket to the address validated above. Node may request { all: true }
      // (happy-eyeballs) and then expects an array of addresses.
      lookup: (_h: string, o: { all?: boolean } | undefined, cb: (e: Error | null, a: unknown, f?: number) => void) =>
        o && o.all ? cb(null, [{ address: addr.address, family: addr.family }]) : cb(null, addr.address, addr.family),
      headers: { 'user-agent': UA, accept, 'accept-language': 'en-CA,en;q=0.9,fr-CA;q=0.8', 'accept-encoding': 'identity' },
      timeout: TIMEOUT,
    } as https.RequestOptions, (res) => {
      const chunks: Buffer[] = []; let size = 0; let truncated = false;
      res.on('data', (c: Buffer) => { size += c.length; if (size > MAX_BYTES) { truncated = true; res.destroy(); return; } chunks.push(c); });
      const done = () => resolve({ status: res.statusCode || 0, headers: res.headers, body: Buffer.concat(chunks).toString('utf8'), url: u, ms: Date.now() - t0, truncated });
      res.on('end', done); res.on('close', done);
      res.on('error', (e) => reject(new AuditError('network', e.message)));
    });
    req.on('timeout', () => { req.destroy(); reject(new AuditError('timeout', L(fr, 'The website did not respond within 8 seconds.', 'Le site Web n’a pas répondu en moins de 8 secondes.'))); });
    req.on('error', (e) => reject(e instanceof AuditError ? e : new AuditError('network', L(fr, 'The website could not be reached (', 'Le site Web est inaccessible (') + (e as NodeJS.ErrnoException).code + ').')));
    req.end();
  });
}

async function fetchFollow(start: URL, accept?: string, fr = false) {
  let u = start; const chain: string[] = [];
  for (let hop = 0; hop <= 4; hop++) {
    const r = await fetchPinned(u, accept, fr);
    if (r.status >= 300 && r.status < 400 && r.headers.location) {
      chain.push(`${r.status} → ${r.headers.location}`);
      u = normalizeUrl(new URL(String(r.headers.location), u).toString(), fr);
      continue;
    }
    return { ...r, chain };
  }
  throw new AuditError('redirects', L(fr, 'The website redirected more than 4 times.', 'Le site Web a redirigé plus de 4 fois.'));
}

const attr = (tag: string, name: string) => tag.match(new RegExp(`\\b${name}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, 'i'))?.slice(2).find((x) => x !== undefined) ?? null;
const metas = (html: string) => [...html.matchAll(/<meta\b[^>]*>/gi)].map((m) => m[0]);
const decode = (s: string) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/\s+/g, ' ').trim();

export async function runAudit(input: string, locale: 'en' | 'fr' = 'en'): Promise<AuditResult> {
  const fr = locale === 'fr';
  const start = normalizeUrl(input, fr);
  const page = await fetchFollow(start, undefined, fr);
  const html = page.body;
  const checks: Check[] = [];
  const GROUPS: Record<string, string> = { 'Availability': 'Disponibilité', 'Indexability': 'Indexabilité', 'On-page': 'Sur la page', 'Structured data': 'Données structurées', 'Crawl files': 'Fichiers d’exploration' };
  const LABELS: Record<string, string> = {
    status: 'Réponse HTTP', https: 'Servi en HTTPS', redirects: 'Chaîne de redirections', ttfb: 'Temps de réponse du serveur (un seul échantillon)', hsts: 'En-tête HSTS', size: 'Taille du HTML',
    noindex: 'Directives d’indexation', canonical: 'URL canonique', lang: 'Langue du document', hreflang: 'Variantes de langue (hreflang)',
    title: 'Balise de titre', description: 'Méta-description', h1: 'Titre principal (H1)', viewport: 'Fenêtre d’affichage mobile', alt: 'Texte alternatif des images', words: 'Texte visible dans le HTML initial',
    jsonld: 'Données structurées JSON-LD', entity: 'Balisage de l’entité d’affaires', og: 'Balises de partage social (Open Graph)', robots: 'robots.txt', sitemap: 'Plan du site XML',
  };
  const add = (group: string, id: string, label: string, status: CheckStatus, detail: string, detailFr?: string) => checks.push(fr ? { id, group: GROUPS[group] ?? group, label: LABELS[id] ?? label, status, detail: detailFr ?? detail } : { id, group, label, status, detail });

  // --- availability & transport
  add('Availability', 'status', 'HTTP response', page.status >= 200 && page.status < 300 ? 'pass' : 'fail', `The homepage returned HTTP ${page.status}.`, `La page d’accueil a retourné HTTP ${page.status}.`);
  add('Availability', 'https', 'Served over HTTPS', page.url.protocol === 'https:' ? 'pass' : 'fail', page.url.protocol === 'https:' ? `Final address uses HTTPS (${page.url.host}).` : 'The final address is not served over HTTPS.', page.url.protocol === 'https:' ? `L’adresse finale utilise HTTPS (${page.url.host}).` : 'L’adresse finale n’est pas servie en HTTPS.');
  add('Availability', 'redirects', 'Redirect chain', page.chain.length <= 1 ? 'pass' : 'warn', page.chain.length ? `${page.chain.length} redirect(s): ${page.chain.join('; ')}` : 'No redirects before the homepage loaded.', page.chain.length ? `${page.chain.length} redirection(s) : ${page.chain.join('; ')}` : 'Aucune redirection avant le chargement de la page d’accueil.');
  add('Availability', 'ttfb', 'Server response time (single sample)', page.ms < 800 ? 'pass' : page.ms < 1800 ? 'warn' : 'fail', `${page.ms} ms to receive the full HTML from our audit server. One measurement only; not a Core Web Vitals result.`, `${page.ms} ms pour recevoir le HTML complet depuis notre serveur d’audit. Une seule mesure; il ne s’agit pas d’un résultat Core Web Vitals.`);
  const hsts = page.headers['strict-transport-security'];
  add('Availability', 'hsts', 'HSTS header', hsts ? 'pass' : 'info', hsts ? `Present: ${String(hsts).slice(0, 80)}` : 'No Strict-Transport-Security header was returned.', hsts ? `Présent : ${String(hsts).slice(0, 80)}` : 'Aucun en-tête Strict-Transport-Security n’a été retourné.');
  if (page.truncated) add('Availability', 'size', 'HTML size', 'warn', 'The HTML exceeded 1.5 MB; only the first 1.5 MB was analysed.', 'Le HTML dépasse 1,5 Mo; seuls les premiers 1,5 Mo ont été analysés.');

  // --- indexability
  const xr = page.headers['x-robots-tag'];
  const robotsMeta = metas(html).find((m) => /name\s*=\s*["']?robots/i.test(m));
  const robotsContent = robotsMeta ? attr(robotsMeta, 'content') || '' : '';
  const noindex = /noindex/i.test(robotsContent) || /noindex/i.test(String(xr || ''));
  add('Indexability', 'noindex', 'Index directives', noindex ? 'fail' : 'pass', noindex ? `The page asks search engines not to index it (${robotsContent || xr}).` : 'No noindex directive found in meta robots or X-Robots-Tag.', noindex ? `La page demande aux moteurs de recherche de ne pas l’indexer (${robotsContent || xr}).` : 'Aucune directive noindex trouvée dans la balise meta robots ou l’en-tête X-Robots-Tag.');
  const canonTag = [...html.matchAll(/<link\b[^>]*>/gi)].map((m) => m[0]).find((l) => /rel\s*=\s*["']?canonical/i.test(l));
  const canon = canonTag ? attr(canonTag, 'href') : null;
  add('Indexability', 'canonical', 'Canonical URL', canon ? 'pass' : 'warn', canon ? `Declared canonical: ${canon}` : 'No rel="canonical" link was found.', canon ? `URL canonique déclarée : ${canon}` : 'Aucun lien rel="canonical" n’a été trouvé.');
  const lang = html.match(/<html\b[^>]*>/i)?.[0];
  const langVal = lang ? attr(lang, 'lang') : null;
  add('Indexability', 'lang', 'Document language', langVal ? 'pass' : 'warn', langVal ? `<html lang="${langVal}">` : 'The <html> element has no lang attribute.', langVal ? `<html lang="${langVal}">` : 'L’élément <html> n’a pas d’attribut lang.');
  const hreflangs = [...html.matchAll(/<link\b[^>]*hreflang\s*=\s*["']?([^"'\s>]+)[^>]*>/gi)].map((m) => m[1]);
  add('Indexability', 'hreflang', 'Language alternates (hreflang)', 'info', hreflangs.length ? `Declared: ${[...new Set(hreflangs)].join(', ')}` : 'No hreflang alternates declared. Relevant only if you publish multiple language versions.', hreflangs.length ? `Déclarées : ${[...new Set(hreflangs)].join(', ')}` : 'Aucune variante hreflang déclarée. Pertinent seulement si vous publiez plusieurs versions linguistiques.');

  // --- on-page
  const title = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1];
  const t = title ? decode(title) : '';
  add('On-page', 'title', 'Title tag', !t ? 'fail' : t.length < 25 || t.length > 65 ? 'warn' : 'pass', t ? `“${t}” (${t.length} characters).` : 'No <title> found.', t ? `« ${t} » (${t.length} caractères).` : 'Aucune balise <title> trouvée.');
  const descTag = metas(html).find((m) => /name\s*=\s*["']?description/i.test(m));
  const d = descTag ? decode(attr(descTag, 'content') || '') : '';
  add('On-page', 'description', 'Meta description', !d ? 'warn' : d.length < 70 || d.length > 170 ? 'warn' : 'pass', d ? `${d.length} characters: “${d.slice(0, 160)}${d.length > 160 ? '…' : ''}”` : 'No meta description found.', d ? `${d.length} caractères : « ${d.slice(0, 160)}${d.length > 160 ? '…' : ''} »` : 'Aucune méta-description trouvée.');
  const h1s = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map((m) => decode(m[1].replace(/<[^>]+>/g, ' ')));
  add('On-page', 'h1', 'Main heading (H1)', h1s.length === 1 ? 'pass' : h1s.length === 0 ? 'fail' : 'warn', h1s.length ? `${h1s.length} H1 found: ${h1s.slice(0, 3).map((h) => `“${h.slice(0, 70)}”`).join(', ')}` : 'No H1 heading found in the HTML.', h1s.length ? `${h1s.length} H1 trouvé(s) : ${h1s.slice(0, 3).map((h) => `« ${h.slice(0, 70)} »`).join(', ')}` : 'Aucun titre H1 trouvé dans le HTML.');
  const viewport = metas(html).some((m) => /name\s*=\s*["']?viewport/i.test(m));
  add('On-page', 'viewport', 'Mobile viewport', viewport ? 'pass' : 'fail', viewport ? 'A viewport meta tag is present.' : 'No viewport meta tag; the page may not render correctly on phones.', viewport ? 'Une balise meta viewport est présente.' : 'Aucune balise meta viewport; la page pourrait ne pas s’afficher correctement sur les téléphones.');
  const imgs = [...html.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0]);
  const noAlt = imgs.filter((i) => attr(i, 'alt') === null).length;
  add('On-page', 'alt', 'Image alternative text', !imgs.length ? 'info' : noAlt === 0 ? 'pass' : 'warn', imgs.length ? `${imgs.length - noAlt} of ${imgs.length} <img> elements in the HTML have an alt attribute.` : 'No <img> elements in the initial HTML.', imgs.length ? `${imgs.length - noAlt} des ${imgs.length} éléments <img> du HTML ont un attribut alt.` : 'Aucun élément <img> dans le HTML initial.');
  const text = decode(html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' '));
  const words = text ? text.split(' ').length : 0;
  add('On-page', 'words', 'Visible text in initial HTML', words > 250 ? 'pass' : words > 80 ? 'warn' : 'fail', `About ${words.toLocaleString('en-CA')} words are present without running JavaScript. Content rendered only by JavaScript may be discovered later or not at all by some crawlers.`, `Environ ${words.toLocaleString('fr-CA')} mots sont présents sans exécuter JavaScript. Le contenu généré uniquement par JavaScript peut être découvert plus tard, ou pas du tout, par certains robots d’exploration.`);

  // --- structured data & sharing
  const ld = [...html.matchAll(/<script\b[^>]*type\s*=\s*["']?application\/ld\+json["']?[^>]*>([\s\S]*?)<\/script>/gi)].map((m) => m[1]);
  const types = new Set<string>(); let invalid = 0;
  const collect = (n: unknown) => {
    if (Array.isArray(n)) return n.forEach(collect);
    if (n && typeof n === 'object') {
      const o = n as Record<string, unknown>;
      const ty = o['@type']; if (typeof ty === 'string') types.add(ty); if (Array.isArray(ty)) ty.forEach((x) => typeof x === 'string' && types.add(x));
      if (o['@graph']) collect(o['@graph']);
    }
  };
  for (const b of ld) { try { collect(JSON.parse(b)); } catch { invalid++; } }
  add('Structured data', 'jsonld', 'JSON-LD structured data', !ld.length ? 'warn' : invalid ? 'fail' : 'pass', ld.length ? `${ld.length} block(s); types found: ${[...types].join(', ') || 'none declared'}${invalid ? `; ${invalid} block(s) are not valid JSON` : ''}. Syntax check only; eligibility for rich results is decided by each search engine.` : 'No JSON-LD blocks found in the initial HTML.', ld.length ? `${ld.length} bloc(s); types trouvés : ${[...types].join(', ') || 'aucun déclaré'}${invalid ? `; ${invalid} bloc(s) ne sont pas du JSON valide` : ''}. Vérification de la syntaxe seulement; l’admissibilité aux résultats enrichis est déterminée par chaque moteur de recherche.` : 'Aucun bloc JSON-LD trouvé dans le HTML initial.');
  const org = [...types].some((x) => /Organization|LocalBusiness|Store|Dealer|Service|Clinic|Attorney|Dentist|Physician|Contractor|AutoDealer/i.test(x));
  add('Structured data', 'entity', 'Business entity markup', org ? 'pass' : 'warn', org ? 'An Organization or LocalBusiness-type entity is declared.' : 'No Organization/LocalBusiness-type entity was found in JSON-LD.', org ? 'Une entité de type Organization ou LocalBusiness est déclarée.' : 'Aucune entité de type Organization ou LocalBusiness n’a été trouvée dans le JSON-LD.');
  const og = (p: string) => metas(html).some((m) => new RegExp(`property\\s*=\\s*["']?og:${p}`, 'i').test(m));
  const ogMissing = ['title', 'description', 'image'].filter((p) => !og(p));
  add('Structured data', 'og', 'Social sharing tags (Open Graph)', ogMissing.length ? 'warn' : 'pass', ogMissing.length ? `Missing: og:${ogMissing.join(', og:')}` : 'og:title, og:description and og:image are present.', ogMissing.length ? `Manquant : og:${ogMissing.join(', og:')}` : 'og:title, og:description et og:image sont présents.');

  // --- crawl files
  const origin = new URL(page.url.origin);
  let sitemapUrl: URL | null = null;
  try {
    const r = await fetchFollow(new URL('/robots.txt', origin), 'text/plain', fr);
    if (r.status === 200) {
      const lines = r.body.split(/\r?\n/);
      const sm = lines.find((l) => /^\s*sitemap\s*:/i.test(l));
      if (sm) { try { sitemapUrl = normalizeUrl(sm.split(/:(.+)/)[1].trim(), fr); } catch { /* ignore */ } }
      let star = false; let blocksAll = false;
      for (const l of lines) { const s = l.trim().toLowerCase(); if (s.startsWith('user-agent:')) star = s.endsWith('*'); else if (star && /^disallow:\s*\/\s*$/.test(s)) blocksAll = true; }
      add('Crawl files', 'robots', 'robots.txt', blocksAll ? 'fail' : 'pass', blocksAll ? 'robots.txt blocks all crawlers from the whole site (Disallow: /).' : `Found (${lines.length} lines)${sm ? ', declares a sitemap' : ', no Sitemap line'}.`, blocksAll ? 'Le fichier robots.txt bloque tous les robots d’exploration pour l’ensemble du site (Disallow: /).' : `Trouvé (${lines.length} lignes)${sm ? ', déclare un plan du site' : ', aucune ligne Sitemap'}.`);
    } else add('Crawl files', 'robots', 'robots.txt', 'warn', `robots.txt returned HTTP ${r.status}.`, `Le fichier robots.txt a retourné HTTP ${r.status}.`);
  } catch (e) { add('Crawl files', 'robots', 'robots.txt', 'warn', `robots.txt could not be fetched (${(e as Error).message}).`, `Le fichier robots.txt n’a pas pu être récupéré (${(e as Error).message}).`); }
  try {
    const target = sitemapUrl && sitemapUrl.host.endsWith(origin.host.replace(/^www\./, '')) ? sitemapUrl : new URL('/sitemap.xml', origin);
    const r = await fetchFollow(target, 'application/xml,text/xml', fr);
    const isXml = /<(urlset|sitemapindex)\b/i.test(r.body);
    const locs = (r.body.match(/<loc>/gi) || []).length;
    add('Crawl files', 'sitemap', 'XML sitemap', r.status === 200 && isXml ? 'pass' : 'warn', r.status === 200 && isXml ? `${target.pathname} lists ${locs} URL(s)${/<sitemapindex/i.test(r.body) ? ' (sitemap index)' : ''}.` : `${target.pathname} returned HTTP ${r.status}${r.status === 200 ? ' but is not a sitemap XML document' : ''}.`, r.status === 200 && isXml ? `${target.pathname} répertorie ${locs} URL${/<sitemapindex/i.test(r.body) ? ' (index de plans du site)' : ''}.` : `${target.pathname} a retourné HTTP ${r.status}${r.status === 200 ? ' mais n’est pas un document XML de plan du site' : ''}.`);
  } catch (e) { add('Crawl files', 'sitemap', 'XML sitemap', 'warn', `No sitemap could be fetched (${(e as Error).message}).`, `Aucun plan du site n’a pu être récupéré (${(e as Error).message}).`); }

  return {
    requestedUrl: start.toString(), finalUrl: page.url.toString(), fetchedAt: new Date().toISOString(), responseMs: page.ms, httpStatus: page.status,
    redirects: page.chain, checks,
    scope: fr ? 'Vérifications automatisées du HTML de la page d’accueil soumise (tel que servi, sans exécuter JavaScript), de son fichier robots.txt et de son plan du site XML. L’audit n’explore pas les autres pages et ne mesure ni le classement, ni les mentions dans l’IA, ni les Core Web Vitals, ni les liens entrants, ni les fiches; ces éléments sont couverts par l’analyse d’un stratège.' : 'Automated checks of the submitted homepage HTML (as served, without running JavaScript), its robots.txt and its XML sitemap. It does not crawl other pages, measure rankings, AI mentions, Core Web Vitals, backlinks or listings; those are covered in the strategist review.',
  };
}
