import { z } from "zod";

/** Offres NABI, utilisées pour pré-remplir le formulaire depuis les pages service et tarifs. */
export const OFFER_OPTIONS = [
  { value: "nabi-diagnostic-strategy", label: "Nabi Diagnostic & Strategy" },
  { value: "social-media-management", label: "Social Media Management" },
  { value: "nabi-content-session", label: "Nabi Content Session" },
  { value: "nabi-event-session", label: "Nabi Event Session" },
  { value: "nabi-print-visuals", label: "Nabi Print & Visuals" },
  { value: "plusieurs", label: "Plusieurs offres / je ne sais pas encore" },
];

/** 03 — Besoins actuels (plusieurs réponses possibles). */
export const NEEDS_OPTIONS = [
  { value: "social-media", label: "Gestion de mes réseaux sociaux" },
  { value: "contenu-photo-video", label: "Création de contenu photo et vidéo" },
  { value: "couverture-evenement", label: "Couverture d’un événement" },
  { value: "lancement-marque", label: "Lancement d’une marque ou d’un produit" },
  { value: "communication-digitale", label: "Amélioration de ma communication digitale" },
  { value: "autre-accompagnement", label: "Autre / Besoin d’être accompagné" },
];

/** 04 — Objectifs principaux (plusieurs réponses possibles). */
export const GOALS_OPTIONS = [
  { value: "notoriete", label: "Développer ma notoriété" },
  { value: "communaute", label: "Développer et engager ma communauté" },
  { value: "clients", label: "Attirer de nouveaux clients" },
  { value: "image-de-marque", label: "Améliorer mon image de marque" },
  { value: "ventes", label: "Générer davantage de ventes" },
  { value: "evenement", label: "Promouvoir un événement" },
  { value: "autre", label: "Autre" },
];

/** 05 — Échéance (une seule réponse, facultatif). */
export const TIMELINE_OPTIONS = [
  { value: "des-que-possible", label: "Dès que possible" },
  { value: "prochaines-semaines", label: "Dans les prochaines semaines" },
  { value: "prochains-mois", label: "Dans les prochains mois" },
  { value: "aucune-date", label: "Aucune date définie" },
];

/** 06 — Budget (une seule réponse). */
export const BUDGET_OPTIONS = [
  { value: "moins-1500", label: "Moins de 1 500 MAD" },
  { value: "1500-3000", label: "Entre 1 500 et 3 000 MAD" },
  { value: "3000-5000", label: "Entre 3 000 et 5 000 MAD" },
  { value: "5000-10000", label: "Entre 5 000 et 10 000 MAD" },
  { value: "plus-10000", label: "Plus de 10 000 MAD" },
  { value: "a-definir", label: "Budget à définir avec vous" },
];

const needsValues = NEEDS_OPTIONS.map((option) => option.value);
const goalsValues = GOALS_OPTIONS.map((option) => option.value);
const timelineValues = TIMELINE_OPTIONS.map((option) => option.value);
const budgetValues = BUDGET_OPTIONS.map((option) => option.value);

const oneOf = (values: string[], message: string) =>
  z.string({ error: message }).trim().refine((value) => values.includes(value), { message });

export const contactSchema = z.object({
  // 01 — Coordonnées
  name: z
    .string({ error: "Indiquez votre nom et prénom." })
    .trim()
    .min(2, "Indiquez votre nom et prénom (2 caractères minimum).")
    .max(80, "Votre nom est trop long."),
  company: z.string().trim().max(120, "Le nom de l’entreprise est trop long.").optional().default(""),
  email: z
    .string({ error: "Indiquez votre adresse e-mail." })
    .trim()
    .min(1, "Indiquez votre adresse e-mail.")
    .email("Cette adresse e-mail ne semble pas valide.")
    .max(160, "Cette adresse e-mail est trop longue."),
  phone: z.string().trim().max(40, "Le numéro est trop long.").optional().default(""),

  // 02 — Secteur
  sector: z
    .string({ error: "Indiquez votre secteur d’activité." })
    .trim()
    .min(2, "Indiquez votre secteur d’activité.")
    .max(160, "Le secteur d’activité est trop long."),

  // 03 — Besoins (plusieurs réponses)
  needs: z
    .array(z.string().trim(), { error: "Sélectionnez au moins un besoin." })
    .min(1, "Sélectionnez au moins un besoin.")
    .max(6, "Sélectionnez au maximum six besoins.")
    .refine((items) => items.every((item) => needsValues.includes(item)), {
      message: "Une réponse ne correspond pas aux choix proposés.",
    }),

  // 04 — Objectifs (plusieurs réponses)
  goals: z
    .array(z.string().trim(), { error: "Sélectionnez au moins un objectif." })
    .min(1, "Sélectionnez au moins un objectif.")
    .max(7, "Sélectionnez au maximum sept objectifs.")
    .refine((items) => items.every((item) => goalsValues.includes(item)), {
      message: "Une réponse ne correspond pas aux choix proposés.",
    }),

  // 05 — Échéance (facultatif, une seule réponse)
  timeline: z
    .string()
    .trim()
    .max(40)
    .optional()
    .default("")
    .refine((value) => !value || timelineValues.includes(value), { message: "Choisissez une échéance proposée." }),

  // 06 — Budget (une seule réponse, obligatoire)
  budget: oneOf(budgetValues, "Choisissez un budget."),

  // 07 — Précisions (facultatif)
  message: z.string().trim().max(4000, "Votre message est trop long (4 000 caractères maximum).").optional().default(""),

  consent: z.literal(true, { message: "Merci d’accepter l’utilisation de vos informations." }),
  website: z.string().max(0).optional().default(""),
});

export type ContactPayload = z.infer<typeof contactSchema>;

export function fieldErrors(error: z.ZodError): Record<string, string> {
  const result: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path[0];
    if (typeof key === "string" && !result[key]) result[key] = issue.message;
  }
  return result;
}

export function labelOf(options: { value: string; label: string }[], value: string) {
  return options.find((option) => option.value === value)?.label ?? value;
}

export function labelsOf(options: { value: string; label: string }[], values: string[]) {
  return values.map((value) => labelOf(options, value));
}
