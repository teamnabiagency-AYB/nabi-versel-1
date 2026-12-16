import Image from "next/image";
import type { Project } from "@/content/projects";
import { cn } from "@/lib/utils";

/**
 * Visuel de couverture d’une étude de cas.
 * - Photo réelle quand la mission en fournit une (projet.cover) ;
 * - sinon plaque typographique : aucune photo n’est présentée comme un visuel client.
 * Seuls le logo réel, le secteur et la période sont affichés.
 */
export function CoverPlate({
  project,
  variant = "card",
  className,
}: {
  project: Project;
  variant?: "card" | "hero";
  className?: string;
}) {
  const headline = project.status === "modele" ? project.title : project.client;
  const logoSrc = project.logo?.src;
  const period = project.period;

  const chrome = (
    <div
      className={cn(
        "relative flex h-full flex-col justify-between",
        variant === "hero" ? "p-6 sm:p-10" : "p-5 sm:p-6",
      )}
    >
      <div className="flex items-start justify-between gap-4">
        {logoSrc ? (
          <span
            className={cn(
              "flex items-center rounded-xl border border-paper/20 bg-white backdrop-blur-sm",
              variant === "hero" ? "px-6 py-4" : "px-4 py-2.5",
            )}
          >
            <Image
              src={logoSrc}
              alt={project.logo?.alt ?? ""}
              width={project.logo?.width ?? 160}
              height={project.logo?.height ?? 60}
              className={cn(
                "w-auto object-contain",
                variant === "hero" ? "h-10 max-w-[12rem]" : "h-7 max-w-[8rem]",
              )}
            />
          </span>
        ) : (
          <span className="rounded-full border border-paper/25 px-3 py-1.5 text-[0.55rem] font-semibold uppercase tracking-[0.18em] text-paper/80 backdrop-blur-sm">
            NABI Agency
          </span>
        )}
        {period ? (
          <span className="whitespace-nowrap rounded-full border border-paper/20 bg-ink/30 px-3 py-1.5 text-[0.55rem] font-semibold uppercase tracking-[0.14em] text-paper/75 backdrop-blur-sm">
            {period}
          </span>
        ) : null}
      </div>

      <div>
        <p className="text-[0.58rem] font-semibold uppercase tracking-[0.16em] text-paper/60">{project.sector}</p>
        <p
          className={cn(
            "mt-2 font-display font-semibold leading-[0.95] tracking-[-0.045em] text-paper",
            variant === "hero" ? "text-[clamp(2rem,5.4vw,4.2rem)]" : "text-[clamp(1.4rem,2.6vw,2rem)]",
          )}
        >
          {headline}
        </p>
        {variant === "hero" && project.tagline ? (
          <p className="mt-3 text-[0.72rem] uppercase tracking-[0.14em] text-paper/65">{project.tagline}</p>
        ) : null}
      </div>
    </div>
  );

  if (project.cover) {
    return (
      <div className={cn("relative isolate overflow-hidden bg-ink", className)}>
        <Image
          src={project.cover.src}
          alt={project.cover.alt}
          fill
          sizes={variant === "hero" ? "(max-width: 1024px) 100vw, 760px" : "(max-width: 768px) 100vw, 620px"}
          style={{ objectPosition: project.cover.position ?? "50% 50%" }}
          className="object-cover"
          priority={variant === "hero"}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-ink/35" aria-hidden="true" />
        <div className="grain absolute inset-0 opacity-60" aria-hidden="true" />
        {chrome}
      </div>
    );
  }

  return (
    <div
      className={cn("relative isolate overflow-hidden bg-ink", className)}
      style={{ backgroundImage: `linear-gradient(135deg, ${project.palette.from} 0%, ${project.palette.to} 130%)` }}
    >
      <div className="absolute inset-0 dark-grid opacity-30" aria-hidden="true" />
      <div
        className="absolute -right-16 -top-20 size-[16rem] rounded-full blur-[70px]"
        style={{ backgroundColor: "rgba(184,124,226,0.35)" }}
        aria-hidden="true"
      />
      <div className="grain absolute inset-0" aria-hidden="true" />
      {chrome}
    </div>
  );
}
