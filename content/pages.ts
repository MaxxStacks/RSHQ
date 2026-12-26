// Static page registry used by the search index, sitemap and assistant knowledge.
export interface PageEntry { path: string; title: string; description: string; category: 'Company' | 'Start here' | 'Tools' | 'Legal' | 'Overview'; keywords: string; featured?: boolean }

export const pages: PageEntry[] = [
  { path: '/', title: 'Home — Be found. Be cited. Be recommended.', description: 'Search intelligence and AI visibility for businesses in Canada and beyond.', category: 'Overview', keywords: 'home rank sniper hq search intelligence ai visibility' },
  { path: '/services', title: 'All services', description: 'SEO, GEO, AEO, AIO, schema, citations, local SEO and more, planned as one programme.', category: 'Overview', keywords: 'services seo geo aeo aio schema citations', featured: true },
  { path: '/visibility-audit', title: 'Free Visibility Audit', description: 'Automated checks of your homepage, robots.txt and sitemap, with an optional strategist review.', category: 'Start here', keywords: 'free audit visibility check website analysis seo audit', featured: true },
  { path: '/plans', title: 'Plans & Services', description: 'Monitor, Foundation, Growth and Authority visibility programmes and what each includes.', category: 'Start here', keywords: 'plans pricing packages monthly managed seo', featured: true },
  { path: '/book', title: 'Book a strategy call', description: 'Book a free 30-minute strategy call. A written proposal with line-by-line pricing follows within two business days.', category: 'Start here', keywords: 'book call consultation meeting schedule strategy appointment quote proposal pricing', featured: true },
  { path: '/contact', title: 'Contact', description: 'Speak with a strategist about search and AI visibility for your business.', category: 'Start here', keywords: 'contact consultation strategist enquiry talk' },
  { path: '/industries', title: 'Industries', description: 'Visibility programmes for RV and automotive dealers, home services, healthcare, legal and manufacturing.', category: 'Overview', keywords: 'industries verticals sectors', featured: true },
  { path: '/solutions', title: 'Solutions by need', description: 'Local, multi-location, bilingual, AI readiness, competitive recovery and managed programmes.', category: 'Overview', keywords: 'solutions local multi-location bilingual managed competitive' },
  { path: '/insights', title: 'Insights & Guides', description: 'Practical editorial guides on search, AI visibility, structured data and bilingual search.', category: 'Overview', keywords: 'insights blog guides articles resources learn' },
  { path: '/tools', title: 'Tools', description: 'Free utilities: visibility audit, JSON-LD syntax checker and title/description checker.', category: 'Tools', keywords: 'tools free utilities checker validator' },
  { path: '/tools/schema-checker', title: 'JSON-LD Syntax Checker', description: 'Paste JSON-LD to check syntax, @context and @type in your browser.', category: 'Tools', keywords: 'schema validator json-ld checker structured data test' },
  { path: '/tools/snippet-checker', title: 'Title & Description Checker', description: 'Check title and meta description length and preview a search snippet.', category: 'Tools', keywords: 'title tag meta description length serp preview snippet' },
  { path: '/about', title: 'About Rank Sniper HQ', description: 'Who we are, how we work and the principles behind every engagement.', category: 'Company', keywords: 'about company team methodology principles approach' },
  { path: '/client-access', title: 'Client access', description: 'Sign in to review reports, approvals and messages from your strategist.', category: 'Company', keywords: 'client portal login access reports' },
  { path: '/privacy', title: 'Privacy notice', description: 'How Rank Sniper HQ collects, uses and protects personal information.', category: 'Legal', keywords: 'privacy policy personal information pipeda law 25 data' },
  { path: '/terms', title: 'Terms of use', description: 'Terms governing the use of this website and its free tools.', category: 'Legal', keywords: 'terms conditions use' },
  { path: '/accessibility', title: 'Accessibility statement', description: 'Our accessibility commitment, conformance target and how to report a barrier.', category: 'Legal', keywords: 'accessibility wcag statement' },
  { path: '/cookies', title: 'Cookie preferences', description: 'What this site stores in your browser and your choices.', category: 'Legal', keywords: 'cookies preferences consent tracking' },
  { path: '/sitemap', title: 'HTML sitemap', description: 'Every page on this website, organized by section.', category: 'Overview', keywords: 'sitemap all pages index' },
];
