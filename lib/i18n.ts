export const locales = ['en', 'fr'] as const;
export type Locale = (typeof locales)[number];
export const isLocale = (v: string): v is Locale => (locales as readonly string[]).includes(v);

// Only routes with a complete, reviewed French translation are published under /fr.
// Anything not listed here returns 404 in French and carries no fr hreflang.
export const frenchRoutes = new Set<string>(['/', '/services', '/visibility-audit', '/contact']);

export const htmlLang: Record<Locale, string> = { en: 'en-CA', fr: 'fr-CA' };

export function localizedPath(locale: Locale, path: string) {
  const p = path === '/' ? '' : path;
  return locale === 'fr' ? `/fr${p}` || '/fr' : path || '/';
}

export function hasFrench(path: string) {
  return frenchRoutes.has(path);
}

/** Public path for a pathname that may carry the internal /en rewrite prefix. */
export function publicPath(p: string | null | undefined) {
  const s = p || '/';
  if (s === '/en') return '/';
  return s.startsWith('/en/') ? s.slice(3) : s;
}

