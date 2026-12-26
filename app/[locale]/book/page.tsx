import type { Metadata } from 'next';
import { Suspense } from 'react';
import '../contact/contact.css';
import { BookingForm, type InterestOption, type InterestLookup } from '@/components/forms/BookingForm';
import { englishOnly } from '@/components/ui/Page';
import { services } from '@/content/services';
import { plans } from '@/content/plans';
import { pricing } from '@/content/pricing';
import { starters } from '@/content/starters';
import { pageMeta } from '@/lib/seo';
import { site } from '@/lib/site';
import * as I from '@/components/icons';

export const metadata: Metadata = pageMeta({ title: 'Book a Free Strategy Call', description: 'Book a free 30-minute strategy call about search, local and AI visibility. A strategist reviews your market and sends a written proposal within two business days.', path: '/book' });

export default async function Book({ params }: { params: Promise<{ locale: string }> }) {
  await englishOnly(params);
  const options: InterestOption[] = [
    ...plans.map((p) => ({ value: `${p.name} plan`, label: `${p.name} plan`, group: 'Plans' })),
    ...starters.map((s) => ({ value: `${s.name} ($${s.price.toLocaleString('en-CA')})`, label: `${s.name} ($${s.price.toLocaleString('en-CA')} one-time)`, group: 'Starter packages' })),
    ...services.map((s) => ({ value: s.name, label: s.name, group: 'Services' })),
  ];
  const lookup: InterestLookup = {
    plans: Object.fromEntries([...plans.map((p) => [p.id, `${p.name} plan`]), ...starters.map((s) => [s.id, `${s.name} ($${s.price.toLocaleString('en-CA')})`])]),
    services: Object.fromEntries(services.map((s) => [s.slug, { name: s.name, tiers: Object.fromEntries((pricing.find((x) => x.slug === s.slug)?.tiers ?? []).map((t) => [t.id, t.name])) }])),
  };
  return (
    <section className="contact-stage" aria-labelledby="book-title">
      <div className="container contact-layout">
        <div className="contact-intro">
          <p className="eyebrow eyebrow--red">Free strategy call · 30 minutes</p>
          <h1 id="book-title">Book a<br />strategy call.</h1>
          <p>We look at how your business appears in search, maps and AI answers, compare you with the competitors you name, and recommend a scope. No obligation, and no passwords needed.</p>
          <ul className="checklist" style={{ marginTop: 22, maxWidth: '49ch' }}>
            <li><strong>Before the call:</strong> we review your website and listings.</li>
            <li><strong>On the call:</strong> your market, competitors, goals and budget.</li>
            <li><strong>Within 2 business days:</strong> a written proposal with line-by-line pricing.</li>
          </ul>
          <div className="contact-scene" aria-hidden="true" />
          <div className="contact-response">
            <I.Mail width={23} height={23} />
            <p>A strategist confirms your time by email, usually within one business day.</p>
          </div>
          {site.contact.phone && <a href={`tel:${site.contact.phone.replace(/[^\d+]/g, '')}`}>{site.contact.phone}</a>}
          {site.contact.email && <a href={`mailto:${site.contact.email}`}>{site.contact.email}</a>}
        </div>
        <div>
          {site.bookingUrl && (
            <div className="panel" style={{ padding: 0, overflow: 'hidden', marginBottom: 28 }}>
              <iframe src={site.bookingUrl} title="Choose a time for your strategy call" loading="lazy" style={{ width: '100%', height: 640, border: 0, display: 'block' }} />
            </div>
          )}
          <Suspense fallback={null}><BookingForm options={options} lookup={lookup} /></Suspense>
        </div>
      </div>
    </section>
  );
}
