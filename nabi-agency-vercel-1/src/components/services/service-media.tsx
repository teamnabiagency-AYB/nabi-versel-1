import Image from "next/image";
import { Play } from "lucide-react";
import { AmbientVideo } from "@/components/media/ambient-video";
import { SERVICE_PHOTOS, VIDEOS } from "@/content/media";
import { publicFileExists } from "@/lib/media";

export function ServiceMedia({ slug }: { slug: string }) {
  const photo = SERVICE_PHOTOS[slug];
  if (!photo) return null;

  const video = (
    VIDEOS as Record<
      string,
      { src: string; poster: string; title: string; heading?: string; caption?: string; manual?: boolean } | undefined
    >
  )[slug];
  const hasVideo = Boolean(video && publicFileExists(video.src));

  return (
    <section className="shell pb-16 lg:pb-20">
      <div className="relative overflow-hidden rounded-[1.5rem] bg-ink">
        <div className="relative aspect-[4/3] sm:aspect-[16/7]">
          {hasVideo && video ? (
            <AmbientVideo
              src={video.src}
              poster={video.poster}
              alt={photo.alt}
              sizes="(max-width: 1024px) 100vw, 1200px"
              objectPosition={photo.bannerPosition}
              manual={video.manual}
              className="opacity-80"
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
            <div className="absolute inset-0 bg-gradient-to-t from-ink/95 via-ink/20 to-ink/10" aria-hidden="true" />
          ) : null}
          {hasVideo && video ? (
            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-3 p-5 sm:flex-row sm:items-end sm:justify-between sm:p-7">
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
                <Play className="size-3" aria-hidden="true" /> {video.manual ? "Vidéo d’illustration" : "Vidéo en boucle"}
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