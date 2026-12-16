import Image from "next/image";
import { Play } from "lucide-react";
import { AmbientVideo } from "@/components/media/ambient-video";
import { SERVICE_PHOTOS, VIDEOS } from "@/content/media";
import { publicFileExists } from "@/lib/media";

type ServiceVideo = {
  src: string;
  poster: string;
  title: string;
  heading?: string;
  caption?: string;
  manual?: boolean;
  fit?: "portrait";
  autoStart?: boolean;
};

export function ServiceMedia({ slug }: { slug: string }) {
  const photo = SERVICE_PHOTOS[slug];
  if (!photo) return null;

  const video = (VIDEOS as Record<string, ServiceVideo | undefined>)[slug];
  const hasVideo = Boolean(video && publicFileExists(video.src));
  // Montage vertical : il est affiché en entier, pleine hauteur, sur fond sombre flouté.
  const portrait = hasVideo && video?.fit === "portrait";
  // Les montages verticaux démarrent seuls et en boucle : la vidéo est visible d’emblée.
  const autoPlay = portrait && Boolean(video?.autoStart);

  return (
    <section className="shell pb-16 lg:pb-20">
      <div className="relative overflow-hidden rounded-[1.5rem] bg-ink">
        <div
          className={
            portrait
              ? "relative mx-auto aspect-[9/16] max-h-[78svh] w-full max-w-[26rem] sm:max-h-[80svh]"
              : "relative aspect-[4/3] sm:aspect-[16/7]"
          }
        >
          {portrait ? (
            <Image
              src={video!.poster}
              alt=""
              aria-hidden="true"
              fill
              sizes="(max-width: 1024px) 100vw, 416px"
              className="scale-125 object-cover blur-2xl"
            />
          ) : null}
          {hasVideo && video ? (
            <AmbientVideo
              src={video.src}
              poster={video.poster}
              alt={photo.alt}
              sizes={portrait ? "(max-width: 1024px) 100vw, 416px" : "(max-width: 1024px) 100vw, 1200px"}
              objectPosition={portrait ? undefined : photo.bannerPosition}
              manual={portrait ? !autoPlay : video.manual}
              contain={portrait}
              className={portrait ? undefined : "opacity-80"}
            />
          ) : (
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 1200px"
              style={
                photo.bannerPosition || photo.position
                  ? { objectPosition: photo.bannerPosition ?? photo.position }
                  : undefined
              }
              className="object-cover"
            />
          )}
          {hasVideo ? (
            <div
              className={
                portrait
                  ? "absolute inset-0 bg-[linear-gradient(180deg,rgba(18,18,18,0.18)_0%,transparent_22%,transparent_62%,rgba(18,18,18,0.97)_100%)]"
                  : "absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/20 to-ink/10"
              }
              aria-hidden="true"
            />
          ) : null}
          {hasVideo && video ? (
            <div
              className={
                portrait
                  ? "absolute inset-x-0 bottom-0 flex flex-col gap-2 p-5 sm:p-6"
                  : "absolute inset-x-0 bottom-0 flex flex-col gap-3 p-5 sm:flex-row sm:items-end sm:justify-between sm:p-7"
              }
            >
              <div>
                <p className="text-[0.6rem] font-semibold uppercase tracking-[0.18em] text-lilac">En vidéo</p>
                <p className="mt-1 font-display text-[1.15rem] font-semibold tracking-[-0.02em] text-paper">
                  {video.heading ?? "Extraits de production"}
                </p>
                <p className="mt-1 text-[0.66rem] text-paper/65">
                  {video.caption ?? photo.caption ?? "Extrait vidéo de la prestation"}
                </p>
              </div>
              <p className="inline-flex items-center gap-2 text-[0.7rem] font-medium text-paper/60">
                <Play className="size-3" aria-hidden="true" />{" "}
                {portrait ? "Extrait vertical" : video.manual ? "Vidéo d’illustration" : "Vidéo en boucle"}
              </p>
            </div>
          ) : photo.caption ? (
            <p className="absolute bottom-4 left-4 rounded-full border border-paper/20 bg-ink/45 px-3 py-1.5 text-[0.62rem] font-medium text-paper/80 backdrop-blur-sm">
              {photo.caption}
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
