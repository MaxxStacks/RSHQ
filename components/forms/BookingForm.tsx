'use client';
import { useId } from 'react';
import { useSearchParams } from 'next/navigation';
import { Arrow } from '@/components/icons';
import Link from '@/components/ui/LocaleLink';
import { formValues, useSubmit } from '@/components/ui/useSubmit';
import { INDUSTRY_OPTIONS, LOCATION_OPTIONS, LANGUAGE_OPTIONS, BUDGET_OPTIONS, TIME_OPTIONS } from '@/lib/schemas';

export interface InterestOption { value: string; label: string; group: string }
/** Maps URL context (?service=&tier= or ?plan=) to a default interest value. */
export interface InterestLookup { services: Record<string, { name: string; label?: string; tiers: Record<string, string> }>; plans: Record<string, string> }

type Loc = 'en' | 'fr';
const M = {
  en: {
    ok: 'Request received.', okBody: 'Thank you. A strategist will email you within one business day to confirm a time for your call. If you do not see a reply, check your spam folder.',
    h: 'Request your strategy call', asking: 'You are asking about', addons: ' with selected add-ons', est: 'Your strategist will bring an estimate to the call.',
    name: 'Your name', email: 'Email', company: 'Business name', website: 'Website', phone: 'Phone (optional)', industry: 'Industry', industryPh: '{t.industryPh}', locations: 'Locations', locationsPh: '{t.locationsPh}',
    languages: 'Languages', interest: 'What would you like to discuss?', interestPh: '{t.interestPh}', notSure: 'Not sure yet: recommend a plan', reviewAudit: 'Review my audit results',
    budget: 'Budget', budgetPh: '{t.budgetPh}', time: 'Preferred time', date: 'Preferred date (optional)', msg: 'Anything we should know? (optional)', msgPh: 'For example, the competitors you see most, or the areas you want to reach.',
    leave: 'Leave empty', consent: 'I agree to be contacted by email to schedule and confirm this call.', privacy: 'Privacy policy', sending: 'Sending…', submit: 'Request my strategy call',
    websitePh: 'https://www.yourbusiness.example', fix: 'Please correct the highlighted fields.', generic: 'Something went wrong.',
  },
  fr: {
    ok: 'Demande reçue.', okBody: 'Merci. Un stratège vous écrira par courriel dans un délai d’un jour ouvrable pour confirmer l’heure de votre appel. Si vous ne voyez pas de réponse, vérifiez votre dossier de pourriels.',
    h: 'Demandez votre appel stratégique', asking: 'Votre demande concerne', addons: ' avec des options sélectionnées', est: 'Votre stratège apportera une estimation à l’appel.',
    name: 'Votre nom', email: 'Courriel', company: 'Nom de l’entreprise', website: 'Site Web', phone: 'Téléphone (facultatif)', industry: 'Secteur d’activité', industryPh: 'Sélectionnez votre secteur', locations: 'Établissements', locationsPh: 'Combien d’établissements?',
    languages: 'Langues', interest: 'De quoi souhaitez-vous discuter?', interestPh: 'Choisissez un plan ou un service', notSure: 'Je ne sais pas encore : recommandez-moi un plan', reviewAudit: 'Analyser les résultats de mon audit',
    budget: 'Budget', budgetPh: 'Choisissez une fourchette', time: 'Moment préféré', date: 'Date préférée (facultatif)', msg: 'Autre chose à nous signaler? (facultatif)', msgPh: 'Par exemple, les concurrents que vous voyez le plus souvent ou les secteurs que vous voulez rejoindre.',
    leave: 'Laisser vide', consent: 'J’accepte d’être contacté par courriel afin de planifier et de confirmer cet appel.', privacy: 'Politique de confidentialité', sending: 'Envoi en cours…', submit: 'Demander mon appel stratégique',
    websitePh: 'https://www.votreentreprise.exemple', fix: 'Veuillez corriger les champs en surbrillance.', generic: 'Une erreur est survenue.',
  },
};
// Visible labels only; option values sent to the API stay in English (lib/schemas.ts).
const OPT_FR: Record<string, string> = {
  'RV dealership': 'Concessionnaire de VR', 'Automotive dealership': 'Concessionnaire automobile', 'Home services': 'Services résidentiels', 'Healthcare / clinic': 'Santé / clinique',
  'Legal / professional services': 'Services juridiques / professionnels', 'Manufacturing / industrial': 'Fabrication / industriel', 'Retail / e-commerce': 'Commerce de détail / commerce en ligne',
  'Hospitality / tourism': 'Hôtellerie / tourisme', 'Real estate': 'Immobilier', 'Other': 'Autre',
  'Service area, no storefront': 'Zone de service, sans local commercial',
  'English': 'Anglais', 'French': 'Français', 'English and French': 'Anglais et français',
  'Under $500/month': 'Moins de 500 $/mois', '$500–$1,000/month': '500 $–1 000 $/mois', '$1,000–$2,500/month': '1 000 $–2 500 $/mois', '$2,500+/month': '2 500 $+/mois', 'One-time project': 'Projet ponctuel', 'Not sure yet': 'Je ne sais pas encore',
  'Weekday morning (ET)': 'Matin en semaine (HE)', 'Weekday midday (ET)': 'Midi en semaine (HE)', 'Weekday afternoon (ET)': 'Après-midi en semaine (HE)', 'Any time': 'N’importe quand',
};
// Server-side validation messages (English) mapped to French for display.
const ERR_FR: Record<string, string> = {
  'Enter your name': 'Entrez votre nom', 'Enter a valid email': 'Entrez un courriel valide', 'Enter your business name': 'Entrez le nom de votre entreprise', 'Enter your website address': 'Entrez l’adresse de votre site Web',
  'Choose an industry': 'Choisissez un secteur d’activité', 'Choose the number of locations': 'Choisissez le nombre d’établissements', 'Choose your languages': 'Choisissez vos langues',
  'Choose what you would like to discuss': 'Choisissez ce dont vous souhaitez discuter', 'Choose a budget range': 'Choisissez une fourchette de budget', 'Choose a valid date': 'Choisissez une date valide',
  'Choose a preferred time': 'Choisissez un moment préféré', 'Consent is required so we can confirm your call': 'Votre consentement est requis pour que nous puissions confirmer votre appel',
  'Please correct the highlighted fields.': 'Veuillez corriger les champs en surbrillance.', 'Too many requests. Please try again later.': 'Trop de demandes. Veuillez réessayer plus tard.',
  'Something went wrong.': 'Une erreur est survenue.', 'Network error. Please check your connection and try again.': 'Erreur réseau. Vérifiez votre connexion et réessayez.', 'Invalid request.': 'Demande non valide.', 'Submission rejected.': 'Envoi refusé.',
};

export function BookingForm({ options, lookup, locale = 'en' }: { options: InterestOption[]; lookup: InterestLookup; locale?: Loc }) {
  const t = M[locale]; const fr = locale === 'fr';
  const ol = (o: string) => (fr ? OPT_FR[o] ?? o : o);
  const tr = (m?: string) => (fr && m ? ERR_FR[m] ?? m : m);
  const { state, submit } = useSubmit('/api/booking');
  const sp = useSearchParams();
  const id = useId();
  const service = sp.get('service') || '', tier = sp.get('tier') || '', plan = sp.get('plan') || '';
  const addons = sp.get('addons') || '', source = sp.get('source') || '', ref = sp.get('ref') || '';
  const svc = lookup.services[service];
  const preInterest = plan && lookup.plans[plan] ? lookup.plans[plan] : svc ? svc.name : source === 'audit' ? 'Review my audit results' : '';
  const tierName = svc?.tiers[tier];
  const today = new Date(); today.setDate(today.getDate() + 1);
  const minDate = today.toISOString().slice(0, 10);

  if (state.status === 'ok') {
    return (
      <div className="contact-form" role="status">
        <h2>{t.ok}</h2>
        <p className="form-status form-status--ok" style={{ fontSize: 16 }}>{t.okBody}</p>
      </div>
    );
  }
  const f = state.fields;
  const inv = (k: string) => ({ 'aria-invalid': !!f[k], 'aria-describedby': f[k] ? `${id}-${k}-e` : undefined });
  const err = (k: string) => f[k] ? <span className="err" id={`${id}-${k}-e`}>{tr(f[k])}</span> : null;
  const groups = [...new Set(options.map((o) => o.group))];

  return (
    <form className="contact-form" noValidate onSubmit={(e) => {
      e.preventDefault();
      const v = formValues(e.currentTarget);
      void submit({ ...v, context: { service: service || undefined, tier: tier || undefined, plan: plan || undefined, addons: addons || undefined, source: source || undefined, ref: ref || undefined }, locale });
    }}>
      <h2>{t.h}</h2>
      {(tierName || addons) && <p className="small notice" style={{ marginTop: -10, marginBottom: 22 }}>{t.asking} <strong>{svc?.label ?? svc?.name}{tierName ? ` · ${tierName}` : ''}</strong>{addons ? t.addons : ''}. {t.est}</p>}
      <div className="form-grid">
        <div className="field"><label htmlFor={`${id}-n`}>{t.name} <span className="req">*</span></label><input id={`${id}-n`} name="name" required autoComplete="name" maxLength={120} {...inv('name')} />{err('name')}</div>
        <div className="field"><label htmlFor={`${id}-e`}>{t.email} <span className="req">*</span></label><input id={`${id}-e`} name="email" type="email" required autoComplete="email" maxLength={200} {...inv('email')} />{err('email')}</div>
        <div className="field"><label htmlFor={`${id}-c`}>{t.company} <span className="req">*</span></label><input id={`${id}-c`} name="company" required autoComplete="organization" maxLength={160} {...inv('company')} />{err('company')}</div>
        <div className="field"><label htmlFor={`${id}-w`}>{t.website} <span className="req">*</span></label><input id={`${id}-w`} name="website" required inputMode="url" autoComplete="url" placeholder={t.websitePh} maxLength={300} {...inv('website')} />{err('website')}</div>
        <div className="field"><label htmlFor={`${id}-ph`}>{t.phone}</label><input id={`${id}-ph`} name="phone" type="tel" autoComplete="tel" maxLength={40} /></div>
        <div className="field"><label htmlFor={`${id}-i`}>{t.industry} <span className="req">*</span></label><select id={`${id}-i`} name="industry" required defaultValue="" {...inv('industry')}><option value="" disabled>{t.industryPh}</option>{INDUSTRY_OPTIONS.map((o) => <option key={o} value={o}>{ol(o)}</option>)}</select>{err('industry')}</div>
        <div className="field"><label htmlFor={`${id}-l`}>{t.locations} <span className="req">*</span></label><select id={`${id}-l`} name="locations" required defaultValue="" {...inv('locations')}><option value="" disabled>{t.locationsPh}</option>{LOCATION_OPTIONS.map((o) => <option key={o} value={o}>{ol(o)}</option>)}</select>{err('locations')}</div>
        <div className="field"><label htmlFor={`${id}-la`}>{t.languages} <span className="req">*</span></label><select id={`${id}-la`} name="languages" required defaultValue={fr ? 'French' : 'English'} {...inv('languages')}>{LANGUAGE_OPTIONS.map((o) => <option key={o} value={o}>{ol(o)}</option>)}</select>{err('languages')}</div>
        <div className="field full"><label htmlFor={`${id}-in`}>{t.interest} <span className="req">*</span></label>
          <select id={`${id}-in`} name="interest" required defaultValue={preInterest} {...inv('interest')}>
            <option value="" disabled>{t.interestPh}</option>
            <option value="Not sure yet: recommend a plan">{t.notSure}</option>
            <option value="Review my audit results">{t.reviewAudit}</option>
            {groups.map((g) => <optgroup key={g} label={g}>{options.filter((o) => o.group === g).map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</optgroup>)}
          </select>{err('interest')}</div>
        <div className="field"><label htmlFor={`${id}-b`}>{t.budget} <span className="req">*</span></label><select id={`${id}-b`} name="budget" required defaultValue="" {...inv('budget')}><option value="" disabled>{t.budgetPh}</option>{BUDGET_OPTIONS.map((o) => <option key={o} value={o}>{ol(o)}</option>)}</select>{err('budget')}</div>
        <div className="field"><label htmlFor={`${id}-t`}>{t.time} <span className="req">*</span></label><select id={`${id}-t`} name="preferredTime" required defaultValue="Any time" {...inv('preferredTime')}>{TIME_OPTIONS.map((o) => <option key={o} value={o}>{ol(o)}</option>)}</select>{err('preferredTime')}</div>
        <div className="field full"><label htmlFor={`${id}-d`}>{t.date}</label><input id={`${id}-d`} name="preferredDate" type="date" min={minDate} {...inv('preferredDate')} />{err('preferredDate')}</div>
        <div className="field full"><label htmlFor={`${id}-m`}>{t.msg}</label><textarea id={`${id}-m`} name="message" maxLength={2000} placeholder={t.msgPh} /></div>
        <div className="hp" aria-hidden="true"><label>{t.leave}<input name="company_website" tabIndex={-1} autoComplete="off" /></label></div>
        <div className="full"><label className="check"><input type="checkbox" name="consent" required {...inv('consent')} /><span>{t.consent} <Link href="/privacy" target="_blank" rel="noopener">{t.privacy}</Link></span></label>{err('consent')}</div>
        <div className="full"><button className="btn btn-primary" type="submit" disabled={state.status === 'sending'}>{state.status === 'sending' ? t.sending : t.submit} <Arrow /></button></div>
      </div>
      {state.status === 'error' && <p className="form-status form-status--err" role="alert">{tr(state.message)}</p>}
    </form>
  );
}
