/**
 * Registre central des médias.
 * Les visuels sans légende sont des illustrations de prestation, à l’exception
 * de la photo d’accueil fournie par l’agence. Ils ne représentent ni missions
 * ni clients de Nabi Agency, qu’ils proviennent d’Unsplash ou de fichiers
 * fournis par l’agence. Une légende explicite signale un visuel de production
 * NABI.
 */

export type Photo = {
  src: string;
  /** Variante recadrée pour les cartes du site, quand le visuel source est trop chargé. */
  cardSrc?: string;
  alt: string;
  /** Cadrage de la carte ou du visuel au format standard. */
  position?: string;
  /** Cadrage spécifique au bandeau large des pages offre. */
  bannerPosition?: string;
  caption?: string;
};

export const PHOTOS = {
  hero: {
    src: "/media/photos/hero-gitex.avif",
    alt: "Deux personnes devant le mur du salon GITEX Africa Morocco 2026",
  },
  aboutTeam: {
    src: "/media/photos/about-team-gitex.avif",
    alt: "Deux membres de Nabi Agency devant le mur GITEX Africa Morocco 2026",
  },
  production: {
    src: "/media/photos/showreel-montage.avif",
    alt: "Écran de montage vidéo dans une pièce sombre, avec la timeline d’un logiciel de post-production",
  },
} satisfies Record<string, Photo>;

export const SERVICE_PHOTOS: Record<string, Photo> = {
  "nabi-event-session": {
    src: "/media/photos/service-event-video.avif",
    alt: "Espace événementiel Nabi Event Session avec un stand, des tables et une ambiance rouge",
    bannerPosition: "50% 42%",
    caption: "Extrait vidéo — NABI Event Session",
  },
  "social-media-management": {
    src: "/media/photos/service-social-evenements.avif",
    cardSrc: "/media/photos/service-social-evenements-detail.avif",
    alt: "Créatrice de contenu face à un téléphone sur trépied, entourée de réseaux sociaux, de contenus et d’indicateurs de performance",
    bannerPosition: "68% 45%",
  },
  "nabi-diagnostic-strategy": {
    src: "/media/photos/service-diagnostic-strategy.avif",
    cardSrc: "/media/photos/service-diagnostic-strategy-card.avif",
    alt: "Entrepreneur travaillant sur un ordinateur, entouré de tableaux de bord Instagram, calendrier éditorial et tunnel marketing",
    caption: "Illustration générée par IA — non contractuelle",
  },
  "nabi-print-visuals": {
    src: "/media/photos/service-print-visuels.avif",
    alt: "Cartes de visite, dépliants et brochures Nabi Agency sur fond clair, avec des éclaboussures de peinture colorées",
  },
  "nabi-content-session": {
    src: "/media/photos/service-content-session-video.avif",
    alt: "Illustration d’une session de production : une créatrice parle dans un micro dans un décor violet",
    bannerPosition: "50% 35%",
    caption: "Illustration générée par IA — non contractuelle",
  },
};

export const PERSONA_PHOTOS = {
  launch: {
    src: "/media/photos/persona-launch-entreprise-card.avif",
    alt: "Créatrice souriante dans un studio de production, entourée d’un téléphone sur trépied, d’un ordinateur et d’un appareil photo",
  },
  grow: {
    src: "/media/photos/persona-grow-entreprise-card.avif",
    alt: "Entrepreneur travaillant sur un ordinateur portable, entouré de tableaux de bord de stratégie et de performance",
  },
} satisfies Record<string, Photo>;

/**
 * Vidéos réellement disponibles dans /public/media/videos.
 * Le poster reste affiché tant que la lecture n’est pas demandée.
 */
export const VIDEOS = {
  "nabi-event-session": {
    src: "/media/videos/event-session.mp4",
    poster: SERVICE_PHOTOS["nabi-event-session"].src,
    title: "Nabi Event Session — extraits vidéo",
  },
  "nabi-content-session": {
    src: "/media/videos/content-session-fit.mp4",
    poster: SERVICE_PHOTOS["nabi-content-session"].src,
    title: "Nabi Content Session — illustration vidéo",
    heading: "Session de production",
    caption: "Illustration générée par IA — non contractuelle",
    manual: true,
    /** Montage vertical : on l’affiche en entier, pleine hauteur, plutôt que recadré. */
    fit: "portrait" as const,
    /** La vidéo démarre seule (sans son) au lieu d’attendre un clic : elle est lisible d’emblée. */
    autoStart: true,
  },
} as const;