"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PROJECT_EDITION, type Project } from "@/content/projects";
import { cn } from "@/lib/utils";

/**
 * Grille éditoriale du portfolio.
 * - Photo plein cadre, nom du projet posé sur l'image ;
 * - catégorie et date dans un bandeau discret ;
 * - titre commercial et description courte sous le visuel ;
 * - une seule grille, une seule largeur de carte : alignement garanti
 *   sur ordinateur, tablette et mobile.
 */
export function ProjectGrid({ projects, categories }: { projects: Project[]; categories: string[] }) {
  const [active, setActive] = useState("Tous");

  const filtered = useMemo(
    () => (active === "Tous" ? projects : projects.filter((project) => project.categories.includes(active))),
    [active, projects],
  );

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filtrer les réalisations">
        {["Tous", ...categories].map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => setActive(category)}
            aria-pressed={active === category}
            className={cn(
              "rounded-full border px-4 py-2 text-[0.72rem] font-medium transition-colors duration-300",
              active === category
                ? "border-ink bg-ink text-paper"
                : "border-ink/15 text-ink-mute hover:border-ink/40 hover:text-ink",
            )}
          >
            {category}
          </button>
        ))}
      </div>

      <p className="mt-4 text-[0.68rem] font-medium uppercase tracking-[0.12em] text-muted" aria-live="polite">
        {filtered.length} projet{filtered.length > 1 ? "s" : ""} affiché{filtered.length > 1 ? "s" : ""}
      </p>

      <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3 lg:gap-7">
        <AnimatePresence mode="popLayout">
          {filtered.map((project, index) => (
            <motion.div
              key={project.slug}
              layout
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="min-w-0"
            >
              <ProjectCard project={project} index={index} />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {filtered.length === 0 ? (
        <p className="mt-10 text-sm text-muted">Aucun projet publié dans cette catégorie pour le moment.</p>
      ) : null}
    </div>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const href = `/realisations/${project.slug}`;
  const cover = project.cover;

  return (
    <article
      data-reveal
      style={{ "--reveal-delay": `${index * 90}ms` } as React.CSSProperties}
      className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-[1.4rem] border border-ink/12 bg-paper-soft transition-[border-color,box-shadow,transform] duration-500 hover:-translate-y-1 hover:border-violet/35 hover:shadow-[0_24px_60px_-32px_rgba(22,22,22,0.35)]"
    >
      {/* Visuel : garde une hauteur régulière d'une carte à l'autre, même photo chèrement cadrée */}
      <div className="relative isolate aspect-[4/5] overflow-hidden bg-ink sm:aspect-[5/6] lg:aspect-[4/5]">
        {cover ? (
          <Image
            src={cover.src}
            alt={cover.alt}
            fill
            sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw"
            style={{ objectPosition: cover.position ?? "50% 50%", backgroundColor: project.dominant }}
            className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
            priority={index < 3}
          />
        ) : (
          <div
            className="absolute inset-0"
            style={{ backgroundImage: `linear-gradient(135deg, ${project.palette.from} 0%, ${project.palette.to} 130%)` }}
            aria-hidden="true"
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/25 to-transparent" aria-hidden="true" />

        {/* En-tête de carte : famille + année */}
        <div className="absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-4">
          <span className="rounded-full border border-paper/25 bg-ink/35 px-3 py-1.5 text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-paper/85 backdrop-blur-md">
            {project.sector}
          </span>
          <span className="whitespace-nowrap rounded-full border border-paper/20 bg-ink/35 px-3 py-1.5 text-[0.55rem] font-semibold uppercase tracking-[0.14em] text-paper/70 backdrop-blur-md">
            {PROJECT_EDITION}
          </span>
        </div>

        {/* Nom du projet, toujours lisible sur la photo */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 p-5">
          <p className="font-display text-[clamp(1.35rem,2.4vw,1.75rem)] font-semibold leading-[1.05] tracking-[-0.035em] text-paper drop-shadow-[0_2px_12px_rgba(0,0,0,0.45)]">
            {project.client}
          </p>
          <p className="mt-2 line-clamp-2 text-[0.72rem] leading-snug text-paper/75">{project.title}</p>
        </div>
      </div>

      {project.coverNote ? (
        <p className="border-b border-ink/10 bg-paper-soft px-5 py-2 text-[0.58rem] leading-tight text-muted">{project.coverNote}</p>
      ) : null}

      {/* Bloc éditorial : catégorie, date, description, bouton */}
      <div className="flex flex-1 flex-col justify-between gap-4 p-5">
        <div>
          <p className="flex flex-wrap items-baseline gap-x-2 gap-y-1 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-violet">
            <span>{project.discipline ?? project.categories[0]}</span>
            {project.period ? (
              <span className="font-medium normal-case tracking-none text-muted">{project.period}</span>
            ) : null}
          </p>
          <p className="mt-3 text-[0.85rem] leading-relaxed text-ink-mute">{project.summary}</p>
        </div>

        <div className="flex items-center justify-between gap-3 border-t border-ink/10 pt-4">
          <span className="inline-flex items-center gap-1.5 whitespace-nowrap text-[0.7rem] font-semibold text-ink transition-colors group-hover:text-violet">
            Découvrir le projet
            <ArrowUpRight
              className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              strokeWidth={2}
              aria-hidden="true"
            />
          </span>
        </div>
      </div>

      {/* La carte entière est cliquable, le lien reste accessible au clavier */}
      <Link href={href} className="absolute inset-0 z-10 rounded-[1.4rem]" aria-label={`Découvrir le projet ${project.client} : ${project.title}`}>
        <span className="sr-only">Découvrir le projet {project.client}</span>
      </Link>
    </article>
  );
}
