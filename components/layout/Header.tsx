'use client';
import { Directory,CATS } from './MegaMenu';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { Logo } from '@/components/brand/Logo';
import { Arrow, Chevron, Search, User } from '@/components/icons';
import { useGlobalUI } from '@/components/ui/GlobalUI';
import { primaryNav } from '@/content/nav';
import { ui } from '@/content/ui';
import { frenchRoutes, publicPath, type Locale } from '@/lib/i18n';

type Key = 'services' | 'solutions' | 'industries' | 'resources';

function stripLocale(p: string) { const q = publicPath(p); return q === '/fr' ? '/' : q.startsWith('/fr/') ? q.slice(3) : q; }

export function Header({ locale }: { locale: Locale }) {
  const t = ui[locale];
  const { open, surface } = useGlobalUI();
  const [solid, setSolid] = useState(false);
  const [dd, setDd] = useState<Key | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const hoverT = useRef<number | undefined>(undefined);
  const pathname = usePathname();
  const base = stripLocale(pathname || '/');
  const L = (href: string) => (locale === 'fr' && frenchRoutes.has(href.split('#')[0]) ? `/fr${href === '/' ? '' : href}` : href);

  useEffect(() => {
    const on = () => setSolid(window.scrollY > 24);
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  useEffect(() => { setDd(null); }, [pathname, surface]);
  // Two header buttons only fit on wider screens. Show the secondary audit button,
  // and hide it only when the header row would overflow (checked before paint).
  const innerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const inner = innerRef.current, header = inner?.parentElement;
    if (!inner || !header) return;
    const fit = () => {
      header.removeAttribute('data-tight');
      if (inner.scrollWidth > inner.clientWidth + 1) header.setAttribute('data-tight', '');
    };
    fit();
    const ro = new ResizeObserver(fit); ro.observe(inner);
    window.addEventListener('resize', fit);
    document.fonts?.ready.then(fit).catch(() => {});
    return () => { ro.disconnect(); window.removeEventListener('resize', fit); };
  }, [locale]);
  useEffect(() => {
    if (!dd) return;
    const onDoc = (e: MouseEvent) => { if (!navRef.current?.contains(e.target as Node)) setDd(null); };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') { const k = dd; setDd(null); document.getElementById(`dd-btn-${k}`)?.focus(); } };
    document.addEventListener('mousedown', onDoc); document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('mousedown', onDoc); document.removeEventListener('keydown', onKey); };
  }, [dd]);

  const enter = (k: Key) => { window.clearTimeout(hoverT.current); hoverT.current = window.setTimeout(() => setDd(k), 90); };
  const leave = () => { window.clearTimeout(hoverT.current); hoverT.current = window.setTimeout(() => setDd(null), 180); };
  const frAvailable = frenchRoutes.has(base);
  return (
    <header className={`site-header${solid ? ' is-solid' : ''}`}>
      <div className="header-inner" ref={innerRef}>
        <Link href={locale === 'fr' ? '/fr' : '/'} className="brand" aria-label="Rank Sniper HQ — home"><Logo /></Link>
        <nav className="main-nav" aria-label="Primary" ref={navRef} onBlur={e=>{if(e.relatedTarget&&!e.currentTarget.contains(e.relatedTarget))setDd(null)}}>
          <ul>
            {primaryNav.map((n) => 'key' in n && n.key ? (
              <li key={n.key} className="nav-item" onMouseEnter={() => enter(n.key)} onMouseLeave={leave}>
                <button id={`dd-btn-${n.key}`} className="nav-trigger" aria-expanded={dd === n.key} aria-controls={`dd-${n.key}`} onClick={() => {window.clearTimeout(hoverT.current);setDd(dd === n.key ? null : n.key)}}>
                  {t.nav[n.key]} <Chevron />
                </button>
                {dd === n.key && <div className="nav-flyout" id={`dd-${n.key}`}>
                  <Directory cat={CATS.find(c=>c.toLowerCase()===n.key)!} fr={locale==='fr'} close={()=>setDd(null)} dropdown/>
                </div>}
              </li>
            ) : (
              <li key="about"><a className="nav-link" href="/about">{t.nav.about}</a></li>
            ))}
          </ul>
        </nav>
        <div className="header-tools">
          <Link className="client-entry" href="/client-access" aria-label={locale==="fr"?"Connexion client":"Client login"}><User width={19} height={19}/><span>{locale==="fr"?"Connexion":"Client login"}</span></Link>
          <button className="icon-btn" onClick={() => open('search')} aria-label={`${t.search} (Ctrl+K)`} aria-keyshortcuts="Control+K Meta+K"><Search /></button>
          <div className="lang-switch" aria-label={t.language}>
            <a href={base === '/' ? '/' : base} lang="en" hrefLang="en-CA" aria-current={locale === 'en'}>EN</a>
            <span aria-hidden="true">/</span>
            {frAvailable
              ? <a href={`/fr${base === '/' ? '' : base}`} lang="fr" hrefLang="fr-CA" aria-current={locale === 'fr'}>FR</a>
              : <a href="/fr" lang="fr" hrefLang="fr-CA" title={t.frUnavailable}>FR</a>}
          </div>
          <Link href={L('/visibility-audit')} className="btn btn-outline header-cta header-cta--audit">{t.auditCta}</Link>
          <Link href={locale === 'fr' ? '/fr/contact' : '/book'} className="btn btn-primary header-cta">{t.bookCta} <Arrow /></Link>
          <button className="burger" onClick={() => open('menu')} aria-label={t.menu} aria-haspopup="dialog" aria-expanded={surface === 'menu'}><span /></button>
        </div>
      </div>
    </header>
  );
}

