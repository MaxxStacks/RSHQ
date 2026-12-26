import type { Service } from '../types';

// Version française (fr-CA) du catalogue de services : seo, geo, aeo, aio, schema.
// Même structure que content/services.ts. Aucune promesse de classement, de citation ou de trafic.

export const servicesFrA: Service[] = [
  // ---------------------------------------------------------------------------
  {
    slug: "seo",
    name: "Référencement naturel",
    short: "SEO",
    group: "search-ai",
    flagship: true,
    media: "SEO-01",
    eyebrow: "SEO — Référencement naturel",
    headline: "Soyez visible là où vos clients cherchent",
    intent:
      "Recherche commerciale : décideurs qui comparent des programmes de référencement naturel continus. Page parapluie pour « services SEO ». Chevauche le SEO technique (exploration, indexation, performance) et l’optimisation de contenu (réécriture au niveau des pages); cette page couvre la stratégie, la priorisation et le programme de bout en bout, et renvoie vers ces pages sans leur faire concurrence.",
    keywords: [
      "services SEO",
      "agence SEO Montréal",
      "référencement naturel Canada",
      "agence SEO Québec",
      "stratégie de référencement naturel",
    ],
    metaTitle: "Services SEO pour entreprises canadiennes",
    metaDescription:
      "Un programme de référencement naturel fondé sur la recherche, la santé technique, un contenu utile et des rapports honnêtes. Marchés francophone et anglophone.",
    summary:
      "Le référencement naturel (SEO) est le travail rigoureux qui rend votre site facile à explorer, clairement pertinent et réellement utile pour les recherches que vos clients font déjà. Nous bâtissons un programme priorisé selon vos objectifs commerciaux, réalisons le travail avec votre équipe et rendons compte de ce qui a changé et pourquoi.",
    problems: [
      {
        title: "Du trafic, mais pas d’acheteurs",
        body:
          "Bien des sites attirent des visites pour des termes généraux ou informatifs, alors que les pages qui répondent aux recherches prêtes à l’achat sont minces, enfouies ou absentes. L’effort va au volume plutôt qu’aux requêtes qui mènent à des demandes.",
      },
      {
        title: "Un travail morcelé et réactif",
        body:
          "Des extensions, des audits ponctuels et des articles de blogue isolés font rarement une stratégie. Sans liste de priorités commune, les développeurs, les rédacteurs et les gens du marketing corrigent chacun des choses différentes, et personne ne peut dire quels changements ont compté.",
      },
      {
        title: "Aucun lien visible avec les résultats",
        body:
          "Les outils de suivi de position rapportent le rang de quelques mots-clés, mais la direction doit savoir si le référencement naturel produit des pistes qualifiées, des appels et des ventes. Cela exige de relier les données de recherche aux données d’affaires.",
      },
    ],
    deliverables: [
      {
        title: "Recherche d’occasions de recherche",
        body:
          "Recherche de mots-clés et d’intention regroupée par service, lieu et étape d’achat, associée à vos pages existantes ou aux lacunes qui exigent de nouvelles pages.",
      },
      {
        title: "Audit SEO de l’ensemble du site",
        body:
          "Un examen priorisé de l’indexation, de l’architecture, des liens internes, des gabarits de pages, des métadonnées et de la qualité du contenu, où chaque problème est évalué selon l’effort requis et la pertinence attendue.",
      },
      {
        title: "Recommandations page par page",
        body:
          "Des changements précis de titres, d’intertitres, de texte et de liens internes pour les pages prioritaires, rédigés pour que votre équipe ou la nôtre puisse les appliquer directement.",
      },
      {
        title: "Analyse concurrentielle de la recherche",
        body:
          "Une évaluation des concurrents qui apparaissent pour vos recherches prioritaires, de ce que leurs pages offrent et que les vôtres n’offrent pas, et des ouvertures réalistes.",
      },
      {
        title: "Feuille de route trimestrielle",
        body:
          "Un plan évolutif qui ordonne les correctifs techniques, le travail de contenu et le développement de l’autorité pour que les changements les plus rentables passent en premier.",
      },
      {
        title: "Rapport de performance mensuel",
        body:
          "Les données de Search Console, d’analytique et de conversion résumées en langage clair, avec des notes sur ce qui a été mis en œuvre et ce que nous surveillons.",
      },
    ],
    process: [
      {
        title: "Découvrir",
        body:
          "Nous examinons vos données d’analytique, Search Console, la structure de votre site et vos priorités de vente pour comprendre où la demande de recherche rencontre votre offre.",
      },
      {
        title: "Prioriser",
        body:
          "Les constats deviennent une feuille de route classée, pondérée selon la valeur commerciale, l’effort et la dépendance aux ressources de développement.",
      },
      {
        title: "Mettre en œuvre",
        body:
          "Nous livrons directement les changements approuvés ou remettons des spécifications détaillées à vos développeurs et rédacteurs, puis nous vérifions le résultat avant sa mise en ligne.",
      },
      {
        title: "Mesurer",
        body:
          "Nous suivons l’indexation, les impressions, les clics et les conversions des pages touchées, puis ajustons la feuille de route selon ce que révèlent les données.",
      },
    ],
    measurement: [
      "Pages indexées et erreurs d’exploration pour les sections prioritaires",
      "Impressions, clics et position moyenne selon Google Search Console et Bing Webmaster Tools",
      "Sessions organiques qui atteignent une étape de demande, d’appel ou d’achat, là où le suivi est en place",
      "État d’avancement de chaque élément de la feuille de route",
    ],
    limits:
      "Personne ne peut garantir un classement, une position ou un niveau de trafic précis dans Google, Bing ou tout autre moteur de recherche. Les moteurs modifient fréquemment leurs systèmes, les concurrents agissent indépendamment et les résultats varient selon le lieu, l’appareil et l’historique de la personne. Nous nous engageons sur la qualité et la transparence du travail, pas sur des positions que nous ne contrôlons pas.",
    faqs: [
      {
        q: "Combien de temps faut-il avant de voir les résultats du SEO?",
        a: "Cela dépend de l’ancienneté de votre site, de l’intensité de la concurrence dans votre marché et de la rapidité avec laquelle les changements peuvent être appliqués. Les correctifs techniques peuvent se refléter dans l’indexation en quelques semaines, alors que le travail de contenu et d’autorité demande généralement plusieurs mois avant de pouvoir être évalué équitablement. Après l’audit, nous fixons des attentes pour chaque section de votre site plutôt que de promettre un délai universel.",
      },
      {
        q: "Avez-vous besoin d’accéder à notre site Web?",
        a: "Un accès en lecture à Google Search Console et à votre outil d’analytique est essentiel pour poser un diagnostic. Un accès à votre système de gestion de contenu est utile si vous voulez que nous appliquions les changements, mais il n’est pas obligatoire. Bien des clients préfèrent que leurs propres développeurs mettent en œuvre nos spécifications, et nous travaillons ainsi régulièrement. Nous ne modifions jamais un système en production sans approbation écrite.",
      },
      {
        q: "En quoi cela diffère-t-il du SEO technique ou de l’optimisation de contenu?",
        a: "Ce programme couvre l’ensemble du référencement naturel : recherche, stratégie, priorisation et rapports. Le SEO technique est un mandat ciblé sur l’exploration, le rendu, l’indexation et la performance. L’optimisation de contenu se concentre sur la réécriture et la restructuration de pages précises. Plusieurs clients commencent par le programme complet, et d’autres ne retiennent qu’un service spécialisé lorsque le besoin est clair.",
      },
      {
        q: "Allez-vous créer des liens vers notre site?",
        a: "Nous n’achetons pas de liens, n’exploitons aucun réseau de liens et n’utilisons pas de stratagèmes de démarchage automatisé, car ces pratiques contreviennent aux consignes des moteurs de recherche et mettent votre domaine en danger. Nous vous aidons toutefois à obtenir des mentions légitimes grâce à du contenu utile, à des partenariats, à des associations et à des relations avec les médias, ce qu’inclut notre service de développement de l’autorité numérique.",
      },
    ],
    related: ["technical-seo", "content-optimization", "local-seo", "competitive-intelligence"],
  },

  // ---------------------------------------------------------------------------
  {
    slug: "geo",
    name: "Optimisation pour les moteurs génératifs",
    short: "GEO",
    group: "search-ai",
    flagship: true,
    media: "GEO-01",
    eyebrow: "GEO — Optimisation pour les moteurs génératifs",
    headline: "Devenez une source crédible pour les réponses IA",
    intent:
      "De l’informationnel au commercial : spécialistes du marketing qui cherchent à comprendre le GEO et à évaluer des fournisseurs. Porte sur la manière dont les systèmes génératifs récupèrent et citent des sources. Chevauche l’AEO (mise en forme des réponses), l’AIO (programme multiplateforme) et le suivi de la visibilité IA (mesure seulement); cette page couvre la crédibilité des sources et la préparation à la citation dans les réponses générées.",
    keywords: [
      "optimisation pour les moteurs génératifs",
      "services GEO",
      "optimiser pour la recherche IA",
      "être cité par ChatGPT",
      "optimisation AI Overviews",
    ],
    metaTitle: "Optimisation pour les moteurs génératifs (GEO)",
    metaDescription:
      "Faites de votre entreprise une source claire et crédible que l’IA générative peut trouver et citer. Audit des sources, structure de contenu et suivi, sans garantie.",
    summary:
      "Les outils de recherche générative comme Google AI Overviews (Aperçus IA), la recherche de ChatGPT, Perplexity et Copilot composent leurs réponses à partir des sources qu’ils récupèrent. L’optimisation pour les moteurs génératifs rend vos renseignements plus faciles à récupérer, à vérifier et à attribuer, et suit la façon dont votre entreprise apparaît dans ces réponses au fil du temps.",
    problems: [
      {
        title: "Absent des réponses générées",
        body:
          "De plus en plus de clients potentiels demandent à un assistant de comparer des options avant de visiter le moindre site. Si votre entreprise n’est pas décrite clairement dans les sources que ces systèmes consultent, vous pourriez tout simplement être exclu de la conversation.",
      },
      {
        title: "Décrit de façon inexacte",
        body:
          "Les réponses générées répètent parfois des prix périmés, des services abandonnés ou les coordonnées d’une autre entreprise. Des renseignements incohérents d’un site à l’autre augmentent le risque de telles erreurs.",
      },
      {
        title: "Aucune idée des sources qui comptent",
        body:
          "Les réponses citent souvent des répertoires, des sites d’avis, des publications et des forums plutôt que vos propres pages. Sans savoir quelles sources reviennent pour votre catégorie, il est difficile de choisir où investir.",
      },
    ],
    deliverables: [
      {
        title: "Ensemble de requêtes (prompts)",
        body:
          "Un ensemble documenté de questions réalistes que vos clients potentiels posent sur votre catégorie, votre lieu et votre offre, utilisé de façon constante pour les tests et le suivi.",
      },
      {
        title: "Audit des sources et des citations",
        body:
          "Un relevé des domaines et des pages que les réponses générées citent pour votre ensemble de requêtes, et de la façon dont votre entreprise est décrite dans chacune.",
      },
      {
        title: "Contenu prêt à être cité",
        body:
          "Des recommandations pour rendre les pages clés autonomes, factuelles et attribuables : affirmations claires, dates, auteurs, spécifications et définitions en langage simple.",
      },
      {
        title: "Plan des sources tierces",
        body:
          "Une liste priorisée de sources externes légitimes à corriger, à compléter ou dans lesquelles obtenir une présence, selon ce que l’audit montre comme réellement référencé.",
      },
      {
        title: "Corrections d’exactitude",
        body:
          "La documentation des erreurs factuelles relevées dans les réponses, remontées autant que possible aux sources qui les ont vraisemblablement produites, avec les étapes de correction.",
      },
      {
        title: "Relevés périodiques de visibilité",
        body:
          "Un échantillonnage répété de l’ensemble de requêtes sur des plateformes choisies, consigné avec les dates et les paramètres afin de comparer les changements honnêtement.",
      },
    ],
    process: [
      {
        title: "Définir les questions",
        body:
          "Nous convenons des questions commerciales qui comptent, en français et en anglais au besoin, et des plateformes à échantillonner.",
      },
      {
        title: "Échantillonner et consigner",
        body:
          "Nous exécutons l’ensemble de questions, saisissons les réponses et les citations, et consignons la date, la plateforme et les paramètres utilisés.",
      },
      {
        title: "Renforcer les sources",
        body:
          "Nous améliorons vos propres pages et travaillons sur les sources externes qui reviennent, en privilégiant l’exactitude et la clarté.",
      },
      {
        title: "Rééchantillonner",
        body:
          "Nous répétons l’échantillonnage selon un calendrier fixe et rendons compte des changements, en rappelant que les réponses varient d’une session à l’autre.",
      },
    ],
    measurement: [
      "Proportion des réponses échantillonnées qui mentionnent votre entreprise, par plateforme et par groupe de questions",
      "Domaines cités à côté de vos pages ou à leur place",
      "Exactitude factuelle des descriptions relevées dans les réponses échantillonnées",
      "État d’avancement des améliorations de contenu et de sources",
    ],
    limits:
      "Aucun fournisseur d’IA générative ne publie de formule indiquant quelles sources il cite ou quelles entreprises il mentionne, et les réponses varient d’une session, d’un utilisateur et d’une version de modèle à l’autre. Nous ne pouvons pas garantir qu’un assistant mentionnera, citera ou recommandera votre entreprise. Notre échantillonnage est un indicateur de visibilité, et non une mesure complète de chaque réponse qu’un système produit.",
    faqs: [
      {
        q: "Le GEO est-il différent du SEO?",
        a: "Les deux se recoupent largement. Beaucoup de systèmes génératifs récupèrent du contenu sur le Web; les pages explorables et pertinentes pour la recherche traditionnelle leur sont donc aussi plus accessibles. Le GEO ajoute une attention portée à la façon dont le contenu est cité et attribué, aux sources tierces qui reviennent dans les réponses et à la cohérence avec laquelle votre entreprise est décrite sur le Web. Il complète le SEO sans le remplacer.",
      },
      {
        q: "Pouvez-vous faire recommander notre entreprise par ChatGPT?",
        a: "Personne ne peut le garantir. Les assistants choisissent ce qu’ils incluent selon des systèmes que leurs fournisseurs ne divulguent pas, et les réponses varient d’une session à l’autre. Nous pouvons cependant rendre les renseignements exacts sur votre entreprise plus faciles à trouver et à vérifier, améliorer les sources réellement citées pour votre catégorie et suivre l’évolution des mentions dans le temps.",
      },
      {
        q: "Quelles plateformes échantillonnez-vous?",
        a: "Habituellement Google AI Overviews et le mode IA là où ils sont offerts au Canada, ChatGPT avec recherche, Perplexity, Microsoft Copilot et Gemini, ainsi que Claude au besoin. L’ensemble final dépend de votre clientèle et de ce que chaque plateforme met à disposition. Nous sommes indépendants et n’avons aucun partenariat avec ces fournisseurs.",
      },
      {
        q: "Comment mesurer quelque chose qui change chaque fois?",
        a: "En échantillonnant de façon constante. Nous utilisons un ensemble de questions fixe, consignons la date, la plateforme et les paramètres, et répétons le processus selon un calendrier. Les résultats montrent des tendances et des constantes plutôt que des positions permanentes, et nous les présentons ainsi. Une capture d’écran isolée n’est jamais considérée comme la preuve d’une visibilité durable.",
      },
    ],
    related: ["aeo", "aio", "ai-visibility-monitoring", "entity-optimization"],
  },

  // ---------------------------------------------------------------------------
  {
    slug: "aeo",
    name: "Optimisation pour les moteurs de réponse",
    short: "AEO",
    group: "search-ai",
    flagship: true,
    media: "AEO-01",
    eyebrow: "AEO — Optimisation pour les moteurs de réponse",
    headline: "Répondez aux questions des acheteurs",
    intent:
      "De l’informationnel au commercial : entreprises qui veulent apparaître dans les recherches sous forme de questions (extraits optimisés, « Autres questions posées », recherche vocale, réponses directes). Chevauche l’optimisation de contenu (réécriture des pages) et le GEO (citation générative); cette page couvre la recherche de questions et l’architecture d’information des réponses directes.",
    keywords: [
      "optimisation pour les moteurs de réponse",
      "services AEO",
      "optimisation pour extrait optimisé",
      "optimiser pour la recherche vocale",
      "stratégie de contenu par questions",
    ],
    metaTitle: "Optimisation pour les moteurs de réponse (AEO)",
    metaDescription:
      "Recherche de questions et réponses directes pour aider les moteurs, les assistants vocaux et les outils d’IA à comprendre votre offre et votre clientèle.",
    summary:
      "L’optimisation pour les moteurs de réponse part des questions que vos clients potentiels posent réellement et intègre des réponses claires et directes à la structure de votre site. Elle sert les fonctions de recherche comme les extraits optimisés et « Autres questions posées », les assistants vocaux et les outils d’IA qui résument le Web.",
    problems: [
      {
        title: "Des réponses noyées dans le texte",
        body:
          "Les renseignements utiles sont souvent cachés dans de longs paragraphes, des PDF ou des présentations de vente. Les systèmes qui extraient des réponses directes peinent à y trouver un énoncé clair à reprendre.",
      },
      {
        title: "Des questions sans réponse",
        body:
          "Les équipes de vente et de soutien entendent chaque semaine les mêmes questions d’avant-achat, mais le site n’y répond pas. Les clients potentiels trouvent les réponses ailleurs, souvent sur la page d’un concurrent.",
      },
      {
        title: "Des pages FAQ qui n’aident pas",
        body:
          "Les listes de questions génériques aux réponses vagues n’apportent presque rien. Sans recherche, sans structure et sans réponses précises, elles ne satisfont ni les lecteurs ni les fonctions de recherche, qui n’y trouvent rien à afficher.",
      },
    ],
    deliverables: [
      {
        title: "Recherche de questions",
        body:
          "Un catalogue de vraies questions tirées des données de recherche, de « Autres questions posées », des forums, des appels de vente et des journaux de soutien, regroupées par sujet et par étape d’achat.",
      },
      {
        title: "Architecture des réponses",
        body:
          "Un plan qui décide où chaque question reçoit sa réponse : sur une page de service, un guide dédié, une page de comparaison ou une section FAQ structurée.",
      },
      {
        title: "Ébauches de réponses directes",
        body:
          "Des réponses concises qui donnent la conclusion d’abord, suivie du contexte, des conditions et de liens vers des renseignements plus détaillés.",
      },
      {
        title: "Pages de comparaison et de définition",
        body:
          "Des spécifications pour des pages qui répondent honnêtement et précisément aux questions « qu’est-ce que », « combien », « lequel est préférable » et « comment ça fonctionne ».",
      },
      {
        title: "Révision du balisage de soutien",
        body:
          "Des recommandations sur les intertitres, les listes, les tableaux et, au besoin, les données structurées qui reflètent fidèlement le contenu visible.",
      },
      {
        title: "Tableau de couverture des réponses",
        body:
          "Un registre vivant des questions prioritaires, des endroits où elles trouvent réponse et de la présence ou non de votre page dans les fonctions de recherche pour ces questions.",
      },
    ],
    process: [
      {
        title: "Recueillir les questions",
        body:
          "Nous combinons des outils de recherche et les connaissances de vos équipes de vente et de soutien pour bâtir un ensemble de questions réaliste.",
      },
      {
        title: "Associer les réponses",
        body:
          "Chaque question est attribuée à la page la mieux placée pour y répondre, ce qui évite les réponses en double qui se font concurrence.",
      },
      {
        title: "Rédiger et structurer",
        body:
          "Nous rédigeons ou révisons les réponses avec vos experts afin qu’elles restent exactes et reflètent votre manière réelle de travailler.",
      },
      {
        title: "Vérifier la couverture",
        body:
          "Nous vérifions quelles réponses apparaissent dans les fonctions de recherche et peaufinons celles qui sont floues ou incomplètes.",
      },
    ],
    measurement: [
      "Nombre de questions prioritaires ayant une réponse claire et publiée",
      "Apparitions observées dans les extraits optimisés et « Autres questions posées » pour les questions suivies",
      "Impressions et clics dans Search Console pour les requêtes sous forme de questions",
      "Engagement envers les sections de réponses, là où l’analytique le permet",
    ],
    limits:
      "Les moteurs de recherche décident de façon indépendante d’afficher ou non un extrait optimisé, de la page à utiliser et même de l’affichage d’une réponse. Les assistants vocaux et les outils d’IA sont tout aussi indépendants. Nous ne pouvons pas garantir qu’une réponse précise sera affichée, lue à voix haute ou citée. Nous améliorons la clarté et l’exhaustivité de vos réponses et rendons compte de ce que nous observons.",
    faqs: [
      {
        q: "Quelle est la différence entre l’AEO et le GEO?",
        a: "L’AEO se concentre sur les questions et sur les réponses directes que les fonctions de recherche, les assistants vocaux et les outils d’IA peuvent utiliser. Le GEO vise à faire de votre entreprise une source crédible et citable pour les réponses générées, y compris les sites externes sur lesquels ces réponses s’appuient. Les deux se recoupent et plusieurs clients les combinent, mais l’AEO porte surtout sur la structure en questions et réponses de votre propre contenu.",
      },
      {
        q: "L’ajout d’un balisage FAQ est-il utile?",
        a: "Les données structurées peuvent aider les moteurs de recherche à interpréter le contenu, mais elles ne garantissent aucun affichage. En 2023, Google a limité les résultats enrichis FAQ à un petit ensemble de sites gouvernementaux et de santé faisant autorité; la plupart des entreprises n’en verront donc pas. Nous recommandons tout de même un contenu de questions et réponses clair et visible, car il aide les lecteurs et les systèmes qui résument les pages.",
      },
      {
        q: "Qui rédige les réponses?",
        a: "Nous les rédigeons, mais leur exactitude repose sur votre expertise. Une courte entrevue ou une séance de révision avec les personnes qui traitent les questions de vente ou de service rend les réponses précises et dignes de confiance. Rien n’est publié sans votre approbation, et les secteurs réglementés devraient faire réviser les réponses par la personne responsable de la conformité.",
      },
      {
        q: "Créez-vous du contenu en français?",
        a: "Oui. Les questions en français sont recherchées séparément plutôt que traduites de l’anglais, car la clientèle québécoise et francophone formule souvent ses questions autrement. Les réponses sont rédigées selon les usages du français canadien, emploient la terminologie que reconnaissent vos clients francophones et sont révisées par un réviseur de langue maternelle française avant la publication.",
      },
    ],
    related: ["content-optimization", "geo", "schema", "seo"],
  },

  // ---------------------------------------------------------------------------
  {
    slug: "aio",
    name: "Optimisation pour l’IA",
    short: "AIO",
    group: "search-ai",
    flagship: true,
    media: "AIO-01",
    eyebrow: "AIO — Optimisation pour l’IA",
    headline: "Un seul programme pour toutes les plateformes d’IA",
    intent:
      "Commercial : organisations qui veulent un programme géré unique pour la visibilité IA à travers les assistants et les fonctions de recherche IA. Page parapluie des disciplines d’IA; le GEO (sources de citation), l’AEO (réponses), l’optimisation des entités et le suivi de la visibilité IA en sont des composantes. Cette page couvre le programme multiplateforme et encadré, et ne doit pas viser les termes propres à chaque discipline.",
    keywords: [
      "services d’optimisation pour l’IA",
      "agence de visibilité IA",
      "optimiser sa marque pour les assistants IA",
      "optimisation recherche IA Canada",
      "visibilité de marque dans ChatGPT Gemini Copilot",
    ],
    metaTitle: "Optimisation pour l’IA (AIO) multiplateforme",
    metaDescription:
      "Un programme coordonné pour la façon dont votre marque est trouvée et décrite par les assistants et la recherche IA : contenu, entités et suivi réunis.",
    summary:
      "L’optimisation pour l’IA réunit le travail génératif, de réponse et d’entités dans un seul programme coordonné. Nous examinons la façon dont votre marque est représentée dans les assistants IA et les fonctions de recherche propulsées par l’IA, déterminons où l’effort comptera le plus et gardons le travail encadré et mesurable.",
    problems: [
      {
        title: "Chaque plateforme se comporte différemment",
        body:
          "Les assistants récupèrent, résument et attribuent l’information de manières différentes. Les traiter comme un seul canal fait perdre de vue les écarts dans les sources qu’ils utilisent et la fréquence à laquelle ils consultent le Web.",
      },
      {
        title: "Des essais dispersés",
        body:
          "Les équipes testent des requêtes de façon informelle, réagissent à des captures d’écran isolées et modifient leur contenu sans point de départ. L’organisation apprend peu et ne peut expliquer ce qui a changé.",
      },
      {
        title: "Risques pour la marque et la conformité",
        body:
          "Les outils d’IA déforment parfois des prix, des politiques ou des qualifications. Le marketing, le service juridique et le service à la clientèle ont besoin d’un processus commun pour repérer les inexactitudes et y répondre.",
      },
    ],
    deliverables: [
      {
        title: "Examen du paysage des plateformes",
        body:
          "Une évaluation des assistants IA et des fonctions de recherche IA qui comptent pour votre clientèle, de la manière dont chacun s’approvisionne en information et de ce que cela implique pour vos priorités.",
      },
      {
        title: "Étude de visibilité de référence",
        body:
          "Un relevé daté de la façon dont votre marque et celles de vos concurrents sont décrites, pour un ensemble fixe de questions, sur chaque plateforme retenue.",
      },
      {
        title: "Feuille de route intégrée",
        body:
          "Un plan unique qui combine le travail sur les sources génératives, le contenu de réponses, la clarté des entités et les données structurées, ordonné selon l’impact et l’effort.",
      },
      {
        title: "Fiche d’information sur la marque",
        body:
          "Un ensemble tenu à jour de faits approuvés sur votre organisation, votre offre, vos emplacements et vos politiques, qui sert d’ancrage au contenu et aux corrections partout.",
      },
      {
        title: "Guide de gouvernance",
        body:
          "Les rôles et les étapes pour repérer, signaler et corriger les descriptions inexactes de votre entreprise générées par l’IA.",
      },
      {
        title: "Revue trimestrielle pour la direction",
        body:
          "Un compte rendu concis des changements observés, du travail accompli, de l’évolution des plateformes et des prochaines étapes recommandées.",
      },
    ],
    process: [
      {
        title: "Évaluer",
        body:
          "Nous choisissons les plateformes, définissons l’ensemble de questions et établissons un point de départ de la façon dont votre marque est actuellement représentée.",
      },
      {
        title: "Aligner",
        body:
          "Nous convenons des faits approuvés, des priorités et des équipes responsables de chaque type de changement.",
      },
      {
        title: "Optimiser",
        body:
          "Nous réalisons le travail génératif, de réponse, d’entités et de données structurées défini dans la feuille de route.",
      },
      {
        title: "Surveiller",
        body:
          "Nous rééchantillonnons selon un calendrier, consignons les inexactitudes et vérifions si les changements coïncident avec des améliorations observées.",
      },
      {
        title: "Affiner",
        body:
          "Chaque trimestre, nous revoyons les plateformes et les priorités à mesure que les fournisseurs lancent de nouvelles fonctions et changent leur manière de sourcer les réponses.",
      },
    ],
    measurement: [
      "Fréquence des mentions et des citations par plateforme pour l’ensemble de questions échantillonné",
      "Exactitude des descriptions de la marque par rapport à la fiche de faits approuvés",
      "Présence des concurrents dans les mêmes réponses échantillonnées",
      "Avancement des tâches de la feuille de route et des corrections",
    ],
    limits:
      "Les plateformes d’IA ne divulguent pas comment elles choisissent leurs sources ni comment elles décident quelles entreprises mentionner, et leur comportement change au gré des mises à jour de modèles. Nous ne pouvons garantir aucune mention, citation, recommandation ni formulation particulière sur une plateforme. Les résultats sont rapportés à partir d’un échantillonnage, qui indique des tendances plutôt que de mesurer chaque réponse.",
    faqs: [
      {
        q: "Quel est le lien entre l’AIO, le GEO et l’AEO?",
        a: "L’AIO est le programme parapluie. Le GEO vise à devenir une source crédible et citée, l’AEO porte sur le contenu en questions et réponses, et le travail sur les entités rend votre organisation sans ambiguïté. L’AIO coordonne le tout sur les plateformes qui comptent pour vous, avec une gouvernance et des rapports communs. Certains clients retiennent une seule discipline; les grandes organisations profitent généralement de l’approche coordonnée.",
      },
      {
        q: "Quelles plateformes d’IA sont incluses?",
        a: "Nous considérons habituellement Google AI Overviews (Aperçus IA) et le mode IA, ChatGPT, Gemini, Microsoft Copilot, Perplexity et Claude, puis nous réduisons la liste aux plateformes que votre clientèle est susceptible d’utiliser. La disponibilité et les fonctions varient selon les pays et changent souvent. Nous ne sommes affiliés à aucune de ces entreprises et n’avons reçu l’aval d’aucune.",
      },
      {
        q: "Que se passe-t-il quand un assistant se trompe sur nos faits?",
        a: "Nous documentons la réponse, repérons les sources qui ont vraisemblablement contribué à l’erreur et corrigeons ce qui peut l’être : vos propres pages, vos fiches d’entreprise et les profils de tiers. Certaines plateformes offrent aussi des mécanismes de rétroaction, que nous utilisons au besoin. Les corrections peuvent prendre du temps à se refléter, et nous ne contrôlons pas le moment où un fournisseur met à jour ses systèmes.",
      },
      {
        q: "Est-ce adapté aux petites entreprises?",
        a: "Les petites entreprises tirent souvent un meilleur parti d’un mandat ciblé, comme le SEO local avec gestion des citations, ou le GEO pour un ensemble défini de questions. Le programme AIO complet convient aux organisations qui ont plusieurs services, emplacements ou marques, ou dont les exigences de conformité appellent une gouvernance formelle. Nous recommandons la portée plus restreinte lorsqu’elle convient.",
      },
    ],
    related: ["geo", "aeo", "entity-optimization", "ai-visibility-monitoring"],
  },

  // ---------------------------------------------------------------------------
  {
    slug: "schema",
    name: "Schéma et données structurées",
    short: "Schéma",
    group: "authority",
    flagship: true,
    media: "SCHEMA-01",
    eyebrow: "Schéma — Données structurées",
    headline: "Décrivez votre entreprise dans le langage des machines",
    intent:
      "Commercial et technique : entreprises ou développeurs qui cherchent à mettre en œuvre du balisage schema (JSON-LD, LocalBusiness, Service, Product). Chevauche l’optimisation des entités (qui utilise le balisage comme un outil parmi d’autres) et le SEO technique (mise en œuvre dans les gabarits); cette page couvre la conception, la mise en œuvre et la validation du balisage.",
    keywords: [
      "services de balisage schema",
      "mise en œuvre de données structurées",
      "JSON-LD entreprise locale",
      "schéma LocalBusiness",
      "consultant schema.org",
    ],
    metaTitle: "Balisage schema et données structurées",
    metaDescription:
      "Des données structurées JSON-LD exactes pour votre organisation, vos services, produits et emplacements, validées et tenues à jour, fidèles à la page visible.",
    summary:
      "Les données structurées utilisent le vocabulaire schema.org pour décrire votre organisation, vos services, vos produits, vos emplacements et votre contenu dans un format que les machines lisent sans deviner. Nous concevons un modèle de balisage cohérent pour votre site, le mettons en œuvre dans vos gabarits, le validons et le gardons exact à mesure que votre entreprise évolue.",
    problems: [
      {
        title: "Un balisage d’extensions qui se contredit",
        body:
          "Les thèmes, les extensions et les gestionnaires de balises ajoutent souvent chacun leur propre balisage. Il en résulte des organisations en double, des adresses contradictoires et des entités qui ne sont pas reliées entre elles.",
      },
      {
        title: "Un balisage qui s’éloigne de la réalité",
        body:
          "Les heures, les prix, le personnel et les services changent, mais les données structurées rédigées il y a deux ans, elles, ne changent pas. Un balisage inexact nuit à la confiance et peut contrevenir aux consignes des moteurs de recherche.",
      },
      {
        title: "Aucun modèle relié",
        body:
          "Des extraits isolés sur des pages individuelles n’expliquent pas comment votre organisation, vos emplacements, vos services et vos gens se rapportent les uns aux autres. Les systèmes de recherche et d’IA doivent en déduire les liens.",
      },
    ],
    deliverables: [
      {
        title: "Inventaire du balisage",
        body:
          "Un relevé, fondé sur une exploration du site, de chaque bloc de données structurées, de sa source, de ses erreurs et de ses conflits.",
      },
      {
        title: "Modèle d’entités",
        body:
          "Un schéma et une spécification qui relient Organization, LocalBusiness, Service, Product, Person, Article et les autres types pertinents au moyen d’identifiants stables.",
      },
      {
        title: "JSON-LD au niveau des gabarits",
        body:
          "Du JSON-LD prêt pour la production pour chaque gabarit de page, alimenté par votre système de gestion de contenu plutôt que codé à la main page par page.",
      },
      {
        title: "Rapport de validation",
        body:
          "Les résultats du test des résultats enrichis de Google et du validateur de balisage Schema, où chaque erreur et chaque avertissement sont résolus ou expliqués.",
      },
      {
        title: "Procédure de mise à jour",
        body:
          "Un court guide pour garder le balisage exact lorsque les heures, les services, les emplacements ou les prix changent.",
      },
      {
        title: "Suivi dans Search Console",
        body:
          "Un examen continu des rapports de données structurées et des améliorations dans Search Console, avec des correctifs lorsque de nouveaux problèmes surviennent.",
      },
    ],
    process: [
      {
        title: "Inventorier",
        body:
          "Nous explorons votre site et relevons tout le balisage existant, y compris ce que les extensions et les gestionnaires de balises injectent.",
      },
      {
        title: "Modéliser",
        body:
          "Nous concevons la façon dont vos entités se relient, en choisissant des types et des propriétés qui reflètent ce qui figure réellement sur chaque page.",
      },
      {
        title: "Mettre en œuvre",
        body:
          "Nous fournissons ou déployons du JSON-LD au niveau des gabarits et retirons, avec votre approbation, le balisage hérité qui entre en conflit.",
      },
      {
        title: "Valider",
        body:
          "Nous testons chaque gabarit, surveillons Search Console et corrigeons les problèmes à mesure que le contenu évolue.",
      },
    ],
    measurement: [
      "Éléments de données structurées valides et sans erreur, par gabarit",
      "Problèmes de données structurées signalés dans Google Search Console",
      "Apparitions de résultats enrichis observées, rapportées comme des observations plutôt que comme des cibles",
      "Exactitude du balisage par rapport à la page visible et à vos faits d’entreprise approuvés",
    ],
    limits:
      "Des données structurées valides ne garantissent ni résultats enrichis, ni meilleurs classements, ni inclusion dans les réponses générées par l’IA. Les moteurs de recherche décident d’utiliser ou non le balisage, et Google a restreint plusieurs types de résultats enrichis ces dernières années, dont FAQ et HowTo. Nous livrons un balisage exact et valide qui reflète votre contenu; la façon dont il est affiché échappe au contrôle de tous.",
    faqs: [
      {
        q: "Le balisage schema nous donnera-t-il des étoiles dans les résultats de recherche?",
        a: "Pas nécessairement. Google restreint les extraits d’avis, et les avis que vous publiez sur votre propre entreprise dans votre propre site ne sont pas admissibles aux étoiles dans ses résultats. Les autres types de résultats enrichis ont leurs propres règles d’admissibilité. Nous mettons en œuvre le balisage avec exactitude et vous disons franchement à quels affichages, le cas échéant, vos pages peuvent être admissibles.",
      },
      {
        q: "De quels types schema la plupart des entreprises ont-elles besoin?",
        a: "La plupart ont besoin d’une Organization bien définie ou d’un sous-type précis de LocalBusiness, de WebSite, de Service ou de Product au besoin, de BreadcrumbList et d’Article pour le contenu éditorial. Les entreprises à emplacements multiples ont besoin d’une entité distincte pour chaque adresse. L’ensemble approprié dépend de ce que vos pages contiennent réellement, car le balisage doit décrire le contenu visible.",
      },
      {
        q: "Utilisez-vous une extension ou du code sur mesure?",
        a: "Ce qui est le plus facile à maintenir pour votre plateforme. Sur WordPress, une extension bien configurée peut suffire si elle est la seule source de balisage. Pour les sites sur mesure ou sans interface (headless), nous générons le JSON-LD à partir de vos données de contenu dans les gabarits. L’exigence principale est une source de vérité unique et cohérente.",
      },
      {
        q: "Les données structurées aident-elles auprès des assistants IA?",
        a: "Les fournisseurs n’ont pas publié comment, ni même si, leurs assistants utilisent le balisage schema.org. Les données structurées aident clairement les moteurs de recherche traditionnels à interpréter les pages, et une information bien organisée et cohérente est plus facile à traiter pour n’importe quel système. Nous y voyons une pièce du travail qui rend votre entreprise sans ambiguïté, et non un levier de visibilité IA à lui seul.",
      },
    ],
    related: ["entity-optimization", "technical-seo", "local-seo", "aeo"],
  },
];
