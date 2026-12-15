import type { Metadata } from 'next';
import { site } from './site';
import { hasFrench, type Locale } from './i18n';

export function pageMeta({ title, description, path, locale = 'en', image = '/media/hero-01-d/hero-01-d-1920.webp', type = 'website' }: {
  title: string; description: string; path: string; locale?: Locale; image?: string; type?: 'website' | 'article';
}): Metadata {
  const canonicalPath = locale === 'fr' ? `/fr${path === '/' ? '' : path}` : path;
  const languages: Record<string, string> = {};
  if (hasFrench(path)) {
    languages['en-CA'] = `${site.url}${path}`;
    languages['fr-CA'] = `${site.url}/fr${path === '/' ? '' : path}`;
    languages['x-default'] = `${site.url}${path}`;
  }
  return {
    title,
    description,
    metadataBase: new URL(site.url),
    alternates: { canonical: `${site.url}${canonicalPath}`, languages: Object.keys(languages).length ? languages : undefined },
    robots: site.indexable ? { index: true, follow: true } : { index: false, follow: false },
    openGraph: {
      type, title, description, url: `${site.url}${canonicalPath}`, siteName: site.name,
      locale: locale === 'fr' ? 'fr_CA' : 'en_CA',
      images: [{ url: image, width: 1920, height: 1080, alt: 'Rank Sniper HQ — obsidian atrium with a segmented crimson-lit globe above a business platform' }],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image] },
  };
}

export function orgJsonLd() {
  const org: Record<string, unknown> = {
    '@type': 'Organization',
    '@id': `${site.url}/#organization`,
    name: site.name,
    alternateName: `${site.name} — ${site.descriptor}`,
    url: site.url,
    logo: `${site.url}/brand/rank-sniper-hq-logo.svg`,
    slogan: site.tagline,
    areaServed: site.areaServed.map((name) => ({ '@type': 'Place', name })),
    knowsLanguage: ['en-CA', 'fr-CA'],
  };
  if (site.contact.email) org.email = site.contact.email;
  if (site.contact.phone) org.telephone = site.contact.phone;
  if (site.social.length) org.sameAs = site.social;
  return org;
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, i) => ({ '@type': 'ListItem', position: i + 1, name: it.name, item: `${site.url}${it.path}` })),
  };
}

export function graph(...nodes: Record<string, unknown>[]) {
  return { '@context': 'https://schema.org', '@graph': nodes };
}
