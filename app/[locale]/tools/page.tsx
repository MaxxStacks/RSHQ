import type { Metadata } from 'next';
import Link from 'next/link';
import { CtaBand, PageHero, englishOnly } from '@/components/ui/Page';
import * as I from '@/components/icons';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({ title: 'Free Search & AI Visibility Tools', description: 'Free tools from Rank Sniper HQ: an automated visibility audit, a JSON-LD syntax checker and a title and meta description checker with snippet preview.', path: '/tools' });
const TOOLS = [
  { href: '/visibility-audit', title: 'Visibility Audit', body: 'Automated checks of your homepage, robots.txt and XML sitemap: indexability, titles, headings, structured data and crawl files.', Icon: I.IcoRadar, tag: 'Server check' },
  { href: '/tools/schema-checker', title: 'JSON-LD Syntax Checker', body: 'Paste structured data to check JSON syntax, @context, @type and common omissions. Runs in your browser.', Icon: I.IcoSchema, tag: 'In-browser' },
  { href: '/tools/snippet-checker', title: 'Title & Description Checker', body: 'Draft title tags and meta descriptions with length guidance and an approximate snippet preview.', Icon: I.IcoContent, tag: 'In-browser' },
];
export default async function Tools({ params }: { params: Promise<{ locale: string }> }) {
  await englishOnly(params);
  return (
    <>
      <PageHero eyebrow="Tools" title="Free tools, honestly labelled." lede="Small utilities we use ourselves. Each one says exactly what it checks and what it can’t tell you." media="PLATFORM-01" crumbs={[{ name: 'Home', path: '/' }, { name: 'Tools', path: '/tools' }]} />
      <section className="section section--tight"><div className="container grid-3">{TOOLS.map((t) => <Link key={t.href} href={t.href} className="card reveal"><t.Icon className="card-icon" /><span className="eyebrow eyebrow--red">{t.tag}</span><h2 className="h3">{t.title}</h2><p>{t.body}</p><span className="card-more">Open tool <I.Arrow /></span></Link>)}</div></section>
      <CtaBand />
    </>
  );
}
