// Content model for Rank Sniper HQ. All copy is original, commercially specific,
// and must never promise rankings, placements, citations or rich results.

export type MediaId = string; // key in content/media-manifest.json, e.g. "SEO-01"

export interface FAQ {
  q: string;
  a: string; // plain text, 40–120 words, no guarantees
}

export interface ProcessStep {
  title: string; // 1–3 words
  body: string; // 1–2 sentences
}

export interface Service {
  slug: string; // URL segment under /services/
  name: string; // e.g. "Search Engine Optimization"
  short: string; // e.g. "SEO"
  group: 'search-ai' | 'authority' | 'intelligence';
  flagship: boolean; // SEO, GEO, AEO, AIO, Schema, Citations, Local SEO
  media: MediaId; // visual centrepiece
  eyebrow: string; // e.g. "SEO — Search Engine Optimization"
  headline: string; // service-specific hero headline, upper-case friendly, <= 7 words
  intent: string; // primary search intent this page serves (internal keyword map)
  keywords: string[]; // 3–6 target phrases for the keyword/intent map (internal)
  metaTitle: string; // <= 60 chars
  metaDescription: string; // 140–160 chars
  summary: string; // 2–3 sentence hero support copy
  problems: { title: string; body: string }[]; // 3 business problems this solves
  deliverables: { title: string; body: string }[]; // 5–7 concrete deliverables
  process: ProcessStep[]; // 4–5 steps
  measurement: string[]; // 3–5 things we report on (no guaranteed outcomes)
  limits: string; // honest statement of what this service cannot promise
  faqs: FAQ[]; // 4–5
  related: string[]; // 3–4 other service slugs
}

export interface Industry {
  slug: string;
  name: string;
  media: MediaId;
  metaTitle: string;
  metaDescription: string;
  headline: string;
  summary: string;
  challenges: { title: string; body: string }[]; // 3–4 industry-specific discovery problems
  approach: { title: string; body: string }[]; // 3–4 how we address them
  queries: { question: string; service: string; guide: string }[]; // 4–6 example customer questions people ask search/AI in this vertical
  services: string[]; // relevant service slugs
  faqs: FAQ[]; // 3
}

export interface Insight {
  slug: string;
  title: string;
  kind: 'Guide' | 'Explainer' | 'Checklist' | 'Research note';
  metaDescription: string;
  readingMinutes: number;
  published: string; // ISO date
  summary: string;
  sections: { heading: string; paragraphs: string[]; bullets?: string[] }[];
  related: string[]; // service slugs
}
