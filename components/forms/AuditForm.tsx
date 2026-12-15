'use client';
import { useId, useState } from 'react';
import Link from 'next/link';
import { Arrow, Check, Alert, Info, Close } from '@/components/icons';
import { formValues, useSubmit } from '@/components/ui/useSubmit';
import { INDUSTRY_OPTIONS } from '@/lib/schemas';
import type { AuditResult, Check as CheckT } from '@/lib/audit';

export interface AuditLabels {
  businessName: string; website: string; websitePh: string; industry: string; industryPh: string; market: string; marketPh: string;
  email: string; emailHelp: string; reviewConsent: string; submit: string; submitting: string; privacy: string;
  results: { title: string; scope: string; pass: string; warn: string; fail: string; info: string; again: string; reviewSent: string };
  industries?: string[];
}

export const auditLabelsEn: AuditLabels = {
  businessName: 'Business name', website: 'Website URL', websitePh: 'https://www.yourbusiness.example', industry: 'Industry', industryPh: 'Select your industry',
  market: 'City or market', marketPh: 'e.g. Québec City, QC', email: 'Email (optional)', emailHelp: 'Only needed if you want a strategist’s review.',
  reviewConsent: 'I would like a Rank Sniper HQ strategist to review my search, local and AI visibility and email me. I can withdraw at any time.',
  submit: 'Get My Free Visibility Audit', submitting: 'Checking your homepage…', privacy: 'We fetch only the public URL you submit. See our privacy notice.',
  results: { title: 'Automated audit results', scope: 'What was checked', pass: 'Pass', warn: 'Review', fail: 'Issue', info: 'Info', again: 'Audit another site', reviewSent: 'Your review request has been recorded. A strategist will follow up by email.' },
};

const ICON = { pass: Check, warn: Alert, fail: Close, info: Info };
const COLOR = { pass: 'var(--ok)', warn: 'var(--warn)', fail: '#ff3640', info: 'var(--titanium)' };

export function AuditForm({ labels = auditLabelsEn, locale = 'en', compact = false }: { labels?: AuditLabels; locale?: 'en' | 'fr'; compact?: boolean }) {
  const { state, submit, setState } = useSubmit('/api/audit');
  const [review, setReview] = useState(false);
  const id = useId();
  const f = state.fields;
  const data = state.data as { id: string; result: AuditResult } | undefined;

  if (state.status === 'ok' && data) {
    const r = data.result;
    const groups = [...new Set(r.checks.map((c) => c.group))];
    const count = (s: CheckT['status']) => r.checks.filter((c) => c.status === s).length;
    return (
      <div className="panel panel--accent" aria-live="polite">
        <div className="panel-title">
          <div><p className="eyebrow eyebrow--red">{labels.results.title}</p><p className="h3" style={{ marginTop: 8, wordBreak: 'break-all' }}>{r.finalUrl}</p></div>
          <button className="btn btn-outline btn-sm" onClick={() => setState({ status: 'idle', fields: {} })}>{labels.results.again}</button>
        </div>
        <p className="small muted">{new Date(r.fetchedAt).toLocaleString(locale === 'fr' ? 'fr-CA' : 'en-CA')} · HTTP {r.httpStatus} · {r.responseMs} ms</p>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', margin: '8px 0 18px' }}>
          {(['pass', 'warn', 'fail', 'info'] as const).map((s) => <span key={s} className="small" style={{ border: '1px solid var(--line-strong)', padding: '6px 10px', color: COLOR[s] }}>{count(s)} {labels.results[s]}</span>)}
        </div>
        {groups.map((g) => (
          <div key={g} style={{ marginBottom: 18 }}>
            <p className="eyebrow" style={{ marginBottom: 8 }}>{g}</p>
            <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 6 }}>
              {r.checks.filter((c) => c.group === g).map((c) => { const Icon = ICON[c.status]; return (
                <li key={c.id} style={{ display: 'grid', gridTemplateColumns: '22px 1fr', gap: 10, padding: '10px 12px', border: '1px solid var(--line)' }}>
                  <Icon width={18} height={18} style={{ color: COLOR[c.status], marginTop: 2 }} aria-hidden="true" />
                  <div><b style={{ color: '#fff', fontWeight: 600 }}>{c.label}</b> <span className="small" style={{ color: COLOR[c.status] }}>· {labels.results[c.status]}</span><p className="small muted" style={{ margin: '2px 0 0', wordBreak: 'break-word' }}>{c.detail}</p></div>
                </li>
              ); })}
            </ul>
          </div>
        ))}
        <p className="small notice"><strong>{labels.results.scope}:</strong> {r.scope}</p>
        {review && <p className="form-status form-status--ok" role="status">{labels.results.reviewSent}</p>}
        {!review && <p className="small" style={{ marginTop: 14 }}><Link href={locale === 'fr' ? '/fr/contact' : '/contact'} style={{ color: 'var(--red-text)', fontWeight: 600 }}>{locale === 'fr' ? 'Parler à un stratège de ces résultats →' : 'Discuss these results with a strategist →'}</Link></p>}
      </div>
    );
  }

  const err = (k: string) => f[k] ? <span className="err" id={`${id}-${k}-e`}>{f[k]}</span> : null;
  const inv = (k: string) => ({ 'aria-invalid': !!f[k], 'aria-describedby': f[k] ? `${id}-${k}-e` : undefined });
  return (
    <form className="panel panel--accent" noValidate onSubmit={(e) => { e.preventDefault(); const v = formValues(e.currentTarget); void submit({ ...v, reviewConsent: !!v.reviewConsent, locale }); }} aria-busy={state.status === 'sending'}>
      <div className="form-grid">
        <div className="field"><label htmlFor={`${id}-bn`}>{labels.businessName} <span className="req" aria-hidden="true">*</span></label><input id={`${id}-bn`} name="businessName" required autoComplete="organization" maxLength={120} {...inv('businessName')} />{err('businessName')}</div>
        <div className="field"><label htmlFor={`${id}-w`}>{labels.website} <span className="req" aria-hidden="true">*</span></label><input id={`${id}-w`} name="website" required inputMode="url" autoComplete="url" placeholder={labels.websitePh} maxLength={300} {...inv('website')} />{err('website')}</div>
        <div className="field"><label htmlFor={`${id}-i`}>{labels.industry} <span className="req" aria-hidden="true">*</span></label>
          <select id={`${id}-i`} name="industry" required defaultValue="" {...inv('industry')}><option value="" disabled>{labels.industryPh}</option>{INDUSTRY_OPTIONS.map((o, k) => <option key={o} value={o}>{labels.industries?.[k] ?? o}</option>)}</select>{err('industry')}</div>
        <div className="field"><label htmlFor={`${id}-m`}>{labels.market} <span className="req" aria-hidden="true">*</span></label><input id={`${id}-m`} name="market" required placeholder={labels.marketPh} maxLength={120} autoComplete="address-level2" {...inv('market')} />{err('market')}</div>
        {!compact || review ? null : null}
        <div className="full"><label className="check"><input type="checkbox" name="reviewConsent" checked={review} onChange={(e) => setReview(e.target.checked)} /><span>{labels.reviewConsent}</span></label></div>
        {review && <div className="field full"><label htmlFor={`${id}-e`}>{labels.email}</label><input id={`${id}-e`} name="email" type="email" autoComplete="email" maxLength={200} {...inv('email')} /><span className="small muted">{labels.emailHelp}</span>{err('email')}</div>}
        <div className="hp" aria-hidden="true"><label>Leave empty<input name="company_website" tabIndex={-1} autoComplete="off" /></label></div>
        <div className="full" style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center', justifyContent: 'space-between' }}>
          <button className="btn btn-primary" type="submit" disabled={state.status === 'sending'} style={{ minWidth: 280 }}>{state.status === 'sending' ? labels.submitting : labels.submit} <Arrow /></button>
          <span className="small muted"><Link href={locale === 'fr' ? '/privacy' : '/privacy'} style={{ textDecoration: 'underline' }}>{labels.privacy}</Link></span>
        </div>
      </div>
      {state.status === 'error' && <p className="form-status form-status--err" role="alert">{state.message}</p>}
      {state.status === 'sending' && <p className="small muted" role="status" style={{ marginTop: 14 }}>Fetching the homepage, robots.txt and sitemap. This usually takes a few seconds.</p>}
    </form>
  );
}
