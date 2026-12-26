import { buildSearchIndex } from '@/lib/search-index';
export const dynamic = 'force-static';
export function GET() {
  return new Response(JSON.stringify(buildSearchIndex('fr')), { headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'public, max-age=3600' } });
}
