import Image from "next/image";
import { Compass, MessagesSquare, Palette, TrendingUp } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { PHOTOS } from "@/content/media";

const REASONS = [
  {
    icon: Compass,
    title: "Une stratégie avant l’exécution",
    text: "Publier sans direction coûte du temps et de l’argent. Nous définissons d’abord le cap, les priorités et les messages, puis nous produisons.",
  },
  {
    icon: Palette,
    title: "Une direction créative cohérente",
    text: "Une identité visuelle et éditoriale reconnaissable sur vos réseaux, vos supports print et vos événements — sans juxtaposer des styles.",
  },
  {
    icon: MessagesSquare,
    title: "Un accompagnement lisible",
    text: "Des propositions claires, des livrables identifiés, des échanges directs. Vous savez toujours ce qui est fait, pourquoi et pour quand.",
  },
  {
    icon: TrendingUp,
    title: "Une logique orientée business",
    text: "Une publication réussie ne se limite pas à son esthétique : elle attire, rassure, convainc et participe à vos objectifs commerciaux.",
  },
];

export function WhyUs() {
  return (
    <section className="relative border-y border-ink/10 bg-paper-soft py-20 lg:py-28">
      <div className="shell">
        <SectionHeading
          index="09"
          eyebrow="Pourquoi Nabi Agency"
          title={
            <>
              Un partenaire qui comprend vos objectifs,
              <span className="block text-ink/55">pas seulement vos réseaux sociaux.</span>
            </>
          }
          intro="Nous ne vendons pas des publications. Nous construisons un système de communication qui sert votre croissance, avec des choix assumés et des livrables clairs."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div data-reveal className="relative aspect-[4/5] overflow-hidden rounded-[1.6rem] bg-ink sm:aspect-[5/4] lg:aspect-[4/5]">
              <Image
                src={PHOTOS.aboutTeam.src}
                alt={PHOTOS.aboutTeam.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover opacity-85"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/40 to-transparent" aria-hidden="true" />
              <p className="absolute right-5 top-5 rounded-full border border-paper/25 bg-ink/30 px-3 py-1.5 text-[0.56rem] font-semibold uppercase tracking-[0.14em] text-paper/75 backdrop-blur-sm">
                GITEX Africa · 2026
              </p>
              <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-lilac">Sur le terrain</p>
                <p className="mt-3 max-w-sm font-display text-[1.35rem] font-semibold leading-snug tracking-[-0.025em] text-paper sm:text-[1.55rem]">
                  Votre communication doit raconter votre réalité, pas un modèle appliqué à l’identique.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="border-t border-ink/12">
              {REASONS.map((reason, index) => {
                const Icon = reason.icon;
                return (
                  <div
                    key={reason.title}
                    data-reveal
                    style={{ "--reveal-delay": `${index * 80}ms` } as React.CSSProperties}
                    className="group grid gap-4 border-b border-ink/12 py-7 sm:grid-cols-[auto_1fr] sm:gap-6"
                  >
                    <div className="flex items-center gap-4 sm:block">
                      <span className="grid size-11 place-items-center rounded-full border border-ink/12 bg-paper text-ink transition-colors duration-300 group-hover:border-violet group-hover:bg-violet group-hover:text-paper">
                        <Icon className="size-4.5" strokeWidth={1.6} aria-hidden="true" />
                      </span>
                      <span className="font-display text-[0.68rem] font-semibold tracking-[0.14em] text-ink/25 sm:mt-3 sm:block">
                        / 0{index + 1}
                      </span>
                    </div>
                    <div>
                      <h3 className="font-display text-[1.3rem] font-semibold tracking-[-0.025em]">{reason.title}</h3>
                      <p className="mt-2 max-w-xl text-[0.85rem] leading-relaxed text-ink-mute">{reason.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
