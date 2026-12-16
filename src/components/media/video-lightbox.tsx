"use client";

import Link from "next/link";
import { ArrowUpRight, Play, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/utils";

type Variant = "hero" | "round" | "poster" | "link";

/** Formats verticaux (9/16) par défaut ; les autres sont centrés dans la même fenêtre. */
const FRAME_ASPECT: Record<Aspect, string> = {
  vertical: "aspect-[9/16]",
  landscape: "aspect-video",
};

type Aspect = "vertical" | "landscape";

export function VideoLightbox({
  src,
  poster,
  title,
  label = "Lire la vidéo",
  variant = "round",
  aspect = "vertical",
  fallback,
  className,
}: {
  src: string;
  poster: string;
  title: string;
  label?: string;
  variant?: Variant;
  /** Format du média : vertical (réseaux) ou paysage. */
  aspect?: Aspect;
  fallback?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") return;
      const dialog = dialogRef.current;
      if (!dialog) return;
      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], video[controls], [tabindex]:not([tabindex="-1"])',
        ),
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
      triggerRef.current?.focus();
    };
  }, [open]);

  const triggerClass = cn(
    "group inline-flex items-center justify-center gap-3 transition-colors duration-300",
    variant === "hero" &&
      "rounded-full border border-paper/25 bg-paper/10 px-5 py-3 text-[0.78rem] font-semibold text-paper backdrop-blur-md hover:border-paper/60 hover:bg-paper/20",
    variant === "round" &&
      "size-[4.5rem] rounded-full bg-paper text-ink shadow-[0_20px_60px_-20px_rgba(0,0,0,0.6)] hover:bg-lilac sm:size-24",
    variant === "poster" &&
      "size-14 rounded-full bg-paper text-ink shadow-[0_16px_40px_-12px_rgba(0,0,0,0.65)] transition-transform duration-300 hover:scale-105 hover:bg-lilac sm:size-16",
    variant === "link" &&
      "text-[0.82rem] font-semibold text-paper/80 hover:text-paper",
    className,
  );

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        className={triggerClass}
        aria-haspopup="dialog"
        aria-label={variant === "round" || variant === "poster" ? `${label} — ${title}` : undefined}
      >
        {variant === "hero" ? (
          <>
            <span className="grid size-7 place-items-center rounded-full bg-paper text-ink">
              <Play className="ml-0.5 size-3" fill="currentColor" strokeWidth={0} />
            </span>
            <span>{label}</span>
          </>
        ) : variant === "round" || variant === "poster" ? (
          <>
            <span className="sr-only">{label}</span>
            <Play className={variant === "poster" ? "ml-0.5 size-4" : "ml-1 size-6"} fill="currentColor" strokeWidth={0} aria-hidden="true" />
          </>
        ) : (
          <>
            <span className="grid size-7 place-items-center rounded-full border border-paper/25">
              <Play className="ml-0.5 size-3" fill="currentColor" strokeWidth={0} />
            </span>
            <span>{label}</span>
          </>
        )}
      </button>

      {open
        ? createPortal(
            <div className="fixed inset-0 z-[100] flex items-center justify-center bg-ink/95 p-4 backdrop-blur-xl sm:p-8">
          <button
            type="button"
            aria-label="Fermer la vidéo"
            className="absolute inset-0 size-full cursor-default"
            onClick={() => setOpen(false)}
            tabIndex={-1}
          />
          <div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-label={title}
            style={{ width: aspect === "vertical" ? "min(92vw, 24rem, calc(56.25svh - 3.9375rem))" : "min(92vw, 62rem)" }}
            className="relative z-10 overflow-hidden rounded-2xl border border-paper/15 bg-ink shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-paper/12 px-5 py-4">
              <p className="text-[0.75rem] font-semibold uppercase tracking-[0.16em] text-paper/70">{title}</p>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setOpen(false)}
                className="grid size-9 place-items-center rounded-full border border-paper/20 text-paper transition-colors hover:border-paper/60 hover:bg-paper/10"
                aria-label="Fermer"
              >
                <X className="size-4" />
              </button>
            </div>
            {src ? (
              <video
                className={`${FRAME_ASPECT[aspect]} w-full bg-black object-contain`}
                src={src}
                poster={poster}
                controls
                autoPlay
                muted
                playsInline
                preload="none"
                aria-label={title}
              />
            ) : (
              <div className={`relative flex ${FRAME_ASPECT[aspect]} flex-col items-center justify-center gap-5 px-6 text-center`}>
                <div className="absolute inset-0 bg-cover bg-center opacity-35" style={{ backgroundImage: `url(${poster})` }} aria-hidden="true" />
                <div className="absolute inset-0 bg-ink/60" aria-hidden="true" />
                <p className="relative font-display text-[1.4rem] font-semibold text-paper">Vidéo non disponible.</p>
                <p className="relative max-w-md text-[0.85rem] leading-relaxed text-paper/70">
                  {fallback ?? "Cet extrait ne peut pas être lu pour le moment. Découvrez nos réalisations en attendant."}
                </p>
                <Link
                  href="/realisations"
                  className="relative inline-flex items-center gap-2 rounded-full bg-paper px-5 py-3 text-[0.8rem] font-semibold text-ink transition-colors hover:bg-lilac"
                >
                  Voir les réalisations
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>
            )}
          </div>
            </div>,
            document.body,
          )
        : null}
    </>
  );
}