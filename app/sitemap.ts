import type { MetadataRoute } from 'next';
import { allRoutes } from '@/lib/routes';
import { frenchRoutes } from '@/lib/i18n';
import { site } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const out: MetadataRoute.Sitemap = [];
  for (const r of allRoutes()) {
    const en = `${site.url}${r.path}`;
    const fr = frenchRoutes.has(r.path) ? `${site.url}/fr${r.path === '/' ? '' : r.path}` : null;
    const alternates = fr ? { languages: { 'en-CA': en, 'fr-CA': fr } } : undefined;
    out.push({ url: en, changeFrequency: 'monthly', priority: r.path === '/' ? 1 : r.path.split('/').length === 2 ? 0.8 : 0.6, alternates });
    if (fr) out.push({ url: fr, changeFrequency: 'monthly', priority: r.path === '/' ? 0.9 : 0.6, alternates });
  }
  return out;
}
