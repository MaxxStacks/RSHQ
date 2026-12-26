// Miroir français de content/nav.ts : tous les href sont inchangés.
import type { NavGroup, NavLink } from '../nav';

export const serviceGroupsFr: NavGroup[] = [
  {
    title: 'Recherche et optimisation IA',
    links: [
      { label: 'Référencement naturel (SEO)', href: '/services/seo', note: 'Des classements qui mènent à des demandes' },
      { label: 'Moteurs génératifs (GEO)', href: '/services/geo', note: 'Présence dans les réponses générées par l’IA' },
      { label: 'Moteurs de réponse (AEO)', href: '/services/aeo', note: 'Réponses directes et extraits optimisés' },
      { label: 'Optimisation pour l’IA (AIO)', href: '/services/aio', note: 'Visibilité IA sur toutes les plateformes' },
      { label: 'SEO local', href: '/services/local-seo', note: 'Cartes, résultats locaux, recherches de proximité' },
      { label: 'SEO technique', href: '/services/technical-seo', note: 'Explorabilité, vitesse, indexation' },
      { label: 'Optimisation de contenu', href: '/services/content-optimization', note: 'Des pages qui répondent à la demande réelle' },
      { label: 'SEO international', href: '/services/international-seo', note: 'Recherche FR/EN et multimarchés' },
    ],
  },
  {
    title: 'Autorité et visibilité',
    links: [
      { label: 'Schéma et données structurées', href: '/services/schema', note: 'Des faits d’entreprise lisibles par les machines' },
      { label: 'Gestion des citations', href: '/services/citation-management', note: 'Des inscriptions cohérentes partout' },
      { label: 'Optimisation des entités', href: '/services/entity-optimization', note: 'Une entité de marque claire et reliée' },
      { label: 'Autorité numérique', href: '/services/digital-authority', note: 'Références méritées et expertise' },
      { label: 'Réputation en ligne', href: '/services/reputation-management', note: 'Avis et perception de la marque' },
    ],
  },
  {
    title: 'Veille',
    links: [
      { label: 'Veille concurrentielle', href: '/services/competitive-intelligence', note: 'Où vous en êtes, et pourquoi' },
      { label: 'Suivi de visibilité IA', href: '/services/ai-visibility-monitoring', note: 'Suivi des mentions sur les plateformes d’IA' },
      { label: 'Forfaits de visibilité', href: '/plans', note: 'Suivi, Fondation, Croissance, Autorité' },
    ],
  },
];

export const industryLinksFr: NavLink[] = [
  { label: 'Concessionnaires de VR', href: '/industries/rv-dealerships' },
  { label: 'Concessionnaires automobiles', href: '/industries/automotive' },
  { label: 'Services résidentiels', href: '/industries/home-services' },
  { label: 'Santé et cliniques', href: '/industries/healthcare' },
  { label: 'Services juridiques et professionnels', href: '/industries/legal' },
  { label: 'Secteur manufacturier et industriel', href: '/industries/manufacturing' },
];

export const solutionLinksFr: NavLink[] = [
  { label: 'Visibilité locale', href: '/solutions#local', note: 'Entreprises à établissement unique' },
  { label: 'Marques multisites', href: '/solutions#multi-location', note: 'La cohérence à grande échelle' },
  { label: 'Visibilité bilingue', href: '/solutions#bilingual', note: 'Marchés québécois et canadiens' },
  { label: 'Recommandations IA', href: '/solutions#ai-readiness', note: 'Soyez compris par les systèmes d’IA' },
  { label: 'Reconquête de marché', href: '/solutions#competitive', note: 'Quand les concurrents prennent les devants' },
  { label: 'Programmes de visibilité', href: '/solutions#managed', note: 'Une exécution continue et responsable' },
];

export const resourceLinksFr: NavLink[] = [
  { label: 'Analyses et guides', href: '/insights' },
  { label: 'Audit de visibilité', href: '/visibility-audit' },
  { label: 'Outils gratuits', href: '/tools' },
  { label: 'Vérification de schéma', href: '/tools/schema-checker' },
  { label: 'Aperçu des résultats', href: '/tools/snippet-checker' },
];

export const companyLinksFr: NavLink[] = [
  { label: 'À propos', href: '/about' },
  { label: 'Notre méthode', href: '/about#methodology' },
  { label: 'Forfaits de visibilité', href: '/plans' },
  { label: 'Nous joindre', href: '/contact' },
  { label: 'Espace client', href: '/client-access' },
];

export const legalLinksFr: NavLink[] = [
  { label: 'Confidentialité', href: '/privacy' },
  { label: 'Conditions', href: '/terms' },
  { label: 'Accessibilité', href: '/accessibility' },
  { label: 'Plan du site', href: '/sitemap' },
];
