'use client';
import { usePathname } from 'next/navigation';
import Link, { isFrPath } from '@/components/ui/LocaleLink';
import { Arrow } from '@/components/icons';
export default function NotFound() {
  const fr = isFrPath(usePathname());
  return (
    <section className="page-hero page-hero--short">
      <div className="container">
        <p className="eyebrow eyebrow--red">{fr ? '404 · Page introuvable' : '404 · Page not found'}</p>
        <h1 className="display" style={{ maxWidth: '16ch' }}>{fr ? 'Cette page n’est pas sur la carte.' : 'This page isn’t on the map.'}</h1>
        <p className="lede">{fr ? 'L’adresse contient peut-être une erreur, ou la page a été déplacée. Cherchez dans le site avec Ctrl + K, consultez le plan du site ou retournez à la page d’accueil.' : 'The address may be mistyped, or the page has moved. Search the site with Ctrl + K, browse the sitemap, or head back to the homepage.'}</p>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginTop: 28 }}>
          <Link href="/" className="btn btn-primary">{fr ? 'Retour à l’accueil' : 'Back to home'} <Arrow /></Link>
          <Link href="/sitemap" className="btn btn-outline">{fr ? 'Plan du site' : 'HTML sitemap'}</Link>
        </div>
      </div>
    </section>
  );
}
