import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { VideoLightbox } from "@/components/media/video-lightbox";
import { PHOTOS, VIDEOS } from "@/content/media";

const CAPTIONS = [
  { label: "Événements", text: "Capter les moments forts, en photo comme en vidéo." },
  { label: "Marques", text: "Donner une direction visuelle claire à chaque prise de parole." },
  { label: "Contenus", text: "Produire des formats pensés pour durer, pas seulement pour publier." },
];

export function Showreel() {
  const featured = VIDEOS["nabi-event-session"];

  return (
    <section id="showreel" className="relative overflow-hidden bg-ink py-20 text-paper lg:py-28">
      <div className="pointer-events-none absolute inset-0 dark-grid opacity-40" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-40 top-20 size-[30rem] rounded-full bg-violet/20 blur-[120px]" aria-hidden="true" />
      <div className="shell relative">
        <SectionHeading
          index="04"
          eyebrow="Le mouvement"
          tone="paper"
          title={
            <>
              Le travail,
              <span className="block text-paper/55">en mouvement.</span>
            </>
          }
          intro="Un aperçu de notre façon de raconter un événement : regarder, cadrer, monter, diffuser."
          action={
            <Link href="/realisations" className="group inline-flex items-center gap-2 text-[0.8rem] font-semibold text-paper transition-colors hover:text-lilac">
              Explorer les réalisations
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          }
        />

        <div
          data-reveal
          className="group relative mt-12 overflow-hidden rounded-[1.6rem] border border-paper/12 bg-ink sm:rounded-[2rem]"
        >
          <div className="relative aspect-[4/5] sm:aspect-[16/9]">
            <Image
              src={PHOTOS.production.src}
              alt={PHOTOS.production.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 1200px"
              style={{ objectPosition: "50% 48%" }}
              className="object-cover opacity-80 transition-transform duration-[1.8s] ease-out group-hover:scale-[1.025]"
            />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_45%,rgba(18,18,18,0.08)_0%,rgba(18,18,18,0.62)_100%)]" aria-hidden="true" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-transparent to-ink/30" aria-hidden="true" />

            <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-4 p-5 sm:p-7">
              <p className="inline-flex items-center gap-2 text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-paper/70">
                <span className="size-1.5 rounded-full bg-lilac" aria-hidden="true" />
                Dans le studio
              </p>
              <p className="hidden text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-paper/55 sm:block">
                Post-production
              </p>
            </div>

            <div className="absolute inset-0 grid place-items-center">
              <VideoLightbox
                src={featured.src}
                poster={PHOTOS.production.src}
                title={featured.title}
                label="Lire l’extrait"
                variant="round"
              />
            </div>

            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-5 sm:flex-row sm:items-end sm:justify-between sm:p-7">
              <div>
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-lilac">Nabi Production</p>
                <p className="mt-2 font-display text-[clamp(1.45rem,3vw,2.4rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-paper">
                  Du terrain au montage.
                </p>
              </div>
              <p className="text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-paper/50 sm:text-right">
                Captation · Montage · Diffusion
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 grid gap-5 border-t border-paper/12 pt-7 sm:grid-cols-3">
          {CAPTIONS.map((item, index) => (
            <div key={item.label} className="flex gap-3">
              <span className="mt-1.5 font-display text-[0.62rem] font-semibold tracking-[0.12em] text-paper/30" aria-hidden="true">
                0{index + 1}
              </span>
              <div>
                <p className="text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-paper/80">{item.label}</p>
                <p className="mt-1 text-[0.78rem] leading-relaxed text-paper/60">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
