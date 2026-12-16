"use client";

import Image from "next/image";
import { Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

/**
 * Vidéo d'ambiance chargée uniquement lorsqu'elle approche du viewport.
 * En mode survol, le poster reste au repos et la vidéo ne se charge qu'à
 * l'entrée dans la carte. Le poster reste affiché sous reduced-motion.
 */
export function AmbientVideo({
  src,
  poster,
  alt,
  sizes,
  priority = false,
  objectPosition,
  hover = false,
  manual = false,
  contain = false,
  className,
}: {
  src: string;
  poster: string;
  alt: string;
  sizes: string;
  priority?: boolean;
  objectPosition?: string;
  /** Lecture au survol plutôt qu’automatique, pour les montages qui ne se prêtent pas à une boucle permanente. */
  hover?: boolean;
  /** Affiche le poster et un bouton de lecture au lieu de démarrer automatiquement. */
  manual?: boolean;
  /**
   * La vidéo occupe toute la hauteur du cadre (format vertical) au lieu d’être
   * recadrée par object-cover : aucun contenu perdu, marges latérales atténuées.
   */
  contain?: boolean;
  className?: string;
}) {
  const holderRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (active || hover || manual) return;
    const holder = holderRef.current;
    if (!holder) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // Sur mobile, le poster suffit : moins de données et un contraste stable sous le texte.
    if (window.matchMedia("(max-width: 1023px)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        setActive(true);
        observer.disconnect();
      },
      { rootMargin: "300px 0px" },
    );

    observer.observe(holder);
    return () => observer.disconnect();
  }, [active, hover, manual]);

  useEffect(() => {
    if (!hover) return;
    if (window.matchMedia("(hover: none)").matches) return;
    const trigger = holderRef.current?.closest("a") ?? holderRef.current;
    if (!trigger) return;
    const enter = () => setActive(true);
    const leave = () => setActive(false);
    trigger.addEventListener("pointerenter", enter);
    trigger.addEventListener("pointerleave", leave);
    trigger.addEventListener("focusin", enter);
    trigger.addEventListener("focusout", leave);
    return () => {
      trigger.removeEventListener("pointerenter", enter);
      trigger.removeEventListener("pointerleave", leave);
      trigger.removeEventListener("focusin", enter);
      trigger.removeEventListener("focusout", leave);
    };
  }, [hover]);

  return (
    <div ref={holderRef} className="absolute inset-0 overflow-hidden">
      <Image
        src={poster}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        style={objectPosition ? { objectPosition } : undefined}
        className={cn("object-cover", className)}
      />
      {manual && !active ? (
        <button
          type="button"
          onClick={(event) => {
            event.preventDefault();
            event.stopPropagation();
            setActive(true);
          }}
          aria-label="Lire la vidéo d’illustration"
          className="absolute left-1/2 top-1/2 z-10 grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-paper/30 bg-ink/45 text-paper backdrop-blur-sm transition hover:scale-105 hover:bg-ink/65 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-lilac"
        >
          <Play className="ml-0.5 size-5" fill="currentColor" aria-hidden="true" />
        </button>
      ) : null}
      {active ? (
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={poster}
          aria-hidden="true"
          style={objectPosition && !contain ? { objectPosition } : undefined}
          className={cn(
            "absolute inset-0 size-full motion-reduce:hidden",
            contain ? "object-contain" : "object-cover",
            className,
          )}
        >
          <source src={src} type="video/mp4" />
        </video>
      ) : null}
    </div>
  );
}
