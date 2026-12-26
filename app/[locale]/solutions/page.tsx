import type { Metadata } from 'next';
import Link from '@/components/ui/LocaleLink';
import { notFound } from 'next/navigation';
import { isLocale } from '@/lib/i18n';
import { serviceL } from '@/content/i18n';
import { CtaBand, PageHero } from '@/components/ui/Page';
import { Media } from '@/components/ui/Media';
import * as I from '@/components/icons';
import { pageMeta } from '@/lib/seo';


const SOLUTIONS_EN = [
  { id: 'local', media: 'LOCAL-01', title: 'Local market visibility', who: 'Single-location businesses that win or lose on “near me” and city searches.', problem: 'Your Business Profile, website and listings tell slightly different stories, and competitors with weaker service appear first in the map pack.', plan: ['Google Business Profile optimization and category review', 'Local landing pages tied to real services and service areas', 'Core citation clean-up and monitoring', 'A review programme that follows platform rules'], services: ['local-seo', 'citation-management', 'reputation-management'] },
  { id: 'multi-location', media: 'CIT-01', title: 'Multi-location brands', who: 'Franchises, dealer groups and clinic networks with several sites.', problem: 'Each location drifts: inconsistent hours, duplicate listings, thin location pages and unclear relationships between the brand and its branches.', plan: ['Location data governance: one source of truth for every branch', 'Scalable location-page templates with unique local content', 'Organization and LocalBusiness schema linking brand and branches', 'Per-location visibility reporting'], services: ['citation-management', 'schema', 'local-seo'] },
  { id: 'bilingual', media: 'ECO-01', title: 'Bilingual EN/FR visibility', who: 'Businesses serving Québec and other bilingual Canadian markets.', problem: 'French pages are machine-translated, share URLs with English versions or lack hreflang, so each language competes poorly.', plan: ['Language architecture: separate URLs and correct hreflang', 'French keyword and question research, not translated English lists', 'Québec French content written for French-speaking customers', 'Bilingual Business Profile and listing alignment'], services: ['international-seo', 'content-optimization', 'technical-seo'] },
  { id: 'ai-readiness', media: 'AIO-01', title: 'AI recommendation readiness', who: 'Businesses whose customers increasingly ask AI assistants for shortlists.', problem: 'AI answers describe your business inaccurately, omit it, or rely on outdated third-party pages.', plan: ['Prompt research and an AI visibility baseline', 'Entity clarity across your site, profiles and references', 'Citable, specific content that answers comparison questions', 'Ongoing monitoring of mentions and accuracy'], services: ['geo', 'aio', 'entity-optimization', 'ai-visibility-monitoring'] },
  { id: 'competitive', media: 'COMP-01', title: 'Competitive recovery', who: 'Businesses that have lost ground to a competitor or a platform change.', problem: 'Leads have dropped and it is unclear whether the cause is technical, content, local or a competitor’s investment.', plan: ['Diagnostic across technical, content, local and AI channels', 'Competitor comparison with a documented method', 'A prioritized recovery plan with approvals', 'Monthly progress reporting against the baseline'], services: ['competitive-intelligence', 'technical-seo', 'seo'] },
  { id: 'managed', media: 'PLATFORM-01', title: 'Managed visibility programmes', who: 'Teams that want accountable, ongoing execution rather than one-off projects.', problem: 'Search work happens in bursts, nobody owns the roadmap, and reporting mixes vanity metrics with real outcomes.', plan: ['A named strategist and an approved 90-day roadmap', 'Monthly execution across search, local, AI and authority', 'Plain-language reporting with sources and dates', 'Quarterly strategy reviews'], services: ['seo', 'aio', 'digital-authority'] },
];

const SOLUTIONS_FR = [
  { id: 'local', media: 'LOCAL-01', title: 'Visibilité sur le marché local', who: 'Entreprises à emplacement unique qui gagnent ou perdent selon les recherches « près de moi » et par ville.', problem: 'Votre fiche d’établissement, votre site Web et vos inscriptions racontent des histoires légèrement différentes, et des concurrents au service moins bon apparaissent en premier dans le bloc de cartes.', plan: ['Optimisation de la fiche d’établissement Google (Google Business Profile) et révision des catégories', 'Pages locales liées à de vrais services et à de vraies zones desservies', 'Nettoyage et suivi des citations essentielles', 'Un programme d’avis qui respecte les règles des plateformes'], services: ['local-seo', 'citation-management', 'reputation-management'] },
  { id: 'multi-location', media: 'CIT-01', title: 'Marques multi-emplacements', who: 'Franchises, groupes de concessionnaires et réseaux de cliniques comptant plusieurs sites.', problem: 'Chaque emplacement dérive : heures incohérentes, inscriptions en double, pages d’emplacement minces et lien flou entre la marque et ses succursales.', plan: ['Gouvernance des données d’emplacement : une seule source de vérité pour chaque succursale', 'Modèles de pages d’emplacement évolutifs avec un contenu local unique', 'Schéma Organization et LocalBusiness reliant la marque et ses succursales', 'Rapports de visibilité par emplacement'], services: ['citation-management', 'schema', 'local-seo'] },
  { id: 'bilingual', media: 'ECO-01', title: 'Visibilité bilingue FR/EN', who: 'Entreprises qui servent le Québec et d’autres marchés canadiens bilingues.', problem: 'Les pages françaises sont traduites automatiquement, partagent leurs URL avec les versions anglaises ou n’ont pas de hreflang : chaque langue fait donc piètre figure.', plan: ['Architecture linguistique : URL distinctes et hreflang correct', 'Recherche de mots-clés et de questions en français, et non de listes anglaises traduites', 'Contenu en français du Québec rédigé pour la clientèle francophone', 'Harmonisation bilingue de la fiche d’établissement et des inscriptions'], services: ['international-seo', 'content-optimization', 'technical-seo'] },
  { id: 'ai-readiness', media: 'AIO-01', title: 'Préparation aux recommandations de l’IA', who: 'Entreprises dont les clients demandent de plus en plus aux assistants IA de dresser une liste de choix.', problem: 'Les réponses de l’IA décrivent votre entreprise de façon inexacte, l’omettent ou s’appuient sur des pages tierces désuètes.', plan: ['Recherche de requêtes et point de référence de la visibilité IA', 'Clarté des entités sur votre site, vos profils et vos références', 'Contenu précis et citable qui répond aux questions de comparaison', 'Suivi continu des mentions et de leur exactitude'], services: ['geo', 'aio', 'entity-optimization', 'ai-visibility-monitoring'] },
  { id: 'competitive', media: 'COMP-01', title: 'Reprise de terrain face à la concurrence', who: 'Entreprises qui ont perdu du terrain face à un concurrent ou à un changement de plateforme.', problem: 'Les demandes ont chuté et la cause n’est pas claire : technique, contenu, local ou investissement d’un concurrent.', plan: ['Diagnostic des canaux technique, contenu, local et IA', 'Comparaison avec les concurrents selon une méthode documentée', 'Un plan de reprise priorisé, avec approbations', 'Rapports d’avancement mensuels par rapport au point de référence'], services: ['competitive-intelligence', 'technical-seo', 'seo'] },
  { id: 'managed', media: 'PLATFORM-01', title: 'Programmes de visibilité gérés', who: 'Équipes qui veulent une exécution continue et responsable plutôt que des projets ponctuels.', problem: 'Le travail de recherche se fait par à-coups, personne ne porte la feuille de route et les rapports mélangent mesures de façade et résultats réels.', plan: ['Un stratège attitré et une feuille de route de 90 jours approuvée', 'Une exécution mensuelle en recherche, en local, en IA et en autorité', 'Des rapports en langage clair, avec sources et dates', 'Des revues stratégiques trimestrielles'], services: ['seo', 'aio', 'digital-authority'] },
];
const T = {
  en: { metaTitle: 'Visibility Solutions by Business Need', metaDesc: 'Programmes for single-location businesses, multi-location brands, bilingual EN/FR markets, AI readiness, competitive recovery and managed visibility.', eyebrow: 'Solutions by need', title: 'Start from the problem, not the acronym.', lede: 'Most businesses come to us with a situation, not a service in mind. These are the situations we see most often and the programmes we build for each.', home: 'Home', solutions: 'Solutions', navLabel: 'Solutions on this page', situation: 'The situation:', ctaT: undefined as string | undefined, ctaB: undefined as string | undefined },
  fr: { metaTitle: 'Solutions de visibilité selon vos besoins', metaDesc: 'Programmes pour entreprises à emplacement unique, marques multi-emplacements, marchés bilingues FR/EN, préparation à l’IA, reprise de terrain et visibilité gérée.', eyebrow: 'Solutions selon le besoin', title: 'Partir du problème, pas de l’acronyme.', lede: 'La plupart des entreprises nous arrivent avec une situation en tête, pas un service. Voici les situations que nous rencontrons le plus souvent et les programmes que nous bâtissons pour chacune.', home: 'Accueil', solutions: 'Solutions', navLabel: 'Solutions sur cette page', situation: 'La situation :', ctaT: 'Voyez où en est votre entreprise aujourd’hui.', ctaB: 'Lancez l’audit de visibilité gratuit pour une vérification factuelle et immédiate de votre page d’accueil, ou parlez de votre marché avec un stratège.' },
};
export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params; const t = T[locale === 'fr' ? 'fr' : 'en'];
  return pageMeta({ title: t.metaTitle, description: t.metaDesc, path: '/solutions', locale: locale === 'fr' ? 'fr' : 'en' });
}

export default async function Solutions({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params; if (!isLocale(locale)) notFound(); const fr = locale === 'fr'; const t = T[locale]; const P = fr ? '/fr' : '';
  const SOLUTIONS = fr ? SOLUTIONS_FR : SOLUTIONS_EN;
  return (
    <>
      <PageHero eyebrow={t.eyebrow} title={t.title} lede={t.lede} media="AUTH-01" crumbs={[{ name: t.home, path: P || '/' }, { name: t.solutions, path: `${P}/solutions` }]}>
        <nav aria-label={t.navLabel} style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 28 }}>{SOLUTIONS.map((s) => <a key={s.id} href={`#${s.id}`} className="btn btn-outline btn-sm">{s.title}</a>)}</nav>
      </PageHero>
      {SOLUTIONS.map((s, i) => (
        <section key={s.id} id={s.id} className="section" aria-labelledby={`${s.id}-t`}>
          <div className={`container split${i % 2 ? ' split--rev' : ''}`}>
            <div className="reveal">
              <p className="eyebrow eyebrow--red">0{i + 1} · {s.who}</p>
              <h2 className="h2" id={`${s.id}-t`} style={{ margin: '18px 0 22px' }}>{s.title}</h2>
              <p className="lede"><strong style={{ color: '#fff' }}>{t.situation}</strong> {s.problem}</p>
              <ul className="checklist">{s.plan.map((p) => <li key={p}>{p}</li>)}</ul>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>{s.services.map((sv) => <Link key={sv} href={`/services/${sv}`} className="btn btn-outline btn-sm">{fr ? (serviceL(sv, locale)?.name ?? sv) : sv.replace(/-/g, ' ').replace(/\b(seo|geo|aeo|aio)\b/g, (m) => m.toUpperCase())}</Link>)}</div>
            </div>
            <div className="figure-frame reveal"><Media id={s.media} alt="" sizes="(max-width: 1000px) 100vw, 50vw" /></div>
          </div>
        </section>
      ))}
      <CtaBand locale={locale} title={t.ctaT} body={t.ctaB} />
    </>
  );
}
