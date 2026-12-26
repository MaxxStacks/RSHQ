// Miroir français de content/plans.ts : mêmes ids, montants, liens et indicateurs.
import type { Plan } from '../plans';

export const plansFr: Plan[] = [
  {
    id: 'monitor', name: 'Suivi de visibilité', monthly: 249, setup: 0,
    builtFrom: [{ label: 'Suivi de la visibilité IA · Départ', value: 149 }, { label: 'Gestion des citations · Essentiel', value: 99 }, { label: 'Suivi des positions (50 mots-clés)', value: 79 }],
    aLaCarte: 327,
    for: 'Les entreprises qui veulent une vue claire et récurrente de leur présence avant de s’engager dans des travaux d’exécution.',
    includes: ['Positions suivies pour un ensemble de mots-clés convenu', 'Échantillonnage récurrent des réponses de l’IA pour des requêtes convenues, sur des plateformes choisies', 'Vérification de l’exactitude de la façon dont l’IA vous décrit', 'Vérification de votre fiche d’établissement Google et des fiches de base', 'Rapport mensuel de visibilité en langage clair', 'Appel trimestriel de recommandations'],
    details: [
      { d: 'Positions hebdomadaires pour 50 recherches convenues, par marché.', href: '/services/seo' },
      { d: '25 requêtes échantillonnées chaque mois sur ChatGPT, Gemini et Perplexity, avec mentions et sources citées consignées.', href: '/services/ai-visibility-monitoring' },
      { d: 'Les descriptions de votre entreprise par l’IA sont vérifiées : faits erronés ou périmés.', href: '/services/ai-visibility-monitoring' },
      { d: 'Votre fiche et 40 inscriptions de base surveillées pour détecter les modifications indésirables.', href: '/services/citation-management' },
      { d: 'Ce qui a changé et pourquoi, chaque chiffre étant accompagné de sa source et de sa date.', href: '/plans' },
      { d: 'Un appel de 30 minutes chaque trimestre avec des recommandations pour la suite.', href: '/book' },
    ],
    notIncluded: ['Travaux de mise en œuvre sur votre site Web', 'Production de contenu', 'Corrections des fiches'],
    cadence: 'Rapport mensuel',
  },
  {
    id: 'foundation', name: 'Visibilité Fondation', monthly: 890, setup: 1750,
    builtFrom: [{ label: 'SEO local · Essentiel', value: 550 }, { label: 'Gestion des citations · Essentiel', value: 99 }, { label: 'Entretien du schéma', value: 150 }, { label: 'Suivi de la visibilité IA · Départ', value: 149 }, { label: 'Suivi des positions (50 mots-clés)', value: 79 }, { label: '2 optimisations de pages prioritaires', value: 500 }],
    aLaCarte: 1527,
    for: 'Les entreprises à établissement unique qui ont besoin des bases techniques, locales et de données structurées, bien faites.',
    includes: ['Tout le forfait Suivi', 'Audit SEO technique et plan de correctifs priorisés', 'Mise en place du schéma Organization / LocalBusiness et des services', 'Nettoyage des citations de base et programme de cohérence', 'Optimisation de la fiche d’établissement Google', 'Optimisation sur la page des pages prioritaires'],
    details: [
      { d: 'Positions, échantillonnage des réponses de l’IA, vérification des fiches, rapport mensuel et appel trimestriel.', href: '/plans#monitor' },
      { d: 'Un audit technique de départ (jusqu’à 100 URL) avec chaque problème classé selon son impact et son effort.', href: '/services/technical-seo' },
      { d: 'Balisage Organization, WebSite, LocalBusiness et services, validé et surveillé chaque mois.', href: '/services/schema' },
      { d: 'Vos 40 inscriptions de base corrigées ou revendiquées, puis surveillées pour éviter le retour des erreurs.', href: '/services/citation-management' },
      { d: 'Catégories, services, publications, questions-réponses et photos gérés, avec suivi mensuel par grille géographique.', href: '/services/local-seo' },
      { d: '2 pages prioritaires améliorées chaque mois : intention de recherche, structure et liens internes.', href: '/services/content-optimization' },
    ],
    notIncluded: ['Programme de contenu continu', 'Relations de presse numériques et démarches de mentions méritées'],
    cadence: 'Exécution et rapport mensuels',
  },
  {
    id: 'growth', name: 'Visibilité Croissance', monthly: 1990, setup: 2500, highlight: true,
    builtFrom: [{ label: 'Tout le forfait Fondation', value: 1527 }, { label: 'Contenu GEO et AEO (2 pièces par mois)', value: 1025 }, { label: 'Optimisation des entités · Essentiel', value: 600 }, { label: 'Suivi IA rehaussé au niveau Standard', value: 150 }],
    aLaCarte: 3302,
    for: 'Les marchés concurrentiels où la recherche, les moteurs de réponse et les plateformes d’IA influencent tous la décision d’achat.',
    includes: ['Tout le forfait Fondation', 'Programme de contenu SEO, GEO et AEO issu de la recherche de questions', '2 contenus citables par mois', 'Optimisation des entités sur votre site et vos profils clés', 'Suivi de la visibilité IA avec comparaison à la concurrence', 'Séance stratégique mensuelle'],
    details: [
      { d: 'Travaux techniques, de schéma, de citations, de fiche d’établissement et sur la page, plus le suivi.', href: '/plans#foundation' },
      { d: 'Contenu planifié à partir des vraies questions que vos acheteurs posent dans la recherche et les outils d’IA.', href: '/services/aeo' },
      { d: 'Contenu précis et bien sourcé que les systèmes d’IA peuvent citer et attribuer.', href: '/services/geo' },
      { d: 'Votre organisation décrite de façon cohérente, avec liens sameAs et pages d’auteurs.', href: '/services/entity-optimization' },
      { d: '75 requêtes sur 5 plateformes d’IA, comparées à 3 concurrents, avec alertes d’exactitude.', href: '/services/ai-visibility-monitoring' },
      { d: 'Une séance de travail mensuelle avec votre stratège pour revoir les résultats et les priorités.', href: '/book' },
    ],
    notIncluded: ['Optimisation bilingue EN/FR (offerte en option)', 'Déploiements multisites au-delà de la portée convenue'],
    cadence: 'Exécution, rapport et stratégie mensuels',
  },
  {
    id: 'authority', name: 'Visibilité Autorité', monthly: 3890, setup: 3500,
    builtFrom: [{ label: 'Tout le forfait Croissance', value: 3302 }, { label: 'Autorité numérique · Essentiel', value: 1800 }, { label: 'Gestion de la réputation · Essentiel', value: 450 }, { label: 'Veille concurrentielle · Standard, trimestrielle', value: 600 }, { label: 'Stratège dédié', value: 500 }],
    aLaCarte: 6652,
    for: 'Les marques multisites et les chefs de file de leur catégorie qui bâtissent une autorité durable et une veille concurrentielle.',
    includes: ['Tout le forfait Croissance', 'Programme d’autorité numérique : ressources originales et références méritées', 'Programme de réputation et de réponse aux avis', 'Rapports de veille concurrentielle', 'Gouvernance des citations et du schéma multisites', 'Stratège dédié'],
    details: [
      { d: 'Tout le programme Croissance : recherche, réponses, entités et suivi de l’IA.', href: '/plans#growth' },
      { d: 'Une ressource à fort potentiel de liens chaque trimestre, des relations de presse numériques et des profils d’experts. Jamais vendu au lien.', href: '/services/digital-authority' },
      { d: 'Surveillance des avis et jusqu’à 20 réponses professionnelles par mois, avec suivi des tendances.', href: '/services/reputation-management' },
      { d: 'Un rapport concurrentiel Standard chaque trimestre : 5 concurrents, recherche, cartes et réponses de l’IA.', href: '/services/competitive-intelligence' },
      { d: 'Une source unique de vérité pour chaque succursale, pour des fiches et un balisage cohérents.', href: '/solutions#multi-location' },
      { d: 'Un stratège attitré qui connaît votre entreprise et pilote votre feuille de route.', href: '/book' },
    ],
    notIncluded: ['Gestion de la publicité payante'],
    cadence: 'Exécution mensuelle avec stratège dédié',
  },
];

/** Options qui se greffent à n’importe quel forfait. */
export const planAddonsFr = [
  { name: 'Optimisation bilingue EN/FR', price: 350, unit: 'month' as const, desc: 'Pages, requêtes et fiches en français maintenues en parallèle de l’anglais' },
  { name: 'Établissement additionnel', price: 350, unit: 'month' as const, desc: 'SEO local, citations et schéma pour une autre succursale' },
  { name: 'Article additionnel', price: 350, unit: 'one-time' as const, desc: 'Recherché, révisé et publié sur votre site' },
  { name: 'Mise en place de l’analytique et du suivi des appels', price: 450, unit: 'one-time' as const, desc: 'GA4, Search Console et suivi des appels configurés' },
];

export const commercialTermsFr = [
  'Les prix sont en dollars canadiens, avant les taxes applicables.',
  'Les forfaits mensuels comportent un minimum de 3 mois, puis se poursuivent de mois en mois avec un préavis de 30 jours.',
  '50 % des frais de mise en place sont exigibles à la signature de la proposition. Ces frais sont réduits de 50 % avec un engagement de 12 mois.',
  'Les établissements additionnels et le travail en français sont tarifés comme des options. À partir de dix établissements, une soumission individuelle est préparée.',
  'Une soumission sur mesure s’applique aux sites de plus de 2 000 URL, aux migrations, à trois langues ou plus, aux grands catalogues et au contenu réglementé nécessitant une révision professionnelle.',
  'Aucun forfait n’inclut de classement, de mention par l’IA, de citation, de résultat enrichi ni de trafic garantis. Aucun lien payé, aucun faux avis. Vous êtes propriétaire de tout le contenu et de tous les comptes.',
];
