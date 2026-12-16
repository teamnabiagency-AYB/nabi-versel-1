import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { PERSONA_PHOTOS } from "@/content/media";

const PERSONAS = [
  {
    key: "A",
    label: "Je démarre",
    title: "Vous souhaitez lancer votre business ?",
    text: "Une idée, une marque ou un projet à mettre sur le marché. Nous posons les bases : positionnement, identité, premiers contenus et plan de lancement.",
    cta: "Construire mon projet",
    href: "/contact?sujet=lancer#formulaire",
    points: ["Positionnement et identité", "Premiers contenus", "Plan de lancement"],
    photo: PERSONA_PHOTOS.launch,
  },
  {
    key: "B",
    label: "Je développe",
    title: "Vous souhaitez développer votre entreprise ?",
    text: "Votre activité existe déjà. Il s’agit maintenant d’attirer plus de clients, de renforcer votre image et de structurer votre communication dans la durée.",
    cta: "Développer mon activité",
    href: "/contact?sujet=developper#formulaire",
    points: ["Audit et repositionnement", "Production régulière", "Suivi et optimisation"],
    photo: PERSONA_PHOTOS.grow,
  },
];

export function Personas() {
  return (
    <section id="situations" className="shell py-20 lg:py-28">
      <SectionHeading
        index="01"
        eyebrow="Le point de départ"
        title={
          <>
            Deux situations.
            <br className="hidden sm:block" /> Deux façons d’avancer.
          </>
        }
        intro="Où que vous en soyez, nous partons de votre réalité pour construire une communication qui sert votre business — pas seulement un calendrier de publications."
      />

      <div className="mt-12 grid gap-5 lg:grid-cols-2">
        {PERSONAS.map((persona, index) => (
          <Link
            key={persona.key}
            href={persona.href}
            data-reveal
            style={{ "--reveal-delay": `${index * 120}ms` } as React.CSSProperties}
            className="group flex flex-col overflow-hidden rounded-[1.6rem] border border-ink/12 bg-paper-soft transition-colors duration-500 hover:border-violet/40"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={persona.photo.src}
                alt={persona.photo.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/10 to-transparent" aria-hidden="true" />
              <span className="absolute left-5 top-5 rounded-full border border-paper/25 bg-ink/40 px-3 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-paper backdrop-blur-md">
                {persona.label}
              </span>
              <span className="absolute bottom-4 right-5 font-display text-[0.85rem] font-semibold tracking-[0.1em] text-paper/70">
                / {persona.key}
              </span>
            </div>

            <div className="flex flex-1 flex-col p-6 sm:p-8 lg:p-9">
              <h3 className="max-w-[20ch] font-display text-[clamp(1.55rem,2.6vw,2.3rem)] font-semibold leading-[1.02] tracking-[-0.035em]">
                {persona.title}
              </h3>
              <p className="mt-4 max-w-[48ch] text-[0.88rem] leading-relaxed text-ink-mute">
                {persona.text}
              </p>

              <div className="mt-7 flex flex-wrap gap-x-5 gap-y-2">
                {persona.points.map((point) => (
                  <span key={point} className="flex items-center gap-2 text-[0.7rem] font-medium text-muted">
                    <span className="size-1 rounded-full bg-violet/70" aria-hidden="true" />
                    {point}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex items-center justify-between gap-4 border-t border-ink/10 pt-5">
                <span className="text-[0.82rem] font-semibold text-ink transition-colors group-hover:text-violet">
                  {persona.cta}
                </span>
                <span className="grid size-9 place-items-center rounded-full border border-ink/15 transition-colors duration-300 group-hover:border-violet group-hover:bg-violet group-hover:text-paper">
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.8} />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
