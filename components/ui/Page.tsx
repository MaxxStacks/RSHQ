import '@/app/interior.css';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Arrow } from '@/components/icons';
import { Media } from '@/components/ui/Media';
import { breadcrumbJsonLd, graph } from '@/lib/seo';
import { isLocale, type Locale } from '@/lib/i18n';

export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}

/** English-only pages return 404 under /fr instead of publishing an empty translation. */
export async function englishOnly(params: Promise<{ locale: string }>): Promise<Locale> {
  const { locale } = await params;
  if (!isLocale(locale) || locale === 'fr') notFound();
  return locale;
}

export function Crumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <>
      <JsonLd data={graph(breadcrumbJsonLd(items))} />
      <nav aria-label="Breadcrumb"><ol className="breadcrumbs">{items.map((it, i) => <li key={it.path}>{i < items.length - 1 ? <Link href={it.path}>{it.name}</Link> : <span aria-current="page">{it.name}</span>}</li>)}</ol></nav>
    </>
  );
}

export function PageHero({ eyebrow, title, lede, media, crumbs, children, short = false }: { eyebrow: string; title: string; lede?: string; media?: string; crumbs: { name: string; path: string }[]; children?: React.ReactNode; short?: boolean }) {
  const route = crumbs.at(-1)?.path ?? '';
  const scene = media ?? (route.endsWith('/contact') ? 'CTA-01' : route.includes('schema') ? 'SCHEMA-01' : route.includes('/tools/') ? 'SEO-01' : route.includes('/insights/') ? 'GEO-01' : 'ECO-01');
  return (
    <section className={`page-hero${short || !media ? ' page-hero--short' : ''}`} aria-labelledby="page-title">
      <div className="scene-bg" aria-hidden="true">
        <Media id={scene} alt="" priority sizes="(max-width:780px) 100vw, 58vw" />
      </div>
      <div className="container">
        <Crumbs items={crumbs} />
        <p className="eyebrow eyebrow--red" style={{ marginTop: 18 }}>{eyebrow}</p>
        <h1 className="display" id="page-title">{title}</h1>
        {lede && <p className="lede ruled">{lede}</p>}
        {children}
      </div>
    </section>
  );
}

export function CtaBand({ title = 'See where your business stands today.', body = 'Run the free visibility audit for an immediate, factual check of your homepage, or talk to a strategist about your market.', locale = 'en' }: { title?: string; body?: string; locale?: Locale }) {
  const p = locale === 'fr' ? '/fr' : '';
  return (
    <section className="section section--tight" aria-label="Next step" style={{ isolation: 'isolate' }}>
      <div className="scene-bg" aria-hidden="true" style={{ opacity: 0.85 }}><Media id="CTA-01" mobileId="CTA-01-P" alt="" sizes="100vw" /></div>
      <div className="container">
        <div style={{ maxWidth: 640 }}>
          <h2 className="h2" style={{ marginBottom: 18 }}>{title}</h2>
          <p className="lede">{body}</p>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginTop: 26 }}>
            <Link href={`${p}/visibility-audit`} className="btn btn-primary">{locale === 'fr' ? 'Demander un audit de visibilité' : 'Request a Visibility Audit'} <Arrow /></Link>
            {locale === 'fr'
              ? <Link href={`${p}/contact`} className="btn btn-outline">Parler à un stratège</Link>
              : <Link href="/book" className="btn btn-outline">Book a strategy call</Link>}
          </div>
        </div>
      </div>
    </section>
  );
}
