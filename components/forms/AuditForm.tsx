'use client';
import { useId, useState } from 'react';
import Link from '@/components/ui/LocaleLink';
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
  market: 'City or market', marketPh: 'e.g. Québec City, QC', email: 'Email', emailHelp: 'We send you a copy of the results. Used only for this audit.',
  reviewConsent: 'I would like a Rank Sniper HQ strategist to review my search, local and AI visibility and email me. I can withdraw at any time.',
  submit: 'Get My Free Visibility Audit', submitting: 'Checking your homepage…', privacy: 'We fetch only the public URL you submit. See our privacy notice.',
  results: { title: 'Automated audit results', scope: 'What was checked', pass: 'Pass', warn: 'Review', fail: 'Issue', info: 'Info', again: 'Audit another site', reviewSent: 'Your review request has been recorded. A strategist will follow up by email.' },
};

const ERR_FR: Record<string, string> = {
  'Enter your business name': 'Entrez le nom de votre entreprise', 'Enter your website address': 'Entrez l’adresse de votre site Web', 'Choose an industry': 'Choisissez un secteur d’activité',
  'Enter your city or market': 'Entrez votre ville ou votre marché', 'Enter a valid email so we can send your results': 'Entrez un courriel valide pour que nous puissions vous envoyer vos résultats',
  'Please correct the highlighted fields.': 'Veuillez corriger les champs en surbrillance.', 'Too many requests. Please try again later.': 'Trop de demandes. Veuillez réessayer plus tard.',
  'Something went wrong.': 'Une erreur est survenue.', 'Network error. Please check your connection and try again.': 'Erreur réseau. Vérifiez votre connexion et réessayez.',
};
const frErr = (m?: string) => (m ? ERR_FR[m] ?? m : m);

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
        <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'center', marginTop: 18 }}><Link href={`/book?source=audit&ref=${data.id}`} className="btn btn-primary btn-sm">{locale === 'fr' ? 'Analyser ces résultats lors d’un appel gratuit' : 'Review these results on a free call'} <Arrow /></Link><Link href="/plans" className="btn btn-outline btn-sm">{locale === 'fr' ? 'Voir les plans et les prix' : 'See plans and pricing'}</Link></div>
      </div>
    );
  }

  const err = (k: string) => f[k] ? <span className="err" id={`${id}-${k}-e`}>{locale === 'fr' ? frErr(f[k]) : f[k]}</span> : null;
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
        <div className="field full"><label htmlFor={`${id}-e`}>{labels.email} <span className="req" aria-hidden="true">*</span></label><input id={`${id}-e`} name="email" type="email" required autoComplete="email" maxLength={200} {...inv('email')} /><span className="small muted">{labels.emailHelp}</span>{err('email')}</div>
        <div className="full"><label className="check"><input type="checkbox" name="reviewConsent" checked={review} onChange={(e) => setReview(e.target.checked)} /><span>{labels.reviewConsent}</span></label></div>
        <div className="hp" aria-hidden="true"><label>Leave empty<input name="company_website" tabIndex={-1} autoComplete="off" /></label></div>
        <div className="full" style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center', justifyContent: 'space-between' }}>
          <button className="btn btn-primary" type="submit" disabled={state.status === 'sending'} style={{ minWidth: 280 }}>{state.status === 'sending' ? labels.submitting : labels.submit} <Arrow /></button>
          <span className="small muted"><Link href="/privacy" style={{ textDecoration: 'underline' }}>{labels.privacy}</Link></span>
        </div>
      </div>
      {state.status === 'error' && <p className="form-status form-status--err" role="alert">{locale === 'fr' ? frErr(state.message) : state.message}</p>}
      {state.status === 'sending' && <p className="small muted" role="status" style={{ marginTop: 14 }}>{locale === 'fr' ? 'Récupération de la page d’accueil, du fichier robots.txt et du plan du site. Cela prend habituellement quelques secondes.' : 'Fetching the homepage, robots.txt and sitemap. This usually takes a few seconds.'}</p>}
    </form>
  );
}
