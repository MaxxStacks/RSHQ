import type { MetadataRoute } from 'next';
import { site } from '@/lib/site';

// Previews and staging are never indexable: only SITE_INDEXABLE=true opens crawling.
export default function robots(): MetadataRoute.Robots {
  if (!site.indexable) return { rules: [{ userAgent: '*', disallow: '/' }] };
  return { rules: [{ userAgent: '*', allow: '/', disallow: ['/api/'] }], sitemap: `${site.url}/sitemap.xml`, host: site.url };
}
