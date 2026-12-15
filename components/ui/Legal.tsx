import { PageHero } from './Page';
export function LegalPage({ title, eyebrow, path, updated, children }: { title: string; eyebrow: string; path: string; updated: string; children: React.ReactNode }) {
  return (
    <>
      <PageHero short eyebrow={eyebrow} title={title} crumbs={[{ name: 'Home', path: '/' }, { name: title, path }]}>
        <p className="small muted" style={{ marginTop: 12 }}>Last updated <time dateTime={updated}>{new Date(updated + 'T12:00:00').toLocaleDateString('en-CA', { month: 'long', day: 'numeric', year: 'numeric' })}</time></p>
      </PageHero>
      <section className="section section--tight"><div className="container prose">
        <p className="notice" role="note"><strong>Draft pending legal review.</strong> This text describes how the website actually works today. It must be reviewed and approved by counsel before production launch.</p>
        {children}
      </div></section>
    </>
  );
}
