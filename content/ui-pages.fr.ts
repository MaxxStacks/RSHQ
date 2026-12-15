// Contenu français (Québec) des pages Services, Audit de visibilité, Contact et des éléments d’interface communs.
// Aucun engagement de classement, aucune statistique, aucune coordonnée ni aucun nom de client n’y figure.

export const pagesFr = {
  services: {
    metaTitle: 'Services de visibilité en recherche et IA | Rank Sniper HQ',
    metaDescription: 'SEO, GEO, AEO, AIO, données structurées, citations et SEO local : découvrez les services de Rank Sniper HQ pour être trouvé, cité et recommandé en ligne.',
    eyebrow: 'Nos services',
    title: 'Tout ce qu’il faut pour être trouvé, cité et recommandé.',
    lede: 'Vos clients vous cherchent dans Google, sur les cartes, dans les réponses directes et auprès des assistants IA. Nos services couvrent chacun de ces canaux, avec une portée claire, des livrables précis et des rapports qui indiquent la source et la date de chaque chiffre. Aucun service ne promet un classement : nous nous engageons sur la qualité et la transparence du travail.',
    groups: {
      'search-ai': 'Recherche et IA',
      authority: 'Autorité et réputation',
      intelligence: 'Intelligence et suivi',
    },
    cta: 'Demander un audit de visibilité',
    serviceBlurbs: {
      seo: {
        name: 'Optimisation pour les moteurs de recherche (SEO)',
        blurb: 'Un site facile à explorer, clairement pertinent et réellement utile pour les recherches que vos clients font déjà. Nous bâtissons un programme priorisé selon vos objectifs d’affaires et nous rendons compte de ce qui a changé, et pourquoi.',
      },
      geo: {
        name: 'Optimisation pour les moteurs génératifs (GEO)',
        blurb: 'Des renseignements plus faciles à récupérer, à vérifier et à attribuer par les outils génératifs comme AI Overviews, ChatGPT, Perplexity et Copilot, avec un suivi de votre présence dans leurs réponses. Aucune mention ni citation ne peut être garantie.',
      },
      aeo: {
        name: 'Optimisation pour les moteurs de réponses (AEO)',
        blurb: 'Nous partons des questions que vos clients posent réellement et intégrons des réponses claires et directes à la structure de votre site, pour les extraits optimisés, les assistants vocaux et les outils d’IA.',
      },
      aio: {
        name: 'Optimisation pour l’intelligence artificielle (AIO)',
        blurb: 'Un programme coordonné qui réunit le travail génératif, de réponses et d’entités. Nous analysons votre représentation sur les assistants IA et les fonctions de recherche alimentées par l’IA, puis concentrons les efforts là où ils comptent le plus.',
      },
      schema: {
        name: 'Schema et données structurées',
        blurb: 'Un modèle de balisage schema.org cohérent qui décrit votre organisation, vos services, vos produits, vos établissements et votre contenu, implanté, validé et tenu à jour. Un balisage valide ne garantit pas de résultats enrichis.',
      },
      'citation-management': {
        name: 'Gestion des citations',
        blurb: 'Nous repérons vos fiches sur les cartes, les répertoires, les associations et les agrégateurs de données, nous les corrigeons et les consolidons, puis nous les surveillons pour que les erreurs ne reviennent pas. Le statut réel de chaque fiche vous est rapporté.',
      },
      'local-seo': {
        name: 'SEO local',
        blurb: 'Fiche d’établissement Google, pages locales, pertinence locale et processus d’avis légitime, avec une vue claire des secteurs de votre territoire où vous êtes visible et de ceux où vous ne l’êtes pas.',
      },
      'technical-seo': {
        name: 'SEO technique',
        blurb: 'Nous veillons à ce que les moteurs puissent découvrir, afficher et indexer les pages qui comptent, et à ce que votre site soit rapide et stable. Nous diagnostiquons l’infrastructure, les gabarits et le rendu JavaScript, puis rédigeons des spécifications prêtes pour vos développeurs.',
      },
      'entity-optimization': {
        name: 'Optimisation des entités',
        blurb: 'Faire reconnaître votre organisation comme une entité distincte, décrite de façon cohérente et reliée aux sources qui confirment qui vous êtes. Aucun panneau de connaissances ne peut être garanti.',
      },
      'digital-authority': {
        name: 'Développement de l’autorité numérique',
        blurb: 'Une autorité méritée : du contenu qui vaut la peine d’être cité, des relations avec les publications et organismes pertinents et une expertise démontrée. Nous n’achetons jamais de liens et n’utilisons aucun réseau privé.',
      },
      'content-optimization': {
        name: 'Optimisation du contenu',
        blurb: 'Nous passons en revue votre contenu publié, décidons quoi améliorer, fusionner ou retirer, et réécrivons les pages prioritaires pour qu’elles répondent clairement à l’intention de recherche et guident le lecteur vers la prochaine étape.',
      },
      'competitive-intelligence': {
        name: 'Intelligence concurrentielle',
        blurb: 'Où vos concurrents sont visibles pour les recherches et les questions qui comptent, ce qu’ils offrent que vous n’offrez pas et où se trouvent les occasions réalistes. Chaque comparaison est accompagnée de sa méthodologie.',
      },
      'ai-visibility-monitoring': {
        name: 'Suivi de la visibilité IA',
        blurb: 'Une vue récurrente et documentée de la façon dont les assistants IA et les fonctions de recherche par IA répondent à vos questions clés : êtes-vous mentionné, quelles sources sont citées et la description est-elle exacte?',
      },
      'reputation-management': {
        name: 'Gestion de la réputation en ligne',
        blurb: 'Un processus équitable pour recueillir les commentaires, répondre de façon professionnelle et régler les préoccupations légitimes, avec un suivi de la façon dont votre entreprise est décrite. Jamais de faux avis ni de tactiques de suppression.',
      },
      'international-seo': {
        name: 'SEO international et multilingue',
        blurb: 'Structure d’URL, hreflang bien implanté et recherche sur la façon dont chaque public cherche réellement, pour que les internautes francophones du Québec et anglophones du Canada aboutissent à la version de votre site rédigée pour eux.',
      },
    } as Record<string, { name: string; blurb: string }>,
  },
  audit: {
    metaTitle: 'Audit de visibilité gratuit | Rank Sniper HQ',
    metaDescription: 'Vérifiez gratuitement l’indexabilité, les balises, les données structurées, le robots.txt et le plan de site de votre site, et demandez l’analyse d’un stratège.',
    eyebrow: 'Audit de visibilité gratuit',
    title: 'Découvrez à quel point votre entreprise est vraiment visible.',
    lede: 'Entrez l’adresse de votre site et nous effectuons une série de vérifications automatisées et factuelles sur votre page d’accueil, votre fichier robots.txt et votre plan de site XML. Les résultats s’affichent immédiatement. Si vous souhaitez qu’un stratège examine en profondeur votre visibilité en recherche, en recherche locale et dans l’IA, cochez la case et nous ferons un suivi par courriel.',
    assessedTitle: 'Ce que vérifie l’audit automatisé',
    assessed: [
      'Disponibilité, HTTPS et redirections',
      'Indexabilité : directives robots, URL canonique, langue',
      'Titre, description, intertitres et texte visible',
      'Données structurées (JSON-LD) et balises sociales',
      'Fichier robots.txt et plan de site XML',
    ],
    notAssessed: 'Non inclus dans la vérification automatisée : classements, mentions dans l’IA, signaux Web essentiels (Core Web Vitals), liens entrants et fiches d’entreprise. Ces éléments exigent l’analyse d’un stratège.',
    form: {
      businessName: 'Nom de l’entreprise',
      website: 'Site Web',
      websitePh: 'https://www.votreentreprise.example',
      industry: 'Secteur d’activité',
      industryPh: 'Choisissez votre secteur',
      market: 'Ville ou marché principal',
      marketPh: 'p. ex. Québec, Lévis, Montréal',
      email: 'Courriel (facultatif)',
      emailHelp: 'Requis seulement si vous souhaitez l’analyse d’un stratège. Nous l’utilisons uniquement pour vous répondre au sujet de cet audit.',
      reviewConsent: 'J’aimerais qu’un stratège de Rank Sniper HQ examine ma visibilité en profondeur et me réponde par courriel.',
      submit: 'Lancer l’audit gratuit',
      submitting: 'Vérification en cours…',
      privacy: 'Nous analysons uniquement les pages publiques de l’adresse fournie. Vos renseignements servent à produire cet audit et, si vous le demandez, à vous répondre. Consultez notre politique de confidentialité pour plus de détails.',
    },
    industries: [
      'Concessionnaire de VR',
      'Concessionnaire automobile',
      'Services résidentiels',
      'Santé / clinique',
      'Services juridiques / professionnels',
      'Fabrication / industriel',
      'Commerce de détail / commerce en ligne',
      'Hôtellerie / tourisme',
      'Immobilier',
      'Autre',
    ],
    results: {
      title: 'Résultats de la vérification automatisée',
      scope: 'Ces résultats portent uniquement sur les éléments vérifiés ci-dessus, à partir de votre page d’accueil, de votre fichier robots.txt et de votre plan de site XML. Ils ne mesurent ni vos classements ni votre présence dans les réponses de l’IA.',
      pass: 'Conforme',
      warn: 'À améliorer',
      fail: 'Problème',
      info: 'Information',
      again: 'Vérifier un autre site',
      reviewSent: 'Merci. Votre demande d’analyse a bien été reçue; un stratège vous répondra par courriel.',
    },
  },
  contact: {
    metaTitle: 'Contactez-nous | Rank Sniper HQ',
    metaDescription: 'Écrivez à l’équipe de Rank Sniper HQ au sujet d’un audit, d’un service ou d’un forfait. Un stratège répond par courriel, sans séquence de vente automatisée.',
    eyebrow: 'Contact',
    title: 'Parlons de votre visibilité.',
    lede: 'Dites-nous où en est votre entreprise, quels marchés vous visez et ce que vous aimeriez améliorer. Un stratège lit chaque message et vous répond personnellement.',
    form: {
      name: 'Nom',
      email: 'Courriel',
      company: 'Entreprise',
      website: 'Site Web (facultatif)',
      topic: 'Sujet',
      topics: [
        'Suivi d’un audit de visibilité',
        'Demande de service',
        'Forfaits et prix',
        'Partenariat',
        'Autre',
      ],
      message: 'Message',
      consent: 'J’accepte que Rank Sniper HQ utilise ces renseignements pour répondre à ma demande.',
      submit: 'Envoyer le message',
      submitting: 'Envoi en cours…',
      success: 'Merci, votre message a bien été envoyé. Un stratège vous répondra par courriel.',
    },
    expectTitle: 'Ce qui se passe ensuite',
    expect: [
      'Un stratège lit votre message et vous répond par courriel.',
      'Aucune séquence de vente automatisée : vous recevez une réponse à votre demande, rien de plus.',
      'Vos renseignements servent uniquement à vous répondre.',
    ],
    noContactNote: 'Nos coordonnées téléphoniques et notre adresse courriel directe seront publiées dès qu’elles auront été vérifiées. D’ici là, ce formulaire est le moyen le plus rapide de joindre notre équipe.',
  },
  chrome: {
    notFoundTitle: 'Page introuvable',
    notFoundBody: 'La page que vous cherchez n’existe pas ou a été déplacée. Utilisez la recherche ou revenez à l’accueil pour poursuivre votre visite.',
    backHome: 'Retour à l’accueil',
    frNotice: 'Certaines pages sont pour l’instant offertes en anglais seulement.',
  },
};

export type PagesFr = typeof pagesFr;
