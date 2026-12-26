'use client';
import { useId } from 'react';
import { useSearchParams } from 'next/navigation';
import { Arrow } from '@/components/icons';
import { formValues, useSubmit } from '@/components/ui/useSubmit';
import { INDUSTRY_OPTIONS, LOCATION_OPTIONS, LANGUAGE_OPTIONS, BUDGET_OPTIONS, TIME_OPTIONS } from '@/lib/schemas';

export interface InterestOption { value: string; label: string; group: string }
/** Maps URL context (?service=&tier= or ?plan=) to a default interest value. */
export interface InterestLookup { services: Record<string, { name: string; tiers: Record<string, string> }>; plans: Record<string, string> }

export function BookingForm({ options, lookup }: { options: InterestOption[]; lookup: InterestLookup }) {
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
        <h2>Request received.</h2>
        <p className="form-status form-status--ok" style={{ fontSize: 16 }}>Thank you. A strategist will email you within one business day to confirm a time for your call. If you do not see a reply, check your spam folder.</p>
      </div>
    );
  }
  const f = state.fields;
  const inv = (k: string) => ({ 'aria-invalid': !!f[k], 'aria-describedby': f[k] ? `${id}-${k}-e` : undefined });
  const err = (k: string) => f[k] ? <span className="err" id={`${id}-${k}-e`}>{f[k]}</span> : null;
  const groups = [...new Set(options.map((o) => o.group))];

  return (
    <form className="contact-form" noValidate onSubmit={(e) => {
      e.preventDefault();
      const v = formValues(e.currentTarget);
      void submit({ ...v, context: { service: service || undefined, tier: tier || undefined, plan: plan || undefined, addons: addons || undefined, source: source || undefined, ref: ref || undefined }, locale: 'en' });
    }}>
      <h2>Request your strategy call</h2>
      {(tierName || addons) && <p className="small notice" style={{ marginTop: -10, marginBottom: 22 }}>You are asking about <strong>{svc?.name}{tierName ? ` · ${tierName}` : ''}</strong>{addons ? ' with selected add-ons' : ''}. Your strategist will bring an estimate to the call.</p>}
      <div className="form-grid">
        <div className="field"><label htmlFor={`${id}-n`}>Your name <span className="req">*</span></label><input id={`${id}-n`} name="name" required autoComplete="name" maxLength={120} {...inv('name')} />{err('name')}</div>
        <div className="field"><label htmlFor={`${id}-e`}>Email <span className="req">*</span></label><input id={`${id}-e`} name="email" type="email" required autoComplete="email" maxLength={200} {...inv('email')} />{err('email')}</div>
        <div className="field"><label htmlFor={`${id}-c`}>Business name <span className="req">*</span></label><input id={`${id}-c`} name="company" required autoComplete="organization" maxLength={160} {...inv('company')} />{err('company')}</div>
        <div className="field"><label htmlFor={`${id}-w`}>Website <span className="req">*</span></label><input id={`${id}-w`} name="website" required inputMode="url" autoComplete="url" placeholder="https://www.yourbusiness.example" maxLength={300} {...inv('website')} />{err('website')}</div>
        <div className="field"><label htmlFor={`${id}-ph`}>Phone (optional)</label><input id={`${id}-ph`} name="phone" type="tel" autoComplete="tel" maxLength={40} /></div>
        <div className="field"><label htmlFor={`${id}-i`}>Industry <span className="req">*</span></label><select id={`${id}-i`} name="industry" required defaultValue="" {...inv('industry')}><option value="" disabled>Select your industry</option>{INDUSTRY_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}</select>{err('industry')}</div>
        <div className="field"><label htmlFor={`${id}-l`}>Locations <span className="req">*</span></label><select id={`${id}-l`} name="locations" required defaultValue="" {...inv('locations')}><option value="" disabled>How many locations?</option>{LOCATION_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}</select>{err('locations')}</div>
        <div className="field"><label htmlFor={`${id}-la`}>Languages <span className="req">*</span></label><select id={`${id}-la`} name="languages" required defaultValue="English" {...inv('languages')}>{LANGUAGE_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}</select>{err('languages')}</div>
        <div className="field full"><label htmlFor={`${id}-in`}>What would you like to discuss? <span className="req">*</span></label>
          <select id={`${id}-in`} name="interest" required defaultValue={preInterest} {...inv('interest')}>
            <option value="" disabled>Choose a plan or service</option>
            <option value="Not sure yet: recommend a plan">Not sure yet: recommend a plan</option>
            <option value="Review my audit results">Review my audit results</option>
            {groups.map((g) => <optgroup key={g} label={g}>{options.filter((o) => o.group === g).map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</optgroup>)}
          </select>{err('interest')}</div>
        <div className="field"><label htmlFor={`${id}-b`}>Budget <span className="req">*</span></label><select id={`${id}-b`} name="budget" required defaultValue="" {...inv('budget')}><option value="" disabled>Choose a range</option>{BUDGET_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}</select>{err('budget')}</div>
        <div className="field"><label htmlFor={`${id}-t`}>Preferred time <span className="req">*</span></label><select id={`${id}-t`} name="preferredTime" required defaultValue="Any time" {...inv('preferredTime')}>{TIME_OPTIONS.map((o) => <option key={o} value={o}>{o}</option>)}</select>{err('preferredTime')}</div>
        <div className="field full"><label htmlFor={`${id}-d`}>Preferred date (optional)</label><input id={`${id}-d`} name="preferredDate" type="date" min={minDate} {...inv('preferredDate')} />{err('preferredDate')}</div>
        <div className="field full"><label htmlFor={`${id}-m`}>Anything we should know? (optional)</label><textarea id={`${id}-m`} name="message" maxLength={2000} placeholder="For example, the competitors you see most, or the areas you want to reach." /></div>
        <div className="hp" aria-hidden="true"><label>Leave empty<input name="company_website" tabIndex={-1} autoComplete="off" /></label></div>
        <div className="full"><label className="check"><input type="checkbox" name="consent" required {...inv('consent')} /><span>I agree to be contacted by email to schedule and confirm this call. <a href="/privacy" target="_blank" rel="noopener">Privacy policy</a></span></label>{err('consent')}</div>
        <div className="full"><button className="btn btn-primary" type="submit" disabled={state.status === 'sending'}>{state.status === 'sending' ? 'Sending…' : 'Request my strategy call'} <Arrow /></button></div>
      </div>
      {state.status === 'error' && <p className="form-status form-status--err" role="alert">{state.message}</p>}
    </form>
  );
}
