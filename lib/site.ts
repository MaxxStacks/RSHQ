// Central site configuration. Contact/social/status values are ONLY shown when
// supplied through environment variables after owner verification.
export const site = {
  name: 'Rank Sniper HQ',
  legalName: 'Rank Sniper HQ',
  descriptor: 'Search Intelligence Group',
  tagline: 'Be found. Be cited. Be recommended.',
  url: (process.env.SITE_URL || 'http://localhost:3100').replace(/\/$/, ''),
  indexable: process.env.SITE_INDEXABLE === 'true',
  contact: {
    email: process.env.PUBLIC_CONTACT_EMAIL || '',
    phone: process.env.PUBLIC_CONTACT_PHONE || '',
  },
  clientPortalUrl: process.env.PUBLIC_CLIENT_PORTAL_URL || '',
  statusUrl: process.env.PUBLIC_STATUS_URL || '',
  social: (process.env.PUBLIC_SOCIAL_URLS || '')
    .split(',')
    .map((s) => s.trim())
    .filter((s) => /^https:\/\//.test(s)),
  showPlanPrices: process.env.PUBLIC_SHOW_PLAN_PRICES === 'true',
  areaServed: ['Canada', 'Québec', 'United States'],
};

export function socialLabel(url: string) {
  const h = new URL(url).hostname.replace(/^www\./, '');
  if (h.includes('linkedin')) return 'LinkedIn';
  if (h.includes('youtube')) return 'YouTube';
  if (h === 'x.com' || h.includes('twitter')) return 'X';
  if (h.includes('facebook')) return 'Facebook';
  if (h.includes('instagram')) return 'Instagram';
  return h;
}
