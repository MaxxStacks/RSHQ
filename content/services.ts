import type { Service } from './types';

// Service catalogue for Rank Sniper HQ.
// Every claim here describes work performed and what is reported. Nothing in this
// file promises rankings, placements, AI citations, rich results, traffic or revenue.

export const services: Service[] = [
  // ---------------------------------------------------------------------------
  {
    slug: "seo",
    name: "Search Engine Optimization",
    short: "SEO",
    group: "search-ai",
    flagship: true,
    media: "SEO-01",
    eyebrow: "SEO — Search Engine Optimization",
    headline: "Earn visibility where customers search",
    intent:
      "Commercial investigation: decision-makers comparing ongoing organic search programmes. Umbrella page for 'SEO services'. Overlaps with technical-seo (crawl, indexing, performance) and content-optimization (page-level rewriting); this page owns strategy, prioritization and the end-to-end programme and links down to those pages rather than competing for their terms.",
    keywords: [
      "SEO services",
      "search engine optimization company Canada",
      "SEO agency Québec",
      "organic search strategy",
      "SEO consultant for small business",
    ],
    metaTitle: "SEO Services for Canadian Businesses",
    metaDescription:
      "An organic search programme built on research, technical health, useful content and honest reporting. Strategy and execution for English and French markets.",
    summary:
      "Search engine optimization is the disciplined work of making your website easy to crawl, clearly relevant and genuinely useful for the searches your customers already make. We build a prioritized programme around your commercial goals, carry out the work with your team, and report on what changed and why.",
    problems: [
      {
        title: "Traffic without buyers",
        body:
          "Many sites attract visits for broad or informational terms while the pages that answer purchase-ready searches remain thin, buried or missing. Effort goes into volume rather than into the queries that lead to enquiries.",
      },
      {
        title: "Fragmented, reactive work",
        body:
          "Plugins, one-off audits and isolated blog posts rarely add up to a strategy. Without a shared priority list, developers, writers and marketers fix different things and nobody can say which changes mattered.",
      },
      {
        title: "No line of sight to outcomes",
        body:
          "Rank trackers report positions for a handful of keywords, but leadership needs to know whether organic search is producing qualified leads, calls and sales. That requires connecting search data to business data.",
      },
    ],
    deliverables: [
      {
        title: "Search opportunity research",
        body:
          "Keyword and intent research grouped by service, location and buying stage, mapped to existing pages or to gaps that need new pages.",
      },
      {
        title: "Site-wide SEO audit",
        body:
          "A prioritized review of indexing, architecture, internal links, page templates, metadata and content quality, with each issue rated by effort and expected relevance.",
      },
      {
        title: "Page-level recommendations",
        body:
          "Specific title, heading, copy and internal-link changes for priority pages, written so your team or ours can implement them directly.",
      },
      {
        title: "Competitive search review",
        body:
          "An assessment of which competitors appear for your priority searches, what their pages offer that yours do not, and where realistic openings exist.",
      },
      {
        title: "Quarterly roadmap",
        body:
          "A rolling plan that sequences technical fixes, content work and authority building so the highest-value changes ship first.",
      },
      {
        title: "Monthly performance reporting",
        body:
          "Search Console, analytics and conversion data summarized in plain language, with notes on what was implemented and what we are watching.",
      },
    ],
    process: [
      {
        title: "Discover",
        body:
          "We review your analytics, Search Console, site structure and sales priorities to understand where search demand meets your offer.",
      },
      {
        title: "Prioritize",
        body:
          "Findings become a ranked roadmap, weighed by commercial value, effort and dependency on development resources.",
      },
      {
        title: "Implement",
        body:
          "We ship approved changes directly or hand detailed specifications to your developers and writers, and we review the result before it goes live.",
      },
      {
        title: "Measure",
        body:
          "We track indexing, impressions, clicks and conversions for the affected pages and adjust the roadmap based on what the data shows.",
      },
    ],
    measurement: [
      "Indexed pages and crawl errors for priority sections",
      "Impressions, clicks and average position from Google Search Console and Bing Webmaster Tools",
      "Organic sessions that reach enquiry, call or purchase steps, where tracking is in place",
      "Implementation status of every roadmap item",
    ],
    limits:
      "No one can guarantee a specific ranking, position or traffic level in Google, Bing or any other search engine. Search engines change their systems frequently, competitors act independently and results vary by location, device and personal history. We commit to the quality and transparency of the work, not to positions we do not control.",
    faqs: [
      {
        q: "How long before SEO work shows results?",
        a: "It depends on how established your site is, how competitive your market is and how quickly changes can be implemented. Technical fixes can be reflected in indexing within weeks, while content and authority work usually takes several months to assess fairly. We set expectations per section of your site after the audit rather than quoting a universal timeline.",
      },
      {
        q: "Do you need access to our website?",
        a: "Read access to Google Search Console and analytics is essential for diagnosis. Content management access is helpful if you want us to implement changes, but it is not required. Many clients prefer that their own developers implement our specifications, and we work that way regularly. We never change production systems without written approval.",
      },
      {
        q: "How is this different from technical SEO or content optimization?",
        a: "This programme covers the whole of organic search: research, strategy, prioritization and reporting. Technical SEO is a focused engagement on crawling, rendering, indexing and performance. Content optimization focuses on rewriting and restructuring individual pages. Many clients start with the full programme, and some engage only one specialist service where the need is clear.",
      },
      {
        q: "Will you build links to our site?",
        a: "We do not buy links, run link networks or use automated outreach schemes, because those practices breach search engine guidelines and put your domain at risk. We do help you earn legitimate references through useful content, partnerships, associations and media relationships, which is covered in our digital authority service.",
      },
    ],
    related: ["technical-seo", "content-optimization", "local-seo", "competitive-intelligence"],
  },

  // ---------------------------------------------------------------------------
  {
    slug: "geo",
    name: "Generative Engine Optimization",
    short: "GEO",
    group: "search-ai",
    flagship: true,
    media: "GEO-01",
    eyebrow: "GEO — Generative Engine Optimization",
    headline: "Be a credible source for AI answers",
    intent:
      "Informational-to-commercial: marketers learning what GEO is and evaluating providers. Focuses on how generative systems retrieve and cite sources. Overlaps with aeo (answer formatting) and aio (cross-platform programme) and ai-visibility-monitoring (measurement only); this page owns source credibility and citation-readiness for generated responses.",
    keywords: [
      "generative engine optimization",
      "GEO services",
      "optimize for AI search",
      "get cited by ChatGPT",
      "AI Overviews optimization",
    ],
    metaTitle: "Generative Engine Optimization (GEO) Services",
    metaDescription:
      "Make your business a clear, credible source that generative AI systems can find and cite. Source audits, content structure and monitoring with no guarantees.",
    summary:
      "Generative search tools such as Google AI Overviews, ChatGPT search, Perplexity and Copilot assemble answers from sources they retrieve. Generative engine optimization makes your information easier to retrieve, verify and attribute, and tracks how your business appears in those answers over time.",
    problems: [
      {
        title: "Absent from generated answers",
        body:
          "Prospects increasingly ask an assistant to compare options before they visit any website. If your business is not described clearly in the sources those systems draw on, you may simply not be part of the conversation.",
      },
      {
        title: "Described inaccurately",
        body:
          "Generated responses sometimes repeat outdated prices, discontinued services or another company's details. Inconsistent information across the web increases the chance of these errors.",
      },
      {
        title: "No idea which sources matter",
        body:
          "Answers often cite directories, review sites, publications and forums rather than your own pages. Without knowing which sources recur for your category, it is hard to decide where to invest.",
      },
    ],
    deliverables: [
      {
        title: "Prompt and query set",
        body:
          "A documented set of realistic questions prospects ask about your category, location and offer, used consistently for testing and monitoring.",
      },
      {
        title: "Source and citation audit",
        body:
          "A record of which domains and pages generated answers cite for your query set, and how your business is described in each.",
      },
      {
        title: "Citation-ready content",
        body:
          "Recommendations to make key pages self-contained, factual and attributable: clear claims, dates, authorship, specifications and plain-language definitions.",
      },
      {
        title: "Third-party source plan",
        body:
          "A prioritized list of legitimate external sources to correct, complete or earn presence in, based on what the audit shows is actually referenced.",
      },
      {
        title: "Accuracy corrections",
        body:
          "Documentation of factual errors found in responses, traced back where possible to the sources that likely produced them, with correction steps.",
      },
      {
        title: "Periodic visibility snapshots",
        body:
          "Repeated sampling of the query set across selected platforms, recorded with dates and settings so changes can be compared honestly.",
      },
    ],
    process: [
      {
        title: "Define questions",
        body:
          "We agree on the commercial questions that matter, in English and French where relevant, and the platforms to sample.",
      },
      {
        title: "Sample and record",
        body:
          "We run the question set, capture responses and citations, and log the date, platform and settings used.",
      },
      {
        title: "Strengthen sources",
        body:
          "We improve your own pages and work on the external sources that recur, prioritizing accuracy and clarity.",
      },
      {
        title: "Re-sample",
        body:
          "We repeat the sampling on a fixed schedule and report changes, noting that responses vary between sessions.",
      },
    ],
    measurement: [
      "Share of sampled responses that mention your business, by platform and question group",
      "Domains cited alongside or instead of your own pages",
      "Factual accuracy of descriptions found in sampled responses",
      "Status of content and source improvements",
    ],
    limits:
      "No provider of generative AI publishes a formula for which sources it cites or which businesses it mentions, and responses vary between sessions, users and model versions. We cannot guarantee that any assistant will mention, cite or recommend your business. Our sampling is an indicator of visibility, not a complete measurement of every response a system produces.",
    faqs: [
      {
        q: "Is GEO different from SEO?",
        a: "They overlap substantially. Many generative systems retrieve content from the web, so pages that are crawlable and relevant for traditional search are also more available to them. GEO adds attention to how content is quoted and attributed, which third-party sources recur in answers, and how consistently your business is described across the web. It complements SEO rather than replacing it.",
      },
      {
        q: "Can you get our business recommended by ChatGPT?",
        a: "No one can guarantee that. Assistants choose what to include based on systems their providers do not disclose, and responses vary from one session to the next. What we can do is make accurate information about your business easier to find and verify, improve the sources that are actually cited for your category, and track whether mentions change over time.",
      },
      {
        q: "Which platforms do you sample?",
        a: "Typically Google AI Overviews and AI Mode where available in Canada, ChatGPT with search, Perplexity, Microsoft Copilot and Gemini, plus Claude where relevant. The final set depends on your audience and on what each platform makes available. We are independent and have no partnership with any of these providers.",
      },
      {
        q: "How do you measure something that changes every time?",
        a: "By sampling consistently. We use a fixed question set, record the date, platform and settings, and repeat the process on a schedule. The results show trends and patterns rather than permanent positions, and we present them that way. Single screenshots are never treated as proof of lasting visibility.",
      },
    ],
    related: ["aeo", "aio", "ai-visibility-monitoring", "entity-optimization"],
  },

  // ---------------------------------------------------------------------------
  {
    slug: "aeo",
    name: "Answer Engine Optimization",
    short: "AEO",
    group: "search-ai",
    flagship: true,
    media: "AEO-01",
    eyebrow: "AEO — Answer Engine Optimization",
    headline: "Answer the questions buyers ask",
    intent:
      "Informational-to-commercial: businesses wanting to appear for question-led searches (featured snippets, People Also Ask, voice, direct answers). Overlaps with content-optimization (page rewriting) and geo (generative citation); this page owns question research and direct-answer information architecture.",
    keywords: [
      "answer engine optimization",
      "AEO services",
      "featured snippet optimization",
      "optimize for voice search",
      "question-based content strategy",
    ],
    metaTitle: "Answer Engine Optimization (AEO) Services",
    metaDescription:
      "Question research and direct-answer content that helps search features, voice assistants and AI tools understand what your business does and for whom.",
    summary:
      "Answer engine optimization starts with the questions your prospects actually ask and builds clear, direct answers into your site's structure. It serves search features such as featured snippets and People Also Ask, voice assistants and the AI tools that summarize the web.",
    problems: [
      {
        title: "Answers buried in prose",
        body:
          "Useful information is often hidden in long paragraphs, PDFs or sales decks. Systems that extract direct answers have difficulty finding a clear statement to use.",
      },
      {
        title: "Questions nobody answered",
        body:
          "Sales and support teams hear the same pre-purchase questions every week, but the website does not address them. Prospects find the answers elsewhere, often on a competitor's page.",
      },
      {
        title: "FAQ pages that do not help",
        body:
          "Generic FAQ lists with vague answers add little. Without research, structure and specific answers, they neither satisfy readers nor give search features anything worth showing.",
      },
    ],
    deliverables: [
      {
        title: "Question research",
        body:
          "A catalogue of real questions drawn from search data, People Also Ask, forums, sales calls and support logs, grouped by topic and buying stage.",
      },
      {
        title: "Answer architecture",
        body:
          "A plan that decides where each question is answered: on a service page, a dedicated guide, a comparison page or a structured FAQ section.",
      },
      {
        title: "Direct-answer drafts",
        body:
          "Concise answers that lead with the conclusion, followed by context, conditions and links to deeper information.",
      },
      {
        title: "Comparison and definition pages",
        body:
          "Specifications for pages that answer 'what is', 'how much', 'which is better' and 'how does it work' questions honestly and specifically.",
      },
      {
        title: "Supporting markup review",
        body:
          "Recommendations for headings, lists, tables and, where appropriate, structured data that reflect the visible content accurately.",
      },
      {
        title: "Answer coverage tracker",
        body:
          "A living register of priority questions, where they are answered and whether search features currently show your page for them.",
      },
    ],
    process: [
      {
        title: "Collect questions",
        body:
          "We combine search tools with your own sales and support knowledge to build a realistic question set.",
      },
      {
        title: "Map answers",
        body:
          "Each question is assigned to the page best suited to answer it, avoiding duplicate answers that compete with each other.",
      },
      {
        title: "Write and structure",
        body:
          "We draft or edit answers with your subject experts so they remain accurate and reflect how you actually work.",
      },
      {
        title: "Review coverage",
        body:
          "We check which answers appear in search features and refine those that are unclear or incomplete.",
      },
    ],
    measurement: [
      "Number of priority questions with a clear, published answer",
      "Featured snippet and People Also Ask appearances observed for tracked questions",
      "Search Console impressions and clicks for question-led queries",
      "Engagement with answer sections, where analytics allow",
    ],
    limits:
      "Search engines decide independently whether to show a featured snippet, which page to use and whether to show any answer at all. Voice assistants and AI tools are equally independent. We cannot guarantee that a specific answer will be displayed, read aloud or quoted. We improve the clarity and completeness of your answers and report what we observe.",
    faqs: [
      {
        q: "What is the difference between AEO and GEO?",
        a: "AEO concentrates on questions and the direct answers that search features, voice assistants and AI tools can use. GEO concentrates on making your business a credible, citable source for generated responses, including the external sites those responses draw on. The two overlap, and many clients combine them, but AEO is primarily about your own content's question-and-answer structure.",
      },
      {
        q: "Does adding FAQ schema help?",
        a: "Structured data can help search engines interpret content, but it does not guarantee any display. Google restricted FAQ rich results in 2023 to a small set of authoritative government and health sites, so most businesses will not see them. We still recommend clear, visible question-and-answer content because it helps readers and the systems that summarize pages.",
      },
      {
        q: "Who writes the answers?",
        a: "We draft them, but accuracy depends on your expertise. A short interview or review session with the people who handle sales or service questions makes answers specific and trustworthy. Nothing is published without your approval, and regulated industries should have answers reviewed by whoever is responsible for compliance.",
      },
      {
        q: "Do you create content in French?",
        a: "Yes. French-language questions are researched separately rather than translated from English, because Québec and other francophone audiences often phrase questions differently. Answers are written for Canadian French conventions, use the terminology your French-speaking customers recognize, and are reviewed by a fluent editor before publication.",
      },
    ],
    related: ["content-optimization", "geo", "schema", "seo"],
  },

  // ---------------------------------------------------------------------------
  {
    slug: "aio",
    name: "Artificial Intelligence Optimization",
    short: "AIO",
    group: "search-ai",
    flagship: true,
    media: "AIO-01",
    eyebrow: "AIO — Artificial Intelligence Optimization",
    headline: "One programme across every AI platform",
    intent:
      "Commercial: organizations wanting a single managed programme for AI visibility across assistants and AI search features. Umbrella for the AI disciplines; geo (citation sources), aeo (answers), entity-optimization and ai-visibility-monitoring are components. This page owns the cross-platform, governed programme and should not target the individual discipline terms.",
    keywords: [
      "AI optimization services",
      "AI visibility agency",
      "optimize brand for AI assistants",
      "AI search optimization Canada",
      "brand visibility in ChatGPT Gemini Copilot",
    ],
    metaTitle: "AI Optimization (AIO) Across Platforms",
    metaDescription:
      "A coordinated programme for how your brand is found and described across AI assistants and AI search features, combining content, entities and monitoring.",
    summary:
      "Artificial intelligence optimization brings generative, answer and entity work together into one coordinated programme. We look at how your brand is represented across AI assistants and AI-powered search features, decide where effort will matter most, and keep the work governed and measurable.",
    problems: [
      {
        title: "Every platform behaves differently",
        body:
          "Assistants retrieve, summarize and attribute information in different ways. Treating them as one channel misses differences in which sources they use and how often they browse the web.",
      },
      {
        title: "Scattered experiments",
        body:
          "Teams test prompts informally, react to individual screenshots and make content changes without a baseline. The organization learns little and cannot explain what changed.",
      },
      {
        title: "Brand and compliance risk",
        body:
          "AI tools sometimes misstate prices, policies or qualifications. Marketing, legal and customer service need a shared process to identify and respond to inaccuracies.",
      },
    ],
    deliverables: [
      {
        title: "Platform landscape review",
        body:
          "An assessment of which AI assistants and AI search features matter for your audience, how each one sources information and what that implies for priorities.",
      },
      {
        title: "Baseline visibility study",
        body:
          "A dated record of how your brand and competitors are described across a fixed question set on each selected platform.",
      },
      {
        title: "Integrated roadmap",
        body:
          "A single plan combining generative source work, answer content, entity clarity and structured data, sequenced by impact and effort.",
      },
      {
        title: "Brand fact sheet",
        body:
          "A maintained set of approved facts about your organization, offer, locations and policies that anchors content and corrections everywhere.",
      },
      {
        title: "Governance playbook",
        body:
          "Roles and steps for identifying, escalating and correcting inaccurate AI-generated descriptions of your business.",
      },
      {
        title: "Quarterly executive review",
        body:
          "A concise briefing on observed changes, work completed, platform developments and recommended next steps.",
      },
    ],
    process: [
      {
        title: "Assess",
        body:
          "We select platforms, define the question set and capture a baseline of how your brand is currently represented.",
      },
      {
        title: "Align",
        body:
          "We agree on the approved facts, priorities and the teams responsible for each type of change.",
      },
      {
        title: "Optimize",
        body:
          "We carry out the generative, answer, entity and structured data work defined in the roadmap.",
      },
      {
        title: "Monitor",
        body:
          "We re-sample on a schedule, log inaccuracies and track whether changes coincide with observed improvements.",
      },
      {
        title: "Refine",
        body:
          "Each quarter we revisit platforms and priorities as providers release new features and change how they source answers.",
      },
    ],
    measurement: [
      "Mention and citation frequency by platform across the sampled question set",
      "Accuracy of brand descriptions against the approved fact sheet",
      "Competitor presence in the same sampled responses",
      "Completion of roadmap and correction tasks",
    ],
    limits:
      "AI platforms do not disclose how they select sources or decide which businesses to mention, and their behaviour changes with model updates. We cannot guarantee mentions, citations, recommendations or particular wording on any platform. Results are reported from sampling, which indicates trends rather than measuring every response.",
    faqs: [
      {
        q: "How does AIO relate to GEO and AEO?",
        a: "AIO is the umbrella programme. GEO focuses on becoming a credible cited source, AEO focuses on question-and-answer content, and entity work focuses on making your organization unambiguous. AIO coordinates all of these across the platforms that matter to you, with shared governance and reporting. Some clients engage a single discipline; larger organizations usually benefit from the coordinated approach.",
      },
      {
        q: "Which AI platforms are included?",
        a: "We typically consider Google AI Overviews and AI Mode, ChatGPT, Gemini, Microsoft Copilot, Perplexity and Claude, then narrow the list to the platforms your customers are likely to use. Availability and features differ by country and change often. We are not affiliated with or endorsed by any of these companies.",
      },
      {
        q: "What happens when an assistant gets our facts wrong?",
        a: "We document the response, identify the sources that likely contributed to the error, and correct what can be corrected: your own pages, business listings and third-party profiles. Some platforms also offer feedback mechanisms, which we use where appropriate. Corrections may take time to be reflected, and we cannot control when a provider updates its systems.",
      },
      {
        q: "Is this suitable for smaller businesses?",
        a: "Smaller businesses often benefit more from a focused engagement such as local SEO with citation management, or GEO for a defined set of questions. The full AIO programme suits organizations with several services, locations or brands, or with compliance requirements that call for formal governance. We recommend the smaller scope when it fits.",
      },
    ],
    related: ["geo", "aeo", "entity-optimization", "ai-visibility-monitoring"],
  },

  // ---------------------------------------------------------------------------
  {
    slug: "schema",
    name: "Schema & Structured Data",
    short: "Schema",
    group: "authority",
    flagship: true,
    media: "SCHEMA-01",
    eyebrow: "Schema — Structured Data",
    headline: "Describe your business in machine terms",
    intent:
      "Commercial/technical: businesses or developers seeking schema markup implementation (JSON-LD, LocalBusiness, Service, Product). Overlaps with entity-optimization (which uses markup as one tool among many) and technical-seo (implementation in templates); this page owns markup design, implementation and validation.",
    keywords: [
      "schema markup services",
      "structured data implementation",
      "JSON-LD for local business",
      "LocalBusiness schema",
      "schema.org consultant",
    ],
    metaTitle: "Schema Markup & Structured Data Services",
    metaDescription:
      "Accurate JSON-LD structured data for your organization, services, products and locations, validated and maintained. Markup that matches the visible page.",
    summary:
      "Structured data uses the schema.org vocabulary to describe your organization, services, products, locations and content in a format machines can read without guessing. We design a coherent markup model for your site, implement it in your templates, validate it and keep it accurate as your business changes.",
    problems: [
      {
        title: "Plugin markup that conflicts",
        body:
          "Themes, plugins and tag managers often each add their own markup. The result is duplicate organizations, contradictory addresses and entities that do not connect to each other.",
      },
      {
        title: "Markup that drifts from reality",
        body:
          "Hours, prices, staff and services change, but the structured data written two years ago does not. Inaccurate markup undermines trust and can breach search engine guidelines.",
      },
      {
        title: "No connected model",
        body:
          "Isolated snippets on individual pages do not explain how your organization, locations, services and people relate. Search and AI systems have to infer those relationships.",
      },
    ],
    deliverables: [
      {
        title: "Markup inventory",
        body:
          "A crawl-based record of every structured data block on your site, its source, its errors and its conflicts.",
      },
      {
        title: "Entity model",
        body:
          "A diagram and specification connecting Organization, LocalBusiness, Service, Product, Person, Article and other relevant types with stable identifiers.",
      },
      {
        title: "Template-level JSON-LD",
        body:
          "Production-ready JSON-LD for each page template, populated from your content management system rather than hand-coded per page.",
      },
      {
        title: "Validation report",
        body:
          "Results from Google's Rich Results Test and the Schema Markup Validator, with every error and warning resolved or explained.",
      },
      {
        title: "Change procedure",
        body:
          "A short guide for keeping markup accurate when hours, services, locations or prices change.",
      },
      {
        title: "Search Console monitoring",
        body:
          "Ongoing review of structured data reports and enhancements in Search Console, with fixes when new issues appear.",
      },
    ],
    process: [
      {
        title: "Inventory",
        body:
          "We crawl your site and record all existing markup, including what plugins and tag managers inject.",
      },
      {
        title: "Model",
        body:
          "We design how your entities connect, choosing types and properties that reflect what is actually on each page.",
      },
      {
        title: "Implement",
        body:
          "We supply or deploy template-level JSON-LD and remove conflicting legacy markup with your approval.",
      },
      {
        title: "Validate",
        body:
          "We test every template, monitor Search Console and correct issues as content evolves.",
      },
    ],
    measurement: [
      "Valid, error-free structured data items by template",
      "Structured data issues reported in Google Search Console",
      "Rich result appearances observed, reported as observations rather than targets",
      "Accuracy of markup against the visible page and your approved business facts",
    ],
    limits:
      "Valid structured data does not guarantee rich results, higher rankings or inclusion in AI-generated answers. Search engines decide whether to use markup, and Google has narrowed several rich result types in recent years, including FAQ and HowTo. We deliver accurate, valid markup that reflects your content; how it is displayed is outside anyone's control.",
    faqs: [
      {
        q: "Will schema markup give us star ratings in search results?",
        a: "Not necessarily. Google restricts review snippets, and self-serving reviews of your own business on your own site are not eligible for star ratings in its results. Other rich result types have their own eligibility rules. We implement markup accurately and tell you plainly which displays, if any, your pages may be eligible for.",
      },
      {
        q: "Which schema types do most businesses need?",
        a: "Most need a well-defined Organization or a specific LocalBusiness subtype, WebSite, Service or Product where applicable, BreadcrumbList, and Article for editorial content. Multi-location businesses need a separate location entity for each address. The right set depends on what your pages genuinely contain, because markup should describe visible content.",
      },
      {
        q: "Do you use a plugin or custom code?",
        a: "Whichever is most maintainable for your platform. On WordPress, a well-configured plugin can be adequate if it is the only source of markup. For custom or headless sites, we generate JSON-LD from your content data in the templates. The key requirement is one consistent source of truth.",
      },
      {
        q: "Does structured data help with AI assistants?",
        a: "Providers have not published how, or whether, their assistants use schema.org markup. Structured data clearly helps traditional search engines interpret pages, and well-organized, consistent information is easier for any system to process. We treat it as one part of making your business unambiguous, not as a lever for AI visibility on its own.",
      },
    ],
    related: ["entity-optimization", "technical-seo", "local-seo", "aeo"],
  },

  // ---------------------------------------------------------------------------
  {
    slug: "citation-management",
    name: "Citation Management",
    short: "Citations",
    group: "authority",
    flagship: true,
    media: "CIT-01",
    eyebrow: "Citations — Business Listing Management",
    headline: "Consistent details everywhere you are listed",
    intent:
      "Commercial: businesses needing listing cleanup and ongoing directory management (NAP consistency, duplicates, data aggregators). Overlaps with local-seo (which uses citations as one input) and reputation-management (reviews on the same platforms); this page owns listing data accuracy, not reviews or Google Business Profile strategy.",
    keywords: [
      "citation management service",
      "business listing management Canada",
      "NAP consistency audit",
      "fix duplicate business listings",
      "local citation cleanup",
    ],
    metaTitle: "Citation Management & Business Listing Cleanup",
    metaDescription:
      "Audit, correct and maintain your business name, address, phone and service details across directories, maps and industry sites in English and French.",
    summary:
      "Your business details appear across maps, directories, social platforms, industry associations and data aggregators. When those records disagree, customers and machines lose confidence. We find every listing we can, correct and consolidate them, and monitor them so errors do not quietly return.",
    problems: [
      {
        title: "Old addresses and numbers",
        body:
          "Moves, rebrands and phone system changes leave a trail of outdated listings. Customers call disconnected numbers or drive to former locations.",
      },
      {
        title: "Duplicate listings",
        body:
          "Duplicates split reviews and signals across multiple records and confuse search engines about which one is authoritative.",
      },
      {
        title: "Missing industry presence",
        body:
          "General directories are covered, but the associations, marketplaces and niche directories your buyers actually consult are not, or show incomplete information.",
      },
    ],
    deliverables: [
      {
        title: "Listing audit",
        body:
          "A spreadsheet of every listing found for each location, with name, address, phone, website, hours and category compared against your approved record.",
      },
      {
        title: "Canonical business record",
        body:
          "The approved name, address, phone, URL, hours, categories and descriptions in English and French, used as the reference for all corrections.",
      },
      {
        title: "Corrections and claims",
        body:
          "Claiming, updating or requesting correction of listings on major platforms, with a log of each submission and its outcome.",
      },
      {
        title: "Duplicate resolution",
        body:
          "Identification of duplicate listings and requests to merge or remove them through each platform's own process.",
      },
      {
        title: "Industry directory plan",
        body:
          "A shortlist of relevant, legitimate industry and regional directories, with recommendations on which are worth joining.",
      },
      {
        title: "Ongoing monitoring",
        body:
          "Scheduled re-checks of priority listings to catch user-suggested edits, data aggregator overwrites and new duplicates.",
      },
    ],
    process: [
      {
        title: "Confirm facts",
        body:
          "We agree on the canonical record for each location, including bilingual names and descriptions where applicable.",
      },
      {
        title: "Audit",
        body:
          "We search major platforms, aggregators and industry directories and record every discrepancy.",
      },
      {
        title: "Correct",
        body:
          "We claim and update listings or submit corrections, prioritizing the platforms customers use most.",
      },
      {
        title: "Monitor",
        body:
          "We re-check on a schedule and fix regressions, reporting what changed and what remains pending.",
      },
    ],
    measurement: [
      "Listings audited, corrected, pending and unresolved, by platform",
      "Duplicates identified and the status of each removal or merge request",
      "Consistency of name, address and phone across priority platforms",
      "New discrepancies detected during monitoring",
    ],
    limits:
      "We do not control third-party platforms. Some correct records quickly, some take weeks, and some ignore requests or allow public edits that reintroduce errors. Consistent citations support local visibility but do not guarantee map pack placement, rankings or calls. We report the true status of every listing rather than a single completion score.",
    faqs: [
      {
        q: "Do citations still matter for local search?",
        a: "Consistent business information remains one of many signals that help search engines and AI tools trust that your business exists where you say it does. More importantly, customers use these listings directly. Accurate details prevent missed calls and wasted trips. Citations are a foundation, not a ranking shortcut.",
      },
      {
        q: "Do you use automated listing networks?",
        a: "We may use a reputable listing distribution service where it saves time, but we do not rely on it alone. Some services remove your listings when the subscription ends. We prefer to claim major listings in your own name so you retain control, and we document exactly which accounts were created and who owns them.",
      },
      {
        q: "How do you handle bilingual business names?",
        a: "If your business legitimately operates under both an English and a French name, we document which name each platform should show and where both are supported. Consistency matters more than any particular choice. We follow your registered names and do not invent variations to target extra keywords, which platforms treat as spam.",
      },
      {
        q: "How long does a cleanup take?",
        a: "Claiming and updating major platforms often takes a few weeks, while duplicate removal and aggregator corrections can take several months depending on the platform. Businesses with many locations or a history of moves take longer. We provide a live status log so you always know what is complete and what is waiting on a third party.",
      },
    ],
    related: ["local-seo", "entity-optimization", "reputation-management", "schema"],
  },

  // ---------------------------------------------------------------------------
  {
    slug: "local-seo",
    name: "Local SEO",
    short: "Local SEO",
    group: "search-ai",
    flagship: true,
    media: "LOCAL-01",
    eyebrow: "Local SEO — Maps and Nearby Search",
    headline: "Be visible in the markets you serve",
    intent:
      "Commercial, local: businesses with physical locations or service areas wanting visibility in Google Maps, the local pack and 'near me' searches. Overlaps with citation-management (listing data) and reputation-management (reviews); this page owns Google Business Profile, location pages, local relevance and geographic visibility analysis.",
    keywords: [
      "local SEO services",
      "Google Business Profile optimization",
      "local SEO Québec",
      "rank in Google Maps",
      "near me search optimization",
    ],
    metaTitle: "Local SEO & Google Business Profile Services",
    metaDescription:
      "Google Business Profile, location pages, local relevance and legitimate reviews for businesses serving specific cities and regions across Canada.",
    summary:
      "Local SEO helps nearby customers find you when they search for what you offer in your area. We improve your Google Business Profile, location pages and local relevance, support a legitimate review process, and show you where you are visible across your service area and where you are not.",
    problems: [
      {
        title: "Visible next door, invisible across town",
        body:
          "Local results depend heavily on the searcher's location. A business may appear for searches near its address and be absent a few kilometres away, inside its own service area.",
      },
      {
        title: "Neglected business profiles",
        body:
          "Incomplete categories, generic descriptions, missing services and outdated photos leave a Google Business Profile underused, even though it is often the first thing prospects see.",
      },
      {
        title: "Thin location pages",
        body:
          "Multi-location and service-area businesses often publish near-identical city pages that offer nothing specific about the location, its team or its services.",
      },
    ],
    deliverables: [
      {
        title: "Google Business Profile optimization",
        body:
          "Category selection, services, attributes, descriptions, photos, hours and booking links reviewed and improved for each location, within Google's guidelines.",
      },
      {
        title: "Geographic visibility analysis",
        body:
          "Grid-based sampling of local results across your service area for priority searches, shown as a map so gaps are easy to see.",
      },
      {
        title: "Location page specifications",
        body:
          "Requirements for genuinely local pages: address, directions, service area, local staff and specific services, with structured data.",
      },
      {
        title: "Review process design",
        body:
          "A compliant process for asking every customer for feedback and responding to reviews, without gating, incentives or fake reviews.",
      },
      {
        title: "Local competitor review",
        body:
          "A comparison of the profiles that appear in your local results, including categories, review volume and the content they publish.",
      },
      {
        title: "Profile activity plan",
        body:
          "A schedule for posts, photos, product and service updates and question monitoring on your profiles.",
      },
    ],
    process: [
      {
        title: "Baseline",
        body:
          "We audit each profile and location page and run an initial geographic visibility sample.",
      },
      {
        title: "Fix foundations",
        body:
          "We correct profile details, categories and listings and improve location pages.",
      },
      {
        title: "Build relevance",
        body:
          "We add genuinely local content, support review requests and strengthen local references such as associations and community sponsors.",
      },
      {
        title: "Re-sample",
        body:
          "We repeat the geographic sampling and compare results, noting the factors outside our control.",
      },
    ],
    measurement: [
      "Geographic visibility samples for priority searches across the service area",
      "Google Business Profile performance data: searches, views, calls, direction requests and website clicks",
      "Review volume, rating trends and response rate",
      "Location page traffic and enquiries, where tracking exists",
    ],
    limits:
      "Google's local results depend on relevance, distance and prominence, and distance from the searcher is something no one can change. We cannot guarantee a position in the local pack or on Google Maps. Google also suspends or edits profiles at its own discretion. We work within its guidelines and report results honestly, including areas where visibility is limited by distance.",
    faqs: [
      {
        q: "Can you get us into the map pack?",
        a: "We cannot guarantee it. Google's local results weigh relevance, distance and prominence, and the searcher's location matters a great deal. What we can do is make your profile complete and accurate, strengthen local relevance and reputation, and show you exactly where you are and are not visible so investment goes where it has a reasonable chance of helping.",
      },
      {
        q: "What does the heatmap show?",
        a: "It shows the results of sampling a search from many points on a grid across your service area at a specific time. Each point records whether and where your profile appeared. It is a useful snapshot of geographic coverage, not a permanent ranking, because local results vary with time, device and searcher behaviour. Demonstration maps on this site are illustrative.",
      },
      {
        q: "Can we ask customers for reviews?",
        a: "Yes, and you should ask consistently. What you must not do is offer incentives, ask only satisfied customers, write reviews yourself or buy them. Those practices breach platform policies and, in Canada, may raise issues under the Competition Act's rules on misleading representations. We help you build a fair, repeatable request process.",
      },
      {
        q: "We serve customers at their homes. Do we need an address?",
        a: "Service-area businesses can hide their address on Google Business Profile and define a service area instead, but they still need a real location from which they operate. Virtual offices and mailboxes generally breach Google's guidelines. We help you configure the profile correctly for how you actually work.",
      },
    ],
    related: ["citation-management", "reputation-management", "schema", "seo"],
  },

  // ---------------------------------------------------------------------------
  {
    slug: "technical-seo",
    name: "Technical SEO",
    short: "Technical SEO",
    group: "search-ai",
    flagship: false,
    media: "SEO-01",
    eyebrow: "Technical SEO — Crawl, Render, Index",
    headline: "A site search engines can process",
    intent:
      "Commercial/technical: teams with crawling, indexing, rendering, migration or Core Web Vitals problems. Narrower than seo (umbrella programme); does not cover keyword strategy or copywriting. Overlaps with schema in template implementation only.",
    keywords: [
      "technical SEO audit",
      "technical SEO services",
      "website migration SEO",
      "Core Web Vitals optimization",
      "indexing issues fix",
    ],
    metaTitle: "Technical SEO Audits, Migrations & Core Web Vitals",
    metaDescription:
      "Crawling, rendering, indexing, site architecture and Core Web Vitals reviewed by specialists, with developer-ready fixes and safe website migration support.",
    summary:
      "Technical SEO makes sure search engines can discover, render and index the pages that matter, and that the site is fast and stable for visitors. We diagnose infrastructure, templates and JavaScript rendering, then write specifications your developers can act on.",
    problems: [
      {
        title: "Important pages not indexed",
        body:
          "Pages marked 'Crawled – currently not indexed' or 'Discovered – currently not indexed' in Search Console, canonical conflicts and faceted navigation can keep valuable content out of search.",
      },
      {
        title: "JavaScript rendering gaps",
        body:
          "Sites built with client-side frameworks sometimes deliver little meaningful HTML, leaving content and links dependent on rendering that may be delayed or incomplete.",
      },
      {
        title: "Risky migrations and redesigns",
        body:
          "Domain changes, platform moves and URL restructures without a redirect plan regularly cause sustained losses in organic visibility.",
      },
    ],
    deliverables: [
      {
        title: "Technical audit",
        body:
          "A crawl and log-informed review of status codes, canonicals, robots directives, sitemaps, redirects, duplication, pagination and internal linking.",
      },
      {
        title: "Rendering analysis",
        body:
          "A comparison of raw and rendered HTML for key templates, identifying content and links that depend on client-side JavaScript.",
      },
      {
        title: "Core Web Vitals review",
        body:
          "Lab and field data for LCP, INP and CLS by template, with specific causes and development recommendations.",
      },
      {
        title: "Indexation plan",
        body:
          "Decisions on which URL patterns should be indexed, consolidated or excluded, and how to implement them.",
      },
      {
        title: "Migration support",
        body:
          "URL mapping, redirect rules, pre-launch staging checks and post-launch monitoring for redesigns and platform changes.",
      },
      {
        title: "Developer tickets",
        body:
          "Issues written as actionable tickets with acceptance criteria, ready for your backlog.",
      },
    ],
    process: [
      {
        title: "Crawl",
        body:
          "We crawl the site, review Search Console and, where available, server logs to see how bots actually behave.",
      },
      {
        title: "Diagnose",
        body:
          "We trace each problem to its template, configuration or code cause rather than listing symptoms.",
      },
      {
        title: "Specify",
        body:
          "We write prioritized tickets with acceptance criteria and review them with your developers.",
      },
      {
        title: "Verify",
        body:
          "We test fixes in staging and production and monitor indexing and performance data afterwards.",
      },
    ],
    measurement: [
      "Indexed versus submitted URLs for priority sections",
      "Crawl errors, redirect chains and canonical conflicts over time",
      "Core Web Vitals field data from the Chrome UX Report, where sufficient data exists",
      "Ticket completion and verified fixes",
    ],
    limits:
      "Fixing technical problems removes barriers; it does not guarantee rankings or traffic, because relevance and authority still matter. Search engines also choose not to index some pages even when they are technically sound. Implementation depends on your development resources, and we cannot guarantee outcomes for changes that are not deployed.",
    faqs: [
      {
        q: "Do you implement fixes or just recommend them?",
        a: "Both are possible. Most clients have their own developers or platform vendors, so we provide detailed tickets and review the work. Where we have appropriate access and approval, we can implement configuration changes, redirects and template updates directly. Every production change is approved in writing and documented.",
      },
      {
        q: "Can you help with a website migration?",
        a: "Yes. Migration support is one of the most valuable technical engagements because mistakes are costly. We map old URLs to new ones, write redirect rules, test the staging site, check launch-day configuration and monitor indexing afterwards. Some temporary fluctuation is common after any migration, and we cannot promise there will be none.",
      },
      {
        q: "Are Core Web Vitals a ranking factor?",
        a: "Google has said page experience signals, including Core Web Vitals, are used by its ranking systems, but relevance remains far more important. Good performance matters primarily because slow, unstable pages frustrate visitors. We prioritize performance work by its effect on users and conversions as well as search.",
      },
      {
        q: "How is this different from your SEO programme?",
        a: "Technical SEO deals with infrastructure: crawling, rendering, indexing, architecture and performance. It does not include keyword strategy, copywriting or authority building. Our full SEO programme includes a technical component, so technical SEO as a separate engagement suits teams with a specific problem or a migration ahead.",
      },
    ],
    related: ["seo", "schema", "content-optimization", "international-seo"],
  },

  // ---------------------------------------------------------------------------
  {
    slug: "entity-optimization",
    name: "Entity Optimization",
    short: "Entities",
    group: "authority",
    flagship: false,
    media: "SCHEMA-01",
    eyebrow: "Entity Optimization — Knowledge and Identity",
    headline: "Make your organization unmistakable",
    intent:
      "Informational-to-commercial: brands that are confused with others, lack a knowledge panel or are described inconsistently. Overlaps with schema (markup is one tool here) and citation-management (listing data); this page owns identity disambiguation, knowledge graph sources and sameAs connections across authoritative profiles.",
    keywords: [
      "entity optimization",
      "entity SEO",
      "knowledge panel for business",
      "brand entity disambiguation",
      "knowledge graph optimization",
    ],
    metaTitle: "Entity Optimization & Knowledge Graph Clarity",
    metaDescription:
      "Help search engines and AI systems recognize your organization, people, products and locations as distinct, connected entities, consistently described online.",
    summary:
      "Search engines and AI systems increasingly understand the web as entities: organizations, people, places and products, connected by relationships. Entity optimization makes sure your organization is recognized as a distinct entity, described consistently and connected to the authoritative sources that confirm who you are.",
    problems: [
      {
        title: "Confused with another business",
        body:
          "A similar name, a former brand or a shared acronym leads search and AI tools to merge your organization with another or to attribute their details to you.",
      },
      {
        title: "No recognized identity",
        body:
          "Without consistent references in authoritative sources, systems may not treat your organization as a known entity, so branded searches show fragmented or incomplete information.",
      },
      {
        title: "Disconnected people and products",
        body:
          "Founders, experts, brands and product lines exist online, but nothing makes clear that they belong to your organization.",
      },
    ],
    deliverables: [
      {
        title: "Entity audit",
        body:
          "A review of how your organization appears in branded search, knowledge panels, AI responses and major reference sources.",
      },
      {
        title: "Identity reference document",
        body:
          "The definitive description of your organization, its legal and trading names, founding facts, locations, leadership and offerings, ready to use everywhere.",
      },
      {
        title: "Profile alignment",
        body:
          "Recommendations to align official profiles, such as professional networks, registries, associations and industry databases, with the reference document.",
      },
      {
        title: "sameAs and markup connections",
        body:
          "Structured data linking your organization to its official profiles and connecting people, products and locations with stable identifiers.",
      },
      {
        title: "About and author pages",
        body:
          "Specifications for pages that clearly explain who you are, who is behind the work and how to verify it.",
      },
      {
        title: "Disambiguation plan",
        body:
          "Specific steps to separate your organization from similarly named entities in search and reference sources.",
      },
    ],
    process: [
      {
        title: "Identify",
        body:
          "We find how your organization is currently recognized and where it is confused, fragmented or missing.",
      },
      {
        title: "Define",
        body:
          "We agree on the approved identity facts and the relationships between your organization, people and offerings.",
      },
      {
        title: "Connect",
        body:
          "We align profiles, publish clear identity pages and add markup that links everything together.",
      },
      {
        title: "Review",
        body:
          "We recheck branded search, knowledge panels and sampled AI responses for changes over time.",
      },
    ],
    measurement: [
      "Accuracy of branded search results and any knowledge panel shown",
      "Consistency of identity facts across official and third-party profiles",
      "Sampled AI descriptions of the organization compared with the reference document",
      "Completion of profile alignment tasks",
    ],
    limits:
      "Search engines decide whether to show a knowledge panel and what it contains, and some reference sources, such as Wikipedia, have independent notability and editing rules that we will not circumvent. We cannot guarantee a knowledge panel, a specific description or recognition by any AI system. We improve the clarity and consistency of the information those systems rely on.",
    faqs: [
      {
        q: "Can you get us a Google knowledge panel?",
        a: "No one can guarantee a knowledge panel; Google generates them automatically when its systems have enough confidence about an entity. What we can do is make your identity consistent and verifiable across the sources Google and others rely on. If a panel already exists, we can help you claim it through Google's verification process and suggest corrections.",
      },
      {
        q: "Will you create a Wikipedia page for us?",
        a: "No. Wikipedia has strict notability and conflict-of-interest rules, and paid editing without disclosure violates its terms. Organizations that are genuinely notable tend to be covered there through independent sources. We focus on the sources you legitimately control or can update, such as registries, associations and your own website.",
      },
      {
        q: "How is this different from schema markup?",
        a: "Schema markup is one tool used in entity optimization. Entity work is broader: it includes consistent identity facts, official profiles, about and author pages, third-party references and disambiguation from similar organizations. Markup helps connect these pieces, but without consistent information elsewhere it has limited effect.",
      },
      {
        q: "Why does this matter for AI assistants?",
        a: "When an assistant describes your organization, it relies on whatever information it has learned or retrieved. If that information is contradictory or attached to the wrong entity, the description can be wrong. Clear, consistent identity information reduces that risk, although no one can control exactly what an assistant says.",
      },
    ],
    related: ["schema", "citation-management", "digital-authority", "aio"],
  },

  // ---------------------------------------------------------------------------
  {
    slug: "digital-authority",
    name: "Digital Authority Building",
    short: "Authority",
    group: "authority",
    flagship: false,
    media: "AUTH-01",
    eyebrow: "Digital Authority — Earned Credibility",
    headline: "Earn references worth having",
    intent:
      "Commercial: businesses seeking legitimate link building, digital PR and expertise signals. Explicitly excludes paid link schemes. Overlaps with reputation-management (reviews and sentiment) and content-optimization (on-site quality); this page owns earned off-site references, expertise publishing and digital PR.",
    keywords: [
      "digital PR services Canada",
      "ethical link building",
      "earn backlinks legitimately",
      "brand authority online",
      "thought leadership content",
    ],
    metaTitle: "Digital Authority Building & Ethical Digital PR",
    metaDescription:
      "Earn legitimate references from publications, associations and partners through useful research, expertise and relationships. No paid links or link schemes.",
    summary:
      "Authority online is earned the same way it is earned offline: by being useful, credible and visible to the people who matter in your field. We help you publish work worth referencing, build relationships with relevant publications and organizations, and demonstrate the expertise behind your business.",
    problems: [
      {
        title: "Expertise that stays private",
        body:
          "Your team knows the industry deeply, but that knowledge lives in meetings and proposals rather than in content that others can reference.",
      },
      {
        title: "Risky link offers",
        body:
          "Inexpensive link packages and private blog networks promise quick results and leave domains exposed to manual actions and algorithmic devaluation.",
      },
      {
        title: "Invisible in your own industry",
        body:
          "Associations, trade publications and local media cover your competitors but not you, because no one has made the case for why your perspective matters.",
      },
    ],
    deliverables: [
      {
        title: "Authority audit",
        body:
          "An assessment of your existing backlink profile, mentions, author presence and risky links that may need attention.",
      },
      {
        title: "Linkable asset plan",
        body:
          "Ideas for genuinely useful resources, such as original guides, tools, data you can legitimately publish or practical templates, ranked by relevance and effort.",
      },
      {
        title: "Digital PR outreach",
        body:
          "Personalized pitches to relevant journalists, editors and creators, based on real stories and expertise rather than mass emails.",
      },
      {
        title: "Relationship mapping",
        body:
          "A list of associations, suppliers, partners, educational and community organizations where a legitimate reference is appropriate.",
      },
      {
        title: "Expert profiles",
        body:
          "Author pages, bios and speaking or contribution opportunities that make the people behind your business visible and verifiable.",
      },
      {
        title: "Mention tracking",
        body:
          "Monitoring of new links and unlinked brand mentions, with follow-up where appropriate.",
      },
    ],
    process: [
      {
        title: "Assess",
        body:
          "We review your current references and identify where credible recognition is realistic.",
      },
      {
        title: "Create",
        body:
          "We produce or help your experts produce resources and stories worth citing.",
      },
      {
        title: "Reach out",
        body:
          "We contact relevant people and organizations individually, with a clear reason why the material helps their audience.",
      },
      {
        title: "Track",
        body:
          "We record coverage, links and mentions earned and refine the approach based on what resonates.",
      },
    ],
    measurement: [
      "New referring domains and mentions, assessed for relevance and quality",
      "Coverage and features earned from outreach",
      "Referral traffic from earned references, where measurable",
      "Author and expert profile completeness",
    ],
    limits:
      "Editors, journalists and organizations decide independently whether to reference you, so we cannot guarantee a number of links, placements or articles. We do not buy links, exchange links at scale or use private networks. Authority develops gradually, and its effect on search visibility cannot be isolated or promised.",
    faqs: [
      {
        q: "Do you sell link packages?",
        a: "No. Buying or selling links that pass ranking credit violates Google's spam policies and can lead to manual actions or to links being ignored. We help you earn references through useful content, genuine expertise and relationships. Sponsored placements are sometimes legitimate for visibility, but they must be labelled and use appropriate link attributes.",
      },
      {
        q: "How many links will we get each month?",
        a: "We do not set link quotas because they encourage low-quality tactics. Results depend on your story, your expertise and how relevant publications respond. We agree on outreach activity and the quality of targets, and we report every reference earned along with an honest assessment of its relevance.",
      },
      {
        q: "We cannot publish client data. What can we offer?",
        a: "Plenty. Practical guides, clear explanations of regulations or processes, checklists, calculators, expert commentary on industry developments and well-documented opinions all earn references. Aggregate observations can sometimes be shared when properly anonymized and approved, but we never publish anything that breaches confidentiality or privacy obligations.",
      },
      {
        q: "Does this help with AI visibility?",
        a: "Possibly, indirectly. Generative systems often draw on publications, associations and reference sites, so being credibly covered by them may increase the chance that information about you is available. Providers do not disclose how they weigh sources, so we treat this as a reasonable expectation rather than a promise.",
      },
    ],
    related: ["reputation-management", "entity-optimization", "content-optimization", "geo"],
  },

  // ---------------------------------------------------------------------------
  {
    slug: "content-optimization",
    name: "Content Optimization",
    short: "Content",
    group: "search-ai",
    flagship: false,
    media: "AEO-01",
    eyebrow: "Content Optimization — Pages That Earn Their Place",
    headline: "Rewrite pages around real intent",
    intent:
      "Commercial: teams with existing pages that underperform and need rewriting, consolidation or pruning. Narrower than seo (no technical or authority scope) and distinct from aeo (question research and answer architecture); this page owns page-level editing, consolidation of overlapping content and content decay recovery.",
    keywords: [
      "content optimization services",
      "SEO content rewrite",
      "content audit and pruning",
      "update old blog posts for SEO",
      "service page copywriting",
    ],
    metaTitle: "Content Optimization, Audits & Page Rewrites",
    metaDescription:
      "Audit, consolidate and rewrite existing pages so they match search intent, demonstrate expertise and guide readers to action. English and French editing.",
    summary:
      "Most websites already have the raw material they need. Content optimization reviews what you have published, decides what to improve, merge or retire, and rewrites priority pages so they answer the search intent clearly, show real expertise and lead readers to the next step.",
    problems: [
      {
        title: "Pages competing with each other",
        body:
          "Several pages target the same topic with slightly different wording, so none of them is clearly the best answer and search engines alternate between them.",
      },
      {
        title: "Content decay",
        body:
          "Articles that once performed well lose relevance as facts, prices and products change, and nobody is responsible for updating them.",
      },
      {
        title: "Service pages written for insiders",
        body:
          "Copy describes the business in internal language instead of answering what buyers need to know: what is included, who it suits, how it works and what it costs.",
      },
    ],
    deliverables: [
      {
        title: "Content inventory",
        body:
          "Every indexable page with its traffic, search queries, conversions, age and topic, used to classify pages as keep, improve, merge or retire.",
      },
      {
        title: "Consolidation plan",
        body:
          "Decisions on overlapping pages, with redirect mapping for merged and retired content.",
      },
      {
        title: "Page briefs",
        body:
          "For each priority page: intent, audience, required topics, evidence, internal links and calls to action.",
      },
      {
        title: "Rewrites and edits",
        body:
          "Revised copy for priority pages, written with your subject experts and adapted, not merely translated, for French where needed.",
      },
      {
        title: "Experience and evidence review",
        body:
          "Recommendations for adding first-hand detail, author information, sources and dates that make content trustworthy.",
      },
      {
        title: "Refresh calendar",
        body:
          "A schedule for reviewing time-sensitive content so it does not decay again.",
      },
    ],
    process: [
      {
        title: "Inventory",
        body:
          "We gather performance and content data for every indexable page.",
      },
      {
        title: "Decide",
        body:
          "We classify each page and agree on consolidation, improvement and retirement with you.",
      },
      {
        title: "Rewrite",
        body:
          "We draft improved pages with your experts and implement redirects for consolidated content.",
      },
      {
        title: "Compare",
        body:
          "We compare performance before and after changes, allowing for seasonality and other factors.",
      },
    ],
    measurement: [
      "Search Console impressions, clicks and queries for optimized pages, before and after",
      "Conversions or enquiries from optimized pages, where tracked",
      "Pages consolidated, retired, improved and pending",
      "Content freshness against the refresh calendar",
    ],
    limits:
      "Better content improves your chances of being considered relevant, but it does not guarantee rankings, traffic or conversions. Performance changes after an edit can also reflect seasonality, competitor activity or search engine updates, so we present comparisons with that context. We never generate pages in bulk to target keyword variations.",
    faqs: [
      {
        q: "Should we delete old content?",
        a: "Sometimes. Pages that are outdated, duplicated or irrelevant can be merged into stronger pages or retired with appropriate redirects. Pages that still attract links or serve existing customers may be worth keeping and updating. Each decision is based on data and on your business needs, not on a blanket rule about page counts.",
      },
      {
        q: "Do you use AI to write content?",
        a: "We may use AI tools for research support and first drafts, but every page is edited by a person, checked for accuracy and reviewed by your subject experts. Search engines evaluate content on its helpfulness, not on how it was produced, and unreviewed automated content often contains errors. We disclose our process on request.",
      },
      {
        q: "How is this different from answer engine optimization?",
        a: "Content optimization improves existing pages as a whole: intent, structure, evidence, copy and conversion. AEO starts from question research and decides where specific questions should be answered across your site. The two work well together, and AEO findings often feed the briefs we use for content optimization.",
      },
      {
        q: "Can you match our brand voice?",
        a: "Yes. We start by reviewing your existing materials and any style guide, then agree on tone and terminology before rewriting. For French content we follow Canadian conventions and your preferred terminology. You review and approve every page before publication, and we keep a shared glossary so the voice stays consistent as more pages are rewritten.",
      },
    ],
    related: ["aeo", "seo", "technical-seo", "digital-authority"],
  },

  // ---------------------------------------------------------------------------
  {
    slug: "competitive-intelligence",
    name: "Competitive Intelligence",
    short: "Competitive",
    group: "intelligence",
    flagship: false,
    media: "COMP-01",
    eyebrow: "Competitive Intelligence — Search and AI Landscape",
    headline: "See who is visible, and why",
    intent:
      "Commercial research: leadership and marketing teams wanting a documented view of competitors in search and AI answers. Distinct from ai-visibility-monitoring (your own brand, ongoing) and seo (execution); this page owns comparative analysis and methodology across rivals.",
    keywords: [
      "competitive SEO analysis",
      "competitor search visibility report",
      "AI visibility benchmark",
      "share of search analysis",
      "competitor content gap analysis",
    ],
    metaTitle: "Search & AI Competitive Intelligence Reports",
    metaDescription:
      "A documented comparison of how you and your competitors appear in search results, maps and sampled AI answers, with clear methodology and next steps.",
    summary:
      "Competitive intelligence shows where competitors are visible for the searches and questions that matter to your business, what they offer that you do not, and where realistic opportunities lie. Every comparison comes with its methodology, so you know exactly what was measured and how.",
    problems: [
      {
        title: "Guessing at the landscape",
        body:
          "Teams know their obvious rivals but not the publishers, marketplaces and smaller specialists that actually appear for priority searches and in AI answers.",
      },
      {
        title: "Misleading single checks",
        body:
          "A quick search on one device in one location produces a distorted picture. Decisions based on it can send investment in the wrong direction.",
      },
      {
        title: "No reason behind the result",
        body:
          "Knowing that a competitor appears is not enough. You need to understand the content, structure, reviews or references that likely contribute.",
      },
    ],
    deliverables: [
      {
        title: "Competitor set definition",
        body:
          "Business competitors and search competitors identified separately, including directories, marketplaces and publishers.",
      },
      {
        title: "Search visibility comparison",
        body:
          "Visibility across a defined keyword set, segmented by service, location and intent, using third-party data and Search Console where available.",
      },
      {
        title: "Local and maps comparison",
        body:
          "Geographic sampling of local results for you and named competitors across your service area.",
      },
      {
        title: "AI answer sampling",
        body:
          "A fixed question set run across selected AI platforms, recording which businesses are mentioned and which sources are cited.",
      },
      {
        title: "Gap analysis",
        body:
          "Specific differences in content coverage, page types, reviews, listings and references that may explain observed visibility.",
      },
      {
        title: "Methodology appendix",
        body:
          "Data sources, dates, locations, devices, sampling sizes and limitations for every figure in the report.",
      },
    ],
    process: [
      {
        title: "Scope",
        body:
          "We agree on competitors, markets, services and the questions to sample.",
      },
      {
        title: "Collect",
        body:
          "We gather search, local and AI data using documented, repeatable methods.",
      },
      {
        title: "Analyze",
        body:
          "We compare visibility and identify likely contributing factors, distinguishing evidence from inference.",
      },
      {
        title: "Recommend",
        body:
          "We translate findings into prioritized actions and, if requested, a repeat schedule.",
      },
    ],
    measurement: [
      "Relative visibility for the defined keyword set, by segment",
      "Local visibility samples for you and named competitors",
      "Mention and citation frequency in sampled AI responses",
      "Content and reference gaps identified and addressed",
    ],
    limits:
      "Third-party search tools estimate visibility from their own data and do not see every search. AI responses vary between sessions. Our reports describe observed visibility under documented conditions; they do not reveal competitors' private data, search engine algorithms or the exact reasons any result appears. We do not access competitors' systems or use deceptive methods.",
    faqs: [
      {
        q: "Where does your competitor data come from?",
        a: "From public search results sampled under documented conditions, reputable third-party SEO data providers, public business listings and reviews, and sampled AI responses. Your own Search Console and analytics provide context for your site. We never access competitors' private accounts or systems, and every figure in the report identifies its source.",
      },
      {
        q: "Can you tell us a competitor's traffic?",
        a: "Only as an estimate. Third-party tools model traffic from rankings and search volume, and their estimates can differ considerably from reality. We present such figures as estimates for comparison, not facts, and we prefer metrics we can observe directly, such as which pages appear for which searches.",
      },
      {
        q: "Are the comparisons on this website real?",
        a: "No. The comparison demonstrations on our website use fictional businesses and illustrative values, and they are labelled as such. Real reports are prepared for clients from data collected in their own markets, kept confidential, and delivered with a full methodology appendix explaining sources, dates and limitations.",
      },
      {
        q: "How often should we repeat the analysis?",
        a: "For most businesses, a full analysis once or twice a year with lighter quarterly checks on priority segments is enough. Markets with fast-moving competitors or frequent launches may justify more frequent sampling. We recommend a cadence based on how quickly your landscape actually changes.",
      },
    ],
    related: ["ai-visibility-monitoring", "seo", "local-seo", "geo"],
  },

  // ---------------------------------------------------------------------------
  {
    slug: "ai-visibility-monitoring",
    name: "AI Visibility Monitoring",
    short: "AI Monitoring",
    group: "intelligence",
    flagship: false,
    media: "PLATFORM-01",
    eyebrow: "AI Visibility Monitoring — Ongoing Measurement",
    headline: "Track how AI describes your brand",
    intent:
      "Commercial: brands wanting recurring measurement of mentions, citations and accuracy in AI assistants, without an optimization scope. Distinct from geo/aio (which include optimization work) and competitive-intelligence (point-in-time comparison); this page owns the recurring monitoring and reporting product.",
    keywords: [
      "AI visibility monitoring",
      "track brand mentions in ChatGPT",
      "AI search tracking tool",
      "monitor AI Overviews mentions",
      "LLM brand monitoring",
    ],
    metaTitle: "AI Visibility Monitoring & Reporting",
    metaDescription:
      "Recurring, documented sampling of how AI assistants and AI search features mention, cite and describe your brand, with accuracy alerts and trend reporting.",
    summary:
      "AI visibility monitoring gives you a recurring, documented view of how AI assistants and AI search features respond to the questions that matter to your business: whether you are mentioned, which sources are cited and whether the description is accurate.",
    problems: [
      {
        title: "No baseline",
        body:
          "Without a consistent record, no one can say whether AI visibility is improving, declining or simply fluctuating.",
      },
      {
        title: "Errors discovered by customers",
        body:
          "Inaccurate AI descriptions of prices, policies or services often come to light only when a customer mentions them.",
      },
      {
        title: "Unreliable dashboards",
        body:
          "Some tools present AI visibility as a precise score without explaining sampling, platforms or variability, which makes the numbers hard to trust.",
      },
    ],
    deliverables: [
      {
        title: "Monitored question set",
        body:
          "A maintained list of commercial, informational and branded questions in English and French, grouped by topic and market.",
      },
      {
        title: "Scheduled sampling",
        body:
          "Repeated runs across selected platforms with recorded dates, regions and settings.",
      },
      {
        title: "Mention and citation log",
        body:
          "Every sampled response stored with mentions of your brand and competitors and the sources cited.",
      },
      {
        title: "Accuracy review",
        body:
          "Responses checked against your approved fact sheet, with errors flagged for correction.",
      },
      {
        title: "Trend reports",
        body:
          "Monthly or quarterly summaries of changes, clearly separating observed data from interpretation.",
      },
      {
        title: "Dashboard access",
        body:
          "Access to monitoring views where your data is available; demonstration views are always labelled as such.",
      },
    ],
    process: [
      {
        title: "Configure",
        body:
          "We agree on questions, platforms, markets, languages and frequency.",
      },
      {
        title: "Sample",
        body:
          "We run the question set on schedule and store responses with their conditions.",
      },
      {
        title: "Review",
        body:
          "We analyze mentions, citations and accuracy and flag significant changes.",
      },
      {
        title: "Report",
        body:
          "We deliver trend reports and recommend actions, which can be carried out through our optimization services.",
      },
    ],
    measurement: [
      "Mention rate per platform and question group across samples",
      "Most frequently cited domains for your question set",
      "Accuracy issues identified, corrected and outstanding",
      "Competitor mention rates in the same samples",
    ],
    limits:
      "Monitoring measures a sample of responses under recorded conditions; it cannot capture every response a platform gives to every user. Platforms vary answers by session, location, account and model version and may restrict automated access. Monitoring does not by itself change visibility, and we do not guarantee any trend.",
    faqs: [
      {
        q: "How do you collect AI responses?",
        a: "We use each platform's available interfaces and APIs in line with their terms, recording the date, region, language and settings for every sample. Where a platform does not permit a particular collection method, we do not use it. Methods may change as providers change their products, and we document any change in our reports.",
      },
      {
        q: "Is the platform dashboard on your website real data?",
        a: "The dashboard shown on our public website is a demonstration with illustrative values and is labelled that way. Clients see their own monitored data once their question set, platforms and sampling schedule are configured. We never present demonstration figures as measured results, in the interface or in reports.",
      },
      {
        q: "Why do results change from one month to the next?",
        a: "AI responses vary for many reasons: model updates, changes in retrieved sources, differences between sessions and new content on the web. Some variation is noise. That is why we report trends across repeated samples rather than single answers, and we flag changes only when they are consistent.",
      },
      {
        q: "Do we need optimization as well as monitoring?",
        a: "Not necessarily. Some organizations want measurement first to understand their position before deciding on investment. Monitoring identifies where issues exist; our GEO, AEO and entity services address them. Many clients begin with monitoring and add optimization once they see where effort is warranted.",
      },
    ],
    related: ["aio", "geo", "competitive-intelligence", "reputation-management"],
  },

  // ---------------------------------------------------------------------------
  {
    slug: "reputation-management",
    name: "Online Reputation Management",
    short: "Reputation",
    group: "authority",
    flagship: false,
    media: "AUTH-01",
    eyebrow: "Reputation Management — Reviews and Perception",
    headline: "Manage how your business is perceived",
    intent:
      "Commercial: businesses wanting to improve review processes, respond to feedback and monitor perception across review platforms, search and AI. Overlaps with local-seo (Google reviews on profiles) and citation-management (same platforms, different data); this page owns review generation process, response, sentiment monitoring and branded search perception.",
    keywords: [
      "online reputation management Canada",
      "review management service",
      "respond to negative reviews",
      "reputation monitoring",
      "improve Google reviews ethically",
    ],
    metaTitle: "Online Reputation & Review Management",
    metaDescription:
      "Fair review generation, thoughtful responses and monitoring of how your business is described across review sites, branded search and sampled AI answers.",
    summary:
      "Customers read reviews, branded search results and increasingly AI summaries before they contact you. We help you build a fair process for collecting feedback, respond professionally, resolve legitimate concerns and monitor how your business is described, without fake reviews or suppression tactics.",
    problems: [
      {
        title: "Only unhappy customers write",
        body:
          "Without a consistent request process, reviews come mainly from customers with a complaint, leaving a profile that does not reflect typical experiences.",
      },
      {
        title: "Unanswered criticism",
        body:
          "Negative reviews without a response, or with a defensive one, shape perception far more than the original complaint.",
      },
      {
        title: "Summaries built on old feedback",
        body:
          "Review summaries and AI descriptions can echo themes from years ago that no longer reflect your business.",
      },
    ],
    deliverables: [
      {
        title: "Reputation audit",
        body:
          "A review of ratings, volume, recency and themes across the platforms that matter in your industry, plus branded search results.",
      },
      {
        title: "Feedback request process",
        body:
          "A repeatable method for inviting every customer to leave feedback, integrated with your existing systems where possible.",
      },
      {
        title: "Response guidelines",
        body:
          "Templates and principles for responding to positive, negative and inaccurate reviews, adapted for privacy and professional obligations.",
      },
      {
        title: "Review response support",
        body:
          "Drafted responses for your approval, or direct management under agreed guidelines.",
      },
      {
        title: "Policy-violation reporting",
        body:
          "Reports to platforms for reviews that appear to breach their policies, such as spam or conflicts of interest, through official channels.",
      },
      {
        title: "Sentiment monitoring",
        body:
          "Regular summaries of recurring themes in reviews and sampled AI descriptions, shared with operations teams.",
      },
    ],
    process: [
      {
        title: "Audit",
        body:
          "We assess current reviews, themes and branded search perception.",
      },
      {
        title: "Set process",
        body:
          "We implement a fair feedback request process and response guidelines.",
      },
      {
        title: "Respond",
        body:
          "We draft or manage responses and escalate operational issues to the right people.",
      },
      {
        title: "Monitor",
        body:
          "We track themes, volume and recency and report changes.",
      },
    ],
    measurement: [
      "Review volume, recency and average rating by platform",
      "Response rate and response time",
      "Recurring themes in feedback over time",
      "Branded search results and sampled AI descriptions",
    ],
    limits:
      "We cannot remove legitimate reviews, guarantee a rating or control what customers write. Platforms decide independently whether to remove reviews reported for policy violations. We do not write, buy or incentivize reviews, gate requests to satisfied customers or use legal threats to suppress criticism. Reputation ultimately reflects the experience customers have.",
    faqs: [
      {
        q: "Can you remove negative reviews?",
        a: "We can report reviews that appear to violate a platform's policies, such as spam, off-topic content or reviews from people who were not customers. The platform decides whether to remove them. Legitimate negative reviews cannot and should not be removed; a professional response and a resolved issue are usually more persuasive to readers than a perfect rating.",
      },
      {
        q: "Can we offer a discount in exchange for reviews?",
        a: "Most major platforms prohibit incentivized reviews, and Google does not allow them. Incentivized or selectively solicited reviews can also mislead consumers, which raises concerns under Canadian consumer protection and competition law. We help you ask every customer fairly, with no reward attached.",
      },
      {
        q: "How should regulated professionals respond to reviews?",
        a: "Carefully. Health professionals, lawyers and other regulated professionals usually cannot confirm that the reviewer is a client or discuss their situation publicly. Responses should be general, courteous and consistent with confidentiality obligations. We adapt our guidelines accordingly, and your professional order's rules always take precedence.",
      },
      {
        q: "Does reputation affect AI recommendations?",
        a: "Assistants that summarize businesses sometimes draw on review platforms and public commentary, so recurring themes in feedback can appear in their descriptions. Providers do not disclose how they weigh this information. Improving genuine customer experience and responding well is the most reliable approach.",
      },
    ],
    related: ["local-seo", "citation-management", "digital-authority", "ai-visibility-monitoring"],
  },

  // ---------------------------------------------------------------------------
  {
    slug: "international-seo",
    name: "International & Multilingual SEO",
    short: "International",
    group: "search-ai",
    flagship: false,
    media: "ECO-01",
    eyebrow: "International SEO — English and French Canada and Beyond",
    headline: "Be found in every language you serve",
    intent:
      "Commercial/technical: bilingual Canadian businesses and exporters needing hreflang, locale URL structure and native-language keyword research (especially Canadian English and Québec French). Overlaps with technical-seo (implementation) and content-optimization (editing); this page owns language and market targeting.",
    keywords: [
      "bilingual SEO Canada",
      "French SEO Québec",
      "hreflang implementation",
      "multilingual SEO services",
      "international SEO agency Canada",
    ],
    metaTitle: "Bilingual & International SEO for Canada",
    metaDescription:
      "Hreflang, locale URL structure and native French and English keyword research so each audience finds the right version of your site in Canada and beyond.",
    summary:
      "Serving customers in English and French, or in several countries, means more than translating pages. We plan the URL structure, implement hreflang correctly, research how each audience actually searches and make sure Québec French and Canadian English users reach the version of your site written for them.",
    problems: [
      {
        title: "Wrong language in results",
        body:
          "French-speaking users land on English pages, or Canadian users see a United States or European version, because language and region signals are missing or contradictory.",
      },
      {
        title: "Translated, not localized",
        body:
          "Direct translations miss how Québec audiences phrase searches, which terms they prefer and which local references build trust.",
      },
      {
        title: "Fragile hreflang",
        body:
          "Missing return links, incorrect language codes and canonical conflicts quietly break hreflang across large sites.",
      },
    ],
    deliverables: [
      {
        title: "Market and language strategy",
        body:
          "Which languages and regions to target, in what order, and whether each needs its own content or a shared version.",
      },
      {
        title: "URL and domain architecture",
        body:
          "A recommendation between subdirectories, subdomains and country domains, with the trade-offs for your situation.",
      },
      {
        title: "Hreflang implementation",
        body:
          "Correct language and region annotations with reciprocal links, x-default handling and validation.",
      },
      {
        title: "Native keyword research",
        body:
          "Separate research for Canadian English and Canadian French, built from local search behaviour rather than translated keyword lists.",
      },
      {
        title: "Localization review",
        body:
          "Editorial review of French and English pages for terminology, tone, units, formats and local trust signals.",
      },
      {
        title: "Language-switch and detection review",
        body:
          "Checks that language switchers are crawlable links and that automatic redirects do not block users or search engines from any version.",
      },
    ],
    process: [
      {
        title: "Assess markets",
        body:
          "We review current language and regional traffic, existing versions and business priorities.",
      },
      {
        title: "Architect",
        body:
          "We define URL structure, hreflang rules and how content is shared or localized.",
      },
      {
        title: "Localize",
        body:
          "We research each language independently and adapt priority pages with fluent editors.",
      },
      {
        title: "Validate",
        body:
          "We crawl hreflang, test language routing and monitor each version in Search Console.",
      },
    ],
    measurement: [
      "Hreflang errors and reciprocal link coverage",
      "Search Console performance by language directory and country",
      "Share of users landing on the version matching their language",
      "Localization status of priority pages",
    ],
    limits:
      "Hreflang is a signal that search engines may use, not a directive they must follow, and correct implementation does not guarantee rankings in any market. Language-related legal obligations, including Québec's Charter of the French Language, are outside our scope and should be reviewed with qualified counsel. We provide search and editorial expertise, not legal advice.",
    faqs: [
      {
        q: "Should French pages be on a separate domain?",
        a: "Usually not. For most Canadian businesses, language subdirectories such as /en/ and /fr/ on one domain are the simplest to maintain and keep authority consolidated. Separate domains can make sense for distinct brands or legal entities. We recommend a structure based on your organization, platform and markets rather than a universal rule.",
      },
      {
        q: "Can we rely on automatic translation?",
        a: "Machine translation can speed up drafting, but published French content should be reviewed and adapted by a fluent editor. Québec audiences notice unnatural phrasing and European French terms, and search behaviour differs between languages. Literal translations often target words nobody uses in searches.",
      },
      {
        q: "Does your work cover Bill 96 and French-language requirements?",
        a: "We can help you produce high-quality French content and structure your site so French versions are complete and easy to find. Whether your business meets the requirements of the Charter of the French Language, as amended, is a legal question that should be reviewed with counsel. We do not provide legal advice.",
      },
      {
        q: "Should we redirect users by browser language?",
        a: "Automatic redirects can prevent users and search engines from reaching other versions, so we generally recommend against forced redirects. A suggestion banner and a clear, crawlable language switcher let users choose while keeping every version accessible. If redirects are required, they must be implemented carefully.",
      },
    ],
    related: ["technical-seo", "content-optimization", "seo", "local-seo"],
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);
