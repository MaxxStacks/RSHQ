import Link from 'next/link';
import { Arrow } from '@/components/icons';
export default function NotFound() {
  return (
    <section className="page-hero page-hero--short">
      <div className="container">
        <p className="eyebrow eyebrow--red">404 · Page not found</p>
        <h1 className="display" style={{ maxWidth: '16ch' }}>This page isn’t on the map.</h1>
        <p className="lede">The address may be mistyped, or the page has moved. Search the site with Ctrl + K, browse the sitemap, or head back to the homepage.</p>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap', marginTop: 28 }}>
          <Link href="/" className="btn btn-primary">Back to home <Arrow /></Link>
          <Link href="/sitemap" className="btn btn-outline">HTML sitemap</Link>
          <Link href="/fr" className="btn btn-text" lang="fr"><span className="u">Page introuvable — accueil en français</span></Link>
        </div>
      </div>
    </section>
  );
}
