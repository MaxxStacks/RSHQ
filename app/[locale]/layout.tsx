import type { Metadata, Viewport } from 'next';
import { notFound } from 'next/navigation';
import '../globals.css';
import { GlobalUIProvider } from '@/components/ui/GlobalUI';
import { Header } from '@/components/layout/Header';
import { MegaMenu } from '@/components/layout/MegaMenu';
import { SearchPalette } from '@/components/layout/SearchPalette';
import { Assistant } from '@/components/layout/Assistant';
import { BackToTop } from '@/components/layout/BackToTop';
import { ContextCTA } from '@/components/layout/ContextCTA';
import { Footer } from '@/components/layout/Footer';
import { Media } from '@/components/ui/Media';
import { htmlLang, isLocale, locales } from '@/lib/i18n';
import { ui } from '@/content/ui';
import { site } from '@/lib/site';
import { graph, orgJsonLd } from '@/lib/seo';

export function generateStaticParams() { return locales.map((locale) => ({ locale })); }

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: 'Rank Sniper HQ — Search Intelligence & AI Visibility', template: '%s | Rank Sniper HQ' },
  applicationName: 'Rank Sniper HQ',
  icons: { icon: '/brand/mark.svg' },
  robots: site.indexable ? undefined : { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: '#080808', colorScheme: 'dark', width: 'device-width', initialScale: 1 };

export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = ui[locale];
  const ld = graph(orgJsonLd(), { '@type': 'WebSite', '@id': `${site.url}/#website`, url: site.url, name: site.name, inLanguage: ['en-CA', 'fr-CA'], publisher: { '@id': `${site.url}/#organization` } });
  return (
    <html lang={htmlLang[locale]} data-scroll-behavior="smooth">
      <head>
        <link rel="preload" href="/fonts/inter-tight-latin-800-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <link rel="preload" href="/fonts/inter-latin-400-normal.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      </head>
      <body>
        <a className="skip-link" href="#main">{t.skip}</a>
        <GlobalUIProvider>
          <Header locale={locale} />
          <MegaMenu menuImage={<Media id="MENU-01" alt="" sizes="420px" />} />
          <SearchPalette />
          <main id="main" tabIndex={-1}>{children}</main>
          <Footer locale={locale} />
          <ContextCTA />
          <BackToTop />
          <Assistant />
        </GlobalUIProvider>
      </body>
    </html>
  );
}

