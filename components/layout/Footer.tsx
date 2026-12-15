import Link from 'next/link';
import { Logo } from '@/components/brand/Logo';
import { Arrow, Globe, Mail, Phone, User } from '@/components/icons';
import { Media } from '@/components/ui/Media';
import { serviceGroups, industryLinks, resourceLinks, companyLinks } from '@/content/nav';
import { site, socialLabel } from '@/lib/site';
import { NewsletterForm } from './NewsletterForm';
import { CookieButton } from './CookieButton';
import type { Locale } from '@/lib/i18n';

export function Footer({ locale }: { locale: Locale }) {
  const year = new Date().getFullYear();
  const services = serviceGroups.flatMap((g) => g.links).filter((l) => l.href.startsWith('/services/'));
  return (
    <footer className="site-footer" aria-labelledby="footer-title">
      <h2 id="footer-title" className="sr-only">Site footer</h2>
      <section className="footer-hero">
        <div className="scene-bg" aria-hidden="true"><Media id="MENU-01" alt="" sizes="100vw" /></div>
        <div className="container split" style={{ alignItems: 'end' }}>
          <div>
            <p className="eyebrow eyebrow--red">Rank Sniper HQ · Search Intelligence Group</p>
            <p className="h2" style={{ margin: '18px 0 20px' }}>Be found.<br />Be cited.<br /><em>Be recommended.</em></p>
            <p className="lede">Search intelligence, AI visibility and digital authority for businesses that refuse to be invisible, in English and in French.</p>
          </div>
          <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', justifyContent: 'flex-end' }}>
            <Link href="/visibility-audit" className="btn btn-primary">Request a Visibility Audit <Arrow /></Link>
            <Link href="/contact" className="btn btn-outline">Book a strategy conversation</Link>
          </div>
        </div>
      </section>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" aria-label="Rank Sniper HQ — home" style={{ display: 'block', width: 260 }}><Logo /></Link>
            <p>We engineer visibility across the world’s search engines, AI platforms and digital discovery ecosystems.</p>
            {site.social.length > 0 && (
              <ul style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }} aria-label="Social profiles">
                {site.social.map((s) => <li key={s}><a href={s} rel="noopener noreferrer me" target="_blank">{socialLabel(s)}</a></li>)}
              </ul>
            )}
          </div>
          <nav aria-labelledby="f-services"><h2 id="f-services">Services</h2><ul>{services.slice(0, 9).map((l) => <li key={l.href}><Link href={l.href}>{l.label.replace(/ \(.+\)$/, '')}</Link></li>)}<li><Link href="/services" style={{ color: 'var(--red-text)' }}>All services →</Link></li></ul></nav>
          <nav aria-labelledby="f-more"><h2 id="f-more">Authority &amp; Intelligence</h2><ul>{services.slice(9).map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}<li><Link href="/solutions">Solutions by need</Link></li></ul></nav>
          <nav aria-labelledby="f-ind"><h2 id="f-ind">Industries</h2><ul>{industryLinks.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}<li><Link href="/industries" style={{ color: 'var(--red-text)' }}>All industries →</Link></li></ul></nav>
          <nav aria-labelledby="f-res"><h2 id="f-res">Resources &amp; Company</h2><ul>{[...resourceLinks, ...companyLinks].filter((l, i, a) => a.findIndex((x) => x.href === l.href) === i).map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul></nav>
        </div>
        <div className="footer-band">
          <div>
            <h2 style={{ display: 'flex', gap: 10, alignItems: 'center' }}><Mail width={18} height={18} /> Stay informed</h2>
            <p className="small muted" style={{ margin: 0 }}>Practical notes on search and AI visibility, roughly monthly. No spam, no sharing your address.</p>
            <NewsletterForm locale={locale} />
          </div>
          <div>
            <h2 style={{ display: 'flex', gap: 10, alignItems: 'center' }}><User width={18} height={18} /> Client access</h2>
            <p className="small muted">Reports, approvals and shared workspaces for active clients.</p>
            {site.clientPortalUrl ? <a className="btn btn-outline btn-sm" href={site.clientPortalUrl} rel="noopener">Client portal</a> : <Link className="btn btn-outline btn-sm" href="/client-access">How client access works</Link>}
          </div>
          <div>
            <h2 style={{ display: 'flex', gap: 10, alignItems: 'center' }}><Globe width={18} height={18} /> Language / Langue</h2>
            <p className="small"><a href="/" lang="en" hrefLang="en-CA" aria-current={locale === 'en'}>English</a> · <a href="/fr" lang="fr" hrefLang="fr-CA" aria-current={locale === 'fr'}>Français (Canada)</a></p>
            <h2 style={{ marginTop: 22 }}>Contact</h2>
            <ul className="small" style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 8 }}>
              {site.contact.phone && <li><a href={`tel:${site.contact.phone.replace(/[^\d+]/g, '')}`} style={{ display: 'flex', gap: 8, alignItems: 'center' }}><Phone width={15} height={15} /> {site.contact.phone}</a></li>}
              {site.contact.email && <li><a href={`mailto:${site.contact.email}`} style={{ display: 'flex', gap: 8, alignItems: 'center' }}><Mail width={15} height={15} /> {site.contact.email}</a></li>}
              <li><Link href="/contact">Send us a message →</Link></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="utility-bar">
        <div className="container">
          <span>© {year} Rank Sniper HQ. All rights reserved.</span>
          <nav aria-label="Legal and utility">
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/accessibility">Accessibility</Link>
            <CookieButton />
            <Link href="/sitemap">Sitemap</Link>
            {site.statusUrl && <a href={site.statusUrl} rel="noopener">System status</a>}
          </nav>
        </div>
      </div>
    </footer>
  );
}
