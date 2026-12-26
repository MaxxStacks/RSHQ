// Public "from" pricing for every service: tiers and add-ons.
// CAD, before tax. Final scope and price are confirmed in a written proposal.
// Nothing here promises rankings, placements, AI mentions, citations or traffic.
// Every tier lists exactly six inclusions so tables stay level; `d` is the
// "Learn more" explanation shown when the visitor expands the table.

export type Unit = 'one-time' | 'month' | 'hour';
export interface Item { t: string; d: string }

export interface Tier {
  id: string;
  name: string;
  kind: string; // cadence / timeline line under the name
  price: number;
  unit: Unit;
  from?: boolean; // shows "from" (default true)
  items: [Item, Item, Item, Item, Item, Item];
  meta: string; // term or delivery note
  featured?: boolean; // default selection in the estimate; subtle highlight only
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
const REPORT: Item = { t: 'Plain-language monthly report', d: 'What was done, what changed and what is next, with every figure labelled by source and date.' };
const WALK: Item = { t: 'Walkthrough call', d: 'A strategist walks your team through the findings and answers questions before anything changes.' };

export const pricing: ServicePricing[] = [
  {
    slug: 'seo', model: 'setup-monthly', plans: ['foundation', 'growth', 'authority'],
    intro: 'Start with an audit and a 90-day roadmap, then choose a monthly level of execution.',
    tiers: [
      { id: 'setup', name: 'SEO Audit & Roadmap', kind: 'One-time setup · 2–3 weeks', price: 1500, unit: 'one-time', meta: 'Delivered once', items: [
        { t: 'Site-wide SEO audit', d: 'Crawlability, indexation, page experience, content quality and internal links across the whole site.' },
        { t: 'Search opportunity research', d: 'The searches your customers make, grouped by intent and commercial value for your market.' },
        { t: 'Competitive search review', d: 'Who ranks for your priority searches and what their pages offer that yours do not.' },
        { t: 'Page-level recommendations', d: 'Specific changes for your most important pages: titles, headings, content gaps and links.' },
        { t: 'Prioritized 90-day roadmap', d: 'Every recommendation ranked by expected impact and effort, ready to approve.' },
        WALK,
      ] },
      { id: 'essentials', name: 'Essentials', kind: 'Monthly programme', price: 1200, unit: 'month', featured: true, meta: TERM, items: [
        { t: '4 page optimizations per month', d: 'Existing pages improved for search intent: copy, structure, titles and internal links.' },
        { t: '2 articles per month', d: 'Researched articles that answer real customer questions and link to your services.' },
        { t: 'Rank tracking for 50 keywords', d: 'Weekly position tracking for your agreed priority searches, by market.' },
        { t: 'Technical health monitoring', d: 'Monthly checks for new crawl, indexation or speed issues, with fixes listed.' },
        { t: 'Quarterly roadmap update', d: 'The plan is reviewed every quarter against results and changing priorities.' },
        REPORT,
      ] },
      { id: 'pro', name: 'Pro', kind: 'Monthly programme', price: 2400, unit: 'month', meta: TERM, items: [
        { t: '8 page optimizations per month', d: 'Twice the optimization capacity for larger sites or faster progress.' },
        { t: '4 articles per month', d: 'A steady publishing cadence that builds topical depth around your services.' },
        { t: 'Rank tracking for 150 keywords', d: 'Broader tracking across services, locations and long-tail questions.' },
        { t: 'Quarterly competitive review', d: 'A documented comparison with your main competitors every quarter.' },
        { t: 'Monthly strategy call', d: 'A working session with your strategist to review results and set priorities.' },
        REPORT,
      ] },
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
      { id: 'setup', name: 'Local Foundation', kind: 'One-time setup · about 2 weeks', price: 750, unit: 'one-time', meta: 'Delivered once', items: [
        { t: 'Google Business Profile optimization', d: 'Categories, services, description, hours, attributes and photos reviewed and completed.' },
        { t: 'Geo-grid visibility baseline', d: 'A map of where you appear for 5 priority searches across your service area.' },
        { t: 'Local competitor review', d: 'The businesses that outrank you on the map, and what their profiles do differently.' },
        { t: 'Core listing check', d: 'Your name, address and phone checked on the most important directories.' },
        { t: 'Review-request process', d: 'A simple, rule-compliant way to ask customers for reviews.' },
        WALK,
      ] },
      { id: 'essentials', name: 'Essentials', kind: 'Monthly · per location', price: 550, unit: 'month', featured: true, meta: TERM, items: [
        { t: '4 profile posts per month', d: 'Offers, updates and services published to your Google Business Profile.' },
        { t: 'Q&A and photo plan', d: 'Common questions answered on your profile and a monthly photo checklist.' },
        { t: 'Monthly geo-grid tracking', d: 'Map visibility re-measured for 5 keywords so you can see the trend.' },
        { t: 'Profile monitoring', d: 'Unwanted edits, new questions and suggested changes caught and handled.' },
        { t: 'Review monitoring', d: 'New reviews flagged so you can respond quickly.' },
        REPORT,
      ] },
      { id: 'pro', name: 'Pro', kind: 'Monthly · per location', price: 950, unit: 'month', meta: TERM, items: [
        { t: '8 profile posts per month', d: 'A more active profile with weekly updates and seasonal offers.' },
        { t: '2 local pages per quarter', d: 'Location or service-area pages written with genuinely local content.' },
        { t: '2 local articles per month', d: 'Articles about local questions, events and services that support your map visibility.' },
        { t: 'Competitor geo-grid comparison', d: 'Your map visibility compared with up to 3 competitors each month.' },
        { t: 'Review-response drafting', d: 'Professional replies drafted for every new review, ready for your approval.' },
        REPORT,
      ] },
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
      { id: 'starter', name: 'Starter Audit', kind: 'Up to 100 URLs · about 2 weeks', price: 1200, unit: 'one-time', meta: 'Delivered once', items: [
        { t: 'Full crawl of your site', d: 'Every page crawled the way a search engine sees it, with errors and warnings listed.' },
        { t: 'Indexation review', d: 'Which pages are indexed, which are not, and why, using Search Console data.' },
        { t: 'Core Web Vitals review', d: 'Loading, responsiveness and visual stability measured on mobile and desktop.' },
        { t: 'Robots, sitemap and redirects', d: 'Crawl directives, XML sitemaps and redirect chains checked for mistakes.' },
        { t: 'Prioritized fix list', d: 'Every issue ranked by impact and effort, written for your web provider.' },
        WALK,
      ] },
      { id: 'standard', name: 'Standard Audit', kind: 'Up to 2,000 URLs · 3–4 weeks', price: 2800, unit: 'one-time', featured: true, meta: 'Delivered once', items: [
        { t: 'Full crawl and indexation review', d: 'The complete Starter review across a larger site, segmented by template.' },
        { t: 'JavaScript rendering analysis', d: 'Whether search engines can see content that loads with JavaScript.' },
        { t: 'Server log sample review', d: 'How search engine crawlers actually spend their time on your site.' },
        { t: 'Site architecture review', d: 'Navigation, internal links and URL structure assessed for depth and clarity.' },
        { t: 'Developer-ready tickets', d: 'Each fix written as a ticket with steps to reproduce and acceptance criteria.' },
        WALK,
      ] },
      { id: 'comprehensive', name: 'Comprehensive / Migration', kind: 'Large sites, redesigns and migrations', price: 5500, unit: 'one-time', meta: 'Scoped in your proposal', items: [
        { t: 'Everything in the Standard audit', d: 'The full technical review, at any site size.' },
        { t: 'Migration redirect map', d: 'Every old URL mapped to its new destination before launch.' },
        { t: 'Pre-launch staging review', d: 'The new site checked on staging before it goes live.' },
        { t: 'Launch-day checks', d: 'Redirects, robots, sitemaps and indexation verified on the day.' },
        { t: '30-day post-launch monitoring', d: 'Traffic, indexation and errors watched closely after launch.' },
        { t: 'Indexation recovery plan', d: 'A clear plan if anything drops, with fixes prioritized.' },
      ] },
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
      { id: 'setup', name: 'Content Inventory', kind: 'One-time setup · 2–3 weeks', price: 1200, unit: 'one-time', meta: 'Delivered once', items: [
        { t: 'Full content inventory', d: 'Every published page listed with its traffic, rankings and purpose.' },
        { t: 'Overlap and cannibalization check', d: 'Pages that compete with each other for the same searches, identified.' },
        { t: 'Improve, merge or retire plan', d: 'A clear decision for every page, with redirects planned for removals.' },
        { t: 'Content-decay review', d: 'Pages losing ground over time, and why.' },
        { t: 'Briefs for priority pages', d: 'Detailed briefs for the first pages to rewrite.' },
        WALK,
      ] },
      { id: 'essentials', name: 'Essentials', kind: 'Monthly programme', price: 900, unit: 'month', featured: true, meta: TERM, items: [
        { t: '4 page rewrites per month', d: 'Or 2 rewrites and 2 new pages, depending on your priorities.' },
        { t: 'Search-intent alignment', d: 'Each page reshaped around what searchers actually want to know.' },
        { t: 'Experience and evidence review', d: 'Real examples, credentials and specifics added where pages are generic.' },
        { t: 'Internal linking updates', d: 'Rewritten pages linked to and from related services and articles.' },
        { t: 'Before-and-after change log', d: 'Every edit recorded so you can see exactly what changed.' },
        REPORT,
      ] },
      { id: 'pro', name: 'Pro', kind: 'Monthly programme', price: 1800, unit: 'month', meta: TERM, items: [
        { t: '8 pages per month', d: 'Rewrites and new pages in any mix you need.' },
        { t: 'Search-intent alignment', d: 'Each page reshaped around what searchers actually want to know.' },
        { t: 'Experience and evidence review', d: 'Real examples, credentials and specifics added where pages are generic.' },
        { t: 'Quarterly refresh calendar', d: 'Important pages scheduled for review before they go stale.' },
        { t: 'Consolidation projects', d: 'Overlapping pages merged into stronger single pages, with redirects.' },
        REPORT,
      ] },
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
      { id: 'setup', name: 'Language Architecture', kind: 'One-time setup · small sites', price: 2500, unit: 'one-time', meta: 'Delivered once', items: [
        { t: 'URL and locale strategy', d: 'Subfolders, subdomains or separate domains: the right structure for your markets.' },
        { t: 'Hreflang specification', d: 'Exactly how each page should point to its other-language versions.' },
        { t: 'French keyword research', d: 'How French-speaking customers actually search, not translated English terms.' },
        { t: 'Language-switch review', d: 'Switchers and automatic redirects checked so users and crawlers reach the right version.' },
        { t: 'Translation-gap audit', d: 'Pages missing in one language, or translated but not localized.' },
        WALK,
      ] },
      { id: 'essentials', name: 'Essentials', kind: 'Monthly programme', price: 700, unit: 'month', featured: true, meta: TERM, items: [
        { t: '4 localized pages per month', d: 'Pages written for the French-speaking market, not machine-translated.' },
        { t: 'Hreflang monitoring', d: 'Language annotations checked monthly so versions stay correctly linked.' },
        { t: 'French rank tracking', d: 'Positions tracked separately for your French-language searches.' },
        { t: 'Localization quality review', d: 'Terms, references and tone checked for Québec French readers.' },
        { t: 'Language parity tracking', d: 'A running list of pages still missing in one language.' },
        REPORT,
      ] },
      { id: 'pro', name: 'Pro', kind: 'Monthly programme', price: 1400, unit: 'month', meta: TERM, items: [
        { t: '8 localized pages per month', d: 'Faster progress toward full parity between languages.' },
        { t: 'Hreflang monitoring', d: 'Language annotations checked monthly so versions stay correctly linked.' },
        { t: 'French question research', d: 'The questions French-speaking customers ask, answered in French.' },
        { t: 'Bilingual listings alignment', d: 'Business profiles and directories consistent in both languages.' },
        { t: 'French rank tracking', d: 'Positions tracked separately for your French-language searches.' },
        REPORT,
      ] },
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
      { id: 'setup', name: 'AI Visibility Baseline', kind: 'One-time setup · 2–3 weeks', price: 1500, unit: 'one-time', meta: 'Delivered once', items: [
        { t: '50 prompts across 4 AI platforms', d: 'The questions buyers ask, sampled in ChatGPT, Gemini, Perplexity and Copilot.' },
        { t: 'Mention and citation log', d: 'Whether you are mentioned, which sources are cited and how often.' },
        { t: 'Source and citation audit', d: 'The pages and sites AI answers rely on for your category.' },
        { t: 'Accuracy findings', d: 'Wrong or outdated facts about your business, and where they come from.' },
        { t: 'Prioritized plan', d: 'What to publish, correct or improve first.' },
        WALK,
      ] },
      { id: 'essentials', name: 'Essentials', kind: 'Monthly programme', price: 1200, unit: 'month', featured: true, meta: TERM, items: [
        { t: '100 prompts monitored', d: 'Your question set re-sampled every month to track the trend.' },
        { t: '2 citation-ready pieces per month', d: 'Specific, well-sourced content AI systems can quote and attribute.' },
        { t: 'Accuracy corrections', d: 'Wrong facts traced to their source and corrected where possible.' },
        { t: 'Third-party source plan', d: 'The directories, publications and profiles worth being present on.' },
        { t: 'Platform coverage: 4 AI tools', d: 'ChatGPT, Gemini, Perplexity and Copilot sampled each month.' },
        REPORT,
      ] },
      { id: 'pro', name: 'Pro', kind: 'Monthly programme', price: 2500, unit: 'month', meta: TERM, items: [
        { t: '250 prompts monitored', d: 'Broader coverage across services, locations and comparison questions.' },
        { t: '4 citation-ready pieces per month', d: 'A faster cadence of quotable, well-sourced content.' },
        { t: 'Accuracy corrections', d: 'Wrong facts traced to their source and corrected where possible.' },
        { t: 'Third-party source outreach', d: 'Active work to be listed and described on the sources AI relies on.' },
        { t: 'Competitor share-of-voice', d: 'How often you are mentioned compared with up to 5 competitors.' },
        REPORT,
      ] },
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
      { id: 'setup', name: 'Question Research', kind: 'One-time setup · about 2 weeks', price: 1200, unit: 'one-time', meta: 'Delivered once', items: [
        { t: 'Question research', d: 'The real questions prospects ask in search, People Also Ask and AI tools.' },
        { t: 'Answer architecture', d: 'Where each answer should live on your site so it is easy to find and quote.' },
        { t: 'Snippet opportunity review', d: 'Featured snippets and answer boxes you could realistically compete for.' },
        { t: 'Existing FAQ review', d: 'Which current FAQs help, which do not, and why.' },
        { t: 'Prioritized question list', d: 'The first questions to answer, ranked by value.' },
        WALK,
      ] },
      { id: 'essentials', name: 'Essentials', kind: 'Monthly programme', price: 850, unit: 'month', featured: true, meta: TERM, items: [
        { t: '4 direct answers per month', d: 'Clear, concise answers written into the right pages.' },
        { t: 'Snippet and People Also Ask tracking', d: 'Which answer features you appear in, tracked monthly.' },
        { t: 'Answer coverage tracker', d: 'A running list of questions answered and still open.' },
        { t: 'On-page answer formatting', d: 'Headings, lists and tables structured so answers are easy to extract.' },
        { t: 'Supporting markup check', d: 'Structured data reviewed where it genuinely supports the page.' },
        REPORT,
      ] },
      { id: 'pro', name: 'Pro', kind: 'Monthly programme', price: 1600, unit: 'month', meta: TERM, items: [
        { t: '8 direct answers per month', d: 'Twice the answer capacity for broader coverage.' },
        { t: 'Comparison pages', d: 'Side-by-side answers for the decisions buyers are weighing.' },
        { t: 'Definition pages', d: 'Short, authoritative definitions for the terms in your field.' },
        { t: 'Snippet and People Also Ask tracking', d: 'Which answer features you appear in, tracked monthly.' },
        { t: 'Answer coverage tracker', d: 'A running list of questions answered and still open.' },
        REPORT,
      ] },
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
      { id: 'setup', name: 'Platform Review', kind: 'One-time setup · 3–4 weeks', price: 2500, unit: 'one-time', meta: 'Delivered once', items: [
        { t: 'Platform landscape review', d: 'Which AI assistants and AI search features matter for your buyers.' },
        { t: 'Baseline visibility study', d: 'How each platform describes you today, documented.' },
        { t: 'Brand fact sheet', d: 'The approved facts AI systems should know about your business.' },
        { t: 'Governance playbook', d: 'Who reviews AI accuracy issues and how corrections are handled.' },
        { t: 'Integrated roadmap', d: 'Generative, answer and entity work combined into one plan.' },
        { t: 'Executive walkthrough', d: 'Findings presented to leadership, with decisions recorded.' },
      ] },
      { id: 'essentials', name: 'Essentials', kind: 'Monthly programme', price: 2200, unit: 'month', featured: true, meta: TERM, items: [
        { t: 'Generative engine work', d: 'Citation-ready content and source improvements (GEO).' },
        { t: 'Answer engine work', d: 'Direct answers for the questions buyers ask (AEO).' },
        { t: 'Entity work', d: 'Your organization described consistently across profiles.' },
        { t: 'AI visibility monitoring', d: '75 prompts across 5 platforms, with accuracy alerts.' },
        { t: 'Governance support', d: 'Accuracy issues triaged and routed through your playbook.' },
        REPORT,
      ] },
      { id: 'pro', name: 'Pro', kind: 'Monthly programme', price: 4200, unit: 'month', meta: TERM, items: [
        { t: 'Full GEO Pro programme', d: '250 prompts, 4 citation-ready pieces per month and source outreach.' },
        { t: 'AEO Essentials programme', d: '4 direct answers per month with tracking.' },
        { t: 'Entity optimization', d: 'People, products and locations connected and consistent.' },
        { t: 'Competitor share-of-voice', d: 'Your AI visibility compared with up to 5 competitors.' },
        { t: 'Quarterly executive review', d: 'Results, risks and next priorities presented to leadership.' },
        REPORT,
      ] },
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
      { id: 'starter', name: 'Starter', kind: 'Monthly · no setup fee', price: 149, unit: 'month', meta: TERM, items: [
        { t: '25 prompts', d: 'The questions that matter most to your business.' },
        { t: '3 AI platforms', d: 'ChatGPT, Gemini and Perplexity.' },
        { t: 'Monthly sampling', d: 'Responses collected once a month and logged with dates.' },
        { t: 'Mention and citation log', d: 'Whether you appear and which sources are cited.' },
        { t: 'Accuracy review', d: 'Descriptions of your business checked for errors.' },
        REPORT,
      ] },
      { id: 'standard', name: 'Standard', kind: 'Monthly · no setup fee', price: 299, unit: 'month', featured: true, meta: TERM, items: [
        { t: '75 prompts', d: 'Broader coverage of services, locations and comparisons.' },
        { t: '5 AI platforms', d: 'Adds Copilot and Google AI Overviews.' },
        { t: 'Monthly sampling', d: 'Responses collected once a month and logged with dates.' },
        { t: '3 competitors compared', d: 'How often they appear next to, or instead of, you.' },
        { t: 'Accuracy alerts', d: 'You are told when an answer describes you incorrectly.' },
        REPORT,
      ] },
      { id: 'pro', name: 'Pro', kind: 'Monthly · no setup fee', price: 599, unit: 'month', meta: TERM, items: [
        { t: '200 prompts', d: 'Comprehensive coverage across your whole offer.' },
        { t: '5 AI platforms', d: 'ChatGPT, Gemini, Perplexity, Copilot and AI Overviews.' },
        { t: 'Weekly sampling', d: 'Responses collected every week for a finer trend.' },
        { t: '5 competitors compared', d: 'A fuller picture of share of voice in your category.' },
        { t: 'Dashboard access', d: 'Results available in your client portal at any time.' },
        { t: 'Monthly review call', d: 'A strategist walks you through the trends and what to do next.' },
      ] },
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
      { id: 'starter', name: 'Starter', kind: 'One-time · about 1–2 weeks', price: 750, unit: 'one-time', meta: 'Delivered once', items: [
        { t: 'Organization markup', d: 'Your business identity described once, consistently.' },
        { t: 'WebSite markup', d: 'Your site and its name defined for search engines.' },
        { t: '1 LocalBusiness location', d: 'Address, hours, contact details and service area.' },
        { t: 'Up to 5 service pages', d: 'Service markup that matches what each page shows.' },
        { t: 'Validation report', d: 'Every template tested and confirmed error-free.' },
        { t: 'Implementation notes', d: 'Clear instructions for your web provider or CMS.' },
      ] },
      { id: 'standard', name: 'Standard', kind: 'One-time · 2–3 weeks', price: 1800, unit: 'one-time', featured: true, meta: 'Delivered once', items: [
        { t: 'Full entity model', d: 'Organization, people, services and locations connected in one graph.' },
        { t: 'Up to 10 page templates', d: 'Markup for every key template on your site.' },
        { t: 'Breadcrumb and article markup', d: 'Supporting markup for navigation and editorial pages.' },
        { t: 'Existing markup clean-up', d: 'Conflicting or plugin-generated markup removed or corrected.' },
        { t: 'Validation report', d: 'Every template tested and confirmed error-free.' },
        { t: 'Change procedure', d: 'How to keep markup accurate when hours, services or prices change.' },
      ] },
      { id: 'comprehensive', name: 'Comprehensive', kind: 'Multi-location and catalogues', price: 3500, unit: 'one-time', meta: 'Scoped in your proposal', items: [
        { t: 'Everything in Standard', d: 'The complete entity model and template markup.' },
        { t: 'Multi-location markup', d: 'Every branch described and linked to the parent brand.' },
        { t: 'Product, inventory or vehicle markup', d: 'Catalogue items marked up from your data feed.' },
        { t: 'Template-level governance', d: 'Rules that keep markup correct as pages are added.' },
        { t: 'Search Console monitoring setup', d: 'Enhancement reports configured and explained.' },
        { t: 'Validation report', d: 'Every template tested and confirmed error-free.' },
      ] },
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
      { id: 'setup', name: 'Listing Cleanup', kind: 'One-time · 4–8 weeks', price: 650, unit: 'one-time', meta: 'Delivered once', items: [
        { t: 'Listing audit', d: 'Every listing we can find for your business, with errors flagged.' },
        { t: 'Canonical business record', d: 'One approved version of your name, address, phone and details.' },
        { t: 'Core 40 listings corrected', d: 'The most important directories corrected or claimed.' },
        { t: 'Duplicate resolution', d: 'Duplicate listings merged or removed where platforms allow.' },
        { t: 'Data aggregator check', d: 'The data sources that feed many directories reviewed.' },
        { t: 'Before-and-after log', d: 'Every correction recorded with dates and links.' },
      ] },
      { id: 'essentials', name: 'Essentials', kind: 'Monthly · per location', price: 99, unit: 'month', featured: true, meta: TERM, items: [
        { t: 'Core listing monitoring', d: 'Your 40 core listings watched for unwanted changes.' },
        { t: 'Corrections when errors return', d: 'Changes reversed or corrected as soon as they are found.' },
        { t: 'New duplicate detection', d: 'New duplicates caught before they spread.' },
        { t: 'Update handling', d: 'Hours, phone or address changes pushed to your listings.' },
        { t: 'Quarterly accuracy check', d: 'A full review of your listings every quarter.' },
        REPORT,
      ] },
      { id: 'pro', name: 'Pro', kind: 'Monthly · per location', price: 199, unit: 'month', meta: TERM, items: [
        { t: 'Core listing monitoring', d: 'Your 40 core listings watched for unwanted changes.' },
        { t: 'Industry directory expansion', d: 'Presence built on the directories specific to your field.' },
        { t: 'Data aggregator management', d: 'Your record kept correct at the sources that feed other sites.' },
        { t: 'Update handling', d: 'Hours, phone or address changes pushed to your listings.' },
        { t: 'Monthly accuracy check', d: 'A full review of your listings every month.' },
        REPORT,
      ] },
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
      { id: 'setup', name: 'Entity Audit', kind: 'One-time setup · 2–3 weeks', price: 1500, unit: 'one-time', meta: 'Delivered once', items: [
        { t: 'Entity audit', d: 'How search engines and AI systems currently understand your organization.' },
        { t: 'Identity reference document', d: 'The approved names, facts, people and relationships that define you.' },
        { t: 'Profile inventory', d: 'Every authoritative profile that describes your business.' },
        { t: 'Disambiguation findings', d: 'Where you are confused with other businesses, and why.' },
        { t: 'Knowledge panel review', d: 'Whether a panel exists, is accurate and can be claimed.' },
        WALK,
      ] },
      { id: 'essentials', name: 'Essentials', kind: 'Monthly programme', price: 600, unit: 'month', featured: true, meta: TERM, items: [
        { t: 'Profile alignment', d: 'Your key profiles updated to match your identity document.' },
        { t: 'sameAs connections', d: 'Your website linked to your verified profiles in markup.' },
        { t: 'About page improvements', d: 'A clear, factual About page that confirms who you are.' },
        { t: 'Author pages', d: 'Verifiable profiles for the people behind your content.' },
        { t: 'Consistency monitoring', d: 'New inconsistencies across profiles caught and corrected.' },
        REPORT,
      ] },
      { id: 'pro', name: 'Pro', kind: 'Monthly programme', price: 1200, unit: 'month', meta: TERM, items: [
        { t: 'Profile alignment', d: 'Your key profiles updated to match your identity document.' },
        { t: 'People and product entities', d: 'Your experts and products defined and connected.' },
        { t: 'Wikidata eligibility review', d: 'Whether an entry is appropriate, and how to do it properly.' },
        { t: 'Knowledge-panel claim support', d: 'Help claiming and correcting your knowledge panel.' },
        { t: 'Disambiguation work', d: 'Ongoing work to separate you from similarly named businesses.' },
        REPORT,
      ] },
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
      { id: 'setup', name: 'Authority Audit', kind: 'One-time setup · 2–3 weeks', price: 1500, unit: 'one-time', meta: 'Delivered once', items: [
        { t: 'Authority audit', d: 'Who references you today, and the quality of those references.' },
        { t: 'Competitor reference review', d: 'Where competitors are mentioned and you are not.' },
        { t: 'Linkable asset plan', d: 'Research, tools or guides worth referencing in your field.' },
        { t: 'Relationship map', d: 'Publications, associations and partners worth building ties with.' },
        { t: 'Risk review', d: 'Past link schemes or risky references identified.' },
        WALK,
      ] },
      { id: 'essentials', name: 'Essentials', kind: 'Monthly programme', price: 1800, unit: 'month', featured: true, meta: TERM, items: [
        { t: '1 linkable asset per quarter', d: 'A guide, tool or data piece that earns references.' },
        { t: 'Digital PR outreach', d: 'Your expertise pitched to relevant journalists and editors.' },
        { t: 'Expert profiles', d: 'Your people presented as credible, quotable experts.' },
        { t: 'Association and partner listings', d: 'Presence built with the organizations in your field.' },
        { t: 'Mention tracking', d: 'New mentions and references logged as they appear.' },
        REPORT,
      ] },
      { id: 'pro', name: 'Pro', kind: 'Monthly programme', price: 3500, unit: 'month', meta: TERM, items: [
        { t: '1 original research piece per quarter', d: 'Data-driven work that publications cite.' },
        { t: 'Sustained outreach', d: 'A continuous PR programme rather than one-off pitches.' },
        { t: 'Expert-commentary programme', d: 'Your experts offered for comment on timely stories.' },
        { t: 'Expert profiles', d: 'Your people presented as credible, quotable experts.' },
        { t: 'Mention tracking', d: 'New mentions and references logged as they appear.' },
        REPORT,
      ] },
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
      { id: 'setup', name: 'Reputation Audit', kind: 'One-time setup · about 2 weeks', price: 750, unit: 'one-time', meta: 'Delivered once', items: [
        { t: 'Reputation audit', d: 'Ratings, themes and response rates across your review platforms.' },
        { t: 'Branded search review', d: 'What people see when they search your business name.' },
        { t: 'AI summary check', d: 'How AI assistants summarize your reputation.' },
        { t: 'Feedback-request process', d: 'A fair, rule-compliant way to ask every customer for feedback.' },
        { t: 'Response guidelines', d: 'Tone, templates and escalation rules for your team.' },
        WALK,
      ] },
      { id: 'essentials', name: 'Essentials', kind: 'Monthly · per location', price: 450, unit: 'month', featured: true, meta: TERM, items: [
        { t: 'Review monitoring', d: 'New reviews flagged across your main platforms.' },
        { t: 'Up to 20 responses per month', d: 'Professional replies drafted for your approval.' },
        { t: 'Feedback-request support', d: 'Help keeping your review requests consistent.' },
        { t: 'Policy-violation flagging', d: 'Reviews that break platform rules identified for reporting.' },
        { t: 'Rating trend tracking', d: 'Your average rating and review volume tracked monthly.' },
        REPORT,
      ] },
      { id: 'pro', name: 'Pro', kind: 'Monthly · per location', price: 900, unit: 'month', meta: TERM, items: [
        { t: 'Review monitoring', d: 'New reviews flagged across all relevant platforms.' },
        { t: 'Responses to every review', d: 'No review left unanswered.' },
        { t: 'Sentiment analysis', d: 'Recurring themes in feedback, positive and negative.' },
        { t: 'AI summary monitoring', d: 'How AI assistants describe your reputation, tracked monthly.' },
        { t: 'Policy-violation reporting', d: 'Rule-breaking reviews reported to the platform for you.' },
        REPORT,
      ] },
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
      { id: 'snapshot', name: 'Snapshot', kind: 'One-time · about 1–2 weeks', price: 750, unit: 'one-time', meta: 'Delivered once', items: [
        { t: '3 competitors', d: 'The businesses you compete with most directly.' },
        { t: 'Search visibility comparison', d: 'Who appears for your priority searches, and where.' },
        { t: 'Maps comparison', d: 'Local map visibility compared across your area.' },
        { t: 'Offer comparison', d: 'What competitors offer and say that you do not.' },
        { t: 'Key findings summary', d: 'The three to five things that matter most.' },
        { t: 'Methodology appendix', d: 'Exactly what was measured, when and how.' },
      ] },
      { id: 'standard', name: 'Standard', kind: 'One-time · 2–3 weeks', price: 1800, unit: 'one-time', featured: true, meta: 'Delivered once', items: [
        { t: '5 competitors', d: 'A broader view of your competitive set.' },
        { t: 'Search and maps comparison', d: 'Organic and local visibility compared side by side.' },
        { t: 'AI answer sampling', d: 'How often each business is mentioned in AI answers.' },
        { t: 'Content gap analysis', d: 'Topics and pages competitors have that you do not.' },
        { t: 'Prioritized opportunities', d: 'Where you can realistically gain ground first.' },
        { t: 'Methodology appendix', d: 'Exactly what was measured, when and how.' },
      ] },
      { id: 'comprehensive', name: 'Comprehensive', kind: 'One-time · 3–4 weeks', price: 3500, unit: 'one-time', meta: 'Delivered once', items: [
        { t: '8 competitors', d: 'A full picture of your market.' },
        { t: 'Bilingual or multi-market', d: 'English and French, or several cities or regions.' },
        { t: 'AI answer sampling', d: 'How often each business is mentioned in AI answers.' },
        { t: 'Gap analysis and roadmap', d: 'Opportunities turned into a sequenced plan.' },
        { t: 'Findings workshop', d: 'A working session with your team on what to do next.' },
        { t: 'Methodology appendix', d: 'Exactly what was measured, when and how.' },
      ] },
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
