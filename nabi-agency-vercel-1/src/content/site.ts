/**
 * Configuration centrale du site.
 * Toutes les coordonnées et liens réseaux viennent des variables
 * NEXT_PUBLIC_* (voir .env.local / .env.example) : aucune adresse n'est
 * écrite en dur dans les composants. Les valeurs de repli ne servent qu'à
 * l'affichage statique quand une variable est absente.
 * Aucun canal n'est inventé : une valeur vide masque le lien correspondant.
 */

/**
 * Next n'injecte les variables NEXT_PUBLIC_* dans le navigateur que si elles
 * sont écrites en toutes lettres. On les lit donc une par une, jamais via
 * process.env[dynamicKey] : sinon le rendu serveur et le navigateur divergent
 * (les liens réseaux apparaîtraient au chargement puis disparaîtraient).
 */
const value = (raw: string | undefined) => (raw ?? "").trim();

export type SocialKey = "instagram" | "facebook" | "tiktok" | "linkedin";

export const SITE = {
  name: "NABI AGENCY",
  wordmark: { first: "NABI", second: "AGENCY" },
  tagline: "L’agence qui fait grandir votre business.",
  shortDescription:
    "Agence de développement marketing : stratégie, contenu, social media, événementiel et supports print pour les entrepreneurs et les entreprises marocaines.",
  url: (value(process.env.NEXT_PUBLIC_SITE_URL) || "https://nabi-agency-official.netlify.app").replace(/\/$/, ""),
  email: value(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  /** Format international (+212…). Le lien wa.me est construit à partir des chiffres seuls. */
  whatsapp: value(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER),
  address: "",
  areaServed: "Maroc",
  socials: {
    instagram: value(process.env.NEXT_PUBLIC_INSTAGRAM_URL),
    facebook: value(process.env.NEXT_PUBLIC_FACEBOOK_URL),
    tiktok: value(process.env.NEXT_PUBLIC_TIKTOK_URL),
    linkedin: value(process.env.NEXT_PUBLIC_LINKEDIN_URL),
  },
} as const;

/** Identifiants affichés à l’écran (le lien complet restant dans `SITE.socials`). */
export const SOCIAL_HANDLES: Record<SocialKey, string> = {
  instagram: "@nabiagency.ma",
  facebook: "NABI Agency",
  tiktok: "@nabiagency.ma",
  linkedin: "NABI Agency",
};

export const NAV_LINKS = [
  { href: "/", label: "Accueil" },
  { href: "/a-propos", label: "À propos" },
  { href: "/services", label: "Services" },
  { href: "/realisations", label: "Réalisations" },
  { href: "/contact", label: "Contact" },
] as const;

export const SOCIAL_LABELS: Record<SocialKey, string> = {
  instagram: "Instagram",
  facebook: "Facebook",
  tiktok: "TikTok",
  linkedin: "LinkedIn",
};

export function whatsappHref(message?: string) {
  const number = SITE.whatsapp.replace(/[^0-9]/g, "");
  if (!number) return null;
  const text = message ? `?text=${encodeURIComponent(message)}` : "";
  return `https://wa.me/${number}${text}`;
}

/** Numéro affiché, aligné sur le format public WhatsApp. */
export function whatsappDisplay() {
  const digits = SITE.whatsapp.replace(/[^0-9]/g, "");
  if (!digits) return null;
  if (digits.length < 12) return SITE.whatsapp;
  const local = digits.slice(-9).replace(/(\d{3})(\d{3})(\d{3})/, "$1 $2 $3");
  return `+${digits.slice(0, digits.length - 9)} ${local}`;
}

export function mailtoHref(subject?: string, body?: string) {
  if (!SITE.email) return null;
  const params = new URLSearchParams();
  if (subject) params.set("subject", subject);
  if (body) params.set("body", body);
  const query = params.toString().replace(/\+/g, "%20");
  return `mailto:${SITE.email}${query ? `?${query}` : ""}`;
}

export const CONTACT_ANCHOR = "/contact#formulaire";

export const isContactConfigured = Boolean(SITE.email || SITE.whatsapp);
