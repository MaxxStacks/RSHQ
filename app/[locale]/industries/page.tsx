import type { Metadata } from 'next';
import Link from 'next/link';
import { industries } from '@/content/industries';
import { CtaBand, PageHero, englishOnly } from '@/components/ui/Page';
import { Media } from '@/components/ui/Media';
import * as I from '@/components/icons';
import { pageMeta } from '@/lib/seo';

export const metadata: Metadata = pageMeta({ title: 'Industries We Serve', description: 'Search and AI visibility programmes for RV and automotive dealers, home services, healthcare, legal and professional firms, and manufacturers.', path: '/industries' });
const ICONS = [I.IcoRV, I.IcoCar, I.IcoHome, I.IcoHealth, I.IcoLegal, I.IcoFactory];

export default async function Industries({ params }: { params: Promise<{ locale: string }> }) {
  await englishOnly(params);
  return (
    <>
      <PageHero eyebrow="Industry solutions" title="Visibility shaped by your industry." lede="Each vertical has its own buying journey, regulations and discovery channels. These programmes start from how your customers actually search, compare and decide." media="LOCAL-01" crumbs={[{ name: 'Home', path: '/' }, { name: 'Industries', path: '/industries' }]} />
      <section className="section" aria-label="Industries">
        <div className="container grid-2">
          {industries.map((ind, k) => { const Icon = ICONS[k] ?? I.IcoBuilding; return (
            <Link key={ind.slug} href={`/industries/${ind.slug}`} className="card reveal" style={{ padding: 0, overflow: 'hidden' }}>
              <div className="figure-frame" style={{ aspectRatio: '16/7', border: 0 }}><Media id={ind.media} alt="" sizes="(max-width: 640px) 100vw, 50vw" /></div>
              <div style={{ padding: 28, display: 'grid', gap: 12 }}>
                <Icon className="card-icon" /><h2 className="h3">{ind.name}</h2><p>{ind.summary}</p>
                <ul className="checklist small" style={{ margin: '4px 0' }}>{ind.challenges.slice(0, 3).map((c) => <li key={c.title}>{c.title}</li>)}</ul>
                <span className="card-more">See the approach <I.Arrow /></span>
              </div>
            </Link>
          ); })}
        </div>
      </section>
      <CtaBand title="Don’t see your industry?" body="The same methodology applies to most local and regional businesses. Tell us about your market and we will be candid about fit." />
    </>
  );
}
