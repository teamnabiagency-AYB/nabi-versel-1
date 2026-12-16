import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { CoverPlate } from "@/components/realisations/cover-plate";
import { PROJECTS } from "@/content/projects";
import { cn } from "@/lib/utils";

/** Uniquement des missions réelles : jamais de modèle dans cette section. */
const PUBLISHED = PROJECTS.filter((project) => project.status === "publie");

export function Results() {
  return (
    <section id="resultats" className="relative overflow-hidden bg-ink py-20 text-paper lg:py-28">
      <div className="absolute inset-0 dark-grid opacity-40" aria-hidden="true" />
      <div className="absolute -right-32 top-0 size-[34rem] rounded-full bg-violet/25 blur-[140px]" aria-hidden="true" />
      <div className="shell relative">
        <SectionHeading
          index="06"
          eyebrow="Projets & résultats"
          tone="paper"
          title={
            <>
              Des projets réels.
              <span className="block text-paper/55">Des chiffres qui le sont aussi.</span>
            </>
          }
          intro="Chaque étude de cas ci-dessous correspond à une mission menée par NABI Agency. Les indicateurs proviennent des reportings remis aux clients, sur la période indiquée — ni moyenne, ni extrapolation."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-12 lg:gap-8">
          {PUBLISHED.map((project, index) => (
            <CaseStudy
              key={project.slug}
              project={project}
              index={index}
              featured={index === 0}
            />
          ))}
        </div>

        <div className="mt-10 grid gap-6 border-t border-paper/15 pt-8 lg:grid-cols-12 lg:items-center">
          <p className="text-[0.72rem] leading-relaxed text-paper/55 lg:col-span-8">
            Ces indicateurs ont été observés sur une période et un compte précis. Ils ne constituent ni une garantie, ni un engagement de résultats futurs : chaque mission démarre par un diagnostic de votre situation.
          </p>
          <div className="lg:col-span-4 lg:justify-self-end">
            <Button href="/realisations" variant="outlineLight" size="sm">Toutes nos réalisations</Button>
          </div>
        </div>
      </div>
    </section>
  );
}

function CaseStudy({
  project,
  index,
  featured,
}: {
  project: (typeof PROJECTS)[number];
  index: number;
  featured: boolean;
}) {
  return (
    <article
      data-reveal
      style={{ "--reveal-delay": `${index * 70}ms` } as React.CSSProperties}
      className={cn(
        "group relative overflow-hidden rounded-[1.6rem] border border-paper/12 bg-paper/[0.035] transition-colors duration-500 hover:border-lilac/40",
        featured ? "lg:col-span-7" : "lg:col-span-5",
      )}
    >
      <CoverPlate project={project} variant="card" className="aspect-[16/10]" />

      <div className="p-5 sm:p-6">
        {index === 0 ? <p className="mb-5 text-[0.82rem] leading-relaxed text-paper/60">{project.summary}</p> : null}
        <dl className="grid grid-cols-2 gap-x-4 gap-y-5">
          {(project.metrics ?? []).map((metric) => (
            <div key={metric.label}>
              <dt className="text-[0.62rem] font-semibold uppercase tracking-[0.1em] text-paper/70">{metric.label}</dt>
              <dd
                className={cn(
                  "mt-2 font-display text-[clamp(1.15rem,2.2vw,1.55rem)] font-semibold leading-none tracking-[-0.04em] tabular-nums",
                  metric.delta ? "text-lilac" : "text-paper",
                )}
              >
                <span>{metric.value}</span>
                {metric.detail ? (
                  <span className="mt-1 block text-[0.6rem] font-normal leading-snug tracking-normal text-paper/45">{metric.detail}</span>
                ) : null}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-8 border-t border-paper/10 pt-4">
          <p className="max-w-[19rem] text-[0.62rem] leading-snug text-paper/45">{project.source}</p>
          <Link
            href={`/realisations/${project.slug}`}
            className="group/link inline-flex items-center gap-1.5 whitespace-nowrap text-[0.72rem] font-semibold text-paper/85 hover:text-lilac"
          >
            Lire l’étude
            <ArrowUpRight
              className="size-3.5 transition-transform duration-300 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
              strokeWidth={2}
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}