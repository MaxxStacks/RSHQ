import { z } from 'zod';

export const INDUSTRY_OPTIONS = ['RV dealership', 'Automotive dealership', 'Home services', 'Healthcare / clinic', 'Legal / professional services', 'Manufacturing / industrial', 'Retail / e-commerce', 'Hospitality / tourism', 'Real estate', 'Other'] as const;

const text = (max: number) => z.string().trim().max(max);
const antiBot = { company_website: z.string().max(500).optional(), t: z.number().int().optional() };

export const auditSchema = z.object({
  businessName: text(120).min(2, 'Enter your business name'),
  website: text(300).min(4, 'Enter your website address'),
  industry: z.enum(INDUSTRY_OPTIONS, { message: 'Choose an industry' }),
  market: text(120).min(2, 'Enter your city or market'),
  email: z.string().trim().email('Enter a valid email so we can send your results').max(200),
  reviewConsent: z.boolean().optional(),
  locale: z.enum(['en', 'fr']).optional(),
  ...antiBot,
});

export const contactSchema = z.object({
  name: text(120).min(2, 'Enter your name'),
  email: z.string().trim().email('Enter a valid email').max(200),
  company: text(160).optional(),
  website: text(300).optional(),
  topic: z.enum(['Visibility audit follow-up', 'Service enquiry', 'Plans and pricing', 'Partnership', 'Other']),
  message: text(4000).min(10, 'Tell us a little more (10+ characters)'),
  consent: z.literal(true, { message: 'Consent is required so we can reply' }),
  locale: z.enum(['en', 'fr']).optional(),
  ...antiBot,
});

export const LOCATION_OPTIONS = ['1', '2–4', '5–9', '10+', 'Service area, no storefront'] as const;
export const LANGUAGE_OPTIONS = ['English', 'French', 'English and French'] as const;
export const BUDGET_OPTIONS = ['Under $500/month', '$500–$1,000/month', '$1,000–$2,500/month', '$2,500+/month', 'One-time project', 'Not sure yet'] as const;
export const TIME_OPTIONS = ['Weekday morning (ET)', 'Weekday midday (ET)', 'Weekday afternoon (ET)', 'Any time'] as const;

export const bookingSchema = z.object({
  name: text(120).min(2, 'Enter your name'),
  email: z.string().trim().email('Enter a valid email').max(200),
  phone: text(40).optional(),
  company: text(160).min(2, 'Enter your business name'),
  website: text(300).min(4, 'Enter your website address'),
  industry: z.enum(INDUSTRY_OPTIONS, { message: 'Choose an industry' }),
  locations: z.enum(LOCATION_OPTIONS, { message: 'Choose the number of locations' }),
  languages: z.enum(LANGUAGE_OPTIONS, { message: 'Choose your languages' }),
  interest: text(160).min(2, 'Choose what you would like to discuss'),
  budget: z.enum(BUDGET_OPTIONS, { message: 'Choose a budget range' }),
  preferredDate: z.union([z.literal(''), z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Choose a valid date')]).optional(),
  preferredTime: z.enum(TIME_OPTIONS, { message: 'Choose a preferred time' }),
  message: text(2000).optional(),
  // Context carried from the page that sent the visitor (pricing tier, plan, add-ons, audit).
  context: z.object({ service: text(80).optional(), tier: text(40).optional(), plan: text(40).optional(), addons: text(300).optional(), source: text(40).optional(), ref: text(60).optional() }).optional(),
  consent: z.literal(true, { message: 'Consent is required so we can confirm your call' }),
  locale: z.enum(['en', 'fr']).optional(),
  ...antiBot,
});

export const newsletterSchema = z.object({
  email: z.string().trim().email('Enter a valid email').max(200),
  consent: z.literal(true, { message: 'Please confirm you agree to receive emails' }),
  locale: z.enum(['en', 'fr']).optional(),
  ...antiBot,
});

export function fieldErrors(e: z.ZodError) {
  const out: Record<string, string> = {};
  for (const i of e.issues) { const k = String(i.path[0] ?? 'form'); if (!out[k]) out[k] = i.message; }
  return out;
}
/** Reject obvious bots: honeypot filled, or form submitted < 2.5 s after render. */
export function looksAutomated(v: { company_website?: string; t?: number }) {
  return !!v.company_website || (typeof v.t === 'number' && Date.now() - v.t < 2500);
}
