export const locales = ['en', 'fr'] as const;
export type Locale = (typeof locales)[number];
export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);

// Every public route is published in English and in French (under /fr).

export const htmlLang: Record<Locale, string> = { en: 'en-CA', fr: 'fr-CA' };

export function localizedPath(locale: Locale, path: string) {
  const p = path === '/' ? '' : path;
  return locale === 'fr' ? `/fr${p}` || '/fr' : path || '/';
}

export function hasFrench(_path: string) {
  return true;
}

/** Public path for a pathname that may carry the internal /en rewrite prefix. */
export function publicPath(p: string | null | undefined) {
  const s = p || '/';
  if (s === '/en') return '/';
  return s.startsWith('/en/') ? s.slice(3) : s;
}

