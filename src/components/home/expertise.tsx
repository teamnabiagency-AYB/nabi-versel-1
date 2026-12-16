import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";
import { AmbientVideo } from "@/components/media/ambient-video";
import { OFFERS } from "@/content/offers";
import { SERVICE_PHOTOS, VIDEOS } from "@/content/media";
import { cn } from "@/lib/utils";

const COPY: Record<string, { description: string; tags: string[] }> = {
  "nabi-event-session": {
    description: "Couverture photo et vidéo, contenus live et restitution rapide pour prolonger votre événement bien après la dernière prise de parole.",
    tags: ["Photo", "Vidéo", "Live"],
  },
  "social-media-management": {
    description: "Une présence régulière, cohérente et pilotée : ligne éditoriale, création, publication et suivi des résultats mois après mois.",
    tags: ["Stratégie", "Création", "Pilotage"],
  },
  "nabi-diagnostic-strategy": {
    description: "Un état des lieux clair de votre marque, de votre marché et de vos priorités pour décider vite et juste.",
    tags: ["Audit", "Positionnement", "Plan"],
  },
  "nabi-print-visuals": {
    description: "Supports imprimés et déclinaisons visuelles qui prolongent votre image au-delà de l’écran.",
    tags: ["Print", "Identité", "Supports"],
  },
  "nabi-content-session": {
    description: "Une session de production photo et vidéo pour alimenter vos réseaux pendant des semaines, avec une direction artistique claire.",
    tags: ["Photo", "Vidéo", "Montage"],
  },
};

const SPANS = [
  "lg:col-span-7 lg:min-h-[30rem]",
  "lg:col-span-5 lg:min-h-[30rem]",
  "lg:col-span-4 lg:min-h-[25rem]",
  "lg:col-span-4 lg:min-h-[25rem]",
  "lg:col-span-4 lg:min-h-[25rem]",
];

const AMBIENT_VIDEOS: Record<string, { src: string; poster: string; position: string; hover?: boolean }> = {
  "nabi-event-session": {
    src: VIDEOS["nabi-event-session"].src,
    poster: VIDEOS["nabi-event-session"].poster,
    position: "50% 42%",
    hover: true,
  },
  "nabi-content-session": {
    src: VIDEOS["nabi-content-session"].src,
    poster: VIDEOS["nabi-content-session"].poster,
    position: "50% 35%",
    hover: true,
  },
};

export function Expertise() {
  return (
    <section id="expertises" className="shell py-20 lg:py-28">
      <SectionHeading
        index="03"
        eyebrow="Nos expertises"
        title={
          <>
            Cinq métiers.
            <span className="block text-ink/55">Une même exigence.</span>
          </>
        }
        intro="De la stratégie au contenu, du social media à l’événementiel et au print, chaque offre répond à un besoin précis — et à un moment précis de votre développement."
        action={
          <Link href="/services" className="group inline-flex items-center gap-2 text-[0.8rem] font-semibold text-ink transition-colors hover:text-violet">
            Toutes nos offres
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        }
      />

      <div className="mt-12 grid gap-4 lg:grid-cols-12">
        {OFFERS.map((offer, index) => {
          const photo = SERVICE_PHOTOS[offer.slug];
          const copy = COPY[offer.slug];
          const ambient = AMBIENT_VIDEOS[offer.slug];
          if (!photo || !copy) return null;
          return (
            <Link
              key={offer.slug}
              href={`/services/${offer.slug}`}
              data-reveal
              style={{ "--reveal-delay": `${index * 90}ms` } as React.CSSProperties}
              className={cn(
                "group relative isolate flex flex-col justify-end overflow-hidden rounded-[1.5rem] border border-paper/10 bg-ink p-6 text-paper sm:p-8",
                "min-h-[23rem] transition-colors duration-500 hover:border-lilac/50 focus-visible:border-lilac/60",
                SPANS[index],
              )}
            >
              {ambient ? (
                <AmbientVideo
                  src={ambient.src}
                  poster={ambient.poster}
                  alt={photo.alt}
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  objectPosition={ambient.position}
                  hover={ambient.hover}
                  className="transition-transform duration-[1.4s] ease-out group-hover:scale-[1.06]"
                />
              ) : (
                <Image
                  src={photo.cardSrc ?? photo.src}
                  alt={photo.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  style={photo.position ? { objectPosition: photo.position } : undefined}
                  className="object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.06]"
                />
              )}
              <div
                className={cn(
                  "absolute inset-0",
                  offer.slug === "social-media-management"
                    ? "bg-[linear-gradient(180deg,rgba(18,18,18,0.68)_0%,rgba(18,18,18,0.25)_25%,rgba(18,18,18,0.9)_55%,rgba(18,18,18,0.99)_100%)]"
                    : "bg-[linear-gradient(180deg,rgba(18,18,18,0.42)_0%,rgba(18,18,18,0.12)_30%,rgba(18,18,18,0.9)_58%,rgba(18,18,18,0.99)_100%)]",
                )}
                aria-hidden="true"
              />

              <div className="relative flex items-start justify-between gap-4">
                <span className="font-display text-[0.8rem] font-semibold tracking-[0.12em] text-paper/70">
                  / {offer.number}
                </span>
                <span className="flex size-10 items-center justify-center rounded-full border border-paper/25 bg-ink/20 text-paper backdrop-blur-md transition-all duration-300 group-hover:border-paper group-hover:bg-paper group-hover:text-ink">
                  <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.8} />
                </span>
              </div>

              <div className="relative mt-auto pt-14">
                <div className="flex flex-wrap gap-2">
                  {copy.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-paper/30 bg-ink/45 px-2.5 py-1 text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-paper/85 backdrop-blur-sm">
                      {tag}
                    </span>
                  ))}
                </div>
                <h3 className="mt-4 max-w-[22ch] font-display text-[clamp(1.5rem,2.5vw,2.15rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-paper">
                  {offer.name}
                </h3>
                <p className="mt-3 max-w-[46ch] text-[0.84rem] leading-relaxed text-paper/80">
                  {copy.description}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-[0.76rem] font-semibold text-paper/80 transition-colors group-hover:text-lilac">
                  Découvrir le service
                  <span className="h-px w-6 bg-current transition-all duration-300 group-hover:w-9" aria-hidden="true" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
