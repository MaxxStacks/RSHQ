export interface FaqGroup { id: string; title: string; items: { q: string; a: string }[] }

export const homeFaq: FaqGroup[] = [
  {
    id: 'differences', title: 'SEO, GEO, AEO and AIO',
    items: [
      { q: 'What is the difference between SEO, GEO, AEO and AIO?', a: 'SEO improves how your pages are crawled, understood and ranked in traditional search results. AEO structures content so search features and assistants can lift a direct, accurate answer from it. GEO focuses on being a credible, citable source when generative systems compose an answer. AIO is our umbrella programme: it coordinates the three and monitors how your business is represented across AI platforms. The disciplines share foundations, so we plan them together rather than selling them as separate guarantees.' },
      { q: 'Do I still need SEO if customers are asking AI assistants?', a: 'Yes. Many AI experiences draw on web search indexes and on the same signals that support organic visibility: crawlable pages, clear entities, consistent business facts and credible references. Strong SEO is usually the foundation that makes GEO and AEO work possible, not a competing investment.' },
    ],
  },
  {
    id: 'timeline', title: 'Timelines and results',
    items: [
      { q: 'How long before we see results?', a: 'It varies with your starting point, competition and how quickly changes are approved and implemented. Technical fixes can be reflected within weeks of being crawled; content and authority work typically compounds over several months. We set expectations per channel during discovery and report progress against agreed measures rather than promising dates.' },
      { q: 'Can you guarantee first-page rankings or AI recommendations?', a: 'No, and you should be cautious of anyone who does. Search engines and AI providers decide what they show using systems they do not publish. We control the quality of the work, the accuracy of your information and the measurement; we never promise a placement, citation or rich result.' },
    ],
  },
  {
    id: 'reporting', title: 'Reporting and measurement',
    items: [
      { q: 'What do your reports show?', a: 'Reports cover the measures agreed for your plan, such as tracked search positions, Search Console clicks and impressions, Google Business Profile interactions, listing accuracy, and sampled AI answers for agreed prompts. Each figure is labelled with its source and date. Anything sampled or estimated is marked as such.' },
      { q: 'How do you measure AI visibility?', a: 'We run an agreed set of prompts on selected AI platforms on a schedule and record whether, and how, your business is mentioned or cited. AI answers vary between sessions, locations and model versions, so we treat results as samples that reveal trends, not exact rankings.' },
    ],
  },
  {
    id: 'scope', title: 'Scope, languages and ownership',
    items: [
      { q: 'Do you work in English and French?', a: 'Yes. We plan bilingual visibility for Canadian markets, including separate language URLs, hreflang annotations and Québec French content conventions. French work is written for French-speaking customers rather than machine-translated.' },
      { q: 'Who owns the work you produce?', a: 'You do. Content, structured data, reports and configuration changes made on your properties belong to your business. Account access stays in your name; we work through delegated access that you can revoke at any time.' },
      { q: 'What is outside your scope?', a: 'We do not buy links, create fake reviews, publish undisclosed paid placements or manipulate listings. We do not manage paid advertising within these plans. If a request would breach a platform’s guidelines or your professional rules, we will say so and propose a compliant alternative.' },
    ],
  },
];
