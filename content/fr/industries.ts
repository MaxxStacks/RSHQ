import type { Industry } from '../types';

// Solutions par secteur (version française). Mêmes clés, mêmes slugs et même ordre que la version anglaise.

export const industriesFr: Industry[] = [
  {
    slug: "rv-dealerships",
    name: "Concessionnaires de VR",
    media: "IND-01",
    metaTitle: "Visibilité en recherche et IA pour concessionnaires de VR",
    metaDescription:
      "Visibilité de l’inventaire, des modèles, du financement et du service des concessionnaires de VR dans les moteurs, les cartes et les assistants IA, pour une clientèle saisonnière et bilingue au Canada.",
    headline: "Joignez les acheteurs de VR avant la visite",
    summary:
      "Les acheteurs de VR font leurs recherches pendant des mois : ils comparent les plans d’aménagement, les capacités de remorquage et le financement avant même de contacter un concessionnaire. Nous aidons les concessionnaires à rendre leur inventaire, leur expertise des modèles et leurs services visibles là où se fait cette recherche, en français et en anglais, bien avant chaque saison de vente.",
    challenges: [
      {
        title: "Des pages d’inventaire difficiles à traiter pour les moteurs de recherche",
        body:
          "Les unités se vendent et disparaissent, les fiches sont générées par des flux de tiers et de nombreuses pages d’inventaire sont presque identiques. Les moteurs de recherche peuvent indexer des unités périmées ou ignorer complètement le stock actuel.",
      },
      {
        title: "La recherche sur les modèles se fait ailleurs",
        body:
          "Les acheteurs comparent les plans d’aménagement, les poids et les exigences de remorquage sur les sites de fabricants, les forums et les places de marché. Les concessionnaires publient rarement les conseils par modèle qui ramèneraient cette recherche vers eux.",
      },
      {
        title: "Des pointes de demande saisonnières",
        body:
          "Les recherches de roulottes, de caravanes à sellette et de motorisés grimpent nettement avant le printemps et l’été, tandis que celles liées au service et à l’entreposage culminent en début et en fin de saison. La préparation doit commencer des mois plus tôt.",
      },
      {
        title: "Des acheteurs bilingues et transfrontaliers",
        body:
          "Les acheteurs québécois cherchent en français, alors que de nombreux concessionnaires publient surtout des flux d’inventaire en anglais. Les acheteurs transfrontaliers comparent aussi les prix canadiens et américains ainsi que les règles d’importation.",
      },
    ],
    approach: [
      {
        title: "Stratégie d’indexation de l’inventaire",
        body:
          "Nous travaillons avec votre site et vos fournisseurs de flux afin que les unités actuelles soient explorables, que les unités vendues soient bien gérées et que les pages de modèles et de catégories gardent une pertinence durable.",
      },
      {
        title: "Guides de modèles et d’achat",
        body:
          "Nous planifions des guides qui répondent aux vraies questions d’avant-achat (capacité de remorquage, comparaison de plans d’aménagement, hivernisation), rédigés avec votre équipe des ventes et du service.",
      },
      {
        title: "Visibilité locale et du service",
        body:
          "Nous optimisons les fiches d’établissement Google (Google Business Profile) des services des ventes, du service et des pièces lorsque les consignes de Google permettent des départements distincts, et nous renforçons la visibilité dans votre zone de desserte.",
      },
      {
        title: "Couverture en français",
        body:
          "Nous étudions comment les acheteurs québécois cherchent des VR (par exemple roulotte, caravane portée et motorisé) et nous planifions des pages en français qui en tiennent compte.",
      },
    ],
    queries: [
      { question: "concessionnaire de VR près de moi", service: "local-seo", guide: "Présentez ensemble la salle de montre la plus proche, les heures d’ouverture actuelles et les unités disponibles. Reliez la fiche sur la carte directement à l’inventaire de ce site." },
      { question: "meilleure roulotte pour une camionnette demi-tonne", service: "content-optimization", guide: "Comparez les poids en charge et les poids sur l’attelage des roulottes avec la charge utile et les limites de remorquage du camion visé. Expliquez pourquoi l’étiquette « demi-tonne » ne suffit pas à établir la compatibilité." },
      { question: "caravane à sellette ou roulotte pour vivre à temps plein", service: "aeo", guide: "Comparez côte à côte la hauteur sous plafond, le rangement, l’isolation hivernale et les exigences du véhicule tracteur. Incluez les plans d’aménagement des deux options." },
      { question: "financement de VR au Canada avec longue période d’amortissement", service: "content-optimization", guide: "Montrez comment, pour un même prix d’achat et un même taux, les versements mensuels et l’intérêt total varient selon la durée. Indiquez les conditions d’admissibilité à côté des exemples." },
      { question: "concessionnaire de roulottes près de moi", service: "international-seo", guide: "Offrez aux acheteurs francophones une page locale avec l’itinéraire, les heures de service en français et des liens vers l’inventaire libellé avec les termes qu’emploient les acheteurs québécois." },
      { question: "coût de l’hivernisation d’un VR", service: "aeo", guide: "Indiquez les frais de base d’hivernisation, ce qu’ils couvrent et les extras qui modifient la soumission. Précisez la période de réservation saisonnière." },
    ],
    services: ["local-seo", "technical-seo", "content-optimization", "international-seo", "citation-management"],
    faqs: [
      {
        q: "Notre inventaire provient d’un flux de tiers. Pouvez-vous quand même nous aider?",
        a: "Oui. La plupart des sites de concessionnaires utilisent des flux d’inventaire, et les problèmes tiennent généralement à la façon dont ces pages sont générées, reliées et retirées. Nous examinons l’exploration et l’indexation de l’inventaire, puis nous travaillons avec votre fournisseur de site sur les gabarits, la gestion des unités vendues et les pages de catégories. Certains changements dépendent de ce que permet la plateforme de votre fournisseur, ce que nous cernons dès le départ.",
      },
      {
        q: "Quand les concessionnaires de VR doivent-ils commencer le travail saisonnier de référencement?",
        a: "Idéalement à l’automne et au début de l’hiver, avant la saison d’achat du printemps. Les changements de contenu et de technique prennent du temps à être explorés et évalués; un travail amorcé en avril a donc moins de chances d’influencer la visibilité de cette saison. Le contenu sur le service et l’entreposage devrait être prêt avant les périodes de dés-hivernisation au printemps et d’entreposage à l’automne.",
      },
      {
        q: "Pouvez-vous annoncer des taux de financement dans notre contenu?",
        a: "Nous pouvons rédiger du contenu utile sur le fonctionnement du financement de VR, mais les taux, les durées et les exemples de versements doivent provenir de vous et respecter les règles de divulgation du coût du crédit qui s’appliquent dans votre province. Nous ne publions aucun chiffre de financement sans votre vérification, et vous devriez confirmer les exigences de divulgation auprès de vos conseillers en conformité.",
      },
    ],
  },
  {
    slug: "automotive",
    name: "Concessionnaires automobiles",
    media: "IND-02",
    metaTitle: "Visibilité en recherche et IA pour concessionnaires auto",
    metaDescription:
      "Visibilité locale, de l’inventaire, du service et des comparatifs pour les concessionnaires automobiles franchisés et indépendants, sur les marchés francophone et anglophone du Canada.",
    headline: "Gagnez la recherche avant l’essai routier",
    summary:
      "Les acheteurs de véhicules comparent modèles, versions, prix et concessionnaires en ligne bien avant de réserver un essai routier, et les clients du service cherchent l’atelier qualifié le plus proche. Nous aidons les concessionnaires à se démarquer sur un marché où les fabricants, les places de marché et les commerces voisins se disputent les mêmes recherches.",
    challenges: [
      {
        title: "La concurrence des places de marché et des fabricants",
        body:
          "Les sites des fabricants et les grandes places de marché occupent une bonne partie des résultats pour les requêtes sur les modèles et l’inventaire, laissant aux concessionnaires individuels ce qui reste.",
      },
      {
        title: "Des sites sur gabarit au contenu dupliqué",
        body:
          "Les plateformes de concessionnaires partagent souvent des pages de modèles et des descriptions quasi identiques entre de nombreux commerces, ce qui donne peu de raisons aux moteurs de recherche de préférer la page d’un concessionnaire en particulier.",
      },
      {
        title: "Un service après-vente sous-exposé",
        body:
          "Les recherches de service, de pièces et de pneus génèrent une demande locale constante, mais les sites de concessionnaires se concentrent souvent sur les ventes et laissent des pages de service minces.",
      },
    ],
    approach: [
      {
        title: "Contenu propre à votre concession",
        body:
          "Nous créons du contenu que seule votre concession peut publier : livraison locale, expertise de votre équipe, services offerts, processus de reprise et liens avec la communauté.",
      },
      {
        title: "SEO local par département",
        body:
          "Nous structurons les fiches d’établissement Google (Google Business Profile) et les pages de sites pour les ventes, le service et les pièces, dans le respect des consignes de Google sur les départements.",
      },
      {
        title: "Travail technique adapté à la plateforme",
        body:
          "Nous travaillons dans les limites de votre fournisseur de site de concessionnaire, en priorisant les correctifs que la plateforme peut mettre en œuvre.",
      },
      {
        title: "Contenu de comparaison et de questions",
        body:
          "Nous répondons aux questions que les acheteurs posent aux assistants et aux moteurs de recherche, comme les différences entre versions et les coûts de possession, à partir de renseignements vérifiés du fabricant.",
      },
    ],
    queries: [
      { question: "concessionnaire de VUS d’occasion près de moi", service: "local-seo", guide: "Reliez chaque fiche de concessionnaire à une vue filtrée des VUS d’occasion en stock, avec l’adresse exacte du terrain et les heures de visite." },
      { question: "quelle version vaut le coup pour les trajets d’hiver", service: "content-optimization", guide: "Comparez sièges chauffants, dégivrage, ensembles de pneus et transmission selon l’année du modèle. Montrez l’écart de prix entre deux versions voisines." },
      { question: "prix d’un changement d’huile et de l’entreposage des pneus chez le concessionnaire", service: "aeo", guide: "Détaillez le type d’huile, la main-d’œuvre, la période d’entreposage et les éventuels frais de changement de pneus, afin que les conducteurs puissent comparer le coût saisonnier complet." },
      { question: "garantie véhicule certifié d’occasion ou d’occasion au Canada", service: "content-optimization", guide: "Placez sur une même ligne du temps la garantie d’usine restante et la couverture certifiée. Citez les exclusions, les limites de kilométrage et la franchise du fabricant." },
      { question: "concessionnaire auto avec service en français", service: "international-seo", guide: "Créez une page de contact en français indiquant qui peut aider pour les ventes et le service, quand ces personnes sont disponibles et comment réserver en français." },
    ],
    services: ["local-seo", "content-optimization", "competitive-intelligence", "reputation-management", "schema"],
    faqs: [
      {
        q: "Notre fabricant contrôle une partie de notre site. Que pouvons-nous modifier?",
        a: "Les ententes de franchise et les plateformes de concessionnaires limitent souvent les gabarits, mais la plupart permettent du contenu local, des pages de départements, des articles de blogue et certaines modifications de métadonnées. Nous examinons ce que permettent votre entente et votre plateforme, puis nous nous concentrons sur ce qui relève de vous. Les règles de publicité coopérative et de marque doivent être respectées, et nous signalerons tout ce qui exige l’approbation du fabricant.",
      },
      {
        q: "Pouvons-nous publier des prix et des exemples de versements?",
        a: "Oui, mais les allégations de prix et de financement dans la publicité automobile canadienne sont soumises à des règles sur le prix tout compris et la divulgation du coût du crédit, qui varient selon la province. Le Québec et l’Ontario, par exemple, ont des exigences particulières. Nous rédigeons le contenu à partir de chiffres vérifiés que vous nous fournissez et nous recommandons une révision par votre responsable de la conformité.",
      },
      {
        q: "Comment les avis influencent-ils la visibilité d’une concession?",
        a: "Les avis sont un facteur visible pour les acheteurs et l’un des nombreux signaux de la recherche locale. Les concessionnaires reçoivent des avis sur les ventes, le service et le financement, souvent sur plusieurs plateformes. Nous vous aidons à solliciter les commentaires de tous vos clients de façon équitable et à y répondre de manière constante, sans incitatifs ni demandes sélectives, ce que les plateformes et la loi canadienne découragent.",
      },
    ],
  },
  {
    slug: "home-services",
    name: "Services résidentiels",
    media: "IND-03",
    metaTitle: "SEO local : CVC, plomberie, toiture et électricité",
    metaDescription:
      "Visibilité par zone de desserte, fiches d’établissement Google, avis et pages d’urgence pour les entrepreneurs en CVC, plomberie, toiture et électricité au Canada.",
    headline: "Soyez l’appel quand quelque chose brise",
    summary:
      "Les clients des services résidentiels cherchent quand ils ont un problème, souvent en urgence, et choisissent parmi les premières options crédibles sur une carte. Nous aidons les entrepreneurs en CVC, plomberie, toiture et électricité à apparaître dans toute leur zone de desserte, à présenter des fiches dignes de confiance et à répondre aux questions que les propriétaires se posent avant d’appeler.",
    challenges: [
      {
        title: "Une zone de desserte plus grande que la visibilité",
        body:
          "Les entrepreneurs couvrent de nombreuses municipalités, mais les résultats locaux favorisent les entreprises proches de la personne qui cherche. La visibilité chute souvent fortement en dehors du voisinage immédiat du bureau.",
      },
      {
        title: "Des recherches urgentes sur mobile",
        body:
          "Les recherches d’urgence, comme un tuyau éclaté ou une panne de fournaise, se font sur téléphone à des heures peu commodes. Les fiches sans heures exactes, sans appel en un clic et sans détails clairs sur les services perdent ces appels.",
      },
      {
        title: "Pourriel et fausses fiches",
        body:
          "Les services résidentiels sont l’une des catégories les plus touchées par les fausses fiches et les réseaux de génération de pistes, qui évincent les entrepreneurs légitimes des résultats sur la carte.",
      },
      {
        title: "Une demande saisonnière",
        body:
          "La climatisation, le chauffage, la toiture et les services liés à la neige ont chacun leur pointe à un moment différent, et le contenu doit être prêt avant que la demande n’augmente.",
      },
    ],
    approach: [
      {
        title: "Configuration de la zone de desserte",
        body:
          "Nous configurons correctement les fiches d’établissement Google (Google Business Profile) des entreprises qui servent leurs clients à domicile et nous bâtissons de véritables pages par secteur, avec des détails de projets locaux.",
      },
      {
        title: "Contenu axé sur les problèmes",
        body:
          "Nous publions des pages claires sur les problèmes que cherchent les propriétaires, avec des conseils honnêtes sur ce qu’il faut vérifier, ce qui exige un professionnel titulaire d’une licence et ce à quoi s’attendre.",
      },
      {
        title: "Licences et gages de confiance",
        body:
          "Nous rendons visibles et cohérents vos licences, certifications, assurances et garanties, en n’utilisant que des qualifications que vous pouvez prouver.",
      },
      {
        title: "Signalement des fiches frauduleuses",
        body:
          "Nous repérons dans votre secteur les fiches qui semblent enfreindre les consignes de Google et nous les signalons par les voies officielles de Google.",
      },
    ],
    queries: [
      { question: "plombier d’urgence près de moi ouvert maintenant", service: "local-seo", guide: "Publiez la zone réelle de répartition de nuit, les frais de déplacement et un numéro direct. Distinguez la prise d’appels par téléphone de la disponibilité sur place." },
      { question: "la fournaise ne démarre pas, quoi vérifier", service: "aeo", guide: "Commencez par les signes avant-coureurs qui exigent l’aide immédiate d’un professionnel. Faites réviser les vérifications sécuritaires par un technicien qualifié et expliquez quand s’arrêter." },
      { question: "coût d’installation d’une thermopompe au Québec avec subventions", service: "content-optimization", guide: "Séparez le prix installé des subventions possibles. Renvoyez aux règles d’admissibilité québécoises à jour et datez l’exemple d’estimation." },
      { question: "réparation d’une fuite de toit en hiver", service: "aeo", guide: "Décrivez la différence entre une protection d’urgence et une réparation permanente, y compris les limites liées à la météo et la façon dont la première visite est facturée." },
      { question: "électricien licencié près de moi", service: "international-seo", guide: "Offrez une page de zone de desserte en français avec le numéro de licence de l’entrepreneur, un lien de vérification et une option de réservation locale." },
      { question: "à quelle fréquence faut-il faire l’entretien d’une fournaise", service: "aeo", guide: "Organisez les intervalles d’entretien par type d’équipement, en citant les recommandations du fabricant et en renvoyant à la liste de vérification de service pertinente." },
    ],
    services: ["local-seo", "citation-management", "reputation-management", "aeo", "schema"],
    faqs: [
      {
        q: "Pouvons-nous créer une fiche dans chaque municipalité que nous desservons?",
        a: "Non, à moins d’avoir un véritable établissement avec du personnel dans chacune. Les consignes de Google interdisent les fiches à des adresses où vous n’exercez pas vos activités, et les infractions peuvent mener à une suspension. Les entreprises qui se déplacent chez le client doivent utiliser une fiche par établissement réel, avec une zone de desserte définie, appuyée par des pages de secteurs utiles sur leur site.",
      },
      {
        q: "Devrions-nous mentionner les subventions gouvernementales dans notre contenu?",
        a: "Les programmes de subventions pour les thermopompes, l’isolation et les améliorations écoénergétiques suscitent souvent des questions; les expliquer peut donc aider les propriétaires. Ces programmes changent souvent : le contenu doit donc renvoyer aux sources officielles, porter une date et être révisé régulièrement. Nous n’indiquons jamais d’admissibilité ni de montants sans les vérifier auprès du programme officiel en vigueur.",
      },
      {
        q: "Les Annonces de services locaux de Google remplacent-elles le SEO?",
        a: "Non. Les Annonces de services locaux sont un emplacement payant, avec leur propre processus de vérification, et elles apparaissent à côté des résultats organiques et de la carte plutôt que de les remplacer. De nombreux entrepreneurs utilisent les deux. Nous nous concentrons sur la visibilité organique et locale et nous pouvons nous coordonner avec la personne qui gère votre publicité.",
      },
    ],
  },
  {
    slug: "healthcare",
    name: "Santé et cliniques",
    media: "IND-04",
    metaTitle: "Visibilité en recherche et IA pour cliniques au Canada",
    metaDescription:
      "Visibilité exacte et conforme pour les cliniques et les pratiques de santé dans les moteurs de recherche, les cartes et les réponses IA, avec un contenu conçu pour les patients et les normes professionnelles.",
    headline: "Aidez les patients à trouver de l’information juste",
    summary:
      "Les patients cherchent des symptômes, des traitements, des praticiens et des cliniques près de chez eux, et se tournent de plus en plus vers les assistants IA pour se renseigner. L’information sur la santé est soumise à des normes plus élevées, tant par les moteurs de recherche que par les organismes de réglementation professionnels. Nous aidons les cliniques à publier une information exacte et révisée et à faciliter la découverte de leurs services et de leurs sites.",
    challenges: [
      {
        title: "Des attentes de qualité plus élevées",
        body:
          "Les moteurs de recherche traitent la santé comme un domaine où une information inexacte pourrait causer un préjudice; un contenu sans expertise visible, sans révision et sans sources peine donc à être jugé digne de confiance.",
      },
      {
        title: "Des règles de publicité professionnelles",
        body:
          "Au Canada, les professions réglementées sont soumises aux règles de publicité de leur ordre ou de leur collège, qui restreignent couramment les témoignages, les affirmations comparatives et les promesses de résultats.",
      },
      {
        title: "La complexité des praticiens et des sites",
        body:
          "Les cliniques comptant plusieurs praticiens doivent représenter chaque professionnel, chaque service et chaque site sans créer de fiches contradictoires.",
      },
    ],
    approach: [
      {
        title: "Contenu de santé révisé",
        body:
          "Nous planifions et rédigeons du contenu centré sur les patients, destiné à être révisé par vos professionnels qualifiés, avec une paternité claire, des dates de révision et des sources reconnues.",
      },
      {
        title: "Rédaction attentive à la conformité",
        body:
          "Nous évitons les promesses de résultats, les témoignages et les énoncés comparatifs, et nous signalons le contenu à réviser au regard des règles de publicité de votre ordre professionnel. Nous ne donnons pas de conseils juridiques ni réglementaires.",
      },
      {
        title: "Entités praticien et clinique",
        body:
          "Nous structurons de façon cohérente les pages de praticiens, les sites de la clinique et les services sur votre site, dans vos fiches et dans les données structurées.",
      },
      {
        title: "Suivi de l’exactitude des réponses IA",
        body:
          "Nous échantillonnons la façon dont les assistants IA décrivent votre clinique et vos services et nous corrigeons les inexactitudes à leur source lorsque c’est possible.",
      },
    ],
    queries: [
      { question: "clinique de physiothérapie près de moi qui accepte de nouveaux patients", service: "local-seo", guide: "Regroupez sur chaque page de site la disponibilité actuelle pour de nouveaux patients, l’accessibilité de la clinique et le lien de réservation pour les nouveaux patients." },
      { question: "à quoi s’attendre à un premier rendez-vous en chiropratique", service: "aeo", guide: "Décrivez les formulaires d’accueil, la consultation, la durée habituelle et les frais. Nommez le clinicien qui a révisé le guide du rendez-vous." },
      { question: "faut-il une référence pour voir un dermatologue au Québec", service: "digital-authority", guide: "Faites vérifier par la clinique les exigences de référence selon chaque parcours de rendez-vous. Citez les directives provinciales et indiquez une date de révision." },
      { question: "clinique dentaire ouverte le samedi", service: "international-seo", guide: "Publiez en français les heures d’accueil et de traitement du samedi. Indiquez comment réserver et signalez les exceptions des jours fériés." },
      { question: "différence entre un physiothérapeute et un ostéopathe", service: "content-optimization", guide: "Utilisez une comparaison révisée par des cliniciens couvrant la formation, le champ de pratique et le contenu de la première évaluation. Citez les organismes professionnels concernés." },
    ],
    services: ["local-seo", "content-optimization", "entity-optimization", "reputation-management", "geo"],
    faqs: [
      {
        q: "Pouvons-nous publier des témoignages de patients?",
        a: "De nombreux ordres et collèges professionnels canadiens restreignent ou interdisent les témoignages dans la publicité de leurs membres, et les règles diffèrent selon la profession et la province. Nous n’utilisons pas de témoignages dans le contenu destiné aux professionnels de la santé réglementés, sauf si vous confirmez qu’ils sont permis. Les règles de publicité de votre ordre professionnel doivent être examinées par vous ou par vos conseillers.",
      },
      {
        q: "Qui rédige le contenu sur la santé?",
        a: "Nous pouvons faire la recherche et rédiger le contenu, mais il doit être révisé et approuvé par un professionnel qualifié de votre clinique avant sa publication. Nous affichons le réviseur et la date de révision lorsque c’est approprié. Cela protège les patients, favorise la confiance et correspond aux normes que les moteurs de recherche attendent pour l’information sur la santé.",
      },
      {
        q: "Comment gérez-vous les avis des patients?",
        a: "Les avis de patients sur des plateformes comme Google sont courants, mais y répondre soulève des enjeux de confidentialité. Les réponses ne doivent jamais confirmer qu’une personne est un patient ni aborder ses soins. Nous fournissons des lignes directrices de réponse adaptées aux obligations de protection de la vie privée en santé, et nous pouvons rédiger des réponses générales et courtoises que vous approuvez.",
      },
    ],
  },
  {
    slug: "legal",
    name: "Services juridiques et professionnels",
    media: "IND-05",
    metaTitle: "Visibilité en recherche et IA pour cabinets d’avocats",
    metaDescription:
      "Visibilité des domaines de pratique, des profils d’avocats et du référencement local pour les cabinets juridiques et professionnels, avec un contenu qui respecte les règles de déontologie.",
    headline: "Montrez une expertise vérifiable",
    summary:
      "Les personnes qui cherchent un avocat, un notaire, un comptable ou un autre professionnel veulent comprendre leur situation et trouver quelqu’un de crédible à proximité. Nous aidons les cabinets à expliquer clairement leurs domaines de pratique, à présenter leurs professionnels avec exactitude et à apparaître dans la recherche locale et les réponses IA, tout en respectant les règles de déontologie qui encadrent leur marketing.",
    challenges: [
      {
        title: "Des domaines de pratique décrits trop largement",
        body:
          "Les sites de cabinets énumèrent souvent de nombreux domaines de pratique en une phrase chacun, ce qui ne répond ni aux questions des clients potentiels ni ne démontre de la profondeur.",
      },
      {
        title: "Des règles de marketing",
        body:
          "Les barreaux, la Chambre des notaires et d’autres organismes professionnels encadrent la publicité, notamment les mentions de spécialisation, les témoignages et les énoncés sur les résultats.",
      },
      {
        title: "L’identité de l’avocat et du cabinet",
        body:
          "Chaque professionnel a sa propre réputation et ses propres fiches, et les changements de cabinet laissent des profils périmés dans les répertoires.",
      },
    ],
    approach: [
      {
        title: "Profondeur des domaines de pratique",
        body:
          "Nous planifions des pages et des guides par domaine de pratique qui expliquent les démarches, les délais et les options en langage clair, révisés par vos professionnels.",
      },
      {
        title: "Contenu respectueux de la déontologie",
        body:
          "Nous évitons les affirmations invérifiables, les promesses fondées sur les résultats et les mentions de spécialiste non approuvées, et nous signalons le texte à réviser au regard des règles applicables. Il ne s’agit pas d’un avis juridique sur ces règles.",
      },
      {
        title: "Profils professionnels et entités",
        body:
          "Nous harmonisons les biographies d’avocats et de professionnels, les fiches dans les répertoires et les données structurées, afin que chaque personne soit clairement rattachée au cabinet.",
      },
      {
        title: "Présence locale et bilingue",
        body:
          "Nous renforçons la visibilité locale de chaque bureau et planifions du contenu en français et en anglais qui reflète la façon dont les clients de chaque langue cherchent.",
      },
    ],
    queries: [
      { question: "avocat en droit de la famille près de moi, consultation gratuite", service: "local-seo", guide: "Indiquez quel bureau offre un appel d’introduction, sa durée et ce qui n’est pas couvert par la consultation gratuite. Renvoyez aux rendez-vous disponibles." },
      { question: "combien de temps prend un divorce sans contestation au Québec", service: "aeo", guide: "Séparez la préparation, le dépôt et le traitement par le tribunal dans un échéancier révisé par un avocat. Citez les ressources des tribunaux du Québec et expliquez les retards courants." },
      { question: "notaire pour achat de maison", service: "international-seo", guide: "Créez une liste de vérification en français pour les acheteurs, indiquant quand communiquer avec le notaire, quels documents préparer et comment demander une soumission." },
      { question: "combien facture un avocat en droit du travail en Ontario", service: "content-optimization", guide: "Expliquez les honoraires à l’heure, à forfait et conditionnels avec des exemples de travail inclus, de taxes et de dépenses supplémentaires possibles." },
      { question: "différence entre un notaire et un avocat au Québec", service: "digital-authority", guide: "Appuyez-vous sur des sources professionnelles québécoises pour expliquer quelles tâches se recoupent et quand une transaction exige un professionnel en particulier." },
    ],
    services: ["content-optimization", "entity-optimization", "local-seo", "reputation-management", "digital-authority"],
    faqs: [
      {
        q: "Notre site peut-il dire que nous nous spécialisons dans un domaine de pratique?",
        a: "Cela dépend de votre organisme de réglementation. Certains barreaux réservent les mots spécialiste ou expert aux professionnels détenant une certification reconnue. Nous employons un langage neutre et exact, comme « domaine de pratique privilégié », à moins que vous ne confirmiez qu’une désignation est permise. Vous demeurez responsable du respect des règles de votre ordre professionnel, et nous recommandons une révision interne de tout texte de marketing.",
      },
      {
        q: "Pouvons-nous publier des résultats de dossiers?",
        a: "La publicité fondée sur les résultats est restreinte ou assortie de conditions par de nombreux organismes de réglementation professionnels, et elle peut créer des attentes injustifiées. Nous l’évitons en général. Si votre organisme de réglementation la permet, toute mention doit être exacte, nuancée de façon appropriée et approuvée par vous, et respecter la confidentialité des clients.",
      },
      {
        q: "Le contenu juridique risque-t-il d’être perçu comme un avis juridique?",
        a: "Le contenu peut expliquer des démarches et des considérations générales sans conseiller sur une situation précise. Nous y incluons des mentions claires indiquant qu’il s’agit d’information générale, nous le maintenons à jour et nous invitons les lecteurs à prendre rendez-vous pour obtenir un avis. Vos professionnels révisent et approuvent tout ce que nous rédigeons.",
      },
    ],
  },
  {
    slug: "manufacturing",
    name: "Secteur manufacturier et industriel",
    media: "IND-06",
    metaTitle: "Visibilité en recherche et IA pour manufacturiers",
    metaDescription:
      "Visibilité des capacités, des spécifications et des fournisseurs pour les manufacturiers et les fournisseurs industriels, afin que ingénieurs et acheteurs vous trouvent et vous qualifient dans la recherche et l’IA.",
    headline: "Soyez trouvé par les ingénieurs et les acheteurs",
    summary:
      "Les acheteurs industriels et les ingénieurs cherchent des capacités, des tolérances, des matériaux, des certifications et des fournisseurs, en comparant souvent des options d’un pays à l’autre. Nous aidons les manufacturiers à transformer leur savoir technique en contenu que les moteurs de recherche et les outils d’IA peuvent comprendre et que les équipes d’approvisionnement peuvent utiliser pour qualifier un fournisseur.",
    challenges: [
      {
        title: "Des capacités cachées dans des PDF",
        body:
          "Les spécifications, les énoncés de capacités et les certifications se trouvent dans des PDF et des brochures plutôt que dans des pages indexables; les moteurs de recherche et les systèmes d’IA ont donc peu de matière à exploiter.",
      },
      {
        title: "Des cycles d’achat longs, avec plusieurs intervenants",
        body:
          "Les ingénieurs, l’approvisionnement et la direction cherchent chacun des informations différentes à des étapes différentes, et peu de sites répondent à tous.",
      },
      {
        title: "Une terminologie de niche",
        body:
          "Les acheteurs emploient des termes techniques, des normes et des noms de matériaux précis, en français comme en anglais, que les outils de mots-clés généralistes sous-estiment.",
      },
    ],
    approach: [
      {
        title: "Pages de capacités",
        body:
          "Nous planifions des pages pour chaque procédé, matériau, capacité et industrie desservie, rédigées avec vos ingénieurs et appuyées par des spécifications vérifiables.",
      },
      {
        title: "Contenu répondant aux questions techniques",
        body:
          "Nous répondons aux questions que posent les ingénieurs et les acheteurs, comme le choix des matériaux, les tolérances et les facteurs de délai de livraison, sans divulguer de renseignements confidentiels.",
      },
      {
        title: "Certifications et clarté des entités",
        body:
          "Nous présentons vos certifications, normes et systèmes de qualité avec exactitude et de façon cohérente sur votre site, dans les répertoires et dans les données structurées.",
      },
      {
        title: "Répertoires de fournisseurs",
        body:
          "Nous repérons les répertoires industriels et les associations que vos acheteurs consultent réellement et nous veillons à ce que vos fiches soient complètes et exactes.",
      },
    ],
    queries: [
      { question: "atelier d’usinage CNC pour prototypes en aluminium au Canada", service: "seo", guide: "Créez une page de capacités d’usinage avec les alliages d’aluminium, les tolérances atteignables, les quantités de prototypes et un lien de demande de prix pour les dessins." },
      { question: "fabricant de pièces métalliques certifié ISO 9001 au Québec", service: "digital-authority", guide: "Publiez le certificat en vigueur avec sa portée, l’installation couverte, l’organisme émetteur et la date d’expiration, afin que les équipes d’approvisionnement puissent le vérifier." },
      { question: "peinture en poudre ou anodisation pour pièces extérieures", service: "content-optimization", guide: "Comparez les substrats compatibles, la résistance à la corrosion, l’épaisseur du fini et les résultats d’essais en extérieur pour une même application." },
      { question: "fabrication de pièces en acier inoxydable sur mesure", service: "international-seo", guide: "Publiez une page de capacités en français énumérant les nuances d’inox, les méthodes de fabrication et les formats de dessins acceptés. Offrez un formulaire de soumission en français." },
      { question: "sous-traitant manufacturier pour production en petit volume", service: "seo", guide: "Indiquez les séries minimales, les frais de mise en route, les délais et la façon dont un prototype passe à une commande récurrente. Incluez un projet représentatif en petit lot." },
    ],
    services: ["seo", "content-optimization", "entity-optimization", "international-seo", "aeo"],
    faqs: [
      {
        q: "Nos acheteurs ne cherchent pas sur Google. Pourquoi investir dans la recherche?",
        a: "De nombreux acheteurs industriels commencent par une recherche générale ou un assistant IA pour dresser une liste restreinte de fournisseurs, puis passent aux répertoires, aux recommandations et aux plateformes d’approvisionnement. Être clairement décrit en ligne soutient chacune de ces étapes. Nous confirmons durant la découverte où vos acheteurs cherchent réellement et nous concentrons l’effort à ces endroits.",
      },
      {
        q: "Comment rédigez-vous du contenu technique sans révéler d’information exclusive?",
        a: "Nous travaillons avec vos ingénieurs pour expliquer les capacités, les procédés généraux et les critères de sélection au niveau dont un acheteur a besoin pour vous qualifier, sans méthodes exclusives, détails de clients ni prix. Chaque page est révisée par votre équipe avant sa publication, et tout élément sensible est retiré.",
      },
      {
        q: "Pouvez-vous nous aider à joindre des acheteurs hors du Canada?",
        a: "Oui. Les manufacturiers tournés vers l’exportation ont souvent besoin de contenu pour les marchés des États-Unis, de l’Europe ou d’ailleurs, avec les unités, les normes et la terminologie appropriées. Nous planifions la langue et la structure par marché et nous étudions comment les acheteurs de chaque marché cherchent. Les questions de conformité réglementaire et commerciale demeurent du ressort de vos conseillers.",
      },
    ],
  },
];
