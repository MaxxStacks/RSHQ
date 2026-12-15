// Managed visibility plans. Scope is real; PRICES ARE PROVISIONAL (taken from the
// approved design boards) and are only displayed when PUBLIC_SHOW_PLAN_PRICES=true
// after owner confirmation. No checkout or recurring billing is enabled.
export interface Plan { id: string; name: string; for: string; provisionalMonthly: number; highlight?: boolean; includes: string[]; notIncluded: string[]; cadence: string }

export const plans: Plan[] = [
  {
    id: 'monitor', name: 'Visibility Monitor', provisionalMonthly: 199,
    for: 'Businesses that want a clear, recurring view of where they appear before committing to execution work.',
    includes: ['Tracked search positions for an agreed keyword set', 'Recurring AI-answer sampling for agreed prompts across selected platforms', 'Google Business Profile and core listing checks', 'Monthly plain-language visibility report', 'Quarterly recommendations call'],
    notIncluded: ['Implementation work on your website', 'Content production', 'Listing corrections'],
    cadence: 'Monthly reporting',
  },
  {
    id: 'foundation', name: 'Visibility Foundation', provisionalMonthly: 499,
    for: 'Single-location businesses that need the technical, local and structured-data fundamentals done properly.',
    includes: ['Everything in Monitor', 'Technical SEO audit and prioritized fix plan', 'Organization / LocalBusiness and service schema implementation', 'Core citation clean-up and consistency programme', 'Google Business Profile optimization', 'On-page optimization of priority pages'],
    notIncluded: ['Ongoing content programme', 'Digital PR and earned-mention outreach'],
    cadence: 'Monthly execution and reporting',
  },
  {
    id: 'growth', name: 'Visibility Growth', provisionalMonthly: 999, highlight: true,
    for: 'Competitive markets where search, answer engines and AI platforms all influence the buying decision.',
    includes: ['Everything in Foundation', 'SEO, GEO and AEO content programme built from question research', 'Entity optimization across your site and key profiles', 'AI visibility monitoring with competitor comparison', 'Bilingual EN/FR optimization where applicable', 'Monthly strategy session'],
    notIncluded: ['Multi-location rollouts beyond the agreed scope'],
    cadence: 'Monthly execution, reporting and strategy',
  },
  {
    id: 'authority', name: 'Visibility Authority', provisionalMonthly: 1999,
    for: 'Multi-location brands and category leaders building durable authority and competitive intelligence.',
    includes: ['Everything in Growth', 'Digital authority programme: original resources and earned references', 'Reputation and review-response programme', 'Competitive intelligence reporting', 'Multi-location citation and schema governance', 'Dedicated strategist'],
    notIncluded: ['Paid advertising management'],
    cadence: 'Monthly execution with dedicated strategist',
  },
];
