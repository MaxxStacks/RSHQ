// Locale-aware access to every content collection. French data mirrors the
// English data exactly (same ids, slugs, prices and order); only the copy differs.
import type { Locale } from '@/lib/i18n';
import { services } from './services';
import { industries } from './industries';
import { insights } from './insights';
import { pricing, type Unit } from './pricing';
import { plans, planAddons, commercialTerms } from './plans';
import { starters } from './starters';
import { pages } from './pages';
import { homeFaq } from './faq';
import { serviceGroups, industryLinks, solutionLinks, resourceLinks, companyLinks, legalLinks } from './nav';
import { servicesFrA } from './fr/services-a';
import { servicesFrB } from './fr/services-b';
import { servicesFrC } from './fr/services-c';
import { industriesFr } from './fr/industries';
import { insightsFr } from './fr/insights';
import { pricingFrA } from './fr/pricing-a';
import { pricingFrB } from './fr/pricing-b';
import { plansFr, planAddonsFr, commercialTermsFr } from './fr/plans';
import { startersFr } from './fr/starters';
import { pagesFr as pageEntriesFr } from './fr/pages';
import { homeFaqFr } from './fr/faq';
import { serviceGroupsFr, industryLinksFr, solutionLinksFr, resourceLinksFr, companyLinksFr, legalLinksFr } from './fr/nav';

const servicesFr = [...servicesFrA, ...servicesFrB, ...servicesFrC];
const pricingFr = [...pricingFrA, ...pricingFrB];
const pick = <T,>(l: Locale | string, en: T, fr: T): T => (l === 'fr' ? fr : en);

export const servicesL = (l: Locale | string) => pick(l, services, servicesFr);
export const serviceL = (slug: string, l: Locale | string) => servicesL(l).find((s) => s.slug === slug);
export const industriesL = (l: Locale | string) => pick(l, industries, industriesFr);
export const industryL = (slug: string, l: Locale | string) => industriesL(l).find((s) => s.slug === slug);
export const insightsL = (l: Locale | string) => pick(l, insights, insightsFr);
export const insightL = (slug: string, l: Locale | string) => insightsL(l).find((s) => s.slug === slug);
export const pricingL = (l: Locale | string) => pick(l, pricing, pricingFr);
export const pricingForL = (slug: string, l: Locale | string) => pricingL(l).find((p) => p.slug === slug);
export const plansL = (l: Locale | string) => pick(l, plans, plansFr);
export const planL = (id: string, l: Locale | string) => plansL(l).find((p) => p.id === id);
export const planAddonsL = (l: Locale | string) => pick(l, planAddons, planAddonsFr);
export const commercialTermsL = (l: Locale | string) => pick(l, commercialTerms, commercialTermsFr);
export const startersL = (l: Locale | string) => pick(l, starters, startersFr);
export const starterForIndustryL = (slug: string, l: Locale | string) => startersL(l).find((s) => s.industry === slug);
export const starterByIdL = (id: string, l: Locale | string) => startersL(l).find((s) => s.id === id);
export const pagesL = (l: Locale | string) => pick(l, pages, pageEntriesFr);
export const homeFaqL = (l: Locale | string) => pick(l, homeFaq, homeFaqFr);
export const navL = (l: Locale | string) => pick(l,
  { serviceGroups, industryLinks, solutionLinks, resourceLinks, companyLinks, legalLinks },
  { serviceGroups: serviceGroupsFr, industryLinks: industryLinksFr, solutionLinks: solutionLinksFr, resourceLinks: resourceLinksFr, companyLinks: companyLinksFr, legalLinks: legalLinksFr });

export const moneyL = (n: number, l: Locale | string) => (l === 'fr' ? `${n.toLocaleString('fr-CA')} $` : '$' + n.toLocaleString('en-CA'));
export const unitLabelL = (u: Unit, l: Locale | string) => l === 'fr'
  ? (u === 'month' ? '/mois' : u === 'hour' ? '/heure' : 'unique')
  : (u === 'month' ? '/month' : u === 'hour' ? '/hour' : 'one-time');
export const PRICING_NOTE_FR = 'Prix en dollars canadiens, taxes en sus. La portée et le prix définitifs sont confirmés dans votre proposition écrite. Aucun classement, aucune mention par l’IA ni aucune citation n’est garanti.';
export const kindL = (k: string, l: Locale | string) => l === 'fr' ? ({ Guide: 'Guide', Explainer: 'Explication', Checklist: 'Liste de contrôle', 'Research note': 'Note de recherche' } as Record<string, string>)[k] ?? k : k;
export const categoryL = (c: string, l: Locale | string) => l === 'fr' ? ({ Company: 'Entreprise', 'Start here': 'Pour commencer', Tools: 'Outils', Legal: 'Mentions légales', Overview: 'Aperçu', Services: 'Services', Industries: 'Industries', Insights: 'Analyses' } as Record<string, string>)[c] ?? c : c;
