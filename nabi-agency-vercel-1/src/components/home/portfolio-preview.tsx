import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { CoverPlate } from "@/components/realisations/cover-plate";
import { PROJECTS } from "@/content/projects";
import { cn } from "@/lib/utils";

export function PortfolioPreview() {
  return (
    <section id="realisations" className="shell py-20 lg:py-28">
      <SectionHeading
        index="05"
        eyebrow="Réalisations"
        title={
          <>
            Des idées, des contenus,
            <span className="block text-ink/55">des marques qui prennent vie.</span>
          </>
        }
        intro="Trois marques accompagnées, trois registres : stratégie digitale, création de contenu et social media management. Chaque projet valorise une identité et crée de nouvelles opportunités."
        action={<Button href="/realisations" variant="outline" size="sm">Voir toutes les réalisations</Button>}
      />

      <div className="mt-12 grid gap-x-5 gap-y-10 lg:grid-cols-12">
        {PROJECTS.map((project, index) => (
          <Link
            key={project.slug}
            href={`/realisations/${project.slug}`}
            data-reveal
            style={{ "--reveal-delay": `${index * 90}ms` } as React.CSSProperties}
            className={cn(
              "group flex min-w-0 flex-col overflow-hidden rounded-[1.5rem] border border-ink/12 bg-paper-soft transition-colors duration-500 hover:border-violet/40",
              "lg:col-span-4",
            )}
          >
            <CoverPlate project={project} variant="card" className="aspect-[4/5] sm:aspect-[5/6] lg:aspect-[4/5]" />
            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <p className="font-display text-[1rem] font-semibold leading-snug tracking-[-0.02em]">{project.client}</p>
                <p className="mt-1 line-clamp-2 text-[0.8rem] font-medium text-ink-mute">{project.title}</p>
                <p className="mt-2 line-clamp-2 text-[0.82rem] leading-relaxed text-ink-mute">{project.summary}</p>
              </div>
              <div className="mt-5 flex items-center justify-between gap-3 border-t border-ink/10 pt-4">
                <span className="text-[0.68rem] font-medium text-muted">{project.discipline ?? project.categories[0]}</span>
                <span className="grid size-8 place-items-center rounded-full border border-ink/15 transition-colors group-hover:border-violet group-hover:bg-violet group-hover:text-white">
                  <ArrowUpRight className="size-3.5" strokeWidth={1.8} />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <p className="mt-8 border-t border-ink/10 pt-5 text-[0.72rem] leading-relaxed text-muted">
        Logos et visuels issus de nos échanges clients. Les indicateurs détaillés sont présentés dans chaque étude de cas, avec leur période et leur source.
      </p>
    </section>
  );
}