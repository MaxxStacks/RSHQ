// Managed visibility plans: bundles of the service tiers in content/pricing.ts.
// Public "from" prices in CAD, before tax; final scope and price are confirmed in a
// written proposal. Prices are shown unless PUBLIC_SHOW_PLAN_PRICES=false.
// No checkout or recurring billing is enabled.
export interface Plan {
  id: string;
  name: string;
  for: string;
  monthly: number;
  setup: number; // one-time setup fee, 0 = none
  /** Monthly value of the same scope bought service by service (see `builtFrom`). */
  aLaCarte: number;
  builtFrom: { label: string; value: number }[];
  highlight?: boolean;
  includes: string[]; // six lines per plan so cards stay level
  /** "Learn more" explanation for each line of `includes`, same order, plus the service page it belongs to. */
  details: { d: string; href: string }[];
  notIncluded: string[];
  cadence: string;
}

export const plans: Plan[] = [
  {
    id: 'monitor', name: 'Visibility Monitor', monthly: 249, setup: 0,
    builtFrom: [{ label: 'AI Visibility Monitoring · Starter', value: 149 }, { label: 'Citation Management · Essentials', value: 99 }, { label: 'Rank tracking (50 keywords)', value: 79 }],
    aLaCarte: 327,
    for: 'Businesses that want a clear, recurring view of where they appear before committing to execution work.',
    includes: ['Tracked search positions for an agreed keyword set', 'Recurring AI-answer sampling for agreed prompts across selected platforms', 'Accuracy review of how AI describes you', 'Google Business Profile and core listing checks', 'Monthly plain-language visibility report', 'Quarterly recommendations call'],
    details: [
      { d: 'Weekly positions for 50 agreed searches, by market.', href: '/services/seo' },
      { d: '25 prompts sampled monthly across ChatGPT, Gemini and Perplexity, with mentions and cited sources logged.', href: '/services/ai-visibility-monitoring' },
      { d: 'AI descriptions of your business checked for wrong or outdated facts.', href: '/services/ai-visibility-monitoring' },
      { d: 'Your profile and 40 core listings monitored for unwanted changes.', href: '/services/citation-management' },
      { d: 'What changed and why, with every figure labelled by source and date.', href: '/plans' },
      { d: 'A 30-minute call each quarter with recommendations for what to do next.', href: '/book' },
    ],
    notIncluded: ['Implementation work on your website', 'Content production', 'Listing corrections'],
    cadence: 'Monthly reporting',
  },
  {
    id: 'foundation', name: 'Visibility Foundation', monthly: 890, setup: 1750,
    builtFrom: [{ label: 'Local SEO · Essentials', value: 550 }, { label: 'Citation Management · Essentials', value: 99 }, { label: 'Schema care', value: 150 }, { label: 'AI Visibility Monitoring · Starter', value: 149 }, { label: 'Rank tracking (50 keywords)', value: 79 }, { label: '2 priority page optimizations', value: 500 }],
    aLaCarte: 1527,
    for: 'Single-location businesses that need the technical, local and structured-data fundamentals done properly.',
    includes: ['Everything in Monitor', 'Technical SEO audit and prioritized fix plan', 'Organization / LocalBusiness and service schema implementation', 'Core citation clean-up and consistency programme', 'Google Business Profile optimization', 'On-page optimization of priority pages'],
    details: [
      { d: 'Search positions, AI-answer sampling, listing checks, monthly report and quarterly call.', href: '/plans#monitor' },
      { d: 'A Starter technical audit (up to 100 URLs) with every issue ranked by impact and effort.', href: '/services/technical-seo' },
      { d: 'Organization, WebSite, LocalBusiness and service markup, validated and monitored monthly.', href: '/services/schema' },
      { d: 'Your 40 core listings corrected or claimed, then monitored so errors do not return.', href: '/services/citation-management' },
      { d: 'Categories, services, posts, Q&A and photos managed, with monthly geo-grid tracking.', href: '/services/local-seo' },
      { d: '2 priority pages improved each month for search intent, structure and internal links.', href: '/services/content-optimization' },
    ],
    notIncluded: ['Ongoing content programme', 'Digital PR and earned-mention outreach'],
    cadence: 'Monthly execution and reporting',
  },
  {
    id: 'growth', name: 'Visibility Growth', monthly: 1990, setup: 2500, highlight: true,
    builtFrom: [{ label: 'Everything in Foundation', value: 1527 }, { label: 'GEO and AEO content (2 pieces per month)', value: 1025 }, { label: 'Entity Optimization · Essentials', value: 600 }, { label: 'AI monitoring upgrade to Standard', value: 150 }],
    aLaCarte: 3302,
    for: 'Competitive markets where search, answer engines and AI platforms all influence the buying decision.',
    includes: ['Everything in Foundation', 'SEO, GEO and AEO content programme built from question research', '2 citation-ready pieces per month', 'Entity optimization across your site and key profiles', 'AI visibility monitoring with competitor comparison', 'Monthly strategy session'],
    details: [
      { d: 'Technical, schema, citations, Business Profile and on-page work, plus monitoring.', href: '/plans#foundation' },
      { d: 'Content planned from the real questions your buyers ask in search and AI tools.', href: '/services/aeo' },
      { d: 'Specific, well-sourced content that AI systems can quote and attribute.', href: '/services/geo' },
      { d: 'Your organization described consistently, with sameAs connections and author pages.', href: '/services/entity-optimization' },
      { d: '75 prompts across 5 AI platforms, compared with 3 competitors, with accuracy alerts.', href: '/services/ai-visibility-monitoring' },
      { d: 'A monthly working session with your strategist to review results and priorities.', href: '/book' },
    ],
    notIncluded: ['Bilingual EN/FR optimization (available as an add-on)', 'Multi-location rollouts beyond the agreed scope'],
    cadence: 'Monthly execution, reporting and strategy',
  },
  {
    id: 'authority', name: 'Visibility Authority', monthly: 3890, setup: 3500,
    builtFrom: [{ label: 'Everything in Growth', value: 3302 }, { label: 'Digital Authority · Essentials', value: 1800 }, { label: 'Reputation Management · Essentials', value: 450 }, { label: 'Competitive Intelligence · Standard, quarterly', value: 600 }, { label: 'Dedicated strategist', value: 500 }],
    aLaCarte: 6652,
    for: 'Multi-location brands and category leaders building durable authority and competitive intelligence.',
    includes: ['Everything in Growth', 'Digital authority programme: original resources and earned references', 'Reputation and review-response programme', 'Competitive intelligence reporting', 'Multi-location citation and schema governance', 'Dedicated strategist'],
    details: [
      { d: 'The full Growth programme across search, answers, entities and AI monitoring.', href: '/plans#growth' },
      { d: 'A linkable asset each quarter, digital PR outreach and expert profiles. Never sold per link.', href: '/services/digital-authority' },
      { d: 'Review monitoring and up to 20 professional responses per month, with trend tracking.', href: '/services/reputation-management' },
      { d: 'A Standard competitive report every quarter: 5 competitors, search, maps and AI answers.', href: '/services/competitive-intelligence' },
      { d: 'One source of truth for every branch, so listings and markup stay consistent.', href: '/solutions#multi-location' },
      { d: 'One named strategist who knows your business and owns your roadmap.', href: '/book' },
    ],
    notIncluded: ['Paid advertising management'],
    cadence: 'Monthly execution with dedicated strategist',
  },
];

export const planById = (id: string) => plans.find((p) => p.id === id);
export const planSaving = (p: Plan) => Math.round((1 - p.monthly / p.aLaCarte) * 100);

/** Add-ons that attach to any plan. */
export const planAddons = [
  { name: 'Bilingual EN/FR optimization', price: 350, unit: 'month' as const, desc: 'French pages, prompts and listings maintained alongside English' },
  { name: 'Additional location', price: 350, unit: 'month' as const, desc: 'Local SEO, citations and schema for another branch' },
  { name: 'Additional article', price: 350, unit: 'one-time' as const, desc: 'Researched, edited and published to your site' },
  { name: 'Analytics & call tracking setup', price: 450, unit: 'one-time' as const, desc: 'GA4, Search Console and call tracking configured' },
];

export const commercialTerms = [
  'Prices are in Canadian dollars, before applicable taxes.',
  'Monthly plans have a 3-month minimum, then continue month-to-month with 30 days’ notice.',
  '50% of any setup fee is payable when the proposal is signed. Setup is reduced by 50% with a 12-month commitment.',
  'Additional locations and French-language work are priced as add-ons. Ten or more locations are quoted individually.',
  'Custom quotes apply to sites over 2,000 URLs, migrations, three or more languages, large catalogues and regulated content that needs professional review.',
  'No plan includes guaranteed rankings, AI mentions, citations, rich results or traffic. No paid links, no fake reviews. You own all content and accounts.',
];
