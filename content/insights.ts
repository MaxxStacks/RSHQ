import type { Insight } from './types';

// Intelligence Centre editorial. Original, general-information articles.
// No invented statistics, studies or client examples. Not legal advice.

export const insights: Insight[] = [
  // ---------------------------------------------------------------------------
  {
    slug: "seo-geo-aeo-aio-explained",
    title: "SEO, GEO, AEO and AIO: what each discipline actually covers",
    kind: "Explainer",
    metaDescription:
      "A plain-language guide to SEO, GEO, AEO and AIO: what each term means, where they overlap and how to decide which work your business needs first.",
    readingMinutes: 6,
    published: "2026-11-02",
    summary:
      "New acronyms appear every time search changes. This explainer separates the four disciplines most often discussed today, shows where they overlap and explains how to decide which one deserves your attention first.",
    sections: [
      {
        heading: "Why the vocabulary multiplied",
        paragraphs: [
          "For most of the last two decades, being found online meant one thing: appearing in a list of search results. Search engine optimization described the work of earning a place in that list. Over time, results pages filled with maps, featured snippets, product panels and question boxes, and then generative AI systems began writing answers directly. Each change brought a new label, and with the labels came confusion about whether businesses needed several separate programmes or one.",
          "The honest answer is that the disciplines share a foundation and differ in emphasis. All of them depend on accurate, accessible, useful information about your business. They diverge in where that information is displayed, how it is selected and what you can reasonably measure. Understanding those differences helps you avoid paying twice for the same work, or neglecting a channel your customers actually use.",
        ],
      },
      {
        heading: "SEO: earning a place in search results",
        paragraphs: [
          "Search engine optimization is the practice of making a website easy for search engines to crawl and index, clearly relevant to the searches your customers make and credible enough to be shown. It has three broad components. Technical work ensures pages can be discovered, rendered and indexed. Content work ensures each important page matches a real search intent and answers it well. Authority work builds the external references and reputation that signal your business is trustworthy.",
          "SEO remains the base layer because many other systems, including several AI assistants, draw on web content that search engines have already crawled. A page that cannot be indexed, or that says little of substance, is unlikely to perform well in any channel. SEO is also the most measurable of the four, thanks to tools such as Google Search Console and Bing Webmaster Tools, which report impressions, clicks and indexing status directly.",
        ],
      },
      {
        heading: "AEO: being the clearest answer",
        paragraphs: [
          "Answer engine optimization focuses on questions. Many searches are phrased as questions, and search engines respond with featured snippets, People Also Ask boxes and other direct-answer formats. Voice assistants read answers aloud. AI tools summarize them. AEO is the work of researching the questions your prospects ask and publishing answers that are direct, accurate and easy to extract.",
          "In practice, AEO changes how content is structured more than what it is about. A good answer leads with the conclusion, adds conditions and context, and links to deeper information. Question research draws on search data, but also on the questions your sales and support teams hear every week. AEO overlaps heavily with content optimization; the distinction is that AEO starts from the question and decides where on your site it should be answered.",
        ],
      },
      {
        heading: "GEO: becoming a credible source for generated answers",
        paragraphs: [
          "Generative engine optimization concerns systems that write responses rather than list links: AI Overviews in Google Search, ChatGPT with search, Perplexity, Microsoft Copilot, Gemini and similar tools. Many of these systems retrieve web content at the time of the question and cite some of their sources. GEO aims to make your information easy to retrieve, verify and attribute, and to improve your presence in the third-party sources those systems tend to cite.",
          "GEO is the least predictable of the four disciplines. Providers do not publish how their systems choose sources, and the same question can produce different answers in different sessions. Responsible GEO therefore relies on sampling: running a consistent set of questions on a schedule, recording what each platform says and cites, and watching for trends rather than reacting to single screenshots.",
        ],
        bullets: [
          "Make key pages self-contained, factual and clearly attributed, with dates and authors where relevant.",
          "Identify which external domains appear repeatedly for your category, and make sure your information there is accurate.",
          "Correct inconsistencies about your business across the web, because contradictions increase the risk of inaccurate answers.",
        ],
      },
      {
        heading: "AIO: coordinating the whole AI picture",
        paragraphs: [
          "Artificial intelligence optimization is the broadest of the four terms and the least standardized. We use it to describe a coordinated programme that brings generative, answer and entity work together across all the AI platforms that matter to a business, with shared facts, governance and reporting. In some publications, AIO is used to mean optimizing for Google's AI Overviews specifically; when you see the term, check which definition is intended.",
          "The value of an AIO programme lies in coordination. Larger organizations often find that marketing, communications, legal and customer service each encounter AI-generated descriptions of the business in isolation. A single fact sheet, a single question set and a clear process for correcting errors prevent duplicated effort and contradictory responses.",
        ],
      },
      {
        heading: "Where they overlap, and where to start",
        paragraphs: [
          "The overlap is substantial. Clear, well-structured, accurate pages help search rankings, direct answers and generated responses alike. Consistent business information helps local search and AI descriptions. Earned references from credible sources help search authority and may increase the chance that a generative system encounters information about you. This is why a well-run SEO programme already contributes to the newer disciplines.",
          "The differences lie in measurement and emphasis. SEO can be measured directly with first-party data. AEO can be observed through search features. GEO and AIO depend on sampling, and every figure should come with its method and limitations. None of the four can guarantee a ranking, an answer box or a mention by an assistant, and any provider who promises one is describing something no one controls.",
          "For most businesses, the sensible order is to fix the foundation first: make sure your site is indexable, your key pages are genuinely useful and your business details are consistent. Then add question research and answer content. Then begin sampling AI platforms to learn where you stand before investing heavily in GEO. Organizations with many brands, locations or compliance obligations may benefit from coordinating everything under an AIO programme from the outset.",
        ],
      },
    ],
    related: ["seo", "geo", "aeo", "aio"],
  },

  // ---------------------------------------------------------------------------
  {
    slug: "how-ai-assistants-choose-businesses",
    title: "How AI assistants choose which businesses to mention: what is known and what isn't",
    kind: "Explainer",
    metaDescription:
      "What is publicly known about how AI assistants find and mention businesses, what remains undisclosed, and which practical steps are reasonable to take today.",
    readingMinutes: 6,
    published: "2026-11-16",
    summary:
      "When someone asks an assistant to recommend a supplier or a clinic, which businesses appear and why? Much is undisclosed. This article separates what providers have explained publicly from speculation, and sets out the steps that are reasonable regardless.",
    sections: [
      {
        heading: "The question every business is asking",
        paragraphs: [
          "Customers increasingly ask AI assistants questions they once typed into a search box: which accountant handles small business taxes nearby, what the best travel trailer is for a mid-size truck, who repairs heat pumps in a particular town. The assistant replies with a few names, a summary and sometimes links. Businesses understandably want to know how those names are chosen.",
          "The short answer is that no provider publishes a formula. OpenAI, Google, Microsoft, Anthropic, Perplexity and others describe their systems in general terms, but they do not disclose how they weigh sources or decide which businesses to name. Anyone who claims to know the exact selection criteria, or who guarantees inclusion, is overstating what is knowable. What we can do is describe the broad mechanics that providers have discussed publicly and reason carefully from them.",
        ],
      },
      {
        heading: "Two ways an assistant can know about you",
        paragraphs: [
          "A large language model learns patterns from the data it was trained on. If information about your business appeared in that data, the model may have absorbed some of it, accurately or not. Training data has a cut-off date, so recent changes such as a new location or a discontinued service may be missing or outdated. You cannot see what a model learned about you, and you cannot directly edit it.",
          "Many assistants also retrieve information at the time of the question. When an assistant searches the web, it queries an index, either its own or one operated by a search partner, retrieves a set of pages and composes an answer from them. Products that display citations are usually doing this. Retrieval matters because it is the part most influenced by content that exists on the web today, including your own website and the third-party pages that describe you.",
        ],
        bullets: [
          "Training data: broad, historical, not directly editable, may contain errors.",
          "Retrieval: current, drawn from web pages and indexes, influenced by what is published and crawlable now.",
          "Product context: location settings, conversation history and platform features can also shape responses.",
        ],
      },
      {
        heading: "What appears to matter",
        paragraphs: [
          "Because retrieval depends on finding relevant pages, the factors that make information findable in search also appear to matter here: pages that can be crawled, content that clearly addresses the question, and information presented in a way that is easy to quote. When an assistant cites sources, they are frequently a mix of business websites, directories, review platforms, publications and community forums. That suggests your presence on credible third-party sites matters, not just your own pages.",
          "Consistency is another reasonable consideration. If your hours, address, services and prices differ across your website, your listings and third-party profiles, a system assembling an answer has contradictory inputs, and the risk of an inaccurate response rises. Entity clarity, meaning that your organization is clearly distinguishable from similarly named businesses and consistently connected to its people, locations and offerings, reduces the chance of confusion.",
          "These are informed expectations based on how retrieval systems and search engines generally work, not confirmed ranking factors. Treat any list of precise AI ranking signals with scepticism.",
        ],
      },
      {
        heading: "What remains unknown",
        paragraphs: [
          "Several important questions have no public answer. We do not know how each provider weighs its sources against one another, whether and how reviews influence which businesses are named, how much personal context or location affects a given answer, or how often the underlying indexes are refreshed. Providers also change their models and products frequently, so observations from one quarter may not hold the next.",
          "Responses also vary. Asking the same question twice, on a different day, in a different region or with a different account can produce different businesses. This variability is a property of how these systems generate text, not a sign that something is broken. It means that a single screenshot proves very little, in either direction.",
        ],
      },
      {
        heading: "How to measure without fooling yourself",
        paragraphs: [
          "If you want to understand your position, measure it the way a researcher would. Define a fixed set of realistic questions in each language your customers use. Choose the platforms that matter to your audience. Run the questions on a schedule, record the date, platform, region and settings, and store the full responses with any citations. Over several rounds, patterns emerge: which businesses are mentioned consistently, which sources are cited repeatedly, and where descriptions of your business are inaccurate.",
          "Report the results as what they are: a sample. A statement such as mentioned in a certain share of sampled responses for a defined question set on a given date is meaningful. A single visibility score without a method is not.",
        ],
      },
      {
        heading: "Reasonable steps to take now",
        paragraphs: [
          "None of the following guarantees that an assistant will mention your business. Each one, however, improves the quality and consistency of the information those systems can find, and each one is also good practice for traditional search and for customers.",
        ],
        bullets: [
          "Make sure your website is crawlable and that key facts such as services, service areas, hours and contact methods appear in plain HTML text.",
          "Publish clear, specific answers to the questions prospects actually ask, with dates and named authors where expertise matters.",
          "Bring your business listings, directory entries and social profiles into agreement with one approved set of facts.",
          "Earn legitimate coverage from associations, publications and partners relevant to your field.",
          "Sample AI responses on a schedule, document inaccuracies and correct them at their likely sources.",
          "Avoid tactics that promise placement in AI answers through hidden text, mass-produced pages or fabricated reviews; they create risk without dependable benefit.",
        ],
      },
    ],
    related: ["geo", "aio", "ai-visibility-monitoring", "entity-optimization"],
  },

  // ---------------------------------------------------------------------------
  {
    slug: "structured-data-checklist-local-businesses",
    title: "A practical structured data checklist for local businesses",
    kind: "Checklist",
    metaDescription:
      "A step-by-step structured data checklist for local businesses: which schema.org types to use, what to include, how to validate and what markup cannot do.",
    readingMinutes: 6,
    published: "2026-11-24",
    summary:
      "Structured data helps search engines understand who you are, where you operate and what you offer. This checklist covers the types most local businesses need, the properties that matter, how to validate your work and the limits of what markup can achieve.",
    sections: [
      {
        heading: "What structured data is, and what it is not",
        paragraphs: [
          "Structured data is a standardized way of describing the content of a page so machines can interpret it without guessing. Most websites use the schema.org vocabulary, written as JSON-LD inside a script tag. Search engines use it to understand entities such as organizations, locations, products and articles, and some of it can make a page eligible for enhanced displays in search results.",
          "Structured data is not a ranking shortcut. Google has stated that it uses structured data to understand content and to enable certain features, not as a general ranking boost. Markup also does not guarantee any rich result: search engines decide whether to show one. And it must describe what is visible on the page. Marking up reviews, prices or services that users cannot see is against Google's guidelines and can result in a manual action.",
        ],
      },
      {
        heading: "Step 1: define your organization once",
        paragraphs: [
          "Start with a single, authoritative description of your business. Most local businesses should use the most specific LocalBusiness subtype that fits, such as Dentist, Plumber, AutoDealer or LegalService, because each subtype is also an Organization. Businesses without a public-facing location can use Organization instead. Publish this description on your home page or your about or contact page, and give it a stable identifier using the @id property so other markup can refer to it.",
        ],
        bullets: [
          "name: your legal or consistently used trading name, exactly as it appears on your signage and listings.",
          "url and logo: your canonical home page and a crawlable logo image.",
          "address: a PostalAddress with street, locality, region, postal code and country, matching your listings.",
          "telephone: the main number customers should call, in a consistent format.",
          "openingHoursSpecification: regular hours, plus special hours where applicable.",
          "geo: latitude and longitude for physical locations.",
          "sameAs: links to official profiles you control, such as your Google Business Profile, LinkedIn page or professional directory listing.",
          "areaServed: the cities or regions you genuinely serve, especially for service-area businesses.",
        ],
      },
      {
        heading: "Step 2: describe locations and services",
        paragraphs: [
          "If you have several locations, give each its own LocalBusiness entity on its own location page, with its own address, phone and hours, and link it to the parent organization using parentOrganization or a similar relationship. Do not repeat the head office address on every location page.",
          "For what you offer, the Service type can describe individual services with a name, description, provider and areaServed. Retailers and manufacturers may use Product with Offer details for items that are genuinely sold with visible prices. Keep service markup on the pages that actually describe those services, rather than listing every service in one block on the home page.",
        ],
        bullets: [
          "One LocalBusiness entity per real location, on that location's page.",
          "Service markup on each service page, connected to the provider by @id.",
          "Product and Offer markup only where price and availability are visible and current.",
          "BreadcrumbList on every page with a breadcrumb trail.",
          "Article or BlogPosting on editorial content, with author, datePublished and dateModified.",
        ],
      },
      {
        heading: "Step 3: be careful with FAQs, reviews and how-tos",
        paragraphs: [
          "Some markup types have become far less useful for most businesses. In 2023, Google limited FAQ rich results to a small set of well-known, authoritative government and health websites and stopped showing HowTo rich results. FAQPage markup remains valid schema.org vocabulary and causes no harm when it accurately reflects visible questions and answers, but most businesses should not expect it to change how their pages appear.",
          "Review markup requires similar caution. Google does not show star ratings for reviews that a business publishes about itself on its own site for LocalBusiness and Organization types. Marking up testimonials to try to obtain stars is not only ineffective; it can be treated as a policy violation.",
        ],
      },
      {
        heading: "Step 4: validate and monitor",
        paragraphs: [
          "Validation should be part of every release that touches templates. Two free tools cover most needs. Google's Rich Results Test shows which Google rich result types a page may be eligible for and flags errors that would prevent them. The Schema Markup Validator, maintained by schema.org, checks the markup against the full vocabulary, including types Google does not use for rich results. Use both: a page can be valid schema.org and still irrelevant to Google features, or eligible for a feature while carrying warnings.",
          "After launch, review the structured data and enhancement reports in Google Search Console. They show errors across the whole site, not just on the pages you tested. Recheck after any theme, plugin or platform update, because these frequently inject or remove markup without warning.",
        ],
        bullets: [
          "Test each template, not just one page, with both validators.",
          "Remove duplicate or conflicting markup added by themes, plugins or tag managers.",
          "Confirm that every marked-up value is visible on the page and accurate.",
          "Monitor Search Console reports monthly and after every site update.",
        ],
      },
      {
        heading: "Step 5: keep it accurate",
        paragraphs: [
          "The most common structured data problem is not a syntax error but outdated information: old hours, a former address, a discontinued service or a phone number that no longer works. Generate markup from the same data that powers your visible pages wherever possible, so a change in one place updates both. If your markup is hand-written, keep a short procedure listing where each value lives and who updates it.",
          "Accurate structured data, consistent business listings and clear visible content work together. None of them guarantees a ranking, a rich result or a mention by an AI assistant, but together they remove ambiguity about who you are and what you do, which is a sound foundation for every channel.",
        ],
      },
    ],
    related: ["schema", "local-seo", "entity-optimization", "technical-seo"],
  },

  // ---------------------------------------------------------------------------
  {
    slug: "citation-consistency-nap-accuracy",
    title: "Citation consistency: why NAP accuracy still matters",
    kind: "Guide",
    metaDescription:
      "Why consistent business name, address and phone details still matter for customers, local search and AI tools, and how to audit and maintain your listings.",
    readingMinutes: 5,
    published: "2026-12-01",
    summary:
      "Business listings are easy to set up and easy to forget. Inconsistent names, addresses and phone numbers cost real customers and blur the signals search engines and AI tools rely on. This guide explains why accuracy still matters and how to maintain it.",
    sections: [
      {
        heading: "What a citation is",
        paragraphs: [
          "In local search, a citation is any online mention of your business's core details, usually its name, address and phone number, often abbreviated as NAP. Citations appear in map services, general directories, industry associations, chambers of commerce, review platforms, social profiles, navigation apps and the data aggregators that supply information to many of these services. Some you created yourself; many were created automatically or by other people.",
          "Each citation is a small public statement about your business. When they agree, they reinforce one another. When they disagree, customers and machines have to decide which version to believe, and they do not always choose correctly.",
          "Not every citation carries the same weight. A complete, verified profile on a major map platform is seen by far more customers than an entry in an obscure directory, and a listing with a respected industry association signals legitimacy in a way a generic listing does not. Effort should follow that difference: accuracy on the platforms people actually use comes first, relevance to your field comes second, and sheer volume comes a distant last.",
        ],
      },
      {
        heading: "Why accuracy still matters",
        paragraphs: [
          "The most direct reason is practical. Customers use listings to call, navigate and check opening hours. An outdated phone number means a missed call; an old address means a wasted trip and possibly a negative review. These costs are invisible in most reports because the customer simply goes elsewhere.",
          "For search engines, consistent information is one of the ways they gain confidence that a business exists, operates where it says and is the same entity across different sources. Citation volume is not a powerful ranking lever on its own, and adding hundreds of low-quality directory listings will not transform your visibility. Consistency across the sources that matter, however, removes doubt and supports the profile that customers actually see.",
          "AI assistants add another reason. Systems that assemble answers from multiple sources can repeat whichever version of your details they encounter. Contradictory listings increase the chance that an assistant states an outdated address, the wrong hours or a former business name.",
        ],
      },
      {
        heading: "Where inconsistencies come from",
        paragraphs: [
          "Most inconsistencies are not careless; they are the residue of normal business changes. A move, a new phone system, a rebrand, a merger, a change in suite number or a switch to a tracking phone number can each leave dozens of outdated records. Data aggregators may continue to distribute old information long after you corrected it in one place. Public edits on map platforms can introduce errors, and duplicate listings appear when someone creates a new profile instead of claiming the existing one.",
        ],
        bullets: [
          "Relocations and suite changes not updated everywhere.",
          "Call tracking numbers used as the primary listing number.",
          "Abbreviations and name variations, such as Inc. versus none, or English versus French trading names.",
          "Duplicate listings created by staff, customers or automated systems.",
          "Closed or merged locations still marked as open.",
        ],
      },
      {
        heading: "How to audit your listings",
        paragraphs: [
          "Begin with a canonical record: the exact name, address, phone number, website, hours and categories that every listing should show, approved by someone with authority. For bilingual businesses, document which name and description each platform should display and whether French and English versions are supported.",
          "Then search systematically. Start with the platforms customers use most, such as Google Business Profile, Apple Business Connect, Bing Places, Facebook and the leading review sites in your industry. Continue with industry associations, regional directories and chambers of commerce. Search for your current and former phone numbers and addresses as well as your name, because outdated listings often appear under old details. Record every listing in a spreadsheet with its status and the discrepancy found.",
        ],
      },
      {
        heading: "Correcting and maintaining",
        paragraphs: [
          "Prioritize by impact. Claim and correct the major platforms first, because they influence what most customers see and often feed other services. Use each platform's own process for duplicates; most require a request to merge or remove, which can take time. Where a data aggregator distributes your information, correct it at that source to reduce the number of downstream errors.",
          "Maintenance matters as much as the initial cleanup. Recheck priority listings on a schedule, because public edits and data feeds can reintroduce errors. When your business changes, update the canonical record first and work through the listings in priority order. If you use a listing distribution service, understand what happens to your listings if you cancel, and keep ownership of major profiles in your own accounts.",
        ],
        bullets: [
          "Keep a single canonical record and change it first.",
          "Own the logins for every major listing; document who has access.",
          "Use a local, permanent number as the primary phone, and use tracking numbers only where platforms support them as secondary numbers.",
          "Schedule quarterly checks of priority listings and an annual full audit.",
        ],
      },
      {
        heading: "Keeping expectations realistic",
        paragraphs: [
          "Consistent citations are a foundation, not a strategy on their own. They support visibility in maps and local search, but relevance, distance and prominence, including reviews and the strength of your website, still determine which businesses appear for a given search. No amount of citation work guarantees a place in the local pack. What it does ensure is that when customers, search engines and AI tools find information about your business, that information is right.",
          "A useful test is simple: search for your business as a new customer would, on the platforms and assistants they use, and check whether every detail you see is correct. Anything wrong is a cost, however small, and it is usually fixable.",
        ],
      },
    ],
    related: ["citation-management", "local-seo", "entity-optimization", "reputation-management"],
  },

  // ---------------------------------------------------------------------------
  {
    slug: "bilingual-search-canada-english-french",
    title: "Bilingual search in Canada: getting English and French discovery right",
    kind: "Guide",
    metaDescription:
      "How to structure, localize and signal English and French content so each audience in Canada reaches the right version, with practical hreflang guidance.",
    readingMinutes: 6,
    published: "2026-12-08",
    summary:
      "Serving English and French audiences well takes more than translation. This guide covers URL structure, hreflang, Québec French conventions, language switching and the legal questions worth raising with counsel.",
    sections: [
      {
        heading: "Two audiences, two ways of searching",
        paragraphs: [
          "Canada's bilingual market is often treated as one audience with two dictionaries. In practice, English and French speakers frequently search differently: they use different terms, structure questions differently and respond to different local references. A Québec homeowner looking for a heat pump installer, a Montréal buyer researching a travel trailer and a Gatineau patient looking for a clinic each phrase their searches in ways that a literal translation of English keywords will often miss.",
          "Search engines try to serve each user the version of a page in their preferred language and region. They can only do that reliably if each language version exists as a distinct, crawlable page and if the relationships between versions are clearly signalled.",
        ],
      },
      {
        heading: "Choose a URL structure that keeps versions distinct",
        paragraphs: [
          "Each language version needs its own URL. Content that switches language based on cookies or browser settings while keeping the same URL is difficult for search engines to index in both languages, because crawlers typically see only one version. The common options are language subdirectories on one domain, such as /en/ and /fr/, subdomains, or separate domains.",
          "For most Canadian organizations, subdirectories on a single domain are the simplest to maintain, keep authority consolidated and make the relationship between versions obvious. Separate domains can make sense where the brands or legal entities genuinely differ. Whatever the choice, keep it consistent, and translate the URL slugs themselves where your platform allows, so French pages carry French paths.",
        ],
      },
      {
        heading: "Implement hreflang correctly",
        paragraphs: [
          "Hreflang annotations tell search engines which pages are equivalent versions for different languages or regions. They can be placed in the HTML head, in HTTP headers or in an XML sitemap. Google treats them as signals rather than directives, but when they are implemented correctly they help the right version appear for the right user. Bing has historically placed more weight on the content-language meta tag and the HTML lang attribute, so set those accurately as well.",
          "Most hreflang problems are mechanical. Each page must reference itself and every alternate, and every alternate must reference it back; missing return links cause annotations to be ignored. Codes must be valid: en-CA and fr-CA for Canadian English and French, or simply en and fr if a version serves all regions. Canonical tags must point to the page itself, not to another language version, or the annotations conflict.",
        ],
        bullets: [
          "Include a self-referencing hreflang entry on every page.",
          "Ensure every annotation is reciprocated by the page it points to.",
          "Use valid ISO language codes, optionally followed by ISO region codes.",
          "Add an x-default entry for the version shown when no language matches, often a language selector or the primary version.",
          "Never canonicalize one language version to another.",
          "Only list pages that actually exist in the other language; do not point to placeholders or empty translated routes.",
        ],
      },
      {
        heading: "Localize for Québec French, not just French",
        paragraphs: [
          "French content written for European audiences, or produced by unreviewed machine translation, often reads as foreign to Québec users. Vocabulary differs, as do conventions for dates, numbers, currency formatting and certain everyday terms. Québec French also has its own established terminology resources, including the Office québécois de la langue française's Grand dictionnaire terminologique, which many organizations use for consistent terms.",
          "Keyword research should be done separately in each language. Start from how French-speaking customers actually search, using French search data, sales conversations and customer questions, rather than translating an English keyword list. Some concepts are searched with an English loanword in everyday use even when a recommended French term exists; your content can acknowledge both where natural, while keeping the preferred term prominent.",
        ],
        bullets: [
          "Use fluent editors familiar with Canadian French for all published French content.",
          "Format numbers, prices and dates according to French conventions, for example a space before the dollar sign and a comma as decimal separator.",
          "Adapt examples, references and calls to action to the local audience.",
          "Keep business names, addresses and listings consistent across both languages.",
        ],
      },
      {
        heading: "Language switching and automatic redirects",
        paragraphs: [
          "A visible language switcher on every page, implemented as normal crawlable links to the equivalent page rather than to the home page, helps both users and search engines. Automatic redirects based on browser language or IP address are riskier: they can prevent users from choosing the version they prefer and can stop crawlers from reaching other versions. A gentle suggestion banner that lets users choose is usually a better approach. If redirects are required for business reasons, they should never block access to alternate versions.",
          "Remember the rest of the page as well. Titles, meta descriptions, image alternative text, structured data and form labels all need translating and localizing. A French page with English metadata or an English-only contact form sends mixed signals to search engines and creates friction for the customers you are trying to serve.",
        ],
      },
      {
        heading: "Legal considerations to review with counsel",
        paragraphs: [
          "Businesses operating in Québec should be aware that the Charter of the French Language, as amended in recent years, sets requirements that may apply to commercial publications, including websites, and to how French is presented relative to other languages. Whether and how these requirements apply depends on your organization, activities and audience. This article is general information, not legal advice, and the requirements should be reviewed with qualified counsel.",
          "From a search perspective, the practical goal aligns with good practice in any case: publish complete, high-quality French versions of the pages French-speaking customers need, make them easy to find and keep them as current as the English versions. A French site that lags months behind the English one serves neither customers nor search engines well. Correct structure and careful localization improve your chances of reaching each audience, although no implementation can guarantee rankings in either language.",
        ],
      },
    ],
    related: ["international-seo", "technical-seo", "content-optimization", "local-seo"],
  },
];

export const insightBySlug = (slug: string) => insights.find((i) => i.slug === slug);
