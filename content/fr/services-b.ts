import type { Service } from '../types';

export const servicesFrB: Service[] = [
  // ---------------------------------------------------------------------------
  {
    slug: "citation-management",
    name: "Gestion des citations",
    short: "Citations",
    group: "authority",
    flagship: true,
    media: "CIT-01",
    eyebrow: "Citations – Gestion des inscriptions d’entreprise",
    headline: "Des coordonnées uniformes partout où vous figurez",
    intent:
      "Commercial : entreprises qui ont besoin de nettoyer leurs inscriptions et de gérer leurs répertoires de façon continue (cohérence nom, adresse, téléphone, doublons, agrégateurs de données). Chevauche le SEO local (qui utilise les citations comme un facteur parmi d’autres) et la gestion de la réputation (avis sur les mêmes plateformes) ; cette page porte sur l’exactitude des données d’inscription, pas sur les avis ni sur la stratégie de fiche d’établissement Google.",
    keywords: [
      "gestion des citations locales",
      "gestion des inscriptions d’entreprise Canada",
      "audit de cohérence nom adresse téléphone",
      "corriger les fiches d’entreprise en double",
      "nettoyage des citations locales",
    ],
    metaTitle: "Gestion des citations et nettoyage des fiches",
    metaDescription:
      "Vérifiez, corrigez et tenez à jour le nom, l’adresse et le téléphone de votre entreprise dans les répertoires, cartes et sites sectoriels, en français et en anglais.",
    summary:
      "Les coordonnées de votre entreprise figurent sur des cartes, des répertoires, des réseaux sociaux, des sites d’associations et des agrégateurs de données. Quand ces fiches se contredisent, les clients et les machines perdent confiance. Nous repérons toutes les inscriptions possibles, nous les corrigeons et les regroupons, puis nous les surveillons pour que les erreurs ne reviennent pas en silence.",
    problems: [
      {
        title: "Anciennes adresses et anciens numéros",
        body:
          "Les déménagements, les changements de marque et de système téléphonique laissent derrière eux des inscriptions périmées. Des clients appellent des numéros hors service ou se rendent à d’anciens emplacements.",
      },
      {
        title: "Fiches en double",
        body:
          "Les doublons divisent les avis et les signaux entre plusieurs fiches et brouillent la perception des moteurs de recherche quant à celle qui fait autorité.",
      },
      {
        title: "Présence sectorielle manquante",
        body:
          "Les répertoires généraux sont couverts, mais pas les associations, les places de marché et les répertoires spécialisés que vos acheteurs consultent vraiment, ou leurs informations y sont incomplètes.",
      },
    ],
    deliverables: [
      {
        title: "Audit des inscriptions",
        body:
          "Un tableur de toutes les inscriptions repérées pour chaque établissement, avec le nom, l’adresse, le téléphone, le site Web, les heures d’ouverture et la catégorie comparés à votre fiche de référence approuvée.",
      },
      {
        title: "Fiche d’entreprise de référence",
        body:
          "Le nom, l’adresse, le téléphone, l’URL, les heures, les catégories et les descriptions approuvés, en français et en anglais, qui servent de référence pour toutes les corrections.",
      },
      {
        title: "Corrections et revendications",
        body:
          "Revendication, mise à jour ou demande de correction des inscriptions sur les principales plateformes, avec un journal de chaque démarche et de son résultat.",
      },
      {
        title: "Résolution des doublons",
        body:
          "Repérage des inscriptions en double et demandes de fusion ou de suppression selon le processus propre à chaque plateforme.",
      },
      {
        title: "Plan des répertoires sectoriels",
        body:
          "Une courte liste de répertoires sectoriels et régionaux pertinents et légitimes, avec des recommandations sur ceux qui valent la peine d’être joints.",
      },
      {
        title: "Surveillance continue",
        body:
          "Vérifications planifiées des inscriptions prioritaires pour déceler les modifications proposées par des internautes, les écrasements par les agrégateurs de données et les nouveaux doublons.",
      },
    ],
    process: [
      {
        title: "Confirmer les faits",
        body:
          "Nous convenons de la fiche de référence de chaque établissement, y compris les noms et descriptions bilingues, le cas échéant.",
      },
      {
        title: "Auditer",
        body:
          "Nous parcourons les principales plateformes, les agrégateurs et les répertoires sectoriels, et nous consignons chaque écart.",
      },
      {
        title: "Corriger",
        body:
          "Nous revendiquons et mettons à jour les inscriptions ou nous soumettons des corrections, en priorisant les plateformes que vos clients utilisent le plus.",
      },
      {
        title: "Surveiller",
        body:
          "Nous revérifions selon un calendrier et corrigeons les régressions, en vous indiquant ce qui a changé et ce qui reste en attente.",
      },
    ],
    measurement: [
      "Inscriptions vérifiées, corrigées, en attente et non résolues, par plateforme",
      "Doublons repérés et état de chaque demande de suppression ou de fusion",
      "Cohérence du nom, de l’adresse et du téléphone sur les plateformes prioritaires",
      "Nouveaux écarts décelés pendant la surveillance",
    ],
    limits:
      "Nous ne contrôlons pas les plateformes tierces. Certaines corrigent rapidement leurs données, d’autres prennent des semaines, et d’autres encore ignorent les demandes ou permettent des modifications publiques qui réintroduisent des erreurs. Des citations cohérentes soutiennent la visibilité locale, mais elles ne garantissent ni une place dans le Local Pack, ni un classement, ni des appels. Nous vous présentons l’état réel de chaque inscription plutôt qu’un seul indice d’achèvement.",
    faqs: [
      {
        q: "Les citations comptent-elles encore pour la recherche locale ?",
        a: "Des renseignements d’entreprise cohérents demeurent l’un des nombreux signaux qui aident les moteurs de recherche et les outils d’IA à croire que votre entreprise se trouve bien là où vous le dites. Surtout, les clients utilisent directement ces inscriptions : des coordonnées exactes évitent des appels manqués et des déplacements inutiles. Les citations sont une base, pas un raccourci pour grimper dans les résultats.",
      },
      {
        q: "Utilisez-vous des réseaux de diffusion automatisés ?",
        a: "Nous pouvons recourir à un service de diffusion d’inscriptions réputé lorsqu’il fait gagner du temps, mais nous ne nous y fions jamais seuls. Certains services retirent vos inscriptions à la fin de l’abonnement. Nous préférons revendiquer les principales fiches en votre nom afin que vous en gardiez le contrôle, et nous documentons précisément quels comptes ont été créés et à qui ils appartiennent.",
      },
      {
        q: "Comment gérez-vous les noms d’entreprise bilingues ?",
        a: "Si votre entreprise exerce légitimement sous un nom français et un nom anglais, nous consignons le nom que chaque plateforme doit afficher et les cas où les deux sont acceptés. La cohérence compte plus que le choix lui-même. Nous respectons vos noms enregistrés et n’inventons pas de variantes pour viser des mots-clés supplémentaires, une pratique que les plateformes considèrent comme du pourriel.",
      },
      {
        q: "Combien de temps dure un nettoyage ?",
        a: "La revendication et la mise à jour des principales plateformes prennent souvent quelques semaines, tandis que la suppression des doublons et les corrections auprès des agrégateurs peuvent s’étendre sur plusieurs mois selon la plateforme. Les entreprises qui ont de nombreux établissements ou un historique de déménagements demandent plus de temps. Nous tenons un journal d’état à jour pour que vous sachiez toujours ce qui est terminé et ce qui dépend d’un tiers.",
      },
    ],
    related: ["local-seo", "entity-optimization", "reputation-management", "schema"],
  },

  // ---------------------------------------------------------------------------
  {
    slug: "local-seo",
    name: "SEO local",
    short: "SEO local",
    group: "search-ai",
    flagship: true,
    media: "LOCAL-01",
    eyebrow: "SEO local – Cartes et recherche de proximité",
    headline: "Soyez visible dans les marchés que vous servez",
    intent:
      "Commercial, local : entreprises avec un emplacement physique ou une zone de service qui veulent être visibles dans Google Maps, le Local Pack et les recherches « près de moi ». Chevauche la gestion des citations (données d’inscription) et la gestion de la réputation (avis) ; cette page porte sur la fiche d’établissement Google, les pages de localité, la pertinence locale et l’analyse de la visibilité géographique.",
    keywords: [
      "services de SEO local",
      "optimisation fiche d’établissement Google",
      "SEO local Québec",
      "apparaître dans Google Maps",
      "référencement local près de moi",
    ],
    metaTitle: "SEO local et fiche d’établissement Google",
    metaDescription:
      "Fiche d’établissement Google, pages de localité, pertinence locale et avis légitimes pour les entreprises qui servent des villes et des régions précises au Canada.",
    summary:
      "Le SEO local aide les clients des environs à vous trouver lorsqu’ils cherchent ce que vous offrez dans leur secteur. Nous améliorons votre fiche d’établissement Google (Google Business Profile), vos pages de localité et votre pertinence locale, nous soutenons une démarche d’avis légitime, et nous vous montrons où vous êtes visible dans votre zone de service et où vous ne l’êtes pas.",
    problems: [
      {
        title: "Visible à côté, invisible de l’autre côté de la ville",
        body:
          "Les résultats locaux dépendent beaucoup de l’emplacement de la personne qui cherche. Une entreprise peut apparaître pour des recherches près de son adresse et être absente à quelques kilomètres, à l’intérieur même de sa zone de service.",
      },
      {
        title: "Fiches d’entreprise négligées",
        body:
          "Des catégories incomplètes, des descriptions génériques, des services manquants et des photos désuètes sous-exploitent la fiche d’établissement Google, alors qu’elle est souvent la première chose que voient les clients potentiels.",
      },
      {
        title: "Pages de localité peu étoffées",
        body:
          "Les entreprises à établissements multiples ou à zone de service publient souvent des pages de ville presque identiques, qui n’apportent rien de précis sur l’emplacement, son équipe ou ses services.",
      },
    ],
    deliverables: [
      {
        title: "Optimisation de la fiche d’établissement Google",
        body:
          "Catégories, services, attributs, descriptions, photos, heures et liens de réservation examinés et améliorés pour chaque établissement, dans le respect des lignes directrices de Google.",
      },
      {
        title: "Analyse de la visibilité géographique",
        body:
          "Échantillonnage en grille des résultats locaux dans votre zone de service pour les recherches prioritaires, présenté sous forme de carte afin de repérer facilement les lacunes.",
      },
      {
        title: "Spécifications des pages de localité",
        body:
          "Exigences pour des pages réellement locales : adresse, itinéraire, zone de service, personnel local et services propres à l’endroit, avec des données structurées.",
      },
      {
        title: "Conception du processus d’avis",
        body:
          "Un processus conforme pour demander des commentaires à chaque client et répondre aux avis, sans filtrage, sans incitatifs et sans faux avis.",
      },
      {
        title: "Analyse des concurrents locaux",
        body:
          "Une comparaison des fiches qui apparaissent dans vos résultats locaux : catégories, volume d’avis et contenus qu’elles publient.",
      },
      {
        title: "Plan d’activité des fiches",
        body:
          "Un calendrier de publications, de photos, de mises à jour de produits et de services, et de suivi des questions sur vos fiches.",
      },
    ],
    process: [
      {
        title: "Point de départ",
        body:
          "Nous vérifions chaque fiche et chaque page de localité, puis nous réalisons un premier échantillonnage de visibilité géographique.",
      },
      {
        title: "Corriger les bases",
        body:
          "Nous corrigeons les renseignements des fiches, les catégories et les inscriptions, et nous améliorons les pages de localité.",
      },
      {
        title: "Bâtir la pertinence",
        body:
          "Nous ajoutons du contenu réellement local, nous soutenons les demandes d’avis et nous renforçons les références locales, comme les associations et les commandites communautaires.",
      },
      {
        title: "Réévaluer",
        body:
          "Nous répétons l’échantillonnage géographique et comparons les résultats, en signalant les facteurs qui échappent à notre contrôle.",
      },
    ],
    measurement: [
      "Échantillons de visibilité géographique pour les recherches prioritaires dans la zone de service",
      "Données de performance de la fiche d’établissement Google : recherches, vues, appels, demandes d’itinéraire et clics vers le site Web",
      "Volume d’avis, évolution de la note et taux de réponse",
      "Trafic des pages de localité et demandes reçues, lorsque le suivi est en place",
    ],
    limits:
      "Les résultats locaux de Google dépendent de la pertinence, de la distance et de la notoriété, et personne ne peut modifier la distance qui sépare l’internaute de votre établissement. Nous ne pouvons garantir une position dans le Local Pack ni dans Google Maps. Google peut aussi suspendre ou modifier des fiches à sa discrétion. Nous travaillons dans le respect de ses lignes directrices et nous présentons les résultats honnêtement, y compris les secteurs où la distance limite la visibilité.",
    faqs: [
      {
        q: "Pouvez-vous nous faire apparaître dans le Local Pack ?",
        a: "Nous ne pouvons pas le garantir. Les résultats locaux de Google pèsent la pertinence, la distance et la notoriété, et l’emplacement de la personne qui cherche compte beaucoup. Ce que nous pouvons faire, c’est rendre votre fiche complète et exacte, renforcer votre pertinence locale et votre réputation, et vous montrer précisément où vous êtes visible et où vous ne l’êtes pas, afin que vos investissements aillent là où ils ont une chance raisonnable d’aider.",
      },
      {
        q: "Que montre la carte thermique ?",
        a: "Elle présente les résultats d’une même recherche échantillonnée depuis de nombreux points d’une grille couvrant votre zone de service, à un moment précis. Chaque point indique si votre fiche est apparue et à quel rang. C’est un instantané utile de la couverture géographique, pas un classement permanent, car les résultats locaux varient selon le moment, l’appareil et le comportement de l’internaute. Les cartes de démonstration de ce site sont illustratives.",
      },
      {
        q: "Pouvons-nous demander des avis à nos clients ?",
        a: "Oui, et vous devriez le faire de façon régulière. Ce qu’il ne faut pas faire : offrir des incitatifs, solliciter seulement les clients satisfaits, rédiger vous-même des avis ou en acheter. Ces pratiques enfreignent les politiques des plateformes et, au Canada, peuvent soulever des questions au regard des règles de la Loi sur la concurrence sur les indications trompeuses. Nous vous aidons à mettre en place un processus de demande équitable et reproductible.",
      },
      {
        q: "Nous servons les clients à domicile. Avons-nous besoin d’une adresse ?",
        a: "Les entreprises à zone de service peuvent masquer leur adresse dans la fiche d’établissement Google et définir plutôt une zone de service, mais elles doivent tout de même avoir un lieu réel d’où elles exercent leurs activités. Les bureaux virtuels et les boîtes postales enfreignent généralement les lignes directrices de Google. Nous vous aidons à configurer la fiche correctement selon votre façon de travailler.",
      },
    ],
    related: ["citation-management", "reputation-management", "schema", "seo"],
  },

  // ---------------------------------------------------------------------------
  {
    slug: "technical-seo",
    name: "SEO technique",
    short: "SEO technique",
    group: "search-ai",
    flagship: false,
    media: "SEO-01",
    eyebrow: "SEO technique – Exploration, rendu, indexation",
    headline: "Un site que les moteurs peuvent traiter",
    intent:
      "Commercial/technique : équipes aux prises avec des problèmes d’exploration, d’indexation, de rendu, de migration ou de Core Web Vitals. Plus étroit que le SEO (programme global) ; ne couvre ni la stratégie de mots-clés ni la rédaction. Chevauche le schéma uniquement pour la mise en œuvre dans les gabarits.",
    keywords: [
      "audit SEO technique",
      "services de SEO technique",
      "migration de site Web SEO",
      "optimisation Core Web Vitals",
      "corriger les problèmes d’indexation",
    ],
    metaTitle: "SEO technique : audits, migrations et Core Web Vitals",
    metaDescription:
      "Exploration, rendu, indexation, architecture et Core Web Vitals examinés par des spécialistes, avec correctifs prêts pour les développeurs et soutien aux migrations.",
    summary:
      "Le SEO technique s’assure que les moteurs de recherche peuvent découvrir, rendre et indexer les pages qui comptent, et que le site est rapide et stable pour les visiteurs. Nous diagnostiquons l’infrastructure, les gabarits et le rendu JavaScript, puis nous rédigeons des spécifications que vos développeurs peuvent mettre en œuvre.",
    problems: [
      {
        title: "Pages importantes non indexées",
        body:
          "Des pages marquées « Explorée, actuellement non indexée » ou « Détectée, actuellement non indexée » dans Search Console, des conflits de balises canoniques et la navigation à facettes peuvent garder du contenu précieux hors des résultats de recherche.",
      },
      {
        title: "Lacunes de rendu JavaScript",
        body:
          "Les sites bâtis avec des cadriciels côté client livrent parfois très peu de HTML significatif, ce qui rend le contenu et les liens tributaires d’un rendu qui peut être retardé ou incomplet.",
      },
      {
        title: "Migrations et refontes risquées",
        body:
          "Les changements de domaine, de plateforme et de structure d’URL sans plan de redirection entraînent régulièrement des pertes durables de visibilité organique.",
      },
    ],
    deliverables: [
      {
        title: "Audit technique",
        body:
          "Un examen fondé sur une exploration du site et sur les journaux serveur : codes d’état, balises canoniques, directives robots, plans de site, redirections, duplication, pagination et maillage interne.",
      },
      {
        title: "Analyse du rendu",
        body:
          "Une comparaison du HTML brut et du HTML rendu pour les principaux gabarits, qui repère le contenu et les liens dépendant du JavaScript côté client.",
      },
      {
        title: "Examen des Core Web Vitals",
        body:
          "Données de laboratoire et de terrain pour LCP, INP et CLS par gabarit, avec les causes précises et des recommandations de développement.",
      },
      {
        title: "Plan d’indexation",
        body:
          "Des décisions sur les modèles d’URL à indexer, à consolider ou à exclure, et sur la façon de les mettre en œuvre.",
      },
      {
        title: "Soutien à la migration",
        body:
          "Correspondance des URL, règles de redirection, vérifications en préproduction avant le lancement et surveillance après le lancement pour les refontes et les changements de plateforme.",
      },
      {
        title: "Billets pour les développeurs",
        body:
          "Les problèmes rédigés sous forme de billets exploitables, avec critères d’acceptation, prêts à intégrer à votre carnet de travail.",
      },
    ],
    process: [
      {
        title: "Explorer",
        body:
          "Nous explorons le site, nous examinons Search Console et, lorsqu’ils sont disponibles, les journaux serveur pour voir comment les robots se comportent réellement.",
      },
      {
        title: "Diagnostiquer",
        body:
          "Nous remontons chaque problème jusqu’à son gabarit, sa configuration ou son code, plutôt que d’énumérer des symptômes.",
      },
      {
        title: "Spécifier",
        body:
          "Nous rédigeons des billets priorisés avec critères d’acceptation et nous les passons en revue avec vos développeurs.",
      },
      {
        title: "Vérifier",
        body:
          "Nous testons les correctifs en préproduction et en production, puis nous surveillons les données d’indexation et de performance par la suite.",
      },
    ],
    measurement: [
      "URL indexées par rapport aux URL soumises pour les sections prioritaires",
      "Erreurs d’exploration, chaînes de redirection et conflits de balises canoniques dans le temps",
      "Données de terrain des Core Web Vitals issues du Chrome UX Report, lorsque le volume de données est suffisant",
      "Billets terminés et correctifs vérifiés",
    ],
    limits:
      "Corriger les problèmes techniques lève des obstacles ; cela ne garantit ni classement ni trafic, car la pertinence et l’autorité demeurent déterminantes. Les moteurs de recherche choisissent aussi de ne pas indexer certaines pages, même lorsqu’elles sont techniquement irréprochables. La mise en œuvre dépend de vos ressources de développement, et nous ne pouvons garantir de résultats pour des changements qui ne sont pas déployés.",
    faqs: [
      {
        q: "Mettez-vous les correctifs en œuvre ou vous contentez-vous de les recommander ?",
        a: "Les deux sont possibles. La plupart de nos clients ont leurs propres développeurs ou des fournisseurs de plateforme, alors nous fournissons des billets détaillés et nous révisons le travail. Lorsque nous avons les accès et l’approbation appropriés, nous pouvons effectuer directement des changements de configuration, des redirections et des mises à jour de gabarits. Chaque modification en production est approuvée par écrit et documentée.",
      },
      {
        q: "Pouvez-vous nous aider avec une migration de site Web ?",
        a: "Oui. Le soutien aux migrations est l’un des mandats techniques les plus précieux, parce que les erreurs coûtent cher. Nous associons les anciennes URL aux nouvelles, rédigeons les règles de redirection, testons le site de préproduction, vérifions la configuration le jour du lancement et surveillons l’indexation par la suite. Des fluctuations temporaires sont courantes après toute migration, et nous ne pouvons promettre qu’il n’y en aura aucune.",
      },
      {
        q: "Les Core Web Vitals sont-ils un facteur de classement ?",
        a: "Google a indiqué que les signaux d’expérience de page, dont les Core Web Vitals, sont utilisés par ses systèmes de classement, mais la pertinence demeure beaucoup plus importante. Une bonne performance compte surtout parce que des pages lentes et instables frustrent les visiteurs. Nous priorisons le travail de performance selon son effet sur les utilisateurs et les conversions, autant que sur la recherche.",
      },
      {
        q: "En quoi est-ce différent de votre programme de SEO ?",
        a: "Le SEO technique touche à l’infrastructure : exploration, rendu, indexation, architecture et performance. Il n’inclut ni stratégie de mots-clés, ni rédaction, ni développement de l’autorité. Notre programme de SEO complet comprend un volet technique ; le SEO technique en mandat distinct convient donc aux équipes qui ont un problème précis ou une migration à venir.",
      },
    ],
    related: ["seo", "schema", "content-optimization", "international-seo"],
  },

  // ---------------------------------------------------------------------------
  {
    slug: "entity-optimization",
    name: "Optimisation des entités",
    short: "Entités",
    group: "authority",
    flagship: false,
    media: "SCHEMA-01",
    eyebrow: "Optimisation des entités – Connaissance et identité",
    headline: "Rendez votre organisation incontournable",
    intent:
      "Informationnel à commercial : marques confondues avec d’autres, sans panneau de connaissances ou décrites de façon incohérente. Chevauche le schéma (le balisage est un outil parmi d’autres) et la gestion des citations (données d’inscription) ; cette page porte sur la désambiguïsation de l’identité, les sources du graphe de connaissances et les liens sameAs entre profils faisant autorité.",
    keywords: [
      "optimisation des entités",
      "SEO des entités",
      "panneau de connaissances entreprise",
      "désambiguïsation de marque",
      "optimisation du graphe de connaissances",
    ],
    metaTitle: "Optimisation des entités et graphe de connaissances",
    metaDescription:
      "Aidez les moteurs de recherche et l’IA à reconnaître votre organisation, vos produits et vos lieux comme des entités distinctes, liées et décrites de façon cohérente.",
    summary:
      "Les moteurs de recherche et les systèmes d’IA comprennent de plus en plus le Web comme un ensemble d’entités – organisations, personnes, lieux et produits – reliées par des relations. L’optimisation des entités fait en sorte que votre organisation soit reconnue comme une entité distincte, décrite de façon cohérente et reliée aux sources faisant autorité qui confirment qui vous êtes.",
    problems: [
      {
        title: "Confondu avec une autre entreprise",
        body:
          "Un nom semblable, une ancienne marque ou un acronyme partagé amène les outils de recherche et d’IA à fusionner votre organisation avec une autre ou à vous attribuer ses renseignements.",
      },
      {
        title: "Aucune identité reconnue",
        body:
          "Sans références cohérentes dans des sources faisant autorité, les systèmes peuvent ne pas considérer votre organisation comme une entité connue, de sorte que les recherches sur votre marque affichent des informations fragmentées ou incomplètes.",
      },
      {
        title: "Personnes et produits déconnectés",
        body:
          "Les fondateurs, les experts, les marques et les gammes de produits existent en ligne, mais rien n’indique clairement qu’ils appartiennent à votre organisation.",
      },
    ],
    deliverables: [
      {
        title: "Audit des entités",
        body:
          "Un examen de la façon dont votre organisation apparaît dans les recherches sur la marque, les panneaux de connaissances, les réponses d’IA et les principales sources de référence.",
      },
      {
        title: "Document de référence d’identité",
        body:
          "La description de référence de votre organisation, de ses noms légaux et commerciaux, de ses faits fondateurs, de ses emplacements, de sa direction et de ses offres, prête à servir partout.",
      },
      {
        title: "Harmonisation des profils",
        body:
          "Recommandations pour aligner sur le document de référence vos profils officiels, comme les réseaux professionnels, les registres, les associations et les bases de données sectorielles.",
      },
      {
        title: "Liens sameAs et balisage",
        body:
          "Données structurées qui relient votre organisation à ses profils officiels et rattachent les personnes, les produits et les lieux à l’aide d’identifiants stables.",
      },
      {
        title: "Pages À propos et pages d’auteur",
        body:
          "Spécifications pour des pages qui expliquent clairement qui vous êtes, qui se trouve derrière le travail et comment le vérifier.",
      },
      {
        title: "Plan de désambiguïsation",
        body:
          "Des mesures précises pour distinguer votre organisation des entités au nom semblable dans la recherche et les sources de référence.",
      },
    ],
    process: [
      {
        title: "Repérer",
        body:
          "Nous déterminons comment votre organisation est actuellement reconnue et où elle est confondue, fragmentée ou absente.",
      },
      {
        title: "Définir",
        body:
          "Nous convenons des faits d’identité approuvés et des relations entre votre organisation, vos personnes et vos offres.",
      },
      {
        title: "Relier",
        body:
          "Nous harmonisons les profils, publions des pages d’identité claires et ajoutons un balisage qui relie le tout.",
      },
      {
        title: "Réviser",
        body:
          "Nous revérifions les recherches sur la marque, les panneaux de connaissances et un échantillon de réponses d’IA pour suivre les changements dans le temps.",
      },
    ],
    measurement: [
      "Exactitude des résultats de recherche sur la marque et de tout panneau de connaissances affiché",
      "Cohérence des faits d’identité entre les profils officiels et les profils de tiers",
      "Descriptions de l’organisation données par l’IA, sur échantillon, comparées au document de référence",
      "Avancement des tâches d’harmonisation des profils",
    ],
    limits:
      "Les moteurs de recherche décident s’ils affichent un panneau de connaissances et de quoi il se compose, et certaines sources de référence, comme Wikipédia, appliquent leurs propres règles de notoriété et d’édition, que nous ne contournerons pas. Nous ne pouvons garantir un panneau de connaissances, une description précise ni une reconnaissance par un système d’IA. Nous améliorons la clarté et la cohérence des renseignements sur lesquels ces systèmes s’appuient.",
    faqs: [
      {
        q: "Pouvez-vous nous obtenir un panneau de connaissances Google ?",
        a: "Personne ne peut garantir un panneau de connaissances : Google les génère automatiquement lorsque ses systèmes ont assez de confiance à propos d’une entité. Ce que nous pouvons faire, c’est rendre votre identité cohérente et vérifiable dans les sources sur lesquelles Google et d’autres s’appuient. Si un panneau existe déjà, nous pouvons vous aider à le revendiquer par le processus de vérification de Google et à proposer des corrections.",
      },
      {
        q: "Allez-vous créer une page Wikipédia pour nous ?",
        a: "Non. Wikipédia applique des règles strictes de notoriété et de conflit d’intérêts, et l’édition rémunérée sans divulgation enfreint ses conditions. Les organisations réellement notoires y sont généralement couvertes grâce à des sources indépendantes. Nous nous concentrons sur les sources que vous contrôlez légitimement ou que vous pouvez mettre à jour, comme les registres, les associations et votre propre site Web.",
      },
      {
        q: "En quoi est-ce différent du balisage schema ?",
        a: "Le balisage schema est l’un des outils de l’optimisation des entités. Le travail sur les entités est plus large : il comprend des faits d’identité cohérents, des profils officiels, des pages À propos et des pages d’auteur, des références de tiers et la distinction d’avec les organisations semblables. Le balisage aide à relier ces éléments, mais sans information cohérente ailleurs, son effet est limité.",
      },
      {
        q: "Pourquoi est-ce important pour les assistants d’IA ?",
        a: "Lorsqu’un assistant décrit votre organisation, il s’appuie sur les renseignements qu’il a appris ou récupérés. Si ces renseignements sont contradictoires ou rattachés à la mauvaise entité, la description peut être erronée. Une information d’identité claire et cohérente réduit ce risque, même si personne ne peut contrôler exactement ce que dit un assistant.",
      },
    ],
    related: ["schema", "citation-management", "digital-authority", "aio"],
  },

  // ---------------------------------------------------------------------------
  {
    slug: "digital-authority",
    name: "Développement de l’autorité numérique",
    short: "Autorité",
    group: "authority",
    flagship: false,
    media: "AUTH-01",
    eyebrow: "Autorité numérique – Une crédibilité méritée",
    headline: "Méritez des références qui comptent",
    intent:
      "Commercial : entreprises qui cherchent à obtenir des liens, des relations de presse numériques et des signaux d’expertise de façon légitime. Exclut explicitement les schémas de liens payants. Chevauche la gestion de la réputation (avis et perception) et l’optimisation de contenu (qualité sur le site) ; cette page porte sur les références externes méritées, la publication d’expertise et les relations de presse numériques.",
    keywords: [
      "relations de presse numériques Canada",
      "acquisition de liens éthique",
      "obtenir des liens entrants légitimement",
      "autorité de marque en ligne",
      "leadership éclairé contenu",
    ],
    metaTitle: "Autorité numérique et relations de presse éthiques",
    metaDescription:
      "Méritez des références légitimes de publications, d’associations et de partenaires grâce à du contenu utile et à votre expertise. Aucun lien payant.",
    summary:
      "En ligne, l’autorité se mérite comme hors ligne : en étant utile, crédible et visible auprès des gens qui comptent dans votre domaine. Nous vous aidons à publier des contenus dignes d’être cités, à tisser des liens avec les publications et organisations pertinentes, et à mettre en valeur l’expertise qui se trouve derrière votre entreprise.",
    problems: [
      {
        title: "Une expertise qui reste privée",
        body:
          "Votre équipe connaît le secteur en profondeur, mais ce savoir reste dans les réunions et les propositions plutôt que dans des contenus que d’autres peuvent citer.",
      },
      {
        title: "Offres de liens risquées",
        body:
          "Les forfaits de liens bon marché et les réseaux de blogues privés promettent des résultats rapides et exposent les domaines à des sanctions manuelles et à une dévaluation algorithmique.",
      },
      {
        title: "Invisible dans votre propre secteur",
        body:
          "Les associations, les publications spécialisées et les médias locaux parlent de vos concurrents, mais pas de vous, parce que personne n’a expliqué pourquoi votre point de vue importe.",
      },
    ],
    deliverables: [
      {
        title: "Audit d’autorité",
        body:
          "Une évaluation de votre profil de liens entrants actuel, de vos mentions, de votre présence en tant qu’auteur et des liens à risque qui pourraient demander de l’attention.",
      },
      {
        title: "Plan de contenus à haute valeur de citation",
        body:
          "Des idées de ressources réellement utiles, comme des guides originaux, des outils, des données que vous pouvez légitimement publier ou des modèles pratiques, classées selon leur pertinence et l’effort requis.",
      },
      {
        title: "Relations de presse numériques",
        body:
          "Des propositions personnalisées à des journalistes, des rédacteurs et des créateurs pertinents, fondées sur de vrais sujets et sur votre expertise plutôt que sur des envois en masse.",
      },
      {
        title: "Cartographie des relations",
        body:
          "Une liste des associations, fournisseurs, partenaires et organismes éducatifs et communautaires auprès desquels une référence légitime est appropriée.",
      },
      {
        title: "Profils d’experts",
        body:
          "Pages d’auteur, biographies et occasions de conférences ou de contributions qui rendent visibles et vérifiables les personnes derrière votre entreprise.",
      },
      {
        title: "Suivi des mentions",
        body:
          "Surveillance des nouveaux liens et des mentions de la marque sans lien, avec relance au besoin.",
      },
    ],
    process: [
      {
        title: "Évaluer",
        body:
          "Nous examinons vos références actuelles et déterminons où une reconnaissance crédible est réaliste.",
      },
      {
        title: "Créer",
        body:
          "Nous produisons, ou nous aidons vos experts à produire, des ressources et des histoires dignes d’être citées.",
      },
      {
        title: "Aller à la rencontre",
        body:
          "Nous communiquons individuellement avec les personnes et organisations pertinentes, en expliquant clairement en quoi le contenu aide leur auditoire.",
      },
      {
        title: "Suivre",
        body:
          "Nous consignons la couverture, les liens et les mentions obtenus, et nous affinons l’approche selon ce qui trouve écho.",
      },
    ],
    measurement: [
      "Nouveaux domaines référents et mentions, évalués selon leur pertinence et leur qualité",
      "Couverture et présentations obtenues grâce aux démarches de sollicitation",
      "Trafic de référence issu des références méritées, lorsqu’il est mesurable",
      "Complétude des profils d’auteurs et d’experts",
    ],
    limits:
      "Les rédacteurs, les journalistes et les organisations décident de façon indépendante de vous citer ou non ; nous ne pouvons donc garantir un nombre de liens, de mentions ou d’articles. Nous n’achetons pas de liens, nous n’échangeons pas de liens à grande échelle et nous n’utilisons pas de réseaux privés. L’autorité se développe graduellement, et son effet sur la visibilité dans la recherche ne peut être isolé ni promis.",
    faqs: [
      {
        q: "Vendez-vous des forfaits de liens ?",
        a: "Non. Acheter ou vendre des liens qui transmettent de la valeur de classement enfreint les politiques de Google contre le pourriel et peut mener à des sanctions manuelles ou à l’ignorance des liens. Nous vous aidons à mériter des références grâce à des contenus utiles, à une expertise réelle et à des relations. Les placements commandités sont parfois légitimes pour la visibilité, mais ils doivent être identifiés comme tels et utiliser les attributs de lien appropriés.",
      },
      {
        q: "Combien de liens obtiendrons-nous chaque mois ?",
        a: "Nous ne fixons pas de quotas de liens, car ils encouragent des tactiques de piètre qualité. Les résultats dépendent de votre histoire, de votre expertise et de la réponse des publications pertinentes. Nous convenons des activités de sollicitation et de la qualité des cibles, et nous vous présentons chaque référence obtenue avec une évaluation honnête de sa pertinence.",
      },
      {
        q: "Nous ne pouvons pas publier de données de clients. Que pouvons-nous offrir ?",
        a: "Beaucoup de choses. Des guides pratiques, des explications claires de règlements ou de processus, des listes de vérification, des calculateurs, des commentaires d’experts sur l’évolution du secteur et des opinions bien documentées méritent tous des références. Des observations agrégées peuvent parfois être partagées lorsqu’elles sont dûment anonymisées et approuvées, mais nous ne publions jamais rien qui contrevienne à des obligations de confidentialité ou de protection de la vie privée.",
      },
      {
        q: "Est-ce que cela aide la visibilité dans l’IA ?",
        a: "Possiblement, de façon indirecte. Les systèmes génératifs s’appuient souvent sur des publications, des associations et des sites de référence ; être couvert de façon crédible par ceux-ci peut donc augmenter la probabilité que des renseignements à votre sujet soient accessibles. Les fournisseurs ne divulguent pas comment ils pondèrent leurs sources : nous y voyons donc une attente raisonnable plutôt qu’une promesse.",
      },
    ],
    related: ["reputation-management", "entity-optimization", "content-optimization", "geo"],
  },
];
