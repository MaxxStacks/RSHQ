'use client';
import { useId } from 'react';
import { useSearchParams } from 'next/navigation';
import { Arrow } from '@/components/icons';
import { formValues, useSubmit } from '@/components/ui/useSubmit';

const TOPICS = ['Visibility audit follow-up', 'Service enquiry', 'Plans and pricing', 'Partnership', 'Other'] as const;
export interface ContactLabels { name: string; email: string; company: string; website: string; topic: string; topics: string[]; message: string; consent: string; submit: string; submitting: string; success: string }
export const contactLabelsEn: ContactLabels = {
  name: 'Your name', email: 'Email', company: 'Company (optional)', website: 'Website (optional)', topic: 'What would you like to discuss?', topics: ['My visibility audit', 'Search and AI services', 'Plans and pricing', 'A partnership', 'Something else'], message: 'Your message',
  consent: 'I agree to receive an email from Rank Sniper HQ about this enquiry.',
  submit: 'Send message', submitting: 'Sending…', success: 'Thank you. Your message has been received and a strategist will reply by email.',
};

export function ContactForm({ labels = contactLabelsEn, locale = 'en' }: { labels?: ContactLabels; locale?: 'en' | 'fr' }) {
  const { state, submit } = useSubmit('/api/contact');
  const sp = useSearchParams();
  const id = useId();
  const pre = sp.get('topic') === 'plans' ? 'Plans and pricing' : sp.get('topic') === 'service' ? 'Service enquiry' : sp.get('topic') === 'audit' ? 'Visibility audit follow-up' : '';
  const plan = sp.get('plan'); const service = sp.get('service');
  const preMsg = sp.get('topic') === 'access' ? 'I need help recovering access to my client portal.' : plan ? `I’d like a proposal for the ${plan} plan.` : service ? `I’d like to discuss ${service.replace(/-/g, ' ')}.` : '';
  if (state.status === 'ok') return <p className="form-status form-status--ok" role="status" style={{ fontSize: 16 }}>{labels.success}</p>;
  const f = state.fields;
  const inv = (k: string) => ({ 'aria-invalid': !!f[k], 'aria-describedby': f[k] ? `${id}-${k}-e` : undefined });
  const err = (k: string) => f[k] ? <span className="err" id={`${id}-${k}-e`}>{f[k]}</span> : null;
  return (
    <form className="contact-form" noValidate onSubmit={(e) => { e.preventDefault(); void submit({ ...formValues(e.currentTarget), locale }); }}>
      <h2>{locale === 'fr' ? 'Votre message' : 'Send us a message'}</h2>
      <div className="form-grid">
        <div className="field"><label htmlFor={`${id}-n`}>{labels.name} <span className="req">*</span></label><input id={`${id}-n`} name="name" required autoComplete="name" maxLength={120} {...inv('name')} />{err('name')}</div>
        <div className="field"><label htmlFor={`${id}-e`}>{labels.email} <span className="req">*</span></label><input id={`${id}-e`} name="email" type="email" required autoComplete="email" maxLength={200} {...inv('email')} />{err('email')}</div>
        <div className="field"><label htmlFor={`${id}-c`}>{labels.company}</label><input id={`${id}-c`} name="company" autoComplete="organization" maxLength={160} /></div>
        <div className="field"><label htmlFor={`${id}-w`}>{labels.website}</label><input id={`${id}-w`} name="website" inputMode="url" autoComplete="url" maxLength={300} /></div>
        <div className="field full"><label htmlFor={`${id}-t`}>{labels.topic} <span className="req">*</span></label><select id={`${id}-t`} name="topic" required defaultValue={pre || TOPICS[1]} {...inv('topic')}>{TOPICS.map((t, k) => <option key={t} value={t}>{labels.topics[k] ?? t}</option>)}</select>{err('topic')}</div>
        <div className="field full"><label htmlFor={`${id}-m`}>{labels.message} <span className="req">*</span></label><textarea id={`${id}-m`} name="message" placeholder={locale === 'fr' ? 'Ex. Je veux attirer plus de clients à Québec grâce à Google Maps.' : 'For example, we want more local customers to find us on Google Maps.'} required maxLength={4000} defaultValue={preMsg} {...inv('message')} />{err('message')}</div>
        <div className="hp" aria-hidden="true"><label>Leave empty<input name="company_website" tabIndex={-1} autoComplete="off" /></label></div>
        <div className="full"><label className="check"><input type="checkbox" name="consent" required {...inv('consent')} /><span>{labels.consent} <a href="/privacy" target="_blank" rel="noopener">{locale === 'fr' ? 'Confidentialité' : 'Privacy policy'}</a></span></label>{err('consent')}</div>
        <div className="full"><button className="btn btn-primary" type="submit" disabled={state.status === 'sending'}>{state.status === 'sending' ? labels.submitting : labels.submit} <Arrow /></button></div>
      </div>
      {state.status === 'error' && <p className="form-status form-status--err" role="alert">{state.message}</p>}
    </form>
  );
}
