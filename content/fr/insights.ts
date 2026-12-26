import type { Insight } from '../types';

// Articles du Centre d’intelligence. Contenus originaux d’information générale.
// Aucune statistique, étude ou exemple de client inventé. Ne constitue pas un avis juridique.

export const insightsFr: Insight[] = [
  // ---------------------------------------------------------------------------
  {
    slug: "seo-geo-aeo-aio-explained",
    title: "SEO, GEO, AEO et AIO : ce que couvre réellement chaque discipline",
    kind: "Explainer",
    metaDescription:
      "Un guide en langage clair sur le SEO, le GEO, l’AEO et l’AIO : ce que signifie chaque terme, où ils se recoupent et comment choisir par où commencer.",
    readingMinutes: 6,
    published: "2026-11-02",
    summary:
      "De nouveaux acronymes apparaissent chaque fois que la recherche évolue. Cet article distingue les quatre disciplines dont on parle le plus aujourd’hui, montre où elles se recoupent et explique comment décider de celle qui mérite votre attention en premier.",
    sections: [
      {
        heading: "Pourquoi le vocabulaire s’est multiplié",
        paragraphs: [
          "Pendant presque deux décennies, être trouvé en ligne voulait dire une seule chose : apparaître dans une liste de résultats de recherche. Le référencement naturel désignait le travail visant à mériter une place dans cette liste. Avec le temps, les pages de résultats se sont garnies de cartes, d’extraits optimisés, de fiches de produits et de zones de questions, puis les systèmes d’IA générative ont commencé à rédiger directement les réponses. Chaque changement a apporté un nouveau sigle, et avec lui la confusion : fallait-il plusieurs programmes distincts ou un seul?",
          "La réponse honnête, c’est que ces disciplines reposent sur le même socle et diffèrent surtout par leur accent. Toutes dépendent d’une information exacte, accessible et utile sur votre entreprise. Elles se distinguent par l’endroit où cette information est affichée, par la manière dont elle est sélectionnée et par ce que l’on peut raisonnablement mesurer. Comprendre ces différences vous évite de payer deux fois pour le même travail, ou de négliger un canal que vos clients utilisent réellement.",
        ],
      },
      {
        heading: "SEO : mériter une place dans les résultats de recherche",
        paragraphs: [
          "Le référencement naturel (SEO) consiste à rendre un site facile à explorer et à indexer pour les moteurs de recherche, clairement pertinent par rapport aux recherches de vos clients et assez crédible pour être affiché. Il comporte trois grands volets. Le travail technique garantit que les pages peuvent être repérées, interprétées et indexées. Le travail sur le contenu garantit que chaque page importante correspond à une véritable intention de recherche et y répond bien. Le travail d’autorité bâtit les références externes et la réputation qui témoignent de la fiabilité de votre entreprise.",
          "Le SEO demeure la couche de base, parce que de nombreux autres systèmes, dont plusieurs assistants d’IA, s’appuient sur du contenu web que les moteurs de recherche ont déjà exploré. Une page qui ne peut pas être indexée, ou qui dit peu de choses de substance, a peu de chances de bien se comporter dans quelque canal que ce soit. Le SEO est aussi la plus mesurable des quatre disciplines, grâce à des outils comme Google Search Console et Bing Webmaster Tools, qui rapportent directement les impressions, les clics et l’état de l’indexation.",
        ],
      },
      {
        heading: "AEO : être la réponse la plus claire",
        paragraphs: [
          "L’optimisation pour les moteurs de réponse (AEO) se concentre sur les questions. Bien des recherches sont formulées comme des questions, et les moteurs répondent par des extraits optimisés, des zones « Autres questions posées » et d’autres formats de réponse directe. Les assistants vocaux lisent les réponses à voix haute. Les outils d’IA les résument. L’AEO consiste à repérer les questions que posent vos clients potentiels et à publier des réponses directes, exactes et faciles à extraire.",
          "Dans les faits, l’AEO change la structure du contenu plus que son sujet. Une bonne réponse commence par la conclusion, ajoute les conditions et le contexte, puis renvoie vers des informations plus détaillées. La recherche de questions s’appuie sur les données de recherche, mais aussi sur les questions que vos équipes des ventes et du soutien entendent chaque semaine. L’AEO recoupe largement l’optimisation de contenu; la différence, c’est que l’AEO part de la question et décide à quel endroit de votre site elle doit trouver sa réponse.",
        ],
      },
      {
        heading: "GEO : devenir une source crédible pour les réponses générées",
        paragraphs: [
          "L’optimisation pour les moteurs génératifs (GEO) concerne les systèmes qui rédigent des réponses plutôt que d’afficher une liste de liens : AI Overviews (Aperçus IA) dans la recherche Google, ChatGPT avec recherche, Perplexity, Microsoft Copilot, Gemini et outils semblables. Plusieurs de ces systèmes récupèrent du contenu web au moment de la question et citent certaines de leurs sources. Le GEO vise à rendre votre information facile à retrouver, à vérifier et à attribuer, et à améliorer votre présence dans les sources tierces que ces systèmes ont tendance à citer.",
          "Le GEO est la moins prévisible des quatre disciplines. Les fournisseurs ne publient pas la façon dont leurs systèmes choisissent leurs sources, et une même question peut produire des réponses différentes d’une session à l’autre. Un GEO responsable repose donc sur l’échantillonnage : poser régulièrement un ensemble constant de questions, consigner ce que chaque plateforme dit et cite, et suivre les tendances plutôt que de réagir à une capture d’écran isolée.",
        ],
        bullets: [
          "Rendre les pages clés autonomes, factuelles et clairement attribuées, avec des dates et des auteurs lorsque c’est pertinent.",
          "Repérer les domaines externes qui reviennent souvent pour votre catégorie et s’assurer que l’information qui vous concerne y est exacte.",
          "Corriger les incohérences au sujet de votre entreprise sur le web, car les contradictions augmentent le risque de réponses inexactes.",
        ],
      },
      {
        heading: "AIO : coordonner l’ensemble du portrait de l’IA",
        paragraphs: [
          "L’optimisation pour l’IA (AIO) est le plus large des quatre termes, et le moins normalisé. Nous l’employons pour décrire un programme coordonné qui réunit le travail génératif, le travail sur les réponses et le travail sur les entités, sur toutes les plateformes d’IA qui comptent pour une entreprise, avec des faits communs, une gouvernance et des rapports partagés. Dans certaines publications, l’AIO désigne plutôt l’optimisation pour les AI Overviews de Google en particulier; lorsque vous rencontrez le terme, vérifiez quelle définition est visée.",
          "La valeur d’un programme d’AIO tient à la coordination. Dans les grandes organisations, le marketing, les communications, le service juridique et le service à la clientèle rencontrent souvent, chacun de leur côté, des descriptions de l’entreprise générées par l’IA. Une fiche de faits unique, un seul ensemble de questions et un processus clair de correction des erreurs évitent les efforts en double et les réponses contradictoires.",
        ],
      },
      {
        heading: "Où elles se recoupent, et par où commencer",
        paragraphs: [
          "Le chevauchement est considérable. Des pages claires, bien structurées et exactes aident autant le positionnement dans les recherches que les réponses directes et les réponses générées. Une information d’entreprise cohérente aide la recherche locale comme les descriptions produites par l’IA. Les mentions méritées auprès de sources crédibles renforcent l’autorité en recherche et peuvent accroître la probabilité qu’un système génératif rencontre de l’information sur vous. C’est pourquoi un programme de SEO bien mené contribue déjà aux disciplines plus récentes.",
          "Les différences tiennent à la mesure et à l’accent. Le SEO se mesure directement avec des données de première main. L’AEO s’observe à travers les fonctionnalités de recherche. Le GEO et l’AIO reposent sur l’échantillonnage, et chaque chiffre devrait s’accompagner de sa méthode et de ses limites. Aucune des quatre ne peut garantir un classement, une zone de réponse ou une mention par un assistant, et tout fournisseur qui en promet une décrit quelque chose que personne ne contrôle.",
          "Pour la plupart des entreprises, l’ordre sensé consiste à d’abord solidifier la base : s’assurer que le site est indexable, que les pages clés sont réellement utiles et que les coordonnées de l’entreprise sont cohérentes. Ensuite, ajouter la recherche de questions et le contenu de réponse. Puis commencer à échantillonner les plateformes d’IA pour savoir où vous en êtes avant d’investir lourdement dans le GEO. Les organisations qui comptent plusieurs marques, plusieurs emplacements ou des obligations de conformité peuvent avoir avantage à tout coordonner dès le départ dans un programme d’AIO.",
        ],
      },
    ],
    related: ["seo", "geo", "aeo", "aio"],
  },

  // ---------------------------------------------------------------------------
  {
    slug: "how-ai-assistants-choose-businesses",
    title: "Comment les assistants d’IA choisissent les entreprises qu’ils mentionnent : ce que l’on sait et ce que l’on ignore",
    kind: "Explainer",
    metaDescription:
      "Ce que l’on sait publiquement de la façon dont les assistants d’IA trouvent et mentionnent les entreprises, ce qui reste secret et les gestes raisonnables dès aujourd’hui.",
    readingMinutes: 6,
    published: "2026-11-16",
    summary:
      "Lorsqu’on demande à un assistant de recommander un fournisseur ou une clinique, quelles entreprises apparaissent, et pourquoi? Beaucoup d’éléments ne sont pas divulgués. Cet article distingue ce que les fournisseurs ont expliqué publiquement de la spéculation, puis présente les gestes raisonnables dans tous les cas.",
    sections: [
      {
        heading: "La question que toutes les entreprises se posent",
        paragraphs: [
          "Les clients posent de plus en plus aux assistants d’IA des questions qu’ils tapaient autrefois dans une barre de recherche : quel comptable s’occupe des impôts des petites entreprises près de chez moi, quelle est la meilleure roulotte de voyage pour une camionnette de taille moyenne, qui répare les thermopompes dans une ville donnée. L’assistant répond avec quelques noms, un résumé et parfois des liens. Les entreprises veulent évidemment savoir comment ces noms sont choisis.",
          "La réponse courte, c’est qu’aucun fournisseur ne publie de formule. OpenAI, Google, Microsoft, Anthropic, Perplexity et les autres décrivent leurs systèmes en termes généraux, mais ne divulguent pas comment ils pondèrent leurs sources ni comment ils décident des entreprises à nommer. Quiconque prétend connaître les critères exacts de sélection, ou garantit une inclusion, exagère ce qu’il est possible de savoir. Ce que nous pouvons faire, c’est décrire les grands mécanismes dont les fournisseurs ont parlé publiquement et en tirer des conclusions avec prudence.",
        ],
      },
      {
        heading: "Deux façons pour un assistant de vous connaître",
        paragraphs: [
          "Un grand modèle de langage apprend des régularités à partir des données sur lesquelles il a été entraîné. Si de l’information sur votre entreprise figurait dans ces données, le modèle en a peut-être retenu une partie, exacte ou non. Les données d’entraînement ont une date limite : les changements récents, comme un nouvel emplacement ou un service abandonné, peuvent donc être absents ou périmés. Vous ne pouvez pas voir ce qu’un modèle a appris à votre sujet, ni le modifier directement.",
          "De nombreux assistants récupèrent aussi de l’information au moment de la question. Lorsqu’un assistant fait une recherche sur le web, il interroge un index, le sien ou celui d’un partenaire de recherche, récupère un ensemble de pages et compose une réponse à partir de celles-ci. Les produits qui affichent des citations procèdent généralement ainsi. Cette récupération est importante parce que c’est la part la plus influencée par le contenu qui existe aujourd’hui sur le web, y compris votre propre site et les pages tierces qui vous décrivent.",
        ],
        bullets: [
          "Données d’entraînement : vastes, historiques, non modifiables directement, susceptibles de contenir des erreurs.",
          "Récupération : à jour, tirée de pages web et d’index, influencée par ce qui est publié et explorable maintenant.",
          "Contexte du produit : les paramètres de localisation, l’historique de conversation et les fonctionnalités de la plateforme peuvent aussi façonner les réponses.",
        ],
      },
      {
        heading: "Ce qui semble compter",
        paragraphs: [
          "Comme la récupération dépend de la découverte de pages pertinentes, les facteurs qui rendent l’information repérable dans la recherche semblent aussi compter ici : des pages explorables, un contenu qui répond clairement à la question et une information présentée de manière facile à citer. Lorsqu’un assistant cite ses sources, il s’agit souvent d’un mélange de sites d’entreprises, de répertoires, de plateformes d’avis, de publications et de forums communautaires. Cela laisse penser que votre présence sur des sites tiers crédibles compte, et pas seulement vos propres pages.",
          "La cohérence est une autre considération raisonnable. Si vos heures d’ouverture, votre adresse, vos services et vos prix diffèrent entre votre site, vos fiches et vos profils tiers, un système qui assemble une réponse reçoit des données contradictoires, et le risque d’une réponse inexacte augmente. La clarté de l’entité, c’est-à-dire le fait que votre organisation se distingue nettement des entreprises au nom semblable et soit constamment reliée à ses personnes, ses emplacements et ses offres, réduit le risque de confusion.",
          "Ce sont des attentes éclairées, fondées sur le fonctionnement général des systèmes de récupération et des moteurs de recherche, et non des facteurs de classement confirmés. Soyez sceptique devant toute liste de signaux de classement précis pour l’IA.",
        ],
      },
      {
        heading: "Ce qui reste inconnu",
        paragraphs: [
          "Plusieurs questions importantes n’ont pas de réponse publique. Nous ignorons comment chaque fournisseur pondère ses sources les unes par rapport aux autres, si les avis influencent le choix des entreprises nommées et de quelle façon, dans quelle mesure le contexte personnel ou la localisation modifie une réponse donnée, ni à quelle fréquence les index sous-jacents sont actualisés. Les fournisseurs changent en outre souvent de modèles et de produits : les observations d’un trimestre peuvent donc ne plus tenir le suivant.",
          "Les réponses varient aussi. Poser la même question deux fois, un autre jour, dans une autre région ou avec un autre compte peut faire apparaître d’autres entreprises. Cette variabilité tient à la manière dont ces systèmes génèrent du texte; ce n’est pas le signe d’une défaillance. Elle signifie qu’une seule capture d’écran ne prouve presque rien, dans un sens comme dans l’autre.",
        ],
      },
      {
        heading: "Mesurer sans se leurrer",
        paragraphs: [
          "Si vous voulez comprendre votre position, mesurez-la comme le ferait un chercheur. Définissez un ensemble fixe de questions réalistes dans chacune des langues de vos clients. Choisissez les plateformes qui comptent pour votre clientèle. Posez les questions à intervalles réguliers, notez la date, la plateforme, la région et les paramètres, et conservez les réponses complètes avec leurs citations. Au fil des séries, des tendances se dégagent : quelles entreprises sont mentionnées de façon constante, quelles sources reviennent et où les descriptions de votre entreprise sont inexactes.",
          "Présentez les résultats pour ce qu’ils sont : un échantillon. Un énoncé comme « mentionnée dans une certaine proportion des réponses échantillonnées, pour un ensemble de questions défini, à une date donnée » est significatif. Une cote de visibilité unique, sans méthode, ne l’est pas.",
        ],
      },
      {
        heading: "Des gestes raisonnables dès maintenant",
        paragraphs: [
          "Aucun des gestes ci-dessous ne garantit qu’un assistant mentionnera votre entreprise. Chacun améliore toutefois la qualité et la cohérence de l’information que ces systèmes peuvent trouver, et chacun est aussi une bonne pratique pour la recherche traditionnelle et pour vos clients.",
        ],
        bullets: [
          "Assurez-vous que votre site est explorable et que les faits clés, comme les services, les zones desservies, les heures et les moyens de contact, figurent en texte HTML simple.",
          "Publiez des réponses claires et précises aux questions que vos clients potentiels posent réellement, avec des dates et des auteurs nommés là où l’expertise compte.",
          "Harmonisez vos fiches d’entreprise, vos inscriptions dans les répertoires et vos profils sociaux avec un seul ensemble de faits approuvé.",
          "Obtenez une couverture légitime auprès d’associations, de publications et de partenaires pertinents pour votre domaine.",
          "Échantillonnez régulièrement les réponses de l’IA, documentez les inexactitudes et corrigez-les à leurs sources probables.",
          "Évitez les tactiques qui promettent une place dans les réponses de l’IA au moyen de texte caché, de pages produites en série ou de faux avis; elles créent des risques sans avantage fiable.",
        ],
      },
    ],
    related: ["geo", "aio", "ai-visibility-monitoring", "entity-optimization"],
  },

  // ---------------------------------------------------------------------------
  {
    slug: "structured-data-checklist-local-businesses",
    title: "Une liste de vérification pratique des données structurées pour les entreprises locales",
    kind: "Checklist",
    metaDescription:
      "Une liste de vérification des données structurées pour les entreprises locales : types schema.org à utiliser, contenu à inclure, validation et limites du balisage.",
    readingMinutes: 6,
    published: "2026-11-24",
    summary:
      "Les données structurées aident les moteurs de recherche à comprendre qui vous êtes, où vous exercez vos activités et ce que vous offrez. Cette liste couvre les types dont la plupart des entreprises locales ont besoin, les propriétés importantes, la validation et les limites de ce que le balisage peut accomplir.",
    sections: [
      {
        heading: "Ce que sont les données structurées, et ce qu’elles ne sont pas",
        paragraphs: [
          "Les données structurées sont une manière normalisée de décrire le contenu d’une page afin que les machines puissent l’interpréter sans deviner. La plupart des sites utilisent le vocabulaire schema.org, rédigé en JSON-LD dans une balise script. Les moteurs de recherche s’en servent pour comprendre des entités comme les organisations, les emplacements, les produits et les articles, et une partie de ces données peut rendre une page admissible à des affichages enrichis dans les résultats.",
          "Les données structurées ne sont pas un raccourci de classement. Google a indiqué qu’il les utilise pour comprendre le contenu et activer certaines fonctionnalités, et non comme un levier général de positionnement. Le balisage ne garantit pas non plus un résultat enrichi : ce sont les moteurs de recherche qui décident d’en afficher un ou non. De plus, il doit décrire ce qui est visible sur la page. Baliser des avis, des prix ou des services que les utilisateurs ne voient pas contrevient aux consignes de Google et peut entraîner une action manuelle.",
        ],
      },
      {
        heading: "Étape 1 : définir votre organisation une seule fois",
        paragraphs: [
          "Commencez par une description unique et faisant autorité de votre entreprise. La plupart des entreprises locales devraient utiliser le sous-type de LocalBusiness le plus précis qui leur convient, comme Dentist, Plumber, AutoDealer ou LegalService, puisque chaque sous-type est aussi une Organization. Les entreprises sans établissement ouvert au public peuvent utiliser Organization. Publiez cette description sur votre page d’accueil ou sur votre page à propos ou de contact, et donnez-lui un identifiant stable au moyen de la propriété @id pour que les autres balisages puissent s’y référer.",
        ],
        bullets: [
          "name : votre dénomination légale ou commerciale utilisée de façon constante, exactement comme sur votre enseigne et vos fiches.",
          "url et logo : l’adresse canonique de votre page d’accueil et une image de logo explorable.",
          "address : une PostalAddress avec rue, localité, région, code postal et pays, conforme à vos fiches.",
          "telephone : le numéro principal que les clients devraient composer, dans un format cohérent.",
          "openingHoursSpecification : les heures habituelles, plus les heures spéciales le cas échéant.",
          "geo : latitude et longitude pour les emplacements physiques.",
          "sameAs : des liens vers les profils officiels que vous contrôlez, comme votre fiche d’établissement Google (Google Business Profile), votre page LinkedIn ou votre inscription dans un répertoire professionnel.",
          "areaServed : les villes ou régions que vous desservez réellement, surtout pour les entreprises qui se déplacent chez leurs clients.",
        ],
      },
      {
        heading: "Étape 2 : décrire les emplacements et les services",
        paragraphs: [
          "Si vous avez plusieurs emplacements, donnez à chacun sa propre entité LocalBusiness sur sa propre page d’emplacement, avec son adresse, son téléphone et ses heures, et reliez-la à l’organisation mère au moyen de parentOrganization ou d’une relation semblable. Ne répétez pas l’adresse du siège social sur chaque page d’emplacement.",
          "Pour ce que vous offrez, le type Service peut décrire chaque service avec un nom, une description, un fournisseur et areaServed. Les détaillants et les fabricants peuvent utiliser Product avec les détails d’Offer pour les articles réellement vendus à des prix visibles. Gardez le balisage des services sur les pages qui décrivent effectivement ces services, plutôt que de tous les énumérer dans un seul bloc sur la page d’accueil.",
        ],
        bullets: [
          "Une entité LocalBusiness par emplacement réel, sur la page de cet emplacement.",
          "Un balisage Service sur chaque page de service, relié au fournisseur par @id.",
          "Un balisage Product et Offer seulement lorsque le prix et la disponibilité sont visibles et à jour.",
          "BreadcrumbList sur chaque page qui comporte un fil d’Ariane.",
          "Article ou BlogPosting sur le contenu éditorial, avec author, datePublished et dateModified.",
        ],
      },
      {
        heading: "Étape 3 : soyez prudent avec les FAQ, les avis et les modes d’emploi",
        paragraphs: [
          "Certains types de balisage sont devenus beaucoup moins utiles pour la plupart des entreprises. En 2023, Google a limité les résultats enrichis de FAQ à un petit ensemble de sites gouvernementaux et de santé reconnus et faisant autorité, et a cessé d’afficher les résultats enrichis HowTo. Le balisage FAQPage demeure du vocabulaire schema.org valide et ne nuit pas lorsqu’il reflète fidèlement des questions et des réponses visibles, mais la plupart des entreprises ne devraient pas s’attendre à ce qu’il change l’apparence de leurs pages.",
          "Le balisage d’avis demande une prudence semblable. Google n’affiche pas d’étoiles pour les avis qu’une entreprise publie à son propre sujet sur son propre site, pour les types LocalBusiness et Organization. Baliser des témoignages pour tenter d’obtenir des étoiles est non seulement inefficace; cela peut être considéré comme une violation des politiques.",
        ],
      },
      {
        heading: "Étape 4 : valider et surveiller",
        paragraphs: [
          "La validation devrait faire partie de chaque mise en ligne qui touche aux gabarits. Deux outils gratuits répondent à la plupart des besoins. Le test des résultats enrichis de Google indique les types de résultats enrichis auxquels une page peut être admissible et signale les erreurs qui les empêcheraient. Le validateur de balisage Schema, tenu par schema.org, vérifie le balisage par rapport à l’ensemble du vocabulaire, y compris les types que Google n’utilise pas pour les résultats enrichis. Utilisez les deux : une page peut être valide selon schema.org et sans rapport avec les fonctionnalités de Google, ou être admissible à une fonctionnalité tout en comportant des avertissements.",
          "Après le lancement, consultez les rapports sur les données structurées et les améliorations dans Google Search Console. Ils montrent les erreurs sur l’ensemble du site, et pas seulement sur les pages que vous avez testées. Revérifiez après toute mise à jour de thème, de module d’extension ou de plateforme, car ceux-ci ajoutent ou retirent souvent du balisage sans avertissement.",
        ],
        bullets: [
          "Testez chaque gabarit, et pas une seule page, avec les deux validateurs.",
          "Supprimez le balisage en double ou contradictoire ajouté par les thèmes, les modules d’extension ou les gestionnaires de balises.",
          "Confirmez que chaque valeur balisée est visible sur la page et exacte.",
          "Surveillez les rapports de Search Console chaque mois et après chaque mise à jour du site.",
        ],
      },
      {
        heading: "Étape 5 : le maintenir exact",
        paragraphs: [
          "Le problème le plus courant des données structurées n’est pas une erreur de syntaxe, mais une information périmée : d’anciennes heures d’ouverture, une ancienne adresse, un service abandonné ou un numéro de téléphone qui ne fonctionne plus. Dans la mesure du possible, générez le balisage à partir des mêmes données que celles qui alimentent vos pages visibles, afin qu’un changement à un endroit mette à jour les deux. Si votre balisage est rédigé à la main, tenez une courte procédure qui indique où se trouve chaque valeur et qui la met à jour.",
          "Des données structurées exactes, des fiches d’entreprise cohérentes et un contenu visible clair se complètent. Aucun de ces éléments ne garantit un classement, un résultat enrichi ou une mention par un assistant d’IA, mais ensemble, ils dissipent l’ambiguïté sur qui vous êtes et ce que vous faites, ce qui constitue une base solide pour tous les canaux.",
        ],
      },
    ],
    related: ["schema", "local-seo", "entity-optimization", "technical-seo"],
  },

  // ---------------------------------------------------------------------------
  {
    slug: "citation-consistency-nap-accuracy",
    title: "Cohérence des citations : pourquoi l’exactitude du NAP compte encore",
    kind: "Guide",
    metaDescription:
      "Pourquoi un nom, une adresse et un numéro de téléphone cohérents comptent encore pour les clients, la recherche locale et l’IA, et comment auditer vos fiches.",
    readingMinutes: 5,
    published: "2026-12-01",
    summary:
      "Les fiches d’entreprise sont faciles à créer et faciles à oublier. Des noms, des adresses et des numéros de téléphone incohérents font perdre de vrais clients et brouillent les signaux sur lesquels s’appuient les moteurs de recherche et les outils d’IA. Ce guide explique pourquoi l’exactitude compte encore et comment la maintenir.",
    sections: [
      {
        heading: "Ce qu’est une citation",
        paragraphs: [
          "En recherche locale, une citation est toute mention en ligne des coordonnées de base de votre entreprise, généralement son nom, son adresse et son numéro de téléphone, souvent abrégés en NAP (nom, adresse, téléphone). Les citations apparaissent dans les services de cartographie, les répertoires généraux, les associations sectorielles, les chambres de commerce, les plateformes d’avis, les profils sociaux, les applications de navigation et chez les agrégateurs de données qui alimentent bon nombre de ces services. Certaines ont été créées par vous; plusieurs l’ont été automatiquement ou par d’autres personnes.",
          "Chaque citation est une petite déclaration publique au sujet de votre entreprise. Lorsqu’elles concordent, elles se renforcent mutuellement. Lorsqu’elles divergent, les clients comme les machines doivent décider quelle version croire, et ils ne choisissent pas toujours la bonne.",
          "Toutes les citations ne pèsent pas le même poids. Un profil complet et vérifié sur une grande plateforme de cartographie est vu par bien plus de clients qu’une inscription dans un répertoire obscur, et une inscription auprès d’une association sectorielle respectée témoigne de légitimité d’une manière qu’une inscription générique ne le fait pas. L’effort devrait suivre cette différence : l’exactitude sur les plateformes que les gens utilisent vraiment passe en premier, la pertinence pour votre domaine vient ensuite, et le simple volume arrive loin derrière.",
        ],
      },
      {
        heading: "Pourquoi l’exactitude compte encore",
        paragraphs: [
          "La raison la plus directe est pratique. Les clients se servent des fiches pour téléphoner, naviguer et vérifier les heures d’ouverture. Un numéro de téléphone périmé, c’est un appel manqué; une ancienne adresse, c’est un déplacement inutile et possiblement un avis négatif. Ces coûts sont invisibles dans la plupart des rapports, parce que le client va simplement ailleurs.",
          "Pour les moteurs de recherche, une information cohérente est l’un des moyens de s’assurer qu’une entreprise existe, exerce là où elle le dit et constitue la même entité d’une source à l’autre. Le volume de citations n’est pas à lui seul un levier de classement puissant, et ajouter des centaines d’inscriptions de faible qualité dans des répertoires ne transformera pas votre visibilité. La cohérence entre les sources qui comptent dissipe toutefois le doute et appuie le profil que les clients voient réellement.",
          "Les assistants d’IA ajoutent une autre raison. Les systèmes qui assemblent des réponses à partir de plusieurs sources peuvent répéter la version de vos coordonnées qu’ils rencontrent. Des fiches contradictoires augmentent le risque qu’un assistant indique une adresse périmée, de mauvaises heures d’ouverture ou un ancien nom d’entreprise.",
        ],
      },
      {
        heading: "D’où viennent les incohérences",
        paragraphs: [
          "La plupart des incohérences ne sont pas dues à la négligence; ce sont les traces des changements normaux d’une entreprise. Un déménagement, un nouveau système téléphonique, un changement d’image de marque, une fusion, un changement de numéro de bureau ou le passage à un numéro de suivi peuvent chacun laisser des dizaines de fiches périmées. Les agrégateurs de données peuvent continuer de diffuser d’anciennes informations longtemps après que vous les avez corrigées à un endroit. Les modifications publiques sur les plateformes de cartographie peuvent introduire des erreurs, et des doublons apparaissent quand quelqu’un crée un nouveau profil au lieu de revendiquer le profil existant.",
        ],
        bullets: [
          "Déménagements et changements de numéro de bureau non mis à jour partout.",
          "Numéros de suivi des appels utilisés comme numéro principal d’une fiche.",
          "Abréviations et variantes de nom, comme « Inc. » présent ou absent, ou raisons sociales en anglais ou en français.",
          "Doublons créés par des employés, des clients ou des systèmes automatisés.",
          "Emplacements fermés ou fusionnés encore indiqués comme ouverts.",
        ],
      },
      {
        heading: "Comment auditer vos fiches",
        paragraphs: [
          "Commencez par une fiche de référence : le nom, l’adresse, le numéro de téléphone, le site web, les heures et les catégories exacts que chaque fiche devrait afficher, approuvés par une personne qui en a l’autorité. Pour les entreprises bilingues, consignez le nom et la description que chaque plateforme devrait afficher, et indiquez si les versions française et anglaise sont prises en charge.",
          "Ensuite, cherchez de façon systématique. Commencez par les plateformes que les clients utilisent le plus, comme Google Business Profile, Apple Business Connect, Bing Places, Facebook et les principaux sites d’avis de votre secteur. Poursuivez avec les associations sectorielles, les répertoires régionaux et les chambres de commerce. Cherchez vos numéros de téléphone et adresses actuels et anciens, en plus de votre nom, car les fiches périmées apparaissent souvent sous d’anciennes coordonnées. Consignez chaque fiche dans un chiffrier, avec son état et l’écart constaté.",
        ],
      },
      {
        heading: "Corriger et maintenir",
        paragraphs: [
          "Établissez des priorités selon l’incidence. Revendiquez et corrigez d’abord les grandes plateformes, car elles influencent ce que voit la majorité des clients et alimentent souvent d’autres services. Utilisez le processus propre à chaque plateforme pour les doublons; la plupart exigent une demande de fusion ou de suppression, ce qui peut prendre du temps. Lorsqu’un agrégateur de données diffuse vos informations, corrigez-les à cette source afin de réduire le nombre d’erreurs en aval.",
          "L’entretien compte autant que le nettoyage initial. Revérifiez les fiches prioritaires à intervalles réguliers, car les modifications publiques et les flux de données peuvent réintroduire des erreurs. Lorsque votre entreprise change, mettez d’abord à jour la fiche de référence, puis traitez les fiches par ordre de priorité. Si vous utilisez un service de diffusion de fiches, sachez ce qu’il advient de vos fiches si vous y mettez fin, et gardez la propriété des profils importants dans vos propres comptes.",
        ],
        bullets: [
          "Tenez une seule fiche de référence et modifiez-la en premier.",
          "Détenez les identifiants de connexion de chaque fiche importante; documentez qui y a accès.",
          "Utilisez un numéro local et permanent comme numéro principal, et n’employez des numéros de suivi qu’à titre de numéros secondaires, là où les plateformes le permettent.",
          "Planifiez des vérifications trimestrielles des fiches prioritaires et un audit complet annuel.",
        ],
      },
      {
        heading: "Garder des attentes réalistes",
        paragraphs: [
          "Des citations cohérentes sont une base, pas une stratégie en soi. Elles appuient la visibilité dans les cartes et la recherche locale, mais la pertinence, la distance et la notoriété, y compris les avis et la solidité de votre site, déterminent toujours quelles entreprises apparaissent pour une recherche donnée. Aucun travail sur les citations ne garantit une place dans le pack local. Ce qu’il assure, en revanche, c’est que lorsque les clients, les moteurs de recherche et les outils d’IA trouvent de l’information sur votre entreprise, elle est juste.",
          "Un test utile est simple : cherchez votre entreprise comme le ferait un nouveau client, sur les plateformes et les assistants qu’il utilise, et vérifiez que chaque détail affiché est exact. Toute erreur est un coût, même petit, et elle est généralement corrigeable.",
        ],
      },
    ],
    related: ["citation-management", "local-seo", "entity-optimization", "reputation-management"],
  },

  // ---------------------------------------------------------------------------
  {
    slug: "bilingual-search-canada-english-french",
    title: "La recherche bilingue au Canada : bien se faire trouver en anglais et en français",
    kind: "Guide",
    metaDescription:
      "Comment structurer, adapter et signaler votre contenu anglais et français pour que chaque public canadien accède à la bonne version, avec des conseils hreflang.",
    readingMinutes: 6,
    published: "2026-12-08",
    summary:
      "Bien servir les publics anglophone et francophone demande plus que de la traduction. Ce guide traite de la structure des URL, de hreflang, des usages du français québécois, du changement de langue et des questions juridiques à soulever avec un conseiller.",
    sections: [
      {
        heading: "Deux publics, deux façons de chercher",
        paragraphs: [
          "Le marché bilingue canadien est souvent traité comme un seul public muni de deux dictionnaires. En pratique, les anglophones et les francophones cherchent souvent différemment : ils emploient des termes différents, structurent leurs questions autrement et réagissent à des repères locaux différents. Un propriétaire québécois à la recherche d’un installateur de thermopompe, un acheteur montréalais qui se renseigne sur une roulotte de voyage et un patient de Gatineau qui cherche une clinique formulent chacun leurs recherches d’une manière qu’une traduction littérale de mots-clés anglais manquera souvent.",
          "Les moteurs de recherche tentent de servir à chaque utilisateur la version d’une page dans sa langue et sa région préférées. Ils ne peuvent le faire de manière fiable que si chaque version linguistique existe sous forme de page distincte et explorable, et si les liens entre les versions sont clairement signalés.",
        ],
      },
      {
        heading: "Choisir une structure d’URL qui distingue les versions",
        paragraphs: [
          "Chaque version linguistique a besoin de sa propre URL. Un contenu qui change de langue selon les témoins ou les paramètres du navigateur tout en gardant la même URL est difficile à indexer dans les deux langues, car les robots d’exploration ne voient généralement qu’une seule version. Les options courantes sont les sous-répertoires de langue sur un même domaine, comme /en/ et /fr/, les sous-domaines ou les domaines distincts.",
          "Pour la plupart des organisations canadiennes, les sous-répertoires sur un seul domaine sont les plus simples à maintenir, consolident l’autorité et rendent évidente la relation entre les versions. Des domaines distincts peuvent se justifier lorsque les marques ou les entités juridiques diffèrent réellement. Quel que soit le choix, restez cohérent et traduisez les segments d’URL eux-mêmes lorsque votre plateforme le permet, afin que les pages françaises aient des chemins en français.",
        ],
      },
      {
        heading: "Mettre en œuvre hreflang correctement",
        paragraphs: [
          "Les annotations hreflang indiquent aux moteurs de recherche quelles pages sont des versions équivalentes pour différentes langues ou régions. Elles peuvent être placées dans l’en-tête HTML, dans les en-têtes HTTP ou dans un plan de site XML. Google les traite comme des signaux plutôt que comme des directives, mais lorsqu’elles sont bien mises en œuvre, elles aident la bonne version à apparaître pour le bon utilisateur. Bing a historiquement accordé plus de poids à la balise méta de langue du contenu et à l’attribut lang du HTML; réglez-les donc aussi avec exactitude.",
          "La plupart des problèmes de hreflang sont mécaniques. Chaque page doit se référencer elle-même ainsi que chaque version alternative, et chaque version alternative doit renvoyer à elle; l’absence de lien de retour fait ignorer les annotations. Les codes doivent être valides : en-CA et fr-CA pour l’anglais et le français canadiens, ou simplement en et fr si une version dessert toutes les régions. Les balises canoniques doivent pointer vers la page elle-même, et non vers une autre version linguistique, sans quoi les annotations entrent en conflit.",
        ],
        bullets: [
          "Incluez une entrée hreflang autoréférencée sur chaque page.",
          "Assurez-vous que chaque annotation est réciproque : la page visée doit renvoyer à la première.",
          "Utilisez des codes de langue ISO valides, suivis au besoin de codes de région ISO.",
          "Ajoutez une entrée x-default pour la version affichée lorsqu’aucune langue ne correspond, souvent un sélecteur de langue ou la version principale.",
          "Ne définissez jamais une version linguistique comme canonique d’une autre.",
          "Ne listez que des pages qui existent réellement dans l’autre langue; ne pointez pas vers des pages provisoires ou des routes traduites vides.",
        ],
      },
      {
        heading: "Adapter au français québécois, pas seulement au français",
        paragraphs: [
          "Un contenu français rédigé pour un public européen, ou produit par une traduction automatique non révisée, paraît souvent étranger aux utilisateurs québécois. Le vocabulaire diffère, tout comme les conventions de dates, de nombres, de format monétaire et certains termes courants. Le français québécois dispose aussi de ses propres ressources terminologiques reconnues, notamment le Grand dictionnaire terminologique de l’Office québécois de la langue française, que de nombreuses organisations utilisent pour assurer la constance des termes.",
          "La recherche de mots-clés devrait se faire séparément dans chaque langue. Partez de la façon dont les clients francophones cherchent réellement, à l’aide des données de recherche en français, des conversations de vente et des questions des clients, plutôt que de traduire une liste de mots-clés anglais. Certains concepts sont recherchés avec un emprunt à l’anglais d’usage courant, même lorsqu’un terme français recommandé existe; votre contenu peut reconnaître les deux lorsque c’est naturel, tout en mettant le terme privilégié en évidence.",
        ],
        bullets: [
          "Faites appel à des réviseurs à l’aise avec le français canadien pour tout contenu français publié.",
          "Présentez les nombres, les prix et les dates selon les conventions françaises, par exemple une espace avant le symbole du dollar et une virgule comme séparateur décimal.",
          "Adaptez les exemples, les références et les appels à l’action au public local.",
          "Gardez les noms d’entreprise, les adresses et les fiches cohérents d’une langue à l’autre.",
        ],
      },
      {
        heading: "Changement de langue et redirections automatiques",
        paragraphs: [
          "Un sélecteur de langue visible sur chaque page, mis en œuvre sous forme de liens ordinaires et explorables vers la page équivalente plutôt que vers la page d’accueil, aide autant les utilisateurs que les moteurs de recherche. Les redirections automatiques fondées sur la langue du navigateur ou l’adresse IP sont plus risquées : elles peuvent empêcher les utilisateurs de choisir la version qu’ils préfèrent et empêcher les robots d’exploration d’atteindre les autres versions. Une bannière de suggestion discrète, qui laisse l’utilisateur choisir, est généralement une meilleure approche. Si des redirections sont requises pour des raisons d’affaires, elles ne devraient jamais bloquer l’accès aux versions alternatives.",
          "Pensez aussi au reste de la page. Les titres, les méta-descriptions, les textes de remplacement des images, les données structurées et les étiquettes de formulaire doivent tous être traduits et adaptés. Une page française avec des métadonnées en anglais, ou un formulaire de contact uniquement en anglais, envoie des signaux contradictoires aux moteurs de recherche et crée de la friction pour les clients que vous cherchez à servir.",
        ],
      },
      {
        heading: "Considérations juridiques à examiner avec un conseiller",
        paragraphs: [
          "Les entreprises qui exercent leurs activités au Québec doivent savoir que la Charte de la langue française, telle que modifiée ces dernières années, établit des exigences pouvant s’appliquer aux publications commerciales, y compris les sites web, et à la manière dont le français est présenté par rapport aux autres langues. L’application de ces exigences et ses modalités dépendent de votre organisation, de vos activités et de votre public. Le présent article constitue de l’information générale et non un avis juridique; les exigences devraient être examinées avec un conseiller juridique qualifié.",
          "Du point de vue de la recherche, l’objectif pratique rejoint de toute façon les bonnes pratiques : publier des versions françaises complètes et de grande qualité des pages dont les clients francophones ont besoin, les rendre faciles à trouver et les garder aussi à jour que les versions anglaises. Un site français qui accuse des mois de retard sur le site anglais ne sert bien ni les clients ni les moteurs de recherche. Une structure correcte et une adaptation soignée améliorent vos chances de joindre chaque public, mais aucune mise en œuvre ne peut garantir un classement dans l’une ou l’autre langue.",
        ],
      },
    ],
    related: ["international-seo", "technical-seo", "content-optimization", "local-seo"],
  },
];
