import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Mentions légales & confidentialité",
  description: "Mentions légales, conditions d’utilisation et traitement des données personnelles du site NABI AGENCY.",
  path: "/mentions-legales",
});

const SECTIONS = [
  {
    title: "Éditeur du site",
    body: [
      "Le site nabi-agency-official.netlify.app est édité par NABI AGENCY, agence de développement marketing.",
      "Raison sociale : [à compléter] · Forme juridique : [à compléter] · Capital : [à compléter] · ICE : [à compléter] · Adresse : [à compléter] · Email : [à compléter].",
      "Directeur de la publication : [à compléter].",
    ],
  },
  {
    title: "Hébergement",
    body: [
      "Le site est hébergé par [hébergeur à compléter], [adresse de l’hébergeur à compléter].",
    ],
  },
  {
    title: "Propriété intellectuelle",
    body: [
      "L’ensemble des contenus présents sur ce site (textes, identité visuelle, compositions graphiques, photographies, vidéos) est protégé par le droit de la propriété intellectuelle. Toute reproduction ou réutilisation sans autorisation écrite préalable est interdite.",
      "Les marques et logos de tiers, lorsqu’ils sont mentionnés, restent la propriété de leurs détenteurs respectifs.",
    ],
  },
  {
    title: "Crédits visuels",
    body: [
      "Les photographies actuellement affichées sur le site sont des visuels d’illustration (banque d’images Unsplash) utilisés en attendant les images définitives des missions NABI AGENCY. Elles ne représentent pas des clients, des événements ou des projets réalisés par l’agence.",
      "Ces visuels sont remplacés au fur et à mesure par les photos et vidéos produites par NABI AGENCY, avec l’accord des clients concernés.",
    ],
  },
  {
    title: "Données personnelles",
    body: [
      "Les informations transmises via le formulaire de contact (nom, entreprise, email, téléphone, besoin, message) sont utilisées uniquement pour répondre à votre demande et préparer une éventuelle proposition commerciale.",
      "Elles ne sont ni vendues ni cédées à des tiers. Elles sont conservées le temps nécessaire au traitement de la demande, puis supprimées ou archivées selon les obligations légales applicables.",
      "Conformément à la loi marocaine n° 09-08 relative à la protection des personnes physiques à l’égard du traitement des données à caractère personnel, vous disposez d’un droit d’accès, de rectification et d’opposition. Pour l’exercer, écrivez à [email à compléter].",
    ],
  },
  {
    title: "Cookies et mesure d’audience",
    body: [
      "Ce site n’utilise pas de cookies publicitaires ni de traceurs de réseaux sociaux. Aucun outil de mesure d’audience n’est activé par défaut.",
      "Les polices d’écriture sont chargées depuis Google Fonts, ce qui implique une connexion aux serveurs de Google lors de l’affichage des pages. Pour supprimer cette dépendance, l’hébergement local des polices peut être mis en place.",
    ],
  },
  {
    title: "Responsabilité",
    body: [
      "Les informations présentées sur ce site sont fournies à titre indicatif. Les tarifs affichés constituent des prix de référence : chaque mission fait l’objet d’une proposition écrite précisant le périmètre, les livrables et les conditions.",
      "Les études de cas identifiées comme « modèles » ne présentent pas de client réel et ne contiennent aucun résultat chiffré.",
    ],
  },
];

export default function LegalPage() {
  return (
    <section className="pt-32 lg:pt-40">
      <div className="shell">
        <Breadcrumb items={[{ label: "Accueil", href: "/" }, { label: "Mentions légales" }]} />
        <div className="mt-10 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-32">
              <p className="eyebrow eyebrow-dot">Informations légales</p>
              <h1 className="mt-6 text-display font-semibold">Mentions légales & confidentialité.</h1>
              <p className="mt-6 max-w-sm text-[0.9rem] leading-relaxed text-ink-mute">
                Transparence sur l’éditeur du site, la propriété des contenus et le traitement de vos données.
              </p>
              <div className="mt-6 rounded-xl border border-amber-500/25 bg-amber-50/60 p-4 text-[0.75rem] leading-relaxed text-amber-900">
                <span className="font-semibold">Modèle à compléter.</span> Les champs entre crochets doivent être renseignés avec les informations légales exactes de l’entreprise avant la mise en ligne.
              </div>
            </div>
          </div>
          <div className="lg:col-span-7">
            <div className="space-y-10 border-t border-ink/12 pt-8">
              {SECTIONS.map((section) => (
                <div key={section.title}>
                  <h2 className="font-display text-[1.35rem] font-semibold tracking-[-0.02em]">{section.title}</h2>
                  <div className="mt-3 space-y-3">
                    {section.body.map((paragraph) => (
                      <p key={paragraph} className="text-[0.86rem] leading-relaxed text-ink-mute">{paragraph}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-12 text-[0.8rem] text-muted">
              Une question sur ces mentions ?
              <Link href="/contact#formulaire" className="ml-1 font-semibold text-ink underline-offset-4 hover:text-violet hover:underline">Nous contacter</Link>.
            </p>
          </div>
        </div>
      </div>
      <div className="h-20" />
    </section>
  );
}
