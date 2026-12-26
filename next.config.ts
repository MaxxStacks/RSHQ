import type { NextConfig } from 'next';

const indexable = process.env.SITE_INDEXABLE === 'true';
// Only the configured scheduler (PUBLIC_BOOKING_URL, e.g. Cal.com) may be framed, on /book.
const bookingOrigin = (() => { try { const u = new URL(process.env.PUBLIC_BOOKING_URL || ''); return u.protocol === 'https:' ? u.origin : ''; } catch { return ''; } })();

const security = [
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), interest-cohort=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
  {
    key: 'Content-Security-Policy',
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline'" + (process.env.NODE_ENV === 'development' ? " 'unsafe-eval'" : ''),
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: blob:",
      "font-src 'self'",
      "connect-src 'self'",
      "media-src 'self'",
      bookingOrigin ? `frame-src ${bookingOrigin}` : "frame-src 'none'",
      "frame-ancestors 'none'",
      "base-uri 'self'",
      "form-action 'self'",
    ].join('; '),
  },
];

const config: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  async headers() {
    return [
      { source: '/:path*', headers: [...security, ...(indexable ? [] : [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }])] },
      { source: '/media/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
      { source: '/brand/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800' }] },
      { source: '/scene/:path*', headers: [{ key: 'Cache-Control', value: 'public, max-age=604800' }] },
    ];
  },
  async redirects() {
    return [
      { source: '/en', destination: '/', permanent: true },
      { source: '/en/:path*', destination: '/:path*', permanent: true },
      { source: '/audit', destination: '/visibility-audit', permanent: true },
      { source: '/services/citations', destination: '/services/citation-management', permanent: true },
      { source: '/services/schema-structured-data', destination: '/services/schema', permanent: true },
    ];
  },
};
export default config;
