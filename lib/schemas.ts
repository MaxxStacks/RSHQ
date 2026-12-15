import { z } from 'zod';

export const INDUSTRY_OPTIONS = ['RV dealership', 'Automotive dealership', 'Home services', 'Healthcare / clinic', 'Legal / professional services', 'Manufacturing / industrial', 'Retail / e-commerce', 'Hospitality / tourism', 'Real estate', 'Other'] as const;

const text = (max: number) => z.string().trim().max(max);
const antiBot = { company_website: z.string().max(500).optional(), t: z.number().int().optional() };

export const auditSchema = z.object({
  businessName: text(120).min(2, 'Enter your business name'),
  website: text(300).min(4, 'Enter your website address'),
  industry: z.enum(INDUSTRY_OPTIONS, { message: 'Choose an industry' }),
  market: text(120).min(2, 'Enter your city or market'),
  email: z.union([z.literal(''), z.string().trim().email('Enter a valid email').max(200)]).optional(),
  reviewConsent: z.boolean().optional(),
  locale: z.enum(['en', 'fr']).optional(),
  ...antiBot,
}).refine((v) => !v.reviewConsent || (v.email && v.email.length > 3), { message: 'Add an email so a strategist can send the deeper review', path: ['email'] });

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
