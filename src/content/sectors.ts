export type Sector = {
  name: string;
  categories: string[];
  description: string;
  services: string[];
  palette: { from: string; to: string; ink: string };
  motif: "orbit" | "rings" | "stack" | "grid" | "arc" | "dots";
  /** Photo réelle du secteur. Sans photo, le motif graphique reste affiché. */
  photo?: { src: string; alt: string; position?: string };
};

export const SECTORS: Sector[] = [
  {
    name: "Sport & événements",
    categories: ["Vidéo", "Social Media", "Création de contenu"],
    description: "Tournois, compétitions, activations : coulisses, moments forts et contenus diffusés pendant que l’événement vit encore.",
    services: ["Event Session", "Content Session", "Social Media Management"],
    palette: { from: "#1c0a26", to: "#8c19b9", ink: "#f2f1ed" },
    motif: "arc",
    photo: {
      src: "/media/photos/sector-sport-evenements.avif",
      alt: "Riders et organisateurs réunis sur une rampe pendant un événement de roller, poings levés",
      position: "50% 38%",
    },
  },
  {
    name: "Food & restauration",
    categories: ["Création de contenu", "Vidéo", "Branding"],
    description: "Menus, plats signatures, ambiance : des contenus qui donnent envie avant même la première bouchée.",
    services: ["Content Session", "Print & Visuals", "Social Media Management"],
    palette: { from: "#8c19b9", to: "#e9d9f5", ink: "#161616" },
    motif: "orbit",
    photo: {
      src: "/media/photos/sector-food-restauration.avif",
      alt: "Cocktail aux fruits rouges tenu devant un plan de localisation du restaurant Mitre, avec la terrasse en médaillon",
      position: "50% 46%",
    },
  },
  {
    name: "Retail & boutiques",
    categories: ["Branding", "Social Media", "Print"],
    description: "Vitrines, nouveautés, offres : une présence cohérente en ligne comme en point de vente.",
    services: ["Print & Visuals", "Content Session", "Social Media Management"],
    palette: { from: "#b87ce2", to: "#f2f1ed", ink: "#161616" },
    motif: "stack",
    photo: {
      src: "/media/photos/sector-retail-boutiques.avif",
      alt: "Captation vidéo dans une boutique de streetwear : téléphone sur trépied face aux portants de sweats",
      position: "50% 50%",
    },
  },
  {
    name: "Lifestyle & beauté",
    categories: ["Création de contenu", "Vidéo", "Campagnes"],
    description: "Rituels, nouveautés, coulisses : des formats courts qui installent une esthétique reconnaissable.",
    services: ["Content Session", "Social Media Management"],
    palette: { from: "#f2f1ed", to: "#b87ce2", ink: "#161616" },
    motif: "grid",
    photo: {
      src: "/media/photos/sector-lifestyle-beaute.avif",
      alt: "Rituel de soins en peignoir : plateau argenté de produits coréens — Anua, Torriden, Medicube — révélé sous une cloche de service",
      position: "50% 50%",
    },
  },
  {
    name: "Services B2B",
    categories: ["Stratégie", "Social Media", "Branding"],
    description: "Expertise, preuves, clarté : une communication qui rassure les clients avant le premier rendez-vous.",
    services: ["Diagnostic & Strategy", "Print & Visuals", "Social Media Management"],
    palette: { from: "#161616", to: "#3a3a36", ink: "#f2f1ed" },
    motif: "rings",
    photo: {
      src: "/media/photos/sector-services-b2b.avif",
      alt: "Entrepreneur en polo blanc, ordinateur portable à la main, dans un espace de travail éclairé en violet",
      position: "50% 50%",
    },
  },
  {
    name: "Hospitalité & tourisme",
    categories: ["Vidéo", "Création de contenu", "Campagnes"],
    description: "Lieux, expériences, détails : raconter une destination au-delà de la photo d’accueil.",
    services: ["Event Session", "Content Session", "Print & Visuals"],
    palette: { from: "#6d108f", to: "#b87ce2", ink: "#f2f1ed" },
    motif: "dots",
    photo: {
      src: "/media/photos/sector-hospitalite-tourisme.avif",
      alt: "Détails d’hôtel : brochure posée sur un fauteuil, clochette de réception en laiton et réceptionniste au téléphone",
      position: "50% 50%",
    },
  },
];
