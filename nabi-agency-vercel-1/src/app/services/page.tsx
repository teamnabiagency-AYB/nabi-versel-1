import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { ContactCTA } from "@/components/layout/contact-cta";
import { OFFERS } from "@/content/offers";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Services — Stratégie, contenu, social media, événementiel & print",
  description: "Cinq offres claires pour lancer, structurer et développer votre communication au Maroc : Diagnostic & Strategy, Social Media Management, Content Session, Event Session et Print & Visuals.",
  path: "/services",
});

const GUIDE = [
  {
    question: "Je ne sais pas par où commencer.",
    answer: "Commencez par le Diagnostic & Strategy : un état des lieux, une stratégie et un plan d’action sur 5 jours ouvrés.",
    offer: "nabi-diagnostic-strategy",
    label: "Voir le Diagnostic",
  },
  {
    question: "Je veux publier régulièrement, sans y penser.",
    answer: "Le Social Media Management prend en charge votre présence de A à Z : ligne éditoriale, création, publication et suivi.",
    offer: "social-media-management",
    label: "Voir le Social Media Management",
  },
  {
    question: "J’ai besoin de contenus, rapidement.",
    answer: "La Content Session produit un batch de contenus en une session, livré sous 72 heures, prêt à publier.",
    offer: "nabi-content-session",
    label: "Voir la Content Session",
  },
];

export default function ServicesPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-32 lg:pb-20 lg:pt-40">
        <div className="pointer-events-none absolute -right-40 -top-32 size-[36rem] rounded-full bg-lilac/20 blur-[120px]" aria-hidden="true" />
        <div className="shell relative">
          <Breadcrumb items={[{ label: "Accueil", href: "/" }, { label: "Services" }]} />
          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-8">
              <p className="eyebrow eyebrow-dot">Nos offres</p>
              <h1 className="mt-6 text-hero font-semibold">
                Cinq offres.
                <span className="block text-ink/55">Un cap : votre croissance.</span>
              </h1>
              <p className="mt-7 max-w-xl text-[1rem] leading-relaxed text-ink-mute">
                Chaque offre répond à un besoin précis et à un moment précis de votre développement. Prix affichés, livrables identifiés, délais annoncés : vous savez exactement ce que vous engagez.
              </p>
            </div>
            <div className="lg:col-span-4 lg:pt-2">
              <div className="rounded-2xl border border-ink/12 bg-paper-soft p-6">
                <p className="eyebrow text-muted">Bon à savoir</p>
                <ul className="mt-4 space-y-3 text-[0.82rem] leading-relaxed text-ink-mute">
                  <li className="flex gap-3"><span className="mt-1.5 size-1 shrink-0 rounded-full bg-violet" />Tarifs en dirhams marocains (MAD).</li>
                  <li className="flex gap-3"><span className="mt-1.5 size-1 shrink-0 rounded-full bg-violet" />Chaque mission fait l’objet d’une proposition écrite avant démarrage.</li>
                  <li className="flex gap-3"><span className="mt-1.5 size-1 shrink-0 rounded-full bg-violet" />Les déplacements événementiels sont facturés sur devis.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="shell pb-20 lg:pb-28">
        <div className="border-t border-ink/12">
          {OFFERS.map((offer) => (
            <Link
              key={offer.slug}
              href={`/services/${offer.slug}`}
              data-reveal
              className="group grid gap-5 border-b border-ink/12 py-8 transition-colors hover:bg-paper-soft/70 lg:grid-cols-12 lg:items-center lg:gap-6 lg:px-4"
            >
              <div className="flex items-center gap-3 lg:col-span-1">
                <span className="font-sans text-[0.65rem] font-semibold tracking-[0.16em] text-violet">{offer.number}</span>
              </div>
              <div className="lg:col-span-5">
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-muted">{offer.familyName}</p>
                <h2 className="mt-2 font-display text-[1.65rem] font-semibold tracking-[-0.03em] transition-colors group-hover:text-violet lg:text-[1.9rem]">
                  {offer.name}
                </h2>
                <p className="mt-1.5 max-w-md text-[0.85rem] leading-relaxed text-ink-mute">{offer.promise}</p>
              </div>
              <div className="hidden lg:col-span-3 lg:block">
                <div className="flex flex-wrap gap-1.5">
                  {offer.tags.slice(0, 3).map((tag) => (
                    <span key={tag} className="rounded-full border border-ink/12 px-2.5 py-1 text-[0.6rem] font-medium text-ink-mute">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex items-end justify-between gap-4 lg:col-span-3">
                <div>
                  <p className="text-[0.92rem] font-semibold">{offer.priceLabel}</p>
                  {offer.delay ? <p className="mt-1 max-w-[26ch] text-[0.66rem] leading-snug text-muted">{offer.delay}</p> : null}
                </div>
                <span className="grid size-10 shrink-0 place-items-center rounded-full border border-ink/15 transition-colors group-hover:border-violet group-hover:bg-violet group-hover:text-white">
                  <ArrowUpRight className="size-4" strokeWidth={1.8} />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="border-y border-ink/10 bg-paper-soft py-20 lg:py-24">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="eyebrow eyebrow-dot">Par où commencer ?</p>
              <h2 className="mt-5 text-title font-semibold">Trois situations, trois points de départ.</h2>
            </div>
            <div className="grid gap-5 sm:grid-cols-3 lg:col-span-8">
              {GUIDE.map((item) => (
                <div key={item.offer} className="flex flex-col rounded-2xl border border-ink/12 bg-paper p-5">
                  <p className="font-display text-[1.02rem] font-semibold leading-snug tracking-[-0.015em]">{item.question}</p>
                  <p className="mt-3 flex-1 text-[0.82rem] leading-relaxed text-ink-mute">{item.answer}</p>
                  <Link href={`/services/${item.offer}`} className="mt-5 inline-flex items-center gap-2 text-[0.78rem] font-semibold text-violet hover:underline">
                    {item.label}
                    <ArrowUpRight className="size-3.5" />
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <div className="shell py-16 text-center lg:py-20">
        <p className="mx-auto max-w-2xl text-[0.95rem] leading-relaxed text-ink-mute">
          Vous hésitez entre plusieurs offres ? Décrivez-nous votre situation : nous vous orienterons vers la formule la plus utile, sans vous vendre ce dont vous n’avez pas besoin.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button href="/contact#formulaire" size="md">Parler de mon projet</Button>
          <Button href="/realisations" variant="outline" size="md">Voir nos réalisations</Button>
        </div>
      </div>

      <ContactCTA />
    </>
  );
}
