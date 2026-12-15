import { services } from '@/content/services';
import { industries } from '@/content/industries';
import { insights } from '@/content/insights';
import { pages } from '@/content/pages';

/** Every indexable English route. French equivalents exist only for frenchRoutes. */
export function allRoutes() {
  return [
    ...pages.map((p) => ({ path: p.path, title: p.title, group: p.category as string })),
    ...services.map((s) => ({ path: `/services/${s.slug}`, title: s.name, group: 'Services' })),
    ...industries.map((i) => ({ path: `/industries/${i.slug}`, title: i.name, group: 'Industries' })),
    ...insights.map((a) => ({ path: `/insights/${a.slug}`, title: a.title, group: 'Insights' })),
  ];
}
