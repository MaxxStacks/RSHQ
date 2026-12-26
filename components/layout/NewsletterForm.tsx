'use client';
import { useId } from 'react';
import { formValues, useSubmit } from '@/components/ui/useSubmit';
import Link from '@/components/ui/LocaleLink';

export function NewsletterForm({ locale = 'en' }: { locale?: 'en' | 'fr' }) {
  const { state, submit } = useSubmit('/api/newsletter');
  const id = useId();
  const fr = locale === 'fr';
  if (state.status === 'ok') return <p className="form-status form-status--ok" role="status">{fr ? 'Merci. Votre consentement est enregistré. Nous confirmerons votre abonnement par courriel avant tout envoi.' : 'Thank you. Your consent has been recorded. We will confirm your subscription by email before sending anything.'}</p>;
  return (
    <form onSubmit={(e) => { e.preventDefault(); void submit({ ...formValues(e.currentTarget), locale }); }} noValidate>
      <div className="newsletter-row">
        <label htmlFor={`${id}-e`} className="sr-only">{fr ? 'Adresse courriel' : 'Email address'}</label>
        <input id={`${id}-e`} name="email" type="email" required autoComplete="email" placeholder={fr ? 'Votre adresse courriel' : 'Your email address'} aria-invalid={!!state.fields.email} aria-describedby={`${id}-err`} />
        <button className="btn btn-primary" type="submit" disabled={state.status === 'sending'}>{state.status === 'sending' ? (fr ? 'Envoi…' : 'Sending…') : (fr ? 'S’abonner' : 'Subscribe')}</button>
      </div>
      <div className="hp" aria-hidden="true"><label>Leave empty<input name="company_website" tabIndex={-1} autoComplete="off" /></label></div>
      <label className="check newsletter-consent">
        <input type="checkbox" name="consent" required aria-invalid={!!state.fields.consent} />
        <span>{fr ? 'Envoyez-moi l’infolettre. Je peux me désabonner en tout temps.' : 'Send me the newsletter. I can unsubscribe at any time.'} <Link href="/privacy">{fr ? 'Avis de confidentialité' : 'Privacy notice'}</Link></span>
      </label>
      <p id={`${id}-err`} role="alert" className="small" style={{ color: '#ff9298', margin: '8px 0 0', minHeight: 1 }}>{state.status === 'error' ? (state.fields.email || state.fields.consent || state.message) : ''}</p>
    </form>
  );
}
