import Link from '@/components/ui/LocaleLink';
import { Logo } from '@/components/brand/Logo';
import { Globe, Mail, Phone, User } from '@/components/icons';
import { navL } from '@/content/i18n';
import { site, socialLabel } from '@/lib/site';
import { NewsletterForm } from './NewsletterForm';
import { CookieButton } from './CookieButton';
import type { Locale } from '@/lib/i18n';

export function Footer({ locale }: { locale: Locale }) {
  const year = new Date().getFullYear();
  const fr = locale === 'fr';
  const { serviceGroups, industryLinks, resourceLinks, companyLinks } = navL(locale);
  const t = fr
    ? { footer: 'Pied de page', home: 'Rank Sniper HQ — accueil', about: 'Nous bâtissons votre visibilité dans les moteurs de recherche, les plateformes d’IA et les écosystèmes de découverte numérique du monde entier.', social: 'Réseaux sociaux', all: 'Tous les services →', more: 'Autorité et analyse', byNeed: 'Solutions par besoin', ind: 'Secteurs', allInd: 'Tous les secteurs →', res: 'Ressources et entreprise', stay: 'Restez informé', stayB: 'Des conseils pratiques sur la visibilité en recherche et en IA, environ une fois par mois. Aucun pourriel, votre adresse n’est jamais partagée.', client: 'Accès client', clientB: 'Rapports, approbations et espaces de travail partagés pour nos clients actifs.', login: 'Connexion client', lang: 'Langue / Language', send: 'Nous écrire →', rights: 'Tous droits réservés.', legal: 'Mentions légales et utilitaires', privacy: 'Confidentialité', terms: 'Conditions', a11y: 'Accessibilité', sitemap: 'Plan du site', status: 'État du système' }
    : { footer: 'Site footer', home: 'Rank Sniper HQ — home', about: 'We engineer visibility across the world’s search engines, AI platforms and digital discovery ecosystems.', social: 'Social profiles', all: 'All services →', more: 'Authority & Analysis', byNeed: 'Solutions by need', ind: 'Industries', allInd: 'All industries →', res: 'Resources & Company', stay: 'Stay informed', stayB: 'Practical notes on search and AI visibility, roughly monthly. No spam, no sharing your address.', client: 'Client access', clientB: 'Reports, approvals and shared workspaces for active clients.', login: 'Client login', lang: 'Language / Langue', send: 'Send us a message →', rights: 'All rights reserved.', legal: 'Legal and utility', privacy: 'Privacy', terms: 'Terms', a11y: 'Accessibility', sitemap: 'Sitemap', status: 'System status' };
  const services = serviceGroups.flatMap((g) => g.links).filter((l) => l.href.startsWith('/services/'));
  return (
    <footer className="site-footer" aria-labelledby="footer-title">
      <h2 id="footer-title" className="sr-only">{t.footer}</h2>
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" aria-label={t.home} style={{ display: 'block', width: 260 }}><Logo /></Link>
            <p>{t.about}</p>
            {site.social.length > 0 && (
              <ul style={{ display: 'flex', gap: 14, flexWrap: 'wrap' }} aria-label={t.social}>
                {site.social.map((s) => <li key={s}><a href={s} rel="noopener noreferrer me" target="_blank">{socialLabel(s)}</a></li>)}
              </ul>
            )}
          </div>
          <nav aria-labelledby="f-services"><h2 id="f-services">Services</h2><ul>{services.slice(0, 9).map((l) => <li key={l.href}><Link href={l.href}>{l.label.replace(/ \(.+\)$/, '')}</Link></li>)}<li><Link href="/services" style={{ color: 'var(--red-text)' }}>{t.all}</Link></li></ul></nav>
          <nav aria-labelledby="f-more"><h2 id="f-more">{t.more}</h2><ul>{services.slice(9).map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}<li><Link href="/solutions">{t.byNeed}</Link></li></ul></nav>
          <nav aria-labelledby="f-ind"><h2 id="f-ind">{t.ind}</h2><ul>{industryLinks.map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}<li><Link href="/industries" style={{ color: 'var(--red-text)' }}>{t.allInd}</Link></li></ul></nav>
          <nav aria-labelledby="f-res"><h2 id="f-res">{t.res}</h2><ul>{[...resourceLinks, ...companyLinks].filter((l, i, a) => a.findIndex((x) => x.href === l.href) === i).map((l) => <li key={l.href}><Link href={l.href}>{l.label}</Link></li>)}</ul></nav>
        </div>
        <div className="footer-band">
          <div>
            <h2 style={{ display: 'flex', gap: 10, alignItems: 'center' }}><Mail width={18} height={18} /> {t.stay}</h2>
            <p className="small muted" style={{ margin: 0 }}>{t.stayB}</p>
            <NewsletterForm locale={locale} />
          </div>
          <div>
            <h2 style={{ display: 'flex', gap: 10, alignItems: 'center' }}><User width={18} height={18} /> {t.client}</h2>
            <p className="small muted">{t.clientB}</p>
            <Link className="btn btn-outline footer-btn" href="/client-access"><User width={16} height={16} /> {t.login}</Link>
          </div>
          <div>
            <h2 style={{ display: 'flex', gap: 10, alignItems: 'center' }}><Globe width={18} height={18} /> {t.lang}</h2>
            <p className="small"><a href="/" lang="en" hrefLang="en-CA" aria-current={locale === 'en'}>English</a> · <a href="/fr" lang="fr" hrefLang="fr-CA" aria-current={locale === 'fr'}>Français (Canada)</a></p>
            <h2 style={{ marginTop: 22 }}>Contact</h2>
            <ul className="small" style={{ listStyle: 'none', padding: 0, margin: 0, display: 'grid', gap: 8 }}>
              {site.contact.phone && <li><a href={`tel:${site.contact.phone.replace(/[^\d+]/g, '')}`} style={{ display: 'flex', gap: 8, alignItems: 'center' }}><Phone width={15} height={15} /> {site.contact.phone}</a></li>}
              {site.contact.email && <li><a href={`mailto:${site.contact.email}`} style={{ display: 'flex', gap: 8, alignItems: 'center' }}><Mail width={15} height={15} /> {site.contact.email}</a></li>}
              <li><Link href="/contact">{t.send}</Link></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="utility-bar">
        <div className="container">
          <span>© {year} Rank Sniper HQ. {t.rights}</span>
          <nav aria-label={t.legal}>
            <Link href="/privacy">{t.privacy}</Link>
            <Link href="/terms">{t.terms}</Link>
            <Link href="/accessibility">{t.a11y}</Link>
            <CookieButton />
            <Link href="/sitemap">{t.sitemap}</Link>
            {site.statusUrl && <a href={site.statusUrl} rel="noopener">{t.status}</a>}
          </nav>
        </div>
      </div>
    </footer>
  );
}
