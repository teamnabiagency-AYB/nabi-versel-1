/**
 * Études de cas clients.
 * RÈGLE ABSOLUE : rien ici ne doit être inventé.
 * Chaque chiffre provient d’un reporting produit par NABI Agency
 * (Instagram Insights du compte du client), chaque mission est réelle.
 * Ne jamais mélanger deux clients, ne jamais extrapoler un indicateur.
 */

export type ProjectStatus = "publie" | "modele";

export type ProjectMetric = {
  label: string;
  /** Valeur exacte telle qu’observée, déjà formatée (ex. « 62K », « +127 % »). */
  value: string;
  /** Précision de lecture ou périmètre de l’indicateur. */
  detail?: string;
  /** true si l’indicateur est une évolution (hausse/baisse) et non un volume. */
  delta?: boolean;
};

export type ProjectMedia = {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

export type ProjectCover = ProjectMedia & {
  /** Cadrage appliqué au visuel de couverture. */
  position?: string;
};

export type ProjectVideo = {
  src: string;
  poster: string;
  title: string;
  label: string;
  /** Durée affichée, uniquement si elle a été mesurée sur le fichier livré. */
  duration?: string;
};

/** Édition du portfolio : cadence de publication, montrée sur les cartes. */
export const PROJECT_EDITION = "Édition 2026";

export type Project = {
  slug: string;
  /** Nom public du client (jamais un nom d’emprunt). */
  client: string;
  /** Descriptif court fourni par le client. */
  tagline?: string;
  title: string;
  /** Accroche éditoriale affichée sous le titre. */
  lead?: string;
  sector: string;
  /** Période exacte de la mission. Vide pour un modèle de structure. */
  period: string;
  categories: string[];
  offer: string;
  offerSlug: string;
  /** Situation initiale observée. */
  context: string;
  /** Objectif confié par le client. */
  objective: string;
  /** Travail créatif et stratégique réalisé par NABI. */
  creative: { title: string; text: string }[];
  services: string[];
  deliverables?: string[];
  /** Indicateurs vérifiés, issus du reporting. Vide si aucun chiffre n’est vérifiable. */
  metrics?: ProjectMetric[];
  /** Source précise des indicateurs. */
  source?: string;
  /** Lecture du reporting, sans en modifier les chiffres. */
  insight?: string;
  /** Éléments déjà en notre possession (identité, comptes, création). */
  assets?: string[];
  status: ProjectStatus;
  /** Mention affichée quand l’étude de cas est un modèle et non un client réel. */
  modelNote?: string;
  /** Logo réel du client. Absent sur un modèle de structure. */
  logo?: { src: string; alt: string; width: number; height: number };
  /** Photo de couverture réelle, quand la composition le permet. */
  cover?: ProjectCover;
  /** Précision affichée quand la couverture est une planche éditoriale et non une photo. */
  coverNote?: string;
  /** Thème dominant du visuel : colore l'écran de chargement d'une tuile. */
  dominant?: string;
  /** Libellé court de la famille de projet, affiché au-dessus du nom sur la carte. */
  discipline?: string;
  /** Familles d’événements couvertes par la prestation (modèle de structure). */
  eventTypes?: string[];
  /** Galerie de production livrée pour la mission. */
  gallery?: {
    /** Titre de la galerie. « L'événement, en images. » pour une couverture. */
    title?: string;
    images: ProjectMedia[];
    video?: ProjectVideo;
  };
  palette: { from: string; to: string; ink: string };
  summary: string;
};

export const PROJECTS: Project[] = [
  {
    slug: "blindside-communication-instagram",
    client: "Blindside",
    tagline: "Skate shop · Casablanca",
    title: "Donner vie à une vision",
    lead: "De la vision à la reconnaissance.",
    sector: "Sport & Lifestyle",
    discipline: "Stratégie digitale & Accompagnement de marque",
    period: "Septembre – octobre 2025",
    categories: ["Social Media Management", "Stratégie digitale", "Production vidéo"],
    offer: "Social Media Management",
    offerSlug: "social-media-management",
    context:
      "Nous avons accompagné Blindside dans le développement de son univers et de sa présence digitale, avec une ambition : donner vie au projet, construire une identité forte et faire rayonner son univers dans la culture skate et lifestyle. À travers notre accompagnement en communication digitale, le reporting et nos recommandations stratégiques, nous avons contribué à structurer sa présence et à valoriser son positionnement. Cette aventure a notamment été marquée par une belle reconnaissance : Blindside a remporté le trophée « Coup de cœur » à l’Africa Sport Expo.",
    objective:
      "Une ambition devenue une réalité, et une reconnaissance qui marque une étape importante dans l’histoire de Blindside.",
    creative: [
      {
        title: "Notre contribution",
        text: "Accompagnement en communication digitale, analyse et reporting de la présence en ligne, recommandations stratégiques, valorisation de l’identité et de l’univers de la marque.",
      },
    ],
    services: [
      "Accompagnement en communication digitale",
      "Analyse et reporting de la présence en ligne",
      "Recommandations stratégiques",
      "Valorisation de l’identité et de l’univers de la marque",
      "Accompagnement de son développement et de sa visibilité",
    ],
    metrics: [
      { label: "Vues de contenus", value: "62K", detail: "1,1K followers sur la période", delta: false },
      { label: "Vues de non-followers", value: "66 %", detail: "Part de l’audience non abonnée", delta: false },
      { label: "Évolution des vues", value: "+127 %", detail: "Par rapport à la période précédente", delta: true },
      { label: "Taux d’engagement", value: "10,5 %", detail: "Likes, commentaires et partages", delta: false },
    ],
    source:
      "Reporting de communication Blindside, septembre et octobre 2025. Indicateurs relevés sur Instagram Insights du compte client.",
    insight:
      "Sur la période, ce sont les vidéos avec voix off et les contenus en collaboration qui génèrent le plus d’engagement. Le reporting recommande donc de développer ce format plutôt que de multiplier les publications produit.",
    assets: ["Compte Instagram", "Univers visuel et photographies boutique"],
    status: "publie",
    cover: {
      src: "/media/photos/blindside-cover.avif",
      alt: "Collage de la production Blindside : captation du Rider Of The Month, remise du trophée Coup de cœur à l’Africa Sport Expo et sélection de skateboards",
      width: 940,
      height: 788,
      position: "50% 42%",
    },
    coverNote: "Planche de nos contenus produits pour Blindside.",
    dominant: "#3b2a1f",
    logo: {
      src: "/media/clients/blindside.png",
      alt: "Blindside, skate shop",
      width: 193,
      height: 74,
    },
    palette: { from: "#1c0a26", to: "#8c19b9", ink: "#f2f1ed" },
    summary: "De la vision à la reconnaissance : un accompagnement de marque pour une figure de la culture skate et lifestyle.",
  },
  {
    slug: "shera-yaz-strategie-instagram",
    client: "Shera’Yaz",
    tagline: "Mode marocaine · Sur-mesure & artisanat",
    title: "Révéler le potentiel d’une marque à travers le contenu",
    lead: "D’une présence visuelle classique à une image de marque plus travaillée et cohérente.",
    sector: "Mode & Artisanat",
    discipline: "Création de contenu",
    period: "Mars 2025",
    categories: ["Création de contenu", "Social Media Management"],
    offer: "Nabi Content Session",
    offerSlug: "nabi-content-session",
    context:
      "À travers notre expertise en création de contenu, nous avons accompagné Shera’Yaz dans la valorisation de son univers, en travaillant la direction artistique, la mise en scène des produits et la création de visuels adaptés aux réseaux sociaux.",
    objective:
      "Transformer le contenu en un véritable outil de valorisation de la marque et renforcer son image auprès de son audience.",
    creative: [
      {
        title: "Notre approche",
        text: "Analyse de la présence visuelle existante, définition d’une direction artistique, création de contenus photo et vidéo, valorisation des produits et de l’identité de marque, harmonisation de l’univers visuel sur Instagram.",
      },
    ],
    services: [
      "Analyse de la présence visuelle existante",
      "Définition d’une direction artistique",
      "Création de contenus photo et vidéo",
      "Valorisation des produits et de l’identité de marque",
      "Harmonisation de l’univers visuel sur Instagram",
    ],
    metrics: [
      { label: "Croissance des abonnés", value: "+ 4 %", detail: "+ 500 nouveaux abonnés sur le mois", delta: true },
      { label: "Portée totale", value: "92 701", detail: "Dont 64 % via publicités", delta: false },
      { label: "Comptes atteints", value: "+ 9 116,6 %", detail: "43 779 comptes sur la période", delta: true },
      { label: "Taux d’engagement", value: "32,79 %", detail: "Likes, commentaires, enregistrements et partages", delta: false },
    ],
    source:
      "Reporting de stratégie de communication Shera’Yaz, mars 2025. Indicateurs relevés sur Instagram Insights du compte client.",
    insight:
      "Le reporting met en évidence un point de fragilité : la portée dépend encore largement des publicités. Il recommande de renforcer l’engagement organique et d’instaurer un circuit de validation clair, afin de retrouver une régularité de publication.",
    assets: ["Univers visuel et feed Instagram", "Photographies produits et sur-mesure"],
    status: "publie",
    cover: {
      src: "/media/photos/shera-yaz-cover.avif",
      alt: "Planche Shera’Yaz avant / après : deux grilles Instagram comparées, feed amateur face au feed professionnel issu du shooting éditorial",
      width: 1200,
      height: 1501,
      position: "50% 50%",
    },
    coverNote: "Planche éditoriale de notre accompagnement Shera’Yaz.",
    dominant: "#f0e9e1",
    logo: {
      src: "/media/clients/shera-yaz.png",
      alt: "Shera’Yaz, be unique",
      width: 295,
      height: 168,
    },
    palette: { from: "#b87ce2", to: "#f2f1ed", ink: "#161616" },
    summary: "Une direction artistique et une production de contenus qui transforment une présence visuelle classique en image de marque cohérente.",
  },
  {
    slug: "help-mariage-community",
    client: "Help Mariage",
    tagline: "Wedding Tech",
    title: "Faire vivre une communauté de futures mariées",
    lead: "Accompagner une communauté de plus de 36 000 abonnés autour de l’un des moments les plus importants de leur vie : le mariage.",
    sector: "Wedding Tech",
    discipline: "Social Media Management & Content Creation",
    period: "2026",
    categories: ["Social Media Management", "Création de contenu"],
    offer: "Social Media Management",
    offerSlug: "social-media-management",
    context:
      "Chez Nabi Agency, nous prenons en charge l’animation et la gestion du compte Instagram Help Mariage Maroc à travers une stratégie de contenu pensée pour inspirer, informer et engager les futures mariées. De la création de publications et de stories à l’organisation de giveaways, nous développons des contenus variés autour du mariage marocain : conseils, inspirations, décoration, tendances et partage d’expériences.",
    objective:
      "Faire d’Instagram un véritable espace d’inspiration, d’échange et d’entraide pour les futures mariées au Maroc.",
    creative: [
      {
        title: "Notre mission",
        text: "Gestion et animation du compte Instagram, création de publications et de contenus visuels, conception de stories interactives et éducatives, organisation de jeux concours et giveaways.",
      },
      {
        title: "Une ligne éditoriale dédiée",
        text: "Création de contenus inspirants autour du mariage marocain, animation et engagement de la communauté au quotidien.",
      },
      {
        title: "Un espace d’entraide",
        text: "Un compte pensé comme un lieu d’inspiration, d’échange et d’entraide pour les futures mariées au Maroc.",
      },
    ],
    services: [
      "Gestion et animation du compte Instagram",
      "Création de publications et de contenus visuels",
      "Conception de stories interactives et éducatives",
      "Organisation de jeux concours et giveaways",
      "Création de contenus inspirants autour du mariage marocain",
      "Animation et engagement de la communauté",
    ],
    status: "publie",
    cover: {
      src: "/media/photos/help-mariage-cover.avif",
      alt: "Planche Help Mariage Maroc : téléphone affichant le compte Instagram, visuels de tendances mariage, inspirations et giveaway",
      width: 1200,
      height: 1600,
      position: "50% 50%",
    },
    coverNote: "Planche éditoriale de notre accompagnement Help Mariage.",
    dominant: "#f4ece4",
    logo: {
      src: "/media/clients/make-my-day.png",
      alt: "Make my Day by Help Mariage",
      width: 189,
      height: 142,
    },
    palette: { from: "#8c19b9", to: "#e9d9f5", ink: "#161616" },
    summary: "L’animation du compte Instagram Help Mariage Maroc : contenus inspirants, stories, giveaways et une communauté engagée.",
  },
];

export const getProject = (slug: string) => PROJECTS.find((project) => project.slug === slug);

export const PROJECT_CATEGORIES = [
  "Stratégie digitale",
  "Création de contenu",
  "Social Media Management",
];