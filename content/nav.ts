// Global navigation taxonomy. Every href resolves to a real route.
export interface NavLink { label: string; href: string; note?: string }
export interface NavGroup { title: string; links: NavLink[] }

export const serviceGroups: NavGroup[] = [
  {
    title: 'Search & AI Optimization',
    links: [
      { label: 'Search Engine Optimization (SEO)', href: '/services/seo', note: 'Rankings that turn into enquiries' },
      { label: 'Generative Engine Optimization (GEO)', href: '/services/geo', note: 'Presence inside AI-generated answers' },
      { label: 'Answer Engine Optimization (AEO)', href: '/services/aeo', note: 'Direct answers and featured snippets' },
      { label: 'AI Optimization (AIO)', href: '/services/aio', note: 'Cross-platform AI visibility' },
      { label: 'Local SEO', href: '/services/local-seo', note: 'Maps, local packs, proximity searches' },
      { label: 'Technical SEO', href: '/services/technical-seo', note: 'Crawlability, speed, indexation' },
      { label: 'Content Optimization', href: '/services/content-optimization', note: 'Pages that answer real demand' },
      { label: 'International & Multilingual SEO', href: '/services/international-seo', note: 'EN/FR and multi-market search' },
    ],
  },
  {
    title: 'Authority & Visibility',
    links: [
      { label: 'Schema & Structured Data', href: '/services/schema', note: 'Machine-readable business facts' },
      { label: 'Citation Management', href: '/services/citation-management', note: 'Consistent listings everywhere' },
      { label: 'Entity Optimization', href: '/services/entity-optimization', note: 'A clear, connected brand entity' },
      { label: 'Digital Authority Building', href: '/services/digital-authority', note: 'Earned references and expertise' },
      { label: 'Online Reputation Management', href: '/services/reputation-management', note: 'Reviews and brand perception' },
    ],
  },
  {
    title: 'Intelligence',
    links: [
      { label: 'Competitive Intelligence', href: '/services/competitive-intelligence', note: 'Where you stand, and why' },
      { label: 'AI Visibility Monitoring', href: '/services/ai-visibility-monitoring', note: 'Tracking mentions across AI platforms' },
      { label: 'Visibility Plans', href: '/plans', note: 'Monitor, Foundation, Growth, Authority' },
    ],
  },
];

export const industryLinks: NavLink[] = [
  { label: 'RV Dealerships', href: '/industries/rv-dealerships' },
  { label: 'Automotive Dealerships', href: '/industries/automotive' },
  { label: 'Home Services', href: '/industries/home-services' },
  { label: 'Healthcare & Clinics', href: '/industries/healthcare' },
  { label: 'Legal & Professional Services', href: '/industries/legal' },
  { label: 'Manufacturing & Industrial', href: '/industries/manufacturing' },
];

export const solutionLinks: NavLink[] = [
  { label: 'Local market visibility', href: '/solutions#local', note: 'Single-location businesses' },
  { label: 'Multi-location brands', href: '/solutions#multi-location', note: 'Consistency at scale' },
  { label: 'Bilingual EN/FR visibility', href: '/solutions#bilingual', note: 'Québec and Canadian markets' },
  { label: 'AI recommendation readiness', href: '/solutions#ai-readiness', note: 'Be understood by AI systems' },
  { label: 'Competitive recovery', href: '/solutions#competitive', note: 'When competitors pull ahead' },
  { label: 'Managed visibility programs', href: '/solutions#managed', note: 'Ongoing, accountable execution' },
];

export const resourceLinks: NavLink[] = [
  { label: 'Insights & Guides', href: '/insights' },
  { label: 'Free Visibility Audit', href: '/visibility-audit' },
  { label: 'Tools', href: '/tools' },
  { label: 'JSON-LD Syntax Checker', href: '/tools/schema-checker' },
  { label: 'Title & Description Checker', href: '/tools/snippet-checker' },
];

export const companyLinks: NavLink[] = [
  { label: 'About Rank Sniper HQ', href: '/about' },
  { label: 'Our Methodology', href: '/about#methodology' },
  { label: 'Plans & Services', href: '/plans' },
  { label: 'Contact', href: '/contact' },
  { label: 'Client Access', href: '/client-access' },
];

export const legalLinks: NavLink[] = [
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
  { label: 'Accessibility', href: '/accessibility' },
  { label: 'Sitemap', href: '/sitemap' },
];

export const primaryNav = [
  { label: 'Services', key: 'services' as const },
  { label: 'Solutions', key: 'solutions' as const },
  { label: 'Industries', key: 'industries' as const },
  { label: 'Resources', key: 'resources' as const },
  { label: 'About', href: '/about' },
];

export const stripServices = [
  { code: 'SEO', sub: 'Search Visibility', href: '/services/seo', icon: 'IcoSEO' },
  { code: 'GEO', sub: 'Generative Engine Visibility', href: '/services/geo', icon: 'IcoGEO' },
  { code: 'AEO', sub: 'Answer Discovery', href: '/services/aeo', icon: 'IcoAEO' },
  { code: 'AIO', sub: 'AI Platform Visibility', href: '/services/aio', icon: 'IcoAIO' },
  { code: 'SCHEMA', sub: 'Structured Data', href: '/services/schema', icon: 'IcoSchema' },
  { code: 'CITATIONS', sub: 'Digital Authority', href: '/services/citation-management', icon: 'IcoCitation' },
] as const;

