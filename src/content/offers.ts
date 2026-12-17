export type FamilySlug = "strategie" | "digital" | "evenement" | "print";

export type Family = {
  slug: FamilySlug;
  name: string;
  index: string;
  description: string;
  offers: string[];
};

export const FAMILIES: Family[] = [
  {
    slug: "strategie",
    name: "Stratégie & conseil",
    index: "01",
    description:
      "Clarifier votre positionnement, comprendre votre marché et transformer vos objectifs en plan d’action.",
    offers: ["nabi-diagnostic-strategy"],
  },
  {
    slug: "digital",
    name: "Gestion & communication digitale",
    index: "02",
    description:
      "Déléguer vos réseaux sociaux et produire un contenu professionnel, cohérent et prêt à publier.",
    offers: ["social-media-management", "nabi-content-session"],
  },
  {
    slug: "evenement",
    name: "Production événementielle",
    index: "03",
    description:
      "Capturer vos événements et prolonger leur impact en contenus qui circulent après la dernière photo.",
    offers: ["nabi-event-session"],
  },
  {
    slug: "print",
    name: "Communication physique",
    index: "04",
    description:
      "Porter votre identité en dehors des écrans : cartes, menus, affiches, packaging et supports imprimés.",
    offers: ["nabi-print-visuals"],
  },
];

export type Pack = {
  name: string;
  price: string;
  unit?: string;
  tagline?: string;
  features: string[];
  note?: string;
  featured?: boolean;
};

export type PriceRow = { label: string; price: string; note?: string };

export type Offer = {
  slug: string;
  number: string;
  name: string;
  shortName: string;
  family: FamilySlug;
  familyName: string;
  kicker: string;
  promise: string;
  secondPromise?: string;
  summary: string;
  priceLabel: string;
  priceNote?: string;
  delay?: string;
  /** Titre de la carte « axes d’analyse » lorsqu’il diffère du constat par défaut. */
  headline?: string;
  audience: string[];
  problem: { title: string; text: string; points: string[] };
  solution: { title: string; text: string; points: string[] };
  includes: { title: string; items: string[] }[];
  deliverables: string[];
  packs?: Pack[];
  pricingNote?: string;
  designPrices?: PriceRow[];
  printPrices?: PriceRow[];
  printPacks?: { name: string; composition: string; design: string; ready: string; note?: string }[];
  process: { step: string; title: string; text: string }[];
  faq: { q: string; a: string }[];
  cta: { label: string; hint: string };
  accent: "violet" | "lilac" | "ink";
  tags: string[];
};

const OFFER_DATA: Offer[] = [
  {
    slug: "nabi-diagnostic-strategy",
    number: "03",
    name: "Nabi Diagnostic & Strategy",
    shortName: "Diagnostic & Strategy",
    family: "strategie",
    familyName: "Stratégie & conseil",
    kicker: "Diagnostic digital · Meta Ads · Stratégie d’acquisition",
    promise:
      "Comprenez pourquoi votre présence digitale ne génère pas les résultats attendus et identifiez les meilleures opportunités pour développer votre activité.",
    summary:
      "Un regard extérieur et structuré sur votre présence digitale : analyse de vos réseaux sociaux, évaluation de votre stratégie publicitaire (Meta Ads), identification des points de blocage et recommandations concrètes pour améliorer vos performances.",
    priceLabel: "1 290 MAD",
    priceNote: "Diagnostic complet et session de restitution inclus.",
    delay: "5 jours ouvrés après réception des informations nécessaires.",
    headline: "Nos axes d’analyse",
    audience: [
      "Les entreprises qui investissent dans leur communication et leurs publicités sans obtenir les résultats attendus.",
      "Les marques qui veulent savoir quelles campagnes tiennent leurs promesses.",
      "Les entrepreneurs qui ont besoin d’un plan d’action clair, pas d’une liste de conseils.",
      "Les équipes qui cherchent des bases stratégiques avant de produire davantage.",
    ],
    problem: {
      title: "Publier ne suffit pas.",
      text:
        "Une part importante des entreprises investit du temps et du budget dans sa communication et ses publicités sans résultat à la hauteur. Le plus souvent, le blocage n’est pas le montant investi, mais la manière dont toute la mécanique est construite.",
      points: [
        "Un positionnement flou qui ne permet pas de se différencier.",
        "Des contenus qui ne répondent pas aux attentes de la bonne audience.",
        "Des campagnes publicitaires mal structurées ou sans objectif précis.",
        "Un ciblage qui ne touche pas les bonnes personnes.",
        "Un budget publicitaire investi sans véritable stratégie.",
        "Une absence de suivi et d’analyse des performances.",
      ],
    },
    solution: {
      title: "Une stratégie qui débouche sur des décisions.",
      text:
        "Nabi Agency intervient comme partenaire stratégique : nous analysons l’ensemble de votre présence digitale, du compte Instagram au tunnel d’acquisition, pour identifier les leviers d’amélioration et décider ensemble de ce qu’il faut faire — et dans quel ordre. Cette offre couvre l’analyse et le conseil : la gestion et le lancement de vos campagnes restent entre vos mains, ou font l’objet d’un accompagnement distinct.",
      points: [
        "Une analyse de votre présence digitale actuelle.",
        "Un diagnostic de votre stratégie de contenu et de votre positionnement.",
        "Un audit de votre stratégie publicitaire Meta Ads.",
        "Des recommandations sur les audiences, les objectifs et les créations publicitaires.",
        "Une stratégie d’acquisition et de conversion adaptée à votre activité.",
        "Un plan d’action organisé par ordre de priorité.",
        "Une session de restitution stratégique.",
      ],
    },
    includes: [
      {
        title: "01 — Diagnostic digital",
        items: [
          "Analyse du profil Instagram : bio, positionnement et identité visuelle.",
          "Qualité des contenus et cohérence de la communication.",
          "Expérience utilisateur et optimisation du profil.",
        ],
      },
      {
        title: "02 — Analyse concurrentielle",
        items: [
          "Étude de 2 à 3 concurrents directs.",
          "Leurs stratégies de communication et leurs contenus.",
          "Opportunités de différenciation pour votre marque.",
        ],
      },
      {
        title: "03 — Branding & positionnement",
        items: [
          "Recommandations de bio et de mots-clés.",
          "Structure des Highlights et ton de communication.",
          "Identité et positionnement de marque.",
        ],
      },
      {
        title: "04 — Stratégie de contenu",
        items: [
          "Piliers de contenu et formats recommandés.",
          "Fréquence de publication et objectifs de communication.",
          "Types de contenus à privilégier selon votre activité.",
        ],
      },
      {
        title: "05 — Stratégie publicitaire Meta Ads",
        items: [
          "Analyse de vos campagnes existantes lorsqu’elles sont disponibles.",
          "Définition des objectifs, du ciblage et des audiences.",
          "Recommandations de créations et répartition stratégique du budget.",
        ],
      },
      {
        title: "06 — Acquisition & conversion",
        items: [
          "Identifier les opportunités pour transformer votre audience en prospects.",
          "Améliorer le parcours client : publicité, landing page, WhatsApp et tunnel de conversion.",
        ],
      },
      {
        title: "07 — Session de restitution",
        items: [
          "Un appel stratégique de 30 à 60 minutes avec un membre de Nabi Agency.",
          "Présentation des analyses, vos questions et les prochaines étapes.",
        ],
      },
    ],
    deliverables: [
      "PDF stratégique complet.",
      "Analyse personnalisée de votre présence digitale.",
      "Analyse concurrentielle.",
      "Recommandations de branding et de positionnement.",
      "Stratégie de contenu et calendrier hebdomadaire recommandé.",
      "Audit et recommandations stratégiques Meta Ads.",
      "Recommandations d’acquisition et de conversion.",
      "Banque d’idées personnalisées.",
      "Session stratégique de restitution.",
    ],
    process: [
      {
        step: "01",
        title: "Brief et collecte des informations",
        text: "Compréhension de votre activité, vos objectifs et votre audience, puis récupération des informations nécessaires sur vos réseaux sociaux et vos campagnes publicitaires lorsqu’elles existent.",
      },
      {
        step: "02",
        title: "Diagnostic & analyse",
        text: "Analyse de votre présence digitale, de votre contenu, de votre positionnement, de la concurrence et de vos performances publicitaires disponibles.",
      },
      {
        step: "03",
        title: "Construction de la stratégie",
        text: "Élaboration des recommandations, de la stratégie de contenu, des axes Meta Ads et du plan d’action personnalisé.",
      },
      {
        step: "04",
        title: "Restitution stratégique",
        text: "Présentation du diagnostic, explication des recommandations et définition des prochaines étapes lors d’un échange de 30 à 60 minutes.",
      },
    ],
    faq: [
      { q: "Le diagnostic fonctionne-t-il uniquement sur Instagram ?", a: "L’analyse se concentre principalement sur Instagram, mais prend également en compte votre stratégie digitale globale et vos autres canaux de communication." },
      { q: "Analysez-vous également les campagnes Meta Ads ?", a: "Oui. Nous analysons vos campagnes publicitaires existantes lorsque les informations nécessaires sont disponibles. Nous identifions les points d’amélioration et formulons des recommandations stratégiques adaptées à vos objectifs." },
      { q: "Que se passe-t-il après la restitution ?", a: "Vous repartez avec un document stratégique complet et un plan d’action concret. Vous pouvez appliquer les recommandations vous-même ou faire appel à Nabi Agency pour vous accompagner dans leur mise en œuvre." },
      { q: "Dois-je déjà avoir des campagnes publicitaires actives ?", a: "Non. Si vous n’avez jamais lancé de publicité, nous pouvons travailler sur une stratégie de départ adaptée à votre activité, votre audience et votre budget." },
      { q: "Combien de temps faut-il prévoir de mon côté ?", a: "Quelques informations sur votre activité, vos objectifs et vos accès ou données nécessaires à l’analyse. Une session de restitution de 30 à 60 minutes est également prévue." },
    ],
    cta: { label: "Analyser mon activité", hint: "Recevez votre diagnostic complet" },
    accent: "violet",
    tags: ["Stratégie", "Meta Ads", "Diagnostic"],
  },

  {
    slug: "social-media-management",
    number: "02",
    name: "Social Media Management",
    shortName: "Social Media Management",
    family: "digital",
    familyName: "Gestion & communication digitale",
    kicker: "Stratégie · Production · Community management · Reporting",
    promise: "Déléguez votre communication. Accélérez votre visibilité.",
    secondPromise: "Présence digitale premium. 0 % de charge mentale.",
    summary:
      "Vos réseaux sociaux gérés de A à Z : stratégie, production, publication, modération et suivi, avec un rythme clair et un contenu à la hauteur de votre marque.",
    priceLabel: "À partir de 2 000 MAD / mois",
    priceNote: "Trois formules mensuelles · Engagement de 3 mois",
    delay: "Mise en place opérationnelle sous 5 jours",
    audience: [
      "Les PME et boutiques qui veulent une présence régulière sans y passer leurs soirées.",
      "Les restaurants et hôtels qui ont besoin de contenus qui donnent envie.",
      "Les startups et marques qui construisent leur image.",
      "Les entreprises de services qui veulent être trouvées et comprises.",
    ],
    problem: {
      title: "Vos réseaux sociaux occupent vos journées sans construire votre marque.",
      text:
        "Entre deux publications improvisées, les messages qui restent sans réponse et le manque de recul, la présence digitale devient une charge. Elle produit pourtant rarement l’image et la confiance attendues.",
      points: [
        "Publication irrégulière, dépendante du temps disponible.",
        "Contenus qui ne reflètent pas le niveau réel de l’entreprise.",
        "Messages et commentaires traités en retard.",
        "Aucune lecture des résultats, donc aucune amélioration.",
      ],
    },
    solution: {
      title: "Une communication pilotée, pas improvisée.",
      text:
        "Nous prenons en charge la stratégie, la production et l’animation de vos réseaux sociaux. Vous validez le cap, nous exécutons le quotidien.",
      points: [
        "Un diagnostic et un calendrier éditorial validés ensemble.",
        "Des contenus produits sur site lors de votre Content Session.",
        "Une modération des interactions selon votre formule.",
        "Un suivi mensuel des performances disponibles, avec des ajustements.",
      ],
    },
    includes: [
      {
        title: "Stratégie & production",
        items: [
          "Diagnostic stratégique et définition des objectifs.",
          "Création de contenus : Reels, Stories et carrousels.",
          "Copywriting et légendes adaptées à chaque publication.",
          "Planification mensuelle et calendrier éditorial.",
        ],
      },
      {
        title: "Gestion & croissance",
        items: [
          "Réponses aux messages selon le pack choisi.",
          "Gestion des commentaires et modération.",
          "Suivi des performances et reporting mensuel.",
          "Optimisation stratégique d’un mois à l’autre.",
        ],
      },
      {
        title: "Bonus Content Session",
        items: [
          "Une séance photo et vidéo sur site, incluse selon le pack.",
          "Les contenus tournés alimentent directement vos publications du mois.",
        ],
      },
    ],
    deliverables: [
      "Publications prêtes à diffuser, selon la formule",
      "Reels, Stories et carrousels",
      "Légendes et copywriting",
      "Calendrier éditorial mensuel",
      "Gestion des interactions incluse selon le pack",
      "Reporting mensuel et recommandations",
    ],
    packs: [
      {
        name: "Starter",
        price: "2 000 MAD",
        unit: "/ mois",
        tagline: "Maintenir une image professionnelle.",
        features: [
          "8 publications par mois",
          "8 heures de Content Session",
          "Community management standard du lundi au vendredi",
          "Calendrier éditorial et légendes",
        ],
      },
      {
        name: "Growth",
        price: "3 300 MAD",
        unit: "/ mois",
        tagline: "Attirer de nouveaux clients et renforcer votre présence.",
        features: [
          "12 publications par mois",
          "16 heures de Content Session",
          "Community management prioritaire avec gestion des interactions",
          "Reporting mensuel et optimisation",
        ],
        featured: true,
      },
      {
        name: "Premium",
        price: "5 500 MAD",
        unit: "/ mois",
        tagline: "Développer une présence digitale plus complète.",
        features: [
          "16 publications par mois",
          "24 heures de Content Session",
          "Community management Premium",
          "Suivi renforcé et optimisation stratégique",
        ],
      },
    ],
    pricingNote:
      "Engagement de 3 mois. Formule sans engagement : supplément de 200 MAD par mois. Les volumes inclus et le niveau de community management sont confirmés dans le devis.",
    process: [
      { step: "01", title: "Audit et validation stratégique", text: "Nous analysons votre situation et validons ensemble le positionnement et le rythme de publication." },
      { step: "02", title: "Shooting / Content Session sur site", text: "Nous produisons sur place les photos et vidéos du mois." },
      { step: "03", title: "Montage et copywriting", text: "Les contenus sont montés, rédigés et programmés selon le calendrier." },
      { step: "04", title: "Publication et modération", text: "Nous publions, répondons et suivons les performances." },
    ],
    faq: [
      { q: "Que comprend exactement le community management ?", a: "La réponse aux messages et la gestion des commentaires sont incluses selon la formule choisie. Le niveau précis (horaires, volume, priorité) est confirmé dans le devis pour éviter toute ambiguïté." },
      { q: "Puis-je arrêter quand je veux ?", a: "Les formules sont prévues sur un engagement de 3 mois, le temps de produire et d’ajuster une communication cohérente. Une formule sans engagement est disponible avec un supplément de 200 MAD par mois." },
      { q: "Qui valide les contenus ?", a: "Vous gardez la main : chaque calendrier et chaque contenu sont validés avant publication. Nous recommandons un point de validation par mois." },
      { q: "Les photos sont-elles réalisées chez moi ?", a: "Oui, la Content Session incluse se déroule sur site afin de produire des visuels authentiques de votre activité." },
    ],
    cta: { label: "Je souhaite déléguer mes réseaux sociaux", hint: "Choisissez la formule adaptée à votre rythme" },
    accent: "ink",
    tags: ["Social Media", "Contenu", "Community management"],
  },

  {
    slug: "nabi-content-session",
    number: "05",
    name: "Nabi Content Session",
    shortName: "Content Session",
    family: "digital",
    familyName: "Gestion & communication digitale",
    kicker: "Shooting · Reels · Carrousels · Content Kit",
    promise: "Votre contenu. Créé. Monté. Prêt à poster.",
    secondPromise: "Vous n’avez plus à réfléchir à quoi poster.",
    summary:
      "Une session de production clé en main : nous préparons, tournons et livrons vos photos, Reels et carrousels montés, légendés et prêts à publier.",
    priceLabel: "À partir de 1 490 MAD",
    priceNote: "Trois formules · Livraison sous 72 heures après la session",
    delay: "Contenus livrés sous 72 heures après la session",
    audience: [
      "Les marques qui veulent publier régulièrement sans produire elles-mêmes.",
      "Les commerces qui ont besoin de visuels à jour et authentiques.",
      "Les entrepreneurs qui manquent de temps pour penser leurs contenus.",
      "Les entreprises qui veulent tester un rythme de production avant d’aller plus loin.",
    ],
    problem: {
      title: "Le vrai frein, c’est souvent de savoir quoi poster.",
      text:
        "Une publication demande une idée, un angle, un visuel, une légende et le bon format. Résultat : on repousse, on recycle, ou on publie des contenus qui ne servent pas le business.",
      points: [
        "Des semaines entières sans publication, puis une série de rattrapage.",
        "Des photos prises à la va-vite, sans direction visuelle.",
        "Des légendes qui décrivent au lieu de vendre.",
        "Des contenus qui ne correspondent pas au format des plateformes.",
      ],
    },
    solution: {
      title: "Un mois de contenu, produit en une session.",
      text:
        "Nous préparons la session en amont (objectifs, scripts, hooks, moodboard), nous tournons sur place, puis nous livrons des contenus montés et légendés. Vous n’avez plus qu’à publier.",
      points: [
        "Un contenu pensé pour votre marque, pas une série de photos génériques.",
        "Reels et carrousels adaptés aux formats des plateformes.",
        "Des légendes prêtes à utiliser, cohérentes avec votre ton.",
        "Un Content Kit pour organiser et planifier vos publications.",
      ],
    },
    includes: [
      {
        title: "01 — Stratégie",
        items: [
          "Objectifs, marque et direction créative.",
          "Définition des formats et des messages prioritaires.",
        ],
      },
      {
        title: "02 — Préparation",
        items: [
          "Scripts, hooks et moodboard.",
          "Organisation de la session et repérage des prises.",
        ],
      },
      {
        title: "03 — Production",
        items: [
          "Shooting photo et vidéo sur site.",
          "Captation des moments nécessaires aux Reels et carrousels.",
        ],
      },
      {
        title: "04 — Livraison",
        items: [
          "Contenus montés, légendés et prêts à publier.",
          "Content Kit complet pour organiser la diffusion.",
        ],
      },
    ],
    deliverables: [
      "Publications prêtes à poster, selon la formule",
      "Reels montés",
      "Carrousels photo",
      "Légendes rédigées",
      "Content Kit complet",
    ],
    packs: [
      {
        name: "Essentiel",
        price: "1 490 MAD",
        tagline: "Le socle d’un mois de contenu.",
        features: [
          "4 publications",
          "1 Reel monté",
          "3 carrousels",
          "Content Kit complet",
          "4 légendes",
        ],
      },
      {
        name: "Signature",
        price: "2 490 MAD",
        tagline: "Un rythme qui installe votre présence.",
        features: [
          "9 publications",
          "3 Reels montés",
          "6 carrousels",
          "Content Kit complet",
          "9 légendes",
        ],
        featured: true,
      },
      {
        name: "Studio Pro",
        price: "4 990 MAD",
        tagline: "Une production complète, double regard.",
        features: [
          "12 publications selon la fiche produit",
          "4 Reels montés",
          "9 carrousels",
          "Deux photographes",
          "Content Kit complet et 12 légendes",
        ],
        note: "La composition détaillée du pack Studio Pro est confirmée lors du devis.",
      },
    ],
    pricingNote:
      "Les contenus sont livrés sous 72 heures après la session. Les formules se réservent à la session ; elles peuvent être combinées avec un accompagnement mensuel.",
    process: [
      { step: "01", title: "Stratégie", text: "Objectifs, marque et direction créative." },
      { step: "02", title: "Préparation", text: "Scripts, hooks et moodboard." },
      { step: "03", title: "Production", text: "Shooting photo et vidéo, captation." },
      { step: "04", title: "Livraison", text: "Contenus montés, légendés et prêts à publier sous 72 heures." },
    ],
    faq: [
      { q: "Où se déroule la session ?", a: "Sur site, chez vous ou dans un lieu cohérent avec votre univers. La préparation en amont permet de prévoir les plans et les moments à capter." },
      { q: "Qui écrit les légendes ?", a: "Nous rédigeons les légendes incluses dans votre formule, dans le ton validé ensemble. Vous pouvez les ajuster avant publication." },
      { q: "Puis-je publier à mon rythme ?", a: "Oui. Les contenus vous appartiennent : vous publiez quand vous le souhaitez. Le calendrier du Content Kit vous aide à répartir les publications." },
      { q: "Est-ce compatible avec Social Media Management ?", a: "Oui. La Content Session est incluse comme bonus dans les formules Social Media Management, et peut aussi être réservée seule." },
    ],
    cta: { label: "Réserver ma Content Session", hint: "Un mois de contenu, en une session" },
    accent: "lilac",
    tags: ["Vidéo", "Photo", "Reels"],
  },

  {
    slug: "nabi-event-session",
    number: "01",
    name: "Nabi Event Session",
    shortName: "Event Session",
    family: "evenement",
    familyName: "Production événementielle",
    kicker: "Captation · Montage · Après-événement",
    promise:
      "Nous vous accompagnons dans les coulisses de vos événements afin de transformer les meilleurs moments en contenus professionnels prêts à publier.",
    summary:
      "Une couverture sur place, des coulisses aux moments forts, transformée en galerie photo et en vidéos prêtes à publier sur les réseaux sociaux.",
    priceLabel: "2 290 MAD",
    priceNote: "Couverture jusqu’à 8 heures · Heure supplémentaire : 490 MAD",
    delay: "Livraison annoncée sous 48 heures après l’événement",
    audience: [
      "Les entreprises qui organisent un événement et veulent le prolonger en ligne.",
      "Les associations et organisateurs sportifs qui ont besoin d’archives et de contenus.",
      "Les marques qui activent un stand, un lancement ou une inauguration.",
      "Les organisateurs de conférences et de salons professionnels.",
    ],
    problem: {
      title: "Un événement réussi ne vaut que si on le raconte.",
      text:
        "Le jour J, tout est pris par la logistique. Les photos finissent sur un téléphone, les vidéos ne sont pas montées, et l’énergie de l’événement disparaît des réseaux quelques jours plus tard.",
      points: [
        "Des moments forts capturés au hasard, sans ligne directrice.",
        "Des contenus publiés trop tard, quand l’attention est retombée.",
        "Des partenaires et intervenants absents des contenus.",
        "Aucune archive exploitable pour les communications suivantes.",
      ],
    },
    solution: {
      title: "Une équipe en coulisses, des contenus dès le lendemain.",
      text:
        "Nous préparons la couverture avec vous, nous sommes présents sur place pour capter l’essentiel, puis nous livrons une sélection photo et des vidéos adaptées aux formats des réseaux sociaux.",
      points: [
        "Un brief avant l’événement pour identifier les moments clés.",
        "Une couverture discrète, sans perturber le déroulé.",
        "Des formats verticaux pensés pour Instagram, TikTok et Facebook.",
        "Des contenus disponibles rapidement, pendant que l’événement vit encore.",
      ],
    },
    includes: [
      {
        title: "Préparation",
        items: [
          "Brief avant l’événement et compréhension des objectifs.",
          "Identification des moments importants et des intervenants.",
          "Préparation des contenus souhaités.",
        ],
      },
      {
        title: "Couverture",
        items: [
          "Jusqu’à 8 heures sur site.",
          "Captation photographique et vidéos verticales.",
          "Coulisses, moments forts et ambiance générale.",
          "Interactions avec le public, mise en avant des partenaires et intervenants.",
        ],
      },
      {
        title: "Post-production",
        items: [
          "Sélection des photographies et retouches légères.",
          "Montage vidéo et adaptation mobile-first.",
          "Optimisation pour les réseaux sociaux.",
        ],
      },
    ],
    deliverables: [
      "Galerie photo optimisée",
      "3 à 4 vidéos prêtes à publier selon les contenus capturés",
      "Trend Video",
      "Event Recap",
      "Aftermovie",
      "Formats adaptés à Instagram, TikTok et Facebook",
    ],
    pricingNote:
      "Couverture jusqu’à 8 heures : 2 290 MAD. Heure supplémentaire : 490 MAD. Frais de déplacement communiqués selon le projet et la localisation.",
    process: [
      { step: "01", title: "Brief événement", text: "Objectifs, déroulé, moments clés, intervenants et demandes spécifiques." },
      { step: "02", title: "Couverture sur site", text: "Présence terrain jusqu’à 8 heures, captation photo et vidéo." },
      { step: "03", title: "Post-production", text: "Sélection, retouches et montage des formats prioritaires." },
      { step: "04", title: "Livraison", text: "Galerie et vidéos prêtes à publier, sous 48 heures selon les volumes captés." },
    ],
    faq: [
      { q: "Quels types d’événements couvrez-vous ?", a: "Les événements sportifs, tournois et compétitions, conférences et séminaires, lancements de produits, inaugurations, événements d’entreprise ou associatifs, salons professionnels et activations de marque." },
      { q: "Combien de vidéos sont livrées ?", a: "3 à 4 vidéos prêtes à publier selon les contenus capturés : Trend Video, Event Recap et Aftermovie en priorité. Le nombre exact est confirmé avec le devis." },
      { q: "Intervenez-vous en dehors de votre ville ?", a: "Oui. Les frais de déplacement sont communiqués selon la localisation et l’organisation de l’événement." },
      { q: "Que se passe-t-il si l’événement dure plus de 8 heures ?", a: "Chaque heure supplémentaire est facturée 490 MAD. Nous planifions les temps forts avec vous pour concentrer la couverture là où elle compte le plus." },
    ],
    cta: { label: "Organiser la couverture de mon événement", hint: "Parlons de votre événement" },
    accent: "violet",
    tags: ["Événementiel", "Vidéo", "Aftermovie"],
  },

  {
    slug: "nabi-print-visuals",
    number: "04",
    name: "Nabi Print & Visuals",
    shortName: "Print & Visuals",
    family: "print",
    familyName: "Communication physique",
    kicker: "Design · Impression · Supports de marque",
    promise:
      "Votre identité ne s’arrête pas à l’écran. Donnez vie à votre marque à travers des supports de communication professionnels.",
    summary:
      "Cartes de visite, flyers, menus, affiches, roll-ups ou packaging : des supports conçus avec rigueur et, si vous le souhaitez, imprimés.",
    priceLabel: "À partir de 150 MAD",
    priceNote: "Conception de carte de visite / carte NFC · Impression sur devis",
    delay: "Délai communiqué avec le devis selon les supports",
    audience: [
      "Les restaurants, cafés et hôtels qui soignent l’expérience sur place.",
      "Les boutiques et commerces qui veulent être crédibles en point de vente.",
      "Les entreprises de services et freelances qui remettent des supports.",
      "Les organisateurs d’événements qui ont besoin de signalétique et d’affiches.",
    ],
    problem: {
      title: "Un support mal conçu coûte plus cher qu’il ne rapporte.",
      text:
        "Une carte de visite imprimée trop petite, un menu illisible, une affiche qui reprend un visuel de stock : le support physique reste souvent le dernier contact tangible avec votre marque. Il doit être à la hauteur.",
      points: [
        "Des supports réalisés au coup par coup, sans cohérence d’ensemble.",
        "Des fichiers mal préparés qui compliquent l’impression.",
        "Des supports qui ne disent pas clairement ce que vous faites.",
        "Un décalage entre votre image digitale et votre image en point de vente.",
      ],
    },
    solution: {
      title: "Une conception pensé pour être vue, lue et gardée.",
      text:
        "Nous concevons vos supports à partir de votre charte visuelle, de votre logo et de vos objectifs. Si vous choisissez l’impression, nous préparons les fichiers et coordonnons la production.",
      points: [
        "Une cohérence graphique avec votre identité digitale.",
        "Des supports lisibles, hiérarchisés et adaptés à leur usage.",
        "Des fichiers prêts à imprimer.",
        "Des QR codes ou cartes NFC pour relier le physique au digital.",
      ],
    },
    includes: [
      {
        title: "Supports conçus",
        items: [
          "Cartes de visite et cartes NFC.",
          "Flyers, dépliants et brochures.",
          "Roll-ups et kakémonos.",
          "Affiches et posters.",
          "Menus, packaging, étiquettes et portfolios.",
        ],
      },
      {
        title: "Processus",
        items: [
          "01 — Stratégie et brief : identité, cible et objectif du support.",
          "02 — Direction artistique : création adaptée à votre charte, vos couleurs, votre typographie et votre logo.",
          "03 — Impression et qualité : préparation des fichiers et coordination des imprimeurs partenaires.",
        ],
      },
    ],
    deliverables: [
      "Fichiers numériques JPG / PNG",
      "Fichiers prêts à imprimer",
      "Supports physiques lorsque l’impression est commandée",
    ],
    designPrices: [
      { label: "Carte de visite / carte NFC", price: "150 MAD" },
      { label: "Flyer A5 / A4", price: "190 MAD" },
      { label: "Dépliant trois volets", price: "290 MAD" },
      { label: "Roll-up", price: "300 MAD" },
      { label: "Packaging", price: "à partir de 800 MAD" },
      { label: "Portfolio (jusqu’à 8 pages)", price: "150 à 250 MAD", note: "selon le nombre de pages" },
      { label: "Refonte d’un portfolio", price: "à partir de 300 MAD", note: "+ 100 MAD de frais fixes" },
      { label: "Affiche / poster", price: "270 MAD" },
      { label: "Menu standard (jusqu’à 4 pages)", price: "330 MAD" },
    ],
    printPrices: [
      { label: "1 000 cartes de visite", price: "400 MAD" },
      { label: "1 000 flyers A5", price: "490 MAD" },
      { label: "Dépliants", price: "à partir de 350 MAD" },
      { label: "Roll-up (impression)", price: "550 MAD" },
      { label: "Packaging", price: "dès 800 MAD", note: "design · impression 2 MAD par étiquette" },
      { label: "Affiches A3 — 100 exemplaires", price: "500 MAD" },
      { label: "Menus imprimés", price: "sur devis", note: "selon les matières et finitions" },
      { label: "Portfolio (conception + impression)", price: "sur devis", note: "devis vérifié avant publication" },
    ],
    printPacks: [
      { name: "Pack lancement local", composition: "Carte de visite + flyer A5", design: "290 MAD", ready: "790 MAD", note: "Formule clé en main : 1 000 cartes + 1 000 flyers" },
      { name: "Pack visibilité événement / vitrine", composition: "Affiche A3 + flyer A5 + carte de visite", design: "490 MAD", ready: "1 190 MAD", note: "Formule clé en main incluant l’impression" },
      { name: "Pack food & restauration", composition: "Menu 4 pages + flyer promotionnel + carte de visite", design: "550 MAD", ready: "sur devis", note: "Impression selon les matières et finitions" },
    ],
    pricingNote:
      "Pack sur-mesure : −10 % dès deux services combinés, −15 % à partir de trois services. Les tarifs d’impression dépendent des quantités, matières et finitions ; ils sont confirmés sur devis.",
    process: [
      { step: "01", title: "Stratégie et brief", text: "Analyse de l’identité, de la cible et de l’objectif du support." },
      { step: "02", title: "Direction artistique", text: "Création graphique adaptée à votre charte visuelle, vos couleurs, votre typographie et votre logo." },
      { step: "03", title: "Impression et qualité", text: "Préparation des fichiers, gestion technique et coordination des imprimeurs partenaires." },
      { step: "04", title: "Livraison", text: "Fichiers numériques et prêts à imprimer ; supports physiques lorsque l’impression est commandée." },
    ],
    faq: [
      { q: "La conception seule est-elle possible ?", a: "Oui. Vous pouvez commander uniquement le design et recevoir des fichiers JPG/PNG ainsi que les fichiers prêts à imprimer. L’impression est une option séparée.", },
      { q: "Les cartes NFC sont-elles incluses dans le tarif ?", a: "Le tarif de 150 MAD couvre la conception de la carte de visite ou de la carte NFC. Le support physique et l’encodage éventuel sont confirmés dans le devis." },
      { q: "Quels formats de fichiers vais-je recevoir ?", a: "Des fichiers JPG/PNG pour le digital et des fichiers prêts à imprimer. Selon les supports, les fichiers sources peuvent être ajoutés sur demande." },
      { q: "Puis-je combiner plusieurs supports ?", a: "Oui, et c’est souvent plus cohérent. Le pack sur-mesure applique une remise de 10 % dès deux services, et de 15 % à partir de trois." },
    ],
    cta: { label: "Créer mes supports de communication", hint: "Conception ou formule clé en main" },
    accent: "ink",
    tags: ["Branding", "Print", "Design"],
  },
];

const ORDER = [
  "nabi-event-session",
  "social-media-management",
  "nabi-diagnostic-strategy",
  "nabi-print-visuals",
  "nabi-content-session",
] as const;

/** Ordre d’affichage : Événementiel, Social, Diagnostic, Print, Content. */
export const OFFERS: Offer[] = ORDER.map((slug) => OFFER_DATA.find((offer) => offer.slug === slug)!);

export const getOffer = (slug: string) => OFFERS.find((offer) => offer.slug === slug);
export const getOffersByFamily = (family: FamilySlug) => OFFERS.filter((offer) => offer.family === family);