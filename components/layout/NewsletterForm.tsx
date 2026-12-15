'use client';
import { useId } from 'react';
import { Arrow } from '@/components/icons';
import { formValues, useSubmit } from '@/components/ui/useSubmit';

export function NewsletterForm({ locale = 'en' }: { locale?: 'en' | 'fr' }) {
  const { state, submit } = useSubmit('/api/newsletter');
  const id = useId();
  if (state.status === 'ok') return <p className="form-status form-status--ok" role="status">Thank you. Your consent has been recorded. We will confirm your subscription by email before sending anything.</p>;
  return (
    <form onSubmit={(e) => { e.preventDefault(); void submit({ ...formValues(e.currentTarget), locale }); }} noValidate>
      <div className="newsletter-row">
        <label htmlFor={`${id}-e`} className="sr-only">Email address</label>
        <input id={`${id}-e`} name="email" type="email" required autoComplete="email" placeholder="Your email address" aria-invalid={!!state.fields.email} aria-describedby={`${id}-err`} />
        <button className="btn btn-primary" type="submit" disabled={state.status === 'sending'}>{state.status === 'sending' ? 'Sending…' : 'Subscribe'} <Arrow /></button>
      </div>
      <div className="hp" aria-hidden="true"><label>Leave empty<input name="company_website" tabIndex={-1} autoComplete="off" /></label></div>
      <label className="check" style={{ marginTop: 12 }}>
        <input type="checkbox" name="consent" required aria-invalid={!!state.fields.consent} />
        <span>I agree to receive the Rank Sniper HQ newsletter by email. I can unsubscribe at any time. See our <a href="/privacy" style={{ textDecoration: 'underline' }}>privacy notice</a>.</span>
      </label>
      <p id={`${id}-err`} role="alert" className="small" style={{ color: '#ff9298', margin: '8px 0 0', minHeight: 1 }}>{state.status === 'error' ? (state.fields.email || state.fields.consent || state.message) : ''}</p>
    </form>
  );
}
