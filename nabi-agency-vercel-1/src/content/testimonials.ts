/**
 * Preuves de confiance affichables publiquement.
 *
 * AJOUTER UN AVIS (3 lignes à toucher) :
 *   • copier un bloc de TESTIMONIALS et le modifier ;
 *   • status "publie" seulement si le client a validé par écrit le texte exact affiché ;
 *   • status "brouillon" tant que ce n’est pas le cas — un brouillon n’est jamais rendu.
 *   Tant qu’aucun avis n’est publié, la section affiche son état vide (honnête).
 *   Aucun avis n’est inventé, aucun nom propre n’est reformulé sans l’accord du client.
 *
 * Les logos correspondent à des clients réels et proviennent des fichiers clients
 * fournis par l’agence (aucun logo n’est redessiné, recoloré ni retravaillé :
 * les fichiers sont simplement recadrés sur leur encre, fond d’origine conservé).
 */

/** Statut d’un avis : seul "publie" est affiché sur le site. */
export type TestimonialStatus = "brouillon" | "publie";

export type Testimonial = {
  /** Identifiant stable (slug), sert de clé React et de repère dans les échanges. */
  id: string;
  name: string;
  /** Fonction du signataire, si elle a été confirmée. */
  role?: string;
  company: string;
  /** Prestation concernée — sert de filtre de lecture. */
  service: string;
  quote: string;
  /** Période de la mission et date de la validation écrite du client. */
  date: string;
  photo?: string;
  /** Nom du fichier client d’origine, pour retrouver la trace de l’avis. */
  source?: string;
  /** true si le texte a été reformulé : il ne doit alors pas être présenté comme une citation directe. */
  proofread?: boolean;
  status: TestimonialStatus;
};

export const TESTIMONIALS: Testimonial[] = [];

/** Avis réellement publics. C’est la seule liste que le site doit lire. */
export const PUBLISHED_TESTIMONIALS: Testimonial[] = TESTIMONIALS.filter(
  (item) => item.status === "publie" && item.quote.trim().length > 0,
);

export type ClientLogo = {
  name: string;
  /** Noms supplémentaires reconnus (marques sœurs, autres libellés d’un même client). */
  aliases?: string[];
  /** Fichier client d’origine, recadré. Proportions et couleurs conservées. */
  src: string;
  width: number;
  height: number;
};

export const CLIENT_LOGOS: ClientLogo[] = [
  { name: "Blindside", src: "/media/clients/blindside.png", width: 193, height: 74 },
  { name: "Shera’Yaz", src: "/media/clients/shera-yaz.png", width: 295, height: 168 },
  {
    name: "Make my Day — Help Mariage",
    aliases: ["Help Mariage", "Make my Day"],
    src: "/media/clients/make-my-day.png",
    width: 189,
    height: 142,
  },
  { name: "Baldé Sols", src: "/media/clients/balde-sols.png", width: 161, height: 118 },
  { name: "Britannica Academy", src: "/media/clients/britannica-academy.png", width: 194, height: 167 },
  { name: "Africa Sports Expo", src: "/media/clients/africa-sports-expo.png", width: 168, height: 78 },
];

const normalizeName = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/\s+/g, " ")
    .trim();

/**
 * Logo client associé à un avis ou à une preuve.
 * Correspondance EXACTE (nom du logo ou alias), pour qu’un client ne récupère jamais
 * le logo d’un autre. Aucun logo si le nom n’est pas reconnu : jamais de substitution.
 */
export function getClientLogo(name: string): ClientLogo | undefined {
  const key = normalizeName(name);
  return CLIENT_LOGOS.find(
    (logo) => normalizeName(logo.name) === key || (logo.aliases ?? []).some((alias) => normalizeName(alias) === key),
  );
}