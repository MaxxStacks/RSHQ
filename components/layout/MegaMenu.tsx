'use client';
import { usePathname } from 'next/navigation';
import { ui } from '@/content/ui';
import './nav.css';
import {sceneFor} from './sceneFor';
import Link from '@/components/ui/LocaleLink';
import { useCallback, useRef, useState } from 'react';
import { Logo } from '@/components/brand/Logo';
import { Arrow, ChevronRight, Close, Search, User, Globe } from '@/components/icons';
import { useGlobalUI } from '@/components/ui/GlobalUI';
import { useDialog } from '@/components/ui/useDialog';
import { serviceGroups, solutionLinks, industryLinks, resourceLinks, companyLinks, type NavGroup } from '@/content/nav';
import { navL } from '@/content/i18n';

export const CATS = ['Services', 'Solutions', 'Industries', 'Resources', 'About'] as const;
type Cat = (typeof CATS)[number];

const panels: Record<Cat, NavGroup[]> = {
  Services: serviceGroups,
  Solutions: [
    { title: 'Solutions by need', links: solutionLinks.slice(0, 3) },
    { title: 'Growth programs', links: solutionLinks.slice(3) },
    { title: 'Start here', links: [{ label: 'Free Visibility Audit', href: '/visibility-audit' }, { label: 'Compare plans', href: '/plans' }, { label: 'Talk to a strategist', href: '/contact' }] },
  ],
  Industries: [
    { title: 'Industries we serve', links: industryLinks.slice(0, 3) },
    { title: 'Professional & industrial', links: industryLinks.slice(3) },
    { title: 'Overview', links: [{ label: 'All industries', href: '/industries' }, { label: 'Local SEO', href: '/services/local-seo' }, { label: 'Competitive Intelligence', href: '/services/competitive-intelligence' }] },
  ],
  Resources: [
    { title: 'Learn', links: [{ label: 'Insights & Guides', href: '/insights' }, { label: 'SEO, GEO, AEO and AIO explained', href: '/insights/seo-geo-aeo-aio-explained' }, { label: 'Bilingual search in Canada', href: '/insights/bilingual-search-canada-english-french' }] },
    { title: 'Tools', links: resourceLinks.filter((l) => l.href.startsWith('/tools') || l.href === '/visibility-audit') },
    { title: 'Browse', links: [{ label: 'HTML sitemap', href: '/sitemap' }, { label: 'Search the site (Ctrl+K)', href: '#search' }] },
  ],
  About: [
    { title: 'Company', links: companyLinks },
    { title: 'Commitments', links: [{ label: 'Accessibility', href: '/accessibility' }, { label: 'Privacy', href: '/privacy' }, { label: 'Terms', href: '/terms' }] },
    { title: 'Methodology', links: [{ label: 'Discover → Grow', href: '/about#methodology' }, { label: 'What we never promise', href: '/about#principles' }] },
  ],
};

const frLabels: Record<string,string> = {
  "/services/seo": "Référencement naturel (SEO)",
  "/services/geo": "Moteurs génératifs (GEO)",
  "/services/aeo": "Moteurs de réponse (AEO)",
  "/services/aio": "Optimisation pour l’IA (AIO)",
  "/services/local-seo": "SEO local",
  "/services/technical-seo": "SEO technique",
  "/services/content-optimization": "Optimisation de contenu",
  "/services/international-seo": "SEO international",
  "/services/schema": "Schéma et données structurées",
  "/services/citation-management": "Gestion des citations",
  "/services/entity-optimization": "Optimisation des entités",
  "/services/digital-authority": "Autorité numérique",
  "/services/reputation-management": "Réputation en ligne",
  "/services/competitive-intelligence": "Veille concurrentielle",
  "/services/ai-visibility-monitoring": "Suivi de visibilité IA",
  "/solutions#local": "Visibilité locale",
  "/solutions#multi-location": "Marques multisites",
  "/solutions#bilingual": "Visibilité bilingue",
  "/solutions#ai-readiness": "Recommandations IA",
  "/solutions#competitive": "Reconquête de marché",
  "/solutions#managed": "Programmes de visibilité",
  "/industries/rv-dealerships": "Concessionnaires de VR",
  "/industries/automotive": "Automobile",
  "/industries/home-services": "Services résidentiels",
  "/industries/healthcare": "Santé et cliniques",
  "/industries/legal": "Services juridiques",
  "/industries/manufacturing": "Secteur manufacturier",
  "/insights": "Analyses et guides",
  "/visibility-audit": "Audit de visibilité",
  "/tools": "Outils gratuits",
  "/tools/schema-checker": "Vérification de schéma",
  "/tools/snippet-checker": "Aperçu des résultats",
  "/about": "À propos",
  "/about#methodology": "Notre méthode",
  "/plans": "Forfaits de visibilité",
  "/contact": "Nous joindre",
  "/client-access": "Espace client",
  "/industries": "Tous les secteurs",
  "/sitemap": "Plan du site",
  "#search": "Rechercher (Ctrl+K)",
  "/accessibility": "Accessibilité",
  "/privacy": "Confidentialité",
  "/terms": "Conditions",
  "/about#principles": "Nos engagements",
  "/insights/seo-geo-aeo-aio-explained": "Comprendre le SEO, le GEO, l’AEO et l’AIO",
  "/insights/bilingual-search-canada-english-french": "Recherche bilingue au Canada"
};
const frHeadings: Record<Cat,string[]> = {
  Services: ['Recherche et IA','Autorité et visibilité','Veille'],
  Solutions: ['Besoins','Programmes de croissance','Premiers pas'],
  Industries: ['Secteurs desservis','Expertises','Aperçu'],
  Resources: ['Apprendre','Outils','Parcourir'],
  About: ['Entreprise','Engagements','Méthode'],
};
const frNav = navL('fr');
const frNavLabels: Record<string,string> = Object.fromEntries([...frNav.serviceGroups.flatMap((g) => g.links), ...frNav.industryLinks, ...frNav.solutionLinks, ...frNav.resourceLinks, ...frNav.companyLinks, ...frNav.legalLinks].map((l) => [l.href, l.label]));
export function navLabel(href:string, fallback:string) {
  return frLabels[href] || frNavLabels[href] || fallback;
}
const featured = {
  Services: {href:'/services/geo', label:'Get cited in AI answers', fr:'Apparaissez dans les réponses de l’IA'},
  Solutions: {href:'/solutions', label:'Find your visibility strategy', fr:'Votre stratégie de visibilité'},
  Industries: {href:'/industries', label:'Explore our industries', fr:'Découvrez nos secteurs'},
  Resources: {href:'/insights', label:'Search and AI guides', fr:'Guides sur la recherche et l’IA'},
  About: {href:'/about', label:'Meet Rank Sniper HQ', fr:'Découvrez Rank Sniper HQ'}
}
export function Directory({cat,fr,close,dropdown=false}:{cat:Cat;fr:boolean;close:()=>void;dropdown?:boolean}) {
 const {open}=useGlobalUI()
 const t=ui[fr?'fr':'en']
 const L=(path:string)=>fr?'/fr'+path:path
 const [item,setItem]=useState<{href:string;label:string}|null>(null)
 const preview=(link:{href:string;label:string})=>setItem(link.href==='#search'?null:link)
 const feature=item??featured[cat]
 const title=fr?(item?navLabel(item.href,item.label):featured[cat].fr):feature.label
 return <div className="directory">
        <div id={dropdown?undefined:'mega-panel'} role={dropdown?'group':'tabpanel'} aria-labelledby={dropdown?undefined:`mega-tab-${cat}`} className="mega-panel" key={cat}>
          {panels[cat].map((g, gi) => (
            <div className="mega-col" key={gi}>
              <h3>{fr ? frHeadings[cat][gi] : g.title}</h3>
              <ul>
                {g.links.map((l) => (
                  <li key={l.href + l.label} onMouseEnter={()=>preview(l)} onFocus={()=>preview(l)}>
                    {l.href === '#search'
                      ? <a href="#" onClick={(e) => { e.preventDefault(); open('search'); }}>{fr ? navLabel(l.href,l.label) : l.label}</a>
                      : <Link href={L(l.href)} onClick={close}>{fr ? navLabel(l.href,l.label) : l.label}</Link>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
          {cat === 'Services' && <div className="mega-col" style={{ gridColumn: '1 / -1' }}><Link className="all" href={L('/services')} onClick={close} style={{ color: 'var(--red-text)', fontWeight: 600 }}>{t.allServices} →</Link></div>}
        </div>

 <Link className="destination" href={L(feature.href)} onClick={close}>
  <img key={sceneFor(feature.href)} src={sceneFor(feature.href)} alt=""/>
  <div><span>{fr? 'Découvrir':'Explore'} / {Object.values(t.nav)[CATS.indexOf(cat)]}</span>
  <strong>{title}</strong></div><Arrow/>
 </Link>
 </div>
}
export function MegaMenu(_props: { menuImage: React.ReactNode }) {
  const fr = /^\/fr(\/|$)/.test(usePathname() || '/');
  const t = ui[fr ? 'fr' : 'en'];

  const { surface, close, open } = useGlobalUI();
  const isOpen = surface === 'menu';
  const ref = useRef<HTMLDivElement>(null);
  const [cat, setCat] = useState<Cat>('Services');
  const [closing, setClosing] = useState(false);
  const doClose = useCallback(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { close(); return; }
    setClosing(true);
    window.setTimeout(() => { setClosing(false); close(); }, 280);
  }, [close]);
  useDialog(ref, isOpen, doClose, { initial: '.mega-cats [aria-selected="true"]' });
  if (!isOpen) return null;

  const onTabKey = (e: React.KeyboardEvent, i: number) => {
    const n = e.key === 'ArrowDown' ? 1 : e.key === 'ArrowUp' ? -1 : 0;
    if (!n) return;
    e.preventDefault();
    const next = CATS[(i + n + CATS.length) % CATS.length];
    setCat(next);
    document.getElementById(`mega-tab-${next}`)?.focus();
  };

  return (
    <div ref={ref} className={`mega${closing ? ' is-closing' : ''}`} role="dialog" aria-modal="true" aria-label={t.menu}>
      <div className="mega-top">
        <Link href={fr?'/fr':'/'} className="brand" onClick={close} aria-label="Rank Sniper HQ — home"><Logo /></Link>
        <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
          <button className="icon-btn" onClick={() => open('search')} aria-label={t.search}><Search /></button>
          <Link href={fr?'/fr/visibility-audit':'/visibility-audit'} className="btn btn-outline btn-sm header-cta header-cta--audit" onClick={close}>{t.auditCta}</Link>
          <Link href={fr?'/fr/book':'/book'} className="btn btn-primary btn-sm header-cta" onClick={close}>{t.bookCta} <Arrow /></Link>
          <button className="icon-btn" onClick={doClose} aria-label={t.closeMenu}><Close /></button>
        </div>
      </div>
      <div className="mega-body">
        <ul className="mega-cats" role="tablist" aria-orientation="vertical" aria-label={t.menu}>
          {CATS.map((c, i) => (
            <li key={c} role="presentation">
              <button id={`mega-tab-${c}`} role="tab" aria-selected={cat === c} aria-controls="mega-panel" tabIndex={cat === c ? 0 : -1} onClick={() => setCat(c)} onMouseEnter={() => setCat(c)} onKeyDown={(e) => onTabKey(e, i)}>
                <small aria-hidden="true">0{i+1}</small>{Object.values(t.nav)[i]} <ChevronRight />
              </button>
            </li>
          ))}
        </ul>
        <Directory key={cat} cat={cat} fr={fr} close={close}/>
      </div>
      <div className="mega-foot">
        <div style={{ display: 'flex', gap: 28, flexWrap: 'wrap' }}>
          <Link href={fr?'/fr/client-access':'/client-access'} onClick={close} style={{ display: 'flex', gap: 8, alignItems: 'center' }}><User width={16} height={16} /> {t.clientAccess}</Link>
          <Link href={fr?'/fr/contact':'/contact'} onClick={close}>Contact</Link>
          <span style={{ display: 'flex', gap: 8, alignItems: 'center' }}><Globe width={16} height={16} /> <a href="/" lang="en">English</a> · <a href="/fr" lang="fr">Français</a></span>
        </div>
        <span>{fr?'Appuyez sur ':'Press '}<kbd className="kbd">Esc</kbd>{fr?' pour fermer':' to close'} · <kbd className="kbd">Ctrl</kbd> + <kbd className="kbd">K</kbd>{fr?' pour rechercher':' to search'}</span>
      </div>
    </div>
  );
}

