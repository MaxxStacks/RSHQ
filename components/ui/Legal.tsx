import { PageHero } from './Page';
export function LegalPage({ title, eyebrow, path, updated, children, locale = 'en' }: { title: string; eyebrow: string; path: string; updated: string; children: React.ReactNode; locale?: string }) {
  const fr = locale === 'fr'; const P = fr ? '/fr' : '';
  return (
    <>
      <PageHero short eyebrow={eyebrow} title={title} crumbs={[{ name: fr ? 'Accueil' : 'Home', path: P || '/' }, { name: title, path: `${P}${path}` }]}>
        <p className="small muted" style={{ marginTop: 12 }}>{fr ? 'Dernière mise à jour :' : 'Last updated'} <time dateTime={updated}>{new Date(updated + 'T12:00:00').toLocaleDateString(fr ? 'fr-CA' : 'en-CA', { month: 'long', day: 'numeric', year: 'numeric' })}</time></p>
      </PageHero>
      <section className="section section--tight"><div className="container prose">
        {fr
          ? <p className="notice" role="note"><strong>Ébauche en attente de révision juridique.</strong> Ce texte décrit le fonctionnement réel du site Web à ce jour. Il doit être révisé et approuvé par un conseiller juridique avant le lancement en production.</p>
          : <p className="notice" role="note"><strong>Draft pending legal review.</strong> This text describes how the website actually works today. It must be reviewed and approved by counsel before production launch.</p>}
        {children}
      </div></section>
    </>
  );
}
