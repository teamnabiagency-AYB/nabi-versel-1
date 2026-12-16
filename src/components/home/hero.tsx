import Image from "next/image";
import { ArrowDown } from "lucide-react";
import { Button, TextLink } from "@/components/ui/button";
import { Marquee } from "@/components/ui/marquee";
import { VideoLightbox } from "@/components/media/video-lightbox";
import { PHOTOS, VIDEOS } from "@/content/media";

const DISCIPLINES = [
  "Stratégie",
  "Content Session",
  "Social Media Management",
  "Événementiel",
  "Print & Visuals",
];

export function Hero() {
  const eventVideo = VIDEOS["nabi-event-session"];

  return (
    <section id="hero" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-ink text-paper">
      <div className="absolute inset-x-0 top-0 -z-10 h-[38svh] overflow-hidden lg:inset-0 lg:h-auto" aria-hidden="true">
        <Image
          src={PHOTOS.hero.src}
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[80%_35%] hero-zoom lg:object-[58%_42%]"
        />
        <div className="absolute inset-0 hidden bg-[linear-gradient(90deg,rgba(18,18,18,0.96)_0%,rgba(18,18,18,0.82)_38%,rgba(18,18,18,0.35)_72%,rgba(18,18,18,0.55)_100%)] lg:block" />
        <div className="absolute inset-0 hidden bg-[linear-gradient(180deg,rgba(18,18,18,0.7)_0%,rgba(18,18,18,0.1)_38%,rgba(18,18,18,0.92)_100%)] lg:block" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,18,18,0.62)_0%,rgba(18,18,18,0.16)_38%,rgba(18,18,18,0.7)_100%)] lg:hidden" />
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-b from-transparent to-ink lg:hidden" />
        <div className="grain absolute inset-0 opacity-70" />
      </div>

      <div className="shell relative flex flex-1 flex-col justify-between gap-12 pb-7 pt-[calc(38svh+2rem)] lg:pt-32">
        <div className="grid flex-1 content-center gap-12 pt-10 lg:grid-cols-12 lg:items-end lg:gap-8 lg:pt-6">
          <div className="lg:col-span-9">
            <p
              className="hero-enter inline-flex items-center gap-3 rounded-full border border-paper/20 bg-paper/[0.06] px-4 py-2 text-[0.64rem] font-semibold uppercase tracking-[0.18em] text-paper/75 backdrop-blur-md"
              style={{ "--enter-delay": "160ms" } as React.CSSProperties}
            >
              <span className="size-1.5 rounded-full bg-lilac" aria-hidden="true" />
              Agence de développement marketing<span className="hidden sm:inline"> · Maroc</span>
            </p>

            <h1
              className="hero-enter mt-7 text-[clamp(2.15rem,5.9vw,5.5rem)] font-semibold leading-[0.95] tracking-[-0.045em] text-paper"
              style={{ "--enter-delay": "260ms" } as React.CSSProperties}
            >
              Votre business a du potentiel.
              <span className="block">
                Faisons-le <em className="serif-accent text-lilac">grandir</em>.
              </span>
            </h1>

            <p
              className="hero-enter mt-7 max-w-xl text-[0.98rem] leading-relaxed text-paper/70 sm:text-[1.05rem]"
              style={{ "--enter-delay": "380ms" } as React.CSSProperties}
            >
              Stratégie, création et communication : nous accompagnons les entrepreneurs et les entreprises dans leur lancement et leur développement.
            </p>

            <div
              className="hero-enter mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
              style={{ "--enter-delay": "500ms" } as React.CSSProperties}
            >
              <Button href="/contact?sujet=lancer#formulaire" variant="light" size="lg">
                Lancer mon projet
              </Button>
              <Button href="/contact?sujet=developper#formulaire" variant="outlineLight" size="lg">
                Développer mon business
              </Button>
              <div className="mt-1 sm:ml-2 sm:mt-0">
                <TextLink href="/realisations" tone="paper">
                  Découvrir nos réalisations
                </TextLink>
              </div>
            </div>
          </div>

          <div
            className="hero-enter hidden lg:col-span-3 lg:block"
            style={{ "--enter-delay": "620ms" } as React.CSSProperties}
          >
            <div className="border-t border-paper/20 pt-5 lg:border-l lg:border-t-0 lg:pl-7 lg:pt-0">
              <div className="group relative aspect-[4/5] overflow-hidden rounded-xl border border-paper/15 bg-ink">
                <Image
                  src={eventVideo.poster}
                  alt="Extrait de la production Nabi Event Session"
                  fill
                  sizes="(max-width: 1280px) 280px, 320px"
                  className="object-cover opacity-75 transition-transform duration-[1.4s] ease-out group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(18,18,18,0.28)_0%,rgba(18,18,18,0.04)_40%,rgba(18,18,18,0.92)_100%)]" aria-hidden="true" />
                <p className="absolute left-4 top-4 text-[0.56rem] font-semibold uppercase tracking-[0.18em] text-paper/65">
                  Extrait de production
                </p>
                <div className="absolute inset-0 grid place-items-center">
                  <VideoLightbox
                    src={eventVideo.src}
                    poster={eventVideo.poster}
                    title={eventVideo.title}
                    label="Lire l’extrait"
                    variant="poster"
                  />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="text-[0.56rem] font-semibold uppercase tracking-[0.16em] text-lilac">Nabi Event Session</p>
                  <p className="mt-1 font-display text-[0.98rem] font-semibold leading-tight tracking-[-0.02em] text-paper">
                    Le terrain, en images.
                  </p>
                </div>
              </div>
              <p className="mt-5 max-w-[15rem] text-[0.76rem] leading-relaxed text-paper/60">
                Une agence qui relie la réflexion stratégique à l’exécution concrète : contenus, campagnes, événements et supports.
              </p>
            </div>
          </div>
        </div>

        <div
          className="hero-enter flex flex-col gap-5 border-t border-paper/15 pt-5 lg:flex-row lg:items-center lg:justify-between"
          style={{ "--enter-delay": "720ms" } as React.CSSProperties}
        >
          <Marquee items={DISCIPLINES} className="marquee-mask max-w-full text-paper/65 lg:max-w-[62%]" />
          <a
            href="#situations"
            className="group inline-flex shrink-0 items-center gap-2 text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-paper/60 transition-colors hover:text-paper"
          >
            Explorer
            <span className="grid size-7 place-items-center rounded-full border border-paper/20 transition-colors group-hover:border-paper/50">
              <ArrowDown className="size-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}
