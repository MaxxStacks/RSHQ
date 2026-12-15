import { NextResponse, type NextRequest } from 'next/server';

// English is served without a prefix; French lives under /fr. Internally every page
// is rendered from app/[locale], so unprefixed paths are rewritten to /en/*.
export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  if (pathname === '/fr' || pathname.startsWith('/fr/')) return NextResponse.next();
  const url = req.nextUrl.clone();
  url.pathname = `/en${pathname === '/' ? '' : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ['/((?!api|_next|media|brand|scene|fonts|favicon|icon|apple-icon|robots.txt|sitemap.xml|manifest.webmanifest|.*\\..*).*)'],
};
