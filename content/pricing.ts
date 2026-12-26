// Public "from" pricing for every service: tiers and add-ons.
// CAD, before tax. Final scope and price are confirmed in a written proposal.
// Nothing here promises rankings, placements, AI mentions, citations or traffic.

export type Unit = 'one-time' | 'month' | 'hour';

export interface Tier {
  id: string;
  name: string;
  kind: string; // cadence / timeline line under the name
  price: number;
  unit: Unit;
  from?: boolean; // shows "from" (default true)
  items: string[];
  meta: string; // term or delivery note
  featured?: boolean;
}

export interface Addon {
  id: string;
  name: string;
  desc: string;
  price: number;
  unit: Unit;
  each?: string; // e.g. "per page", "per listing"
  from?: boolean;
}

/**
 * setup-monthly: a one-time setup tier plus a choice of two monthly tiers.
 * project: a choice of three one-off projects plus an optional monthly care line.
 * monthly: a choice of three monthly tiers, no setup.
 */
export type Model = 'setup-monthly' | 'project' | 'monthly';

export interface ServicePricing {
  slug: string;
  model: Model;
  perLocation?: boolean;
  intro: string;
  tiers: [Tier, Tier, Tier];
  care?: { name: string; desc: string; price: number };
  addons: Addon[];
  plans: string[]; // plan ids that bundle this service
}

const TERM = '3-month minimum, then month-to-month';

export const pricing: ServicePricing[] = [
  {
    slug: 'seo', model: 'setup-monthly', plans: ['foundation', 'growth', 'authority'],
    intro: 'Start with an audit and a 90-day roadmap, then choose a monthly level of execution.',
    tiers: [
      { id: 'setup', name: 'SEO Audit & Roadmap', kind: 'One-time setup · 2–3 weeks', price: 1500, unit: 'one-time', items: ['Site-wide SEO audit', 'Search opportunity research', 'Competitive search review', 'Prioritized 90-day roadmap'], meta: 'Delivered once · report and walkthrough call' },
      { id: 'essentials', name: 'Essentials', kind: 'Monthly programme', price: 1200, unit: 'month', featured: true, items: ['4 page optimizations per month', '2 articles per month', 'Rank tracking for 50 keywords', 'Plain-language monthly report'], meta: TERM },
      { id: 'pro', name: 'Pro', kind: 'Monthly programme', price: 2400, unit: 'month', items: ['8 page optimizations per month', '4 articles per month', 'Rank tracking for 150 keywords', 'Quarterly competitive review', 'Monthly strategy call'], meta: TERM },
    ],
    addons: [
      { id: 'article', name: 'Additional article', desc: 'Researched, edited and published to your site', price: 350, unit: 'one-time', each: 'per article' },
      { id: 'pillar', name: 'Pillar guide (2,000+ words)', desc: 'A definitive guide for a core topic', price: 750, unit: 'one-time' },
      { id: 'landing', name: 'New landing or service page', desc: 'Brief, copy and on-page optimization', price: 650, unit: 'one-time' },
      { id: 'location', name: 'Additional location', desc: 'Extend the programme to another market', price: 250, unit: 'month' },
      { id: 'fr', name: 'French localization', desc: 'Québec French version written for French-speaking customers', price: 180, unit: 'one-time', each: 'per page' },
      { id: 'tracking', name: 'Analytics & call tracking setup', desc: 'GA4, Search Console and call tracking configured', price: 450, unit: 'one-time' },
      { id: 'keywords', name: 'Rank tracking +100 keywords', desc: 'Track more of the searches that matter', price: 79, unit: 'month' },
    ],
  },
  {
    slug: 'local-seo', model: 'setup-monthly', perLocation: true, plans: ['foundation', 'growth', 'authority'],
    intro: 'Start with a one-time Local Foundation setup, then choose a monthly level. Prices are per location.',
    tiers: [
      { id: 'setup', name: 'Local Foundation', kind: 'One-time setup · about 2 weeks', price: 750, unit: 'one-time', items: ['Google Business Profile optimization and category review', 'Geo-grid visibility baseline across your service area', 'Local competitor review', 'Review-request process designed within platform rules'], meta: 'Delivered once · findings report and action list' },
      { id: 'essentials', name: 'Essentials', kind: 'Monthly · per location', price: 550, unit: 'month', featured: true, items: ['4 Google Business Profile posts per month', 'Q&A and photo plan', 'Monthly geo-grid tracking (5 keywords)', 'Plain-language monthly report'], meta: TERM },
      { id: 'pro', name: 'Pro', kind: 'Monthly · per location', price: 950, unit: 'month', items: ['Everything in Essentials', '2 local or service-area pages per quarter', '2 local articles per month', 'Competitor geo-grid comparison', 'Review-response drafting'], meta: TERM },
    ],
    addons: [
      { id: 'location', name: 'Additional location', desc: 'Same monthly level for another address or branch', price: 350, unit: 'month' },
      { id: 'page', name: 'Location or service-area page', desc: 'Unique local content, not a template swap', price: 450, unit: 'one-time', each: 'per page' },
      { id: 'grid', name: 'Geo-grid +5 keywords', desc: 'Track more of the local searches that matter', price: 75, unit: 'month' },
      { id: 'reviews', name: 'Review-response handling', desc: 'Professional replies to every new review', price: 150, unit: 'month' },
      { id: 'fr', name: 'Bilingual profile (EN/FR)', desc: 'French descriptions, posts and services', price: 200, unit: 'one-time' },
      { id: 'recovery', name: 'Profile suspension or recovery support', desc: 'Documentation and reinstatement requests', price: 600, unit: 'one-time' },
    ],
  },
  {
    slug: 'technical-seo', model: 'project', plans: ['foundation', 'growth', 'authority'],
    intro: 'Choose an audit sized to your site. Implementation by your developers, or by us at an hourly rate.',
    tiers: [
      { id: 'starter', name: 'Starter Audit', kind: 'Up to 100 URLs · about 2 weeks', price: 1200, unit: 'one-time', items: ['Crawl and indexation review', 'Core Web Vitals review', 'Prioritized fix list'], meta: 'Delivered once · report and walkthrough call' },
      { id: 'standard', name: 'Standard Audit', kind: 'Up to 2,000 URLs · 3–4 weeks', price: 2800, unit: 'one-time', featured: true, items: ['Everything in Starter', 'JavaScript rendering analysis', 'Server log sample review', 'Developer-ready tickets'], meta: 'Delivered once · report, tickets and walkthrough' },
      { id: 'comprehensive', name: 'Comprehensive / Migration', kind: 'Large sites, redesigns and migrations', price: 5500, unit: 'one-time', items: ['Everything in Standard', 'Migration redirect map', 'Pre- and post-launch monitoring', 'Indexation recovery plan'], meta: 'Scoped in your proposal' },
    ],
    care: { name: 'Technical monitoring', desc: 'Monthly crawl, indexation and Core Web Vitals checks with alerts', price: 450 },
    addons: [
      { id: 'cwv', name: 'Core Web Vitals sprint', desc: 'Focused speed and stability improvements', price: 1500, unit: 'one-time' },
      { id: 'dev', name: 'Developer implementation', desc: 'We implement the fixes in your stack', price: 125, unit: 'hour' },
      { id: 'reaudit', name: 'Re-audit after fixes', desc: 'Confirm the fixes worked as intended', price: 600, unit: 'one-time' },
      { id: 'migration', name: 'Migration support', desc: 'Redirect mapping and launch-day checks', price: 3500, unit: 'one-time', from: true },
      { id: 'js', name: 'JavaScript rendering deep-dive', desc: 'For frameworks and single-page apps', price: 900, unit: 'one-time' },
    ],
  },
  {
    slug: 'content-optimization', model: 'setup-monthly', plans: ['foundation', 'growth', 'authority'],
    intro: 'Start with an inventory of what you have, then choose a monthly volume of rewrites and new pages.',
    tiers: [
      { id: 'setup', name: 'Content Inventory', kind: 'One-time setup · 2–3 weeks', price: 1200, unit: 'one-time', items: ['Full content inventory', 'Improve, merge or retire plan', 'Briefs for priority pages'], meta: 'Delivered once · plan and walkthrough call' },
      { id: 'essentials', name: 'Essentials', kind: 'Monthly programme', price: 900, unit: 'month', featured: true, items: ['4 page rewrites per month', 'Or 2 rewrites and 2 new pages', 'Before-and-after change log'], meta: TERM },
      { id: 'pro', name: 'Pro', kind: 'Monthly programme', price: 1800, unit: 'month', items: ['8 pages per month', 'Quarterly refresh calendar', 'Experience and evidence review'], meta: TERM },
    ],
    addons: [
      { id: 'rewrite', name: 'Additional rewrite', desc: 'One existing page rewritten around real intent', price: 250, unit: 'one-time', each: 'per page' },
      { id: 'service', name: 'New service page', desc: 'Written for customers, not insiders', price: 450, unit: 'one-time', each: 'per page' },
      { id: 'pillar', name: 'Pillar guide (2,000+ words)', desc: 'A definitive guide for a core topic', price: 750, unit: 'one-time' },
      { id: 'fr', name: 'French localization', desc: 'Québec French version of a page', price: 180, unit: 'one-time', each: 'per page' },
      { id: 'decay', name: 'Content-decay check', desc: 'Quarterly review of pages losing ground', price: 300, unit: 'one-time', each: 'per quarter' },
    ],
  },
  {
    slug: 'international-seo', model: 'setup-monthly', plans: ['growth', 'authority'],
    intro: 'Set up the language architecture once, then keep each language growing month by month.',
    tiers: [
      { id: 'setup', name: 'Language Architecture', kind: 'One-time setup · small sites', price: 2500, unit: 'one-time', items: ['URL and locale strategy', 'Hreflang implementation specification', 'French keyword research', 'Language-switch review'], meta: 'Delivered once · specification and walkthrough' },
      { id: 'essentials', name: 'Essentials', kind: 'Monthly programme', price: 700, unit: 'month', featured: true, items: ['4 localized pages per month', 'Hreflang monitoring', 'French rank tracking'], meta: TERM },
      { id: 'pro', name: 'Pro', kind: 'Monthly programme', price: 1400, unit: 'month', items: ['8 localized pages per month', 'French question research', 'Bilingual listings alignment'], meta: TERM },
    ],
    addons: [
      { id: 'page', name: 'Page localization', desc: 'One page localized, not machine-translated', price: 180, unit: 'one-time', each: 'per page' },
      { id: 'market', name: 'Extra market keyword research', desc: 'Another region or country', price: 600, unit: 'one-time' },
      { id: 'language', name: 'Additional language', desc: 'Architecture and research for a new language', price: 1500, unit: 'one-time', from: true },
      { id: 'review', name: 'French-language content review', desc: 'Non-legal review in the Bill 96 context', price: 500, unit: 'one-time' },
    ],
  },
  {
    slug: 'geo', model: 'setup-monthly', plans: ['growth', 'authority'],
    intro: 'Start with a documented AI visibility baseline, then choose a monthly programme.',
    tiers: [
      { id: 'setup', name: 'AI Visibility Baseline', kind: 'One-time setup · 2–3 weeks', price: 1500, unit: 'one-time', items: ['50 prompts sampled across 4 AI platforms', 'Source and citation audit', 'Accuracy findings', 'Prioritized plan'], meta: 'Delivered once · baseline report and walkthrough' },
      { id: 'essentials', name: 'Essentials', kind: 'Monthly programme', price: 1200, unit: 'month', featured: true, items: ['100 prompts monitored', '2 citation-ready pieces per month', 'Accuracy corrections', 'Third-party source plan'], meta: TERM },
      { id: 'pro', name: 'Pro', kind: 'Monthly programme', price: 2500, unit: 'month', items: ['250 prompts monitored', '4 citation-ready pieces per month', 'Third-party source outreach', 'Competitor share-of-voice'], meta: TERM },
    ],
    addons: [
      { id: 'prompts', name: '+50 prompts', desc: 'Monitor more of the questions buyers ask', price: 150, unit: 'month' },
      { id: 'platform', name: 'Additional AI platform', desc: 'Add another assistant or AI search feature', price: 100, unit: 'month' },
      { id: 'fr', name: 'French prompt set', desc: 'The same questions, asked the way French speakers ask them', price: 200, unit: 'month' },
      { id: 'comparison', name: 'Comparison page', desc: 'A specific, citable comparison for a buying decision', price: 650, unit: 'one-time' },
      { id: 'accuracy', name: 'Accuracy-correction sprint', desc: 'Find and correct the sources behind wrong answers', price: 750, unit: 'one-time' },
    ],
  },
  {
    slug: 'aeo', model: 'setup-monthly', plans: ['growth', 'authority'],
    intro: 'Start with question research and an answer architecture, then choose a monthly volume.',
    tiers: [
      { id: 'setup', name: 'Question Research', kind: 'One-time setup · about 2 weeks', price: 1200, unit: 'one-time', items: ['Question research for your market', 'Answer architecture', 'Prioritized question list'], meta: 'Delivered once · research and walkthrough' },
      { id: 'essentials', name: 'Essentials', kind: 'Monthly programme', price: 850, unit: 'month', featured: true, items: ['4 direct-answer pages or sections per month', 'Featured snippet and People Also Ask tracking', 'Answer coverage tracker'], meta: TERM },
      { id: 'pro', name: 'Pro', kind: 'Monthly programme', price: 1600, unit: 'month', items: ['8 direct answers per month', 'Comparison and definition pages', 'Supporting markup review'], meta: TERM },
    ],
    addons: [
      { id: 'glossary', name: 'Glossary (20 terms)', desc: 'Short, clear definitions for your field', price: 900, unit: 'one-time' },
      { id: 'faq', name: 'FAQ hub build', desc: 'A structured question hub that actually helps', price: 1200, unit: 'one-time' },
      { id: 'comparison', name: 'Comparison page', desc: 'Side-by-side answers for a buying decision', price: 650, unit: 'one-time' },
      { id: 'fr', name: 'French answers', desc: 'Answers written in Québec French', price: 180, unit: 'one-time', each: 'per page' },
    ],
  },
  {
    slug: 'aio', model: 'setup-monthly', plans: ['growth', 'authority'],
    intro: 'One governed programme combining generative, answer, entity and monitoring work.',
    tiers: [
      { id: 'setup', name: 'Platform Review', kind: 'One-time setup · 3–4 weeks', price: 2500, unit: 'one-time', items: ['Platform landscape review', 'Baseline visibility study', 'Brand fact sheet', 'Governance playbook'], meta: 'Delivered once · review and executive walkthrough' },
      { id: 'essentials', name: 'Essentials', kind: 'Monthly programme', price: 2200, unit: 'month', featured: true, items: ['Integrated AI roadmap', 'Generative, answer and entity work', 'AI visibility monitoring (Standard)', 'Monthly report'], meta: TERM },
      { id: 'pro', name: 'Pro', kind: 'Monthly programme', price: 4200, unit: 'month', items: ['Full GEO Pro programme', 'AEO Essentials programme', 'Entity optimization', 'Quarterly executive review'], meta: TERM },
    ],
    addons: [
      { id: 'workshop', name: 'Executive workshop', desc: 'Half-day session on AI visibility and governance', price: 1200, unit: 'one-time' },
      { id: 'factsheet', name: 'Brand fact-sheet refresh', desc: 'Keep the facts AI systems rely on current', price: 400, unit: 'one-time' },
      { id: 'brand', name: 'Additional brand or business line', desc: 'Extend the programme to another brand', price: 800, unit: 'month' },
    ],
  },
  {
    slug: 'ai-visibility-monitoring', model: 'monthly', plans: ['monitor', 'foundation', 'growth', 'authority'],
    intro: 'Choose how many questions, platforms and competitors to track. No setup fee.',
    tiers: [
      { id: 'starter', name: 'Starter', kind: 'Monthly · no setup fee', price: 149, unit: 'month', items: ['25 prompts', '3 AI platforms', 'Monthly sampling', 'Monthly report'], meta: TERM },
      { id: 'standard', name: 'Standard', kind: 'Monthly · no setup fee', price: 299, unit: 'month', featured: true, items: ['75 prompts', '5 AI platforms', '3 competitors compared', 'Accuracy alerts'], meta: TERM },
      { id: 'pro', name: 'Pro', kind: 'Monthly · no setup fee', price: 599, unit: 'month', items: ['200 prompts', 'Weekly sampling', '5 competitors compared', 'Dashboard and monthly call'], meta: TERM },
    ],
    addons: [
      { id: 'prompts', name: '+50 prompts', desc: 'Monitor more of the questions that matter', price: 100, unit: 'month' },
      { id: 'competitor', name: 'Additional competitor', desc: 'Compare against another business', price: 50, unit: 'month' },
      { id: 'fr', name: 'French prompt set', desc: 'Questions asked the way French speakers ask them', price: 100, unit: 'month' },
      { id: 'call', name: 'Monthly summary call', desc: 'A strategist walks you through the trends', price: 150, unit: 'month' },
    ],
  },
  {
    slug: 'schema', model: 'project', plans: ['foundation', 'growth', 'authority'],
    intro: 'Choose an implementation sized to your site, with optional monthly validation.',
    tiers: [
      { id: 'starter', name: 'Starter', kind: 'One-time · about 1–2 weeks', price: 750, unit: 'one-time', items: ['Organization and WebSite markup', '1 LocalBusiness location', 'Up to 5 service pages', 'Validation report'], meta: 'Delivered once' },
      { id: 'standard', name: 'Standard', kind: 'One-time · 2–3 weeks', price: 1800, unit: 'one-time', featured: true, items: ['Full entity model', 'Up to 10 page templates', 'Validation report', 'Change procedure'], meta: 'Delivered once' },
      { id: 'comprehensive', name: 'Comprehensive', kind: 'Multi-location and catalogues', price: 3500, unit: 'one-time', items: ['Everything in Standard', 'Multi-location markup', 'Product, inventory or vehicle markup', 'Template-level governance'], meta: 'Scoped in your proposal' },
    ],
    care: { name: 'Schema care', desc: 'Monthly validation and Search Console monitoring', price: 150 },
    addons: [
      { id: 'location', name: 'Additional location', desc: 'Another LocalBusiness entity', price: 120, unit: 'one-time', each: 'per location' },
      { id: 'inventory', name: 'Inventory or vehicle feed markup', desc: 'Markup generated from your inventory feed', price: 1500, unit: 'one-time' },
      { id: 'template', name: 'Article or FAQ template', desc: 'Markup for an additional page template', price: 250, unit: 'one-time' },
      { id: 'audit', name: 'Schema audit only', desc: 'Review of existing markup with fixes listed', price: 450, unit: 'one-time' },
    ],
  },
  {
    slug: 'citation-management', model: 'setup-monthly', perLocation: true, plans: ['monitor', 'foundation', 'growth', 'authority'],
    intro: 'Clean up your listings once, then keep them accurate. Prices are per location.',
    tiers: [
      { id: 'setup', name: 'Listing Cleanup', kind: 'One-time · 4–8 weeks', price: 650, unit: 'one-time', items: ['Listing audit', 'Canonical business record', 'Core 40 listings corrected or claimed', 'Duplicate resolution'], meta: 'Delivered once · before-and-after log' },
      { id: 'essentials', name: 'Essentials', kind: 'Monthly · per location', price: 99, unit: 'month', featured: true, items: ['Monitoring of core listings', 'Corrections when errors return', 'Quarterly accuracy check'], meta: TERM },
      { id: 'pro', name: 'Pro', kind: 'Monthly · per location', price: 199, unit: 'month', items: ['Everything in Essentials', 'Industry directory expansion', 'Data aggregator management', 'Monthly accuracy check'], meta: TERM },
    ],
    addons: [
      { id: 'location', name: 'Additional location cleanup', desc: 'Same cleanup for another branch', price: 400, unit: 'one-time', each: 'per location' },
      { id: 'duplicate', name: 'Duplicate suppression', desc: 'Remove or merge a duplicate listing', price: 35, unit: 'one-time', each: 'per listing' },
      { id: 'directory', name: 'Industry directory submission', desc: 'Plus any fee the directory charges', price: 25, unit: 'one-time', each: 'per directory' },
      { id: 'bilingual', name: 'Bilingual name alignment', desc: 'Consistent English and French business names', price: 150, unit: 'one-time' },
    ],
  },
  {
    slug: 'entity-optimization', model: 'setup-monthly', plans: ['growth', 'authority'],
    intro: 'Start with an entity audit, then keep your identity connected and consistent.',
    tiers: [
      { id: 'setup', name: 'Entity Audit', kind: 'One-time setup · 2–3 weeks', price: 1500, unit: 'one-time', items: ['Entity audit', 'Identity reference document', 'Disambiguation findings'], meta: 'Delivered once · audit and walkthrough' },
      { id: 'essentials', name: 'Essentials', kind: 'Monthly programme', price: 600, unit: 'month', featured: true, items: ['Profile alignment', 'sameAs and markup connections', 'About and author pages'], meta: TERM },
      { id: 'pro', name: 'Pro', kind: 'Monthly programme', price: 1200, unit: 'month', items: ['Everything in Essentials', 'People and product entities', 'Wikidata eligibility review', 'Knowledge-panel claim support'], meta: TERM },
    ],
    addons: [
      { id: 'author', name: 'Author or expert page', desc: 'A verifiable profile for one of your people', price: 350, unit: 'one-time', each: 'per page' },
      { id: 'wikidata', name: 'Wikidata eligibility review', desc: 'Whether, and how, an entry is appropriate', price: 400, unit: 'one-time' },
      { id: 'panel', name: 'Knowledge-panel claim support', desc: 'Help claiming and correcting a panel', price: 300, unit: 'one-time' },
      { id: 'product', name: 'Product or brand entity', desc: 'Define and connect another entity', price: 500, unit: 'one-time' },
    ],
  },
  {
    slug: 'digital-authority', model: 'setup-monthly', plans: ['authority'],
    intro: 'Start with an authority audit, then build earned references month by month. Never sold per link.',
    tiers: [
      { id: 'setup', name: 'Authority Audit', kind: 'One-time setup · 2–3 weeks', price: 1500, unit: 'one-time', items: ['Authority audit', 'Linkable asset plan', 'Relationship map'], meta: 'Delivered once · plan and walkthrough' },
      { id: 'essentials', name: 'Essentials', kind: 'Monthly programme', price: 1800, unit: 'month', featured: true, items: ['1 linkable asset per quarter', 'Digital PR outreach', 'Expert profiles', 'Mention tracking'], meta: TERM },
      { id: 'pro', name: 'Pro', kind: 'Monthly programme', price: 3500, unit: 'month', items: ['1 original research piece per quarter', 'Sustained outreach', 'Expert-commentary programme', 'Mention tracking'], meta: TERM },
    ],
    addons: [
      { id: 'research', name: 'Original research study', desc: 'A data piece worth referencing', price: 3500, unit: 'one-time', from: true },
      { id: 'commentary', name: 'Expert-commentary programme', desc: 'Commentary pitched to relevant journalists', price: 600, unit: 'month' },
      { id: 'release', name: 'Press release writing', desc: 'Distribution billed at cost', price: 450, unit: 'one-time' },
      { id: 'mapping', name: 'Association and sponsorship mapping', desc: 'Where your business should be listed and involved', price: 500, unit: 'one-time' },
    ],
  },
  {
    slug: 'reputation-management', model: 'setup-monthly', perLocation: true, plans: ['authority'],
    intro: 'Set up a fair feedback process, then choose a monthly level of response and monitoring. Prices are per location.',
    tiers: [
      { id: 'setup', name: 'Reputation Audit', kind: 'One-time setup · about 2 weeks', price: 750, unit: 'one-time', items: ['Reputation audit', 'Feedback-request process', 'Response guidelines'], meta: 'Delivered once · audit and guidelines' },
      { id: 'essentials', name: 'Essentials', kind: 'Monthly · per location', price: 450, unit: 'month', featured: true, items: ['Review monitoring', 'Up to 20 review responses per month', 'Monthly report'], meta: TERM },
      { id: 'pro', name: 'Pro', kind: 'Monthly · per location', price: 900, unit: 'month', items: ['Responses to every review', 'Sentiment and AI-summary monitoring', 'Policy-violation reporting'], meta: TERM },
    ],
    addons: [
      { id: 'location', name: 'Additional location', desc: 'Same monthly level for another branch', price: 200, unit: 'month' },
      { id: 'requests', name: 'Review-request email or SMS setup', desc: 'Tool subscription billed separately', price: 400, unit: 'one-time' },
      { id: 'crisis', name: 'Crisis-response sprint', desc: 'Focused support when something goes wrong', price: 1500, unit: 'one-time', from: true },
      { id: 'regulated', name: 'Regulated-profession policy review', desc: 'Responses aligned with your professional order', price: 500, unit: 'one-time' },
    ],
  },
  {
    slug: 'competitive-intelligence', model: 'project', plans: ['authority'],
    intro: 'Choose the depth of comparison. Every report includes its methodology.',
    tiers: [
      { id: 'snapshot', name: 'Snapshot', kind: 'One-time · about 1–2 weeks', price: 750, unit: 'one-time', items: ['3 competitors', 'Search and maps comparison', 'Methodology appendix'], meta: 'Delivered once · report' },
      { id: 'standard', name: 'Standard', kind: 'One-time · 2–3 weeks', price: 1800, unit: 'one-time', featured: true, items: ['5 competitors', 'Search, maps and AI answer sampling', 'Gap analysis', 'Methodology appendix'], meta: 'Delivered once · report and walkthrough' },
      { id: 'comprehensive', name: 'Comprehensive', kind: 'One-time · 3–4 weeks', price: 3500, unit: 'one-time', items: ['8 competitors', 'Bilingual or multi-market', 'Gap analysis and roadmap', 'Methodology appendix'], meta: 'Delivered once · report and workshop' },
    ],
    care: { name: 'Quarterly refresh', desc: 'Repeat the analysis each quarter (about 40% of the project price, billed monthly)', price: 600 },
    addons: [
      { id: 'competitor', name: 'Additional competitor', desc: 'Add another business to the comparison', price: 200, unit: 'one-time' },
      { id: 'market', name: 'Additional market', desc: 'Another city or region', price: 400, unit: 'one-time' },
      { id: 'fr', name: 'French market analysis', desc: 'How competitors appear to French-speaking searchers', price: 500, unit: 'one-time' },
      { id: 'workshop', name: 'Findings workshop', desc: 'A working session on what to do next', price: 400, unit: 'one-time' },
    ],
  },
];

export const pricingBySlug = (slug: string) => pricing.find((p) => p.slug === slug);

/** Lowest price a visitor can start with: the setup/project tier or the cheapest monthly tier. */
export function startingPrice(p: ServicePricing) {
  const t = p.tiers.reduce((a, b) => (b.price < a.price ? b : a));
  return { price: t.price, unit: t.unit };
}

export const money = (n: number) => '$' + n.toLocaleString('en-CA');
export const unitLabel = (u: Unit) => (u === 'month' ? '/month' : u === 'hour' ? '/hour' : 'one-time');

export const PRICING_NOTE = 'Prices in CAD, before tax. Final scope and price are confirmed in your written proposal. No guaranteed rankings, AI mentions or citations.';
