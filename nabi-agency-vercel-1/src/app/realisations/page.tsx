import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { SectorArt } from "@/components/ui/sector-art";
import { ContactCTA } from "@/components/layout/contact-cta";
import { ProjectGrid } from "@/components/realisations/project-grid";
import { PROJECTS, PROJECT_CATEGORIES } from "@/content/projects";
import { CLIENT_LOGOS } from "@/content/testimonials";
import { SECTORS } from "@/content/sectors";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Réalisations — Projets & études de cas",
  description: "Des marques ambitieuses, des stratégies créatives, des résultats concrets : les projets accompagnés par NABI Agency en stratégie digitale, création de contenu et communication.",
  path: "/realisations",
});

export default function RealisationsPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-14 pt-32 lg:pb-16 lg:pt-40">
        <div className="pointer-events-none absolute -left-40 -top-32 size-[34rem] rounded-full bg-lilac/20 blur-[120px]" aria-hidden="true" />
        <div className="shell relative">
          <Breadcrumb items={[{ label: "Accueil", href: "/" }, { label: "Réalisations" }]} />
          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-8">
              <p className="eyebrow eyebrow-dot">Réalisations</p>
              <h1 className="mt-6 text-hero font-semibold">
                Des marques ambitieuses.
                <span className="block text-ink/55">Des stratégies créatives.</span>
                <span className="block text-violet">Des résultats concrets.</span>
              </h1>
              <p className="mt-7 max-w-xl text-[1rem] leading-relaxed text-ink-mute">
                Nous accompagnons les marques et les entreprises dans leur développement grâce à la stratégie digitale, la création de contenu et la communication. Chaque projet est pensé pour valoriser une identité et créer de nouvelles opportunités.
              </p>
              <div className="mt-8">
                <Button href="#projets" size="md" icon>Découvrir nos réalisations</Button>
              </div>
            </div>
            <div className="flex items-end lg:col-span-4">
              <div className="w-full rounded-2xl border border-ink/12 bg-paper-soft p-5">
                <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-muted">Notre règle</p>
                <p className="mt-2 text-[0.82rem] leading-relaxed text-ink-mute">
                  Une mission n’est publiée qu’après validation du client. Aucun chiffre, aucun résultat n’est affiché s’il n’est pas vérifiable.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="projets" className="shell scroll-mt-24 pb-20 lg:pb-24">
        <div className="flex flex-wrap items-end justify-between gap-4 border-t border-ink/12 pt-8">
          <div>
            <p className="eyebrow">Projets</p>
            <h2 className="mt-3 text-title font-semibold">Trois marques, trois accompagnements.</h2>
            <p className="mt-2 text-[0.8rem] text-muted">Sport & lifestyle, mode & artisanat, wedding tech.</p>
          </div>
        </div>
        <div className="mt-8">
          <ProjectGrid projects={PROJECTS} categories={PROJECT_CATEGORIES} />
        </div>
      </section>

      <section className="border-y border-ink/10 bg-ink py-16 text-paper lg:py-20">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="eyebrow eyebrow-dot text-paper/55">Ils nous ont fait confiance</p>
              <h2 className="mt-3 text-title font-semibold text-paper">Des marques, pas des références.</h2>
            </div>
            <Button href="/contact#formulaire" variant="outlineLight" size="sm">Parler de votre marque</Button>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {CLIENT_LOGOS.map((logo) => (
              <li key={logo.name} className="flex min-h-[7rem] items-center justify-center rounded-xl border border-paper/20 bg-white px-4">
                <Image
                  src={logo.src}
                  alt={`Logo ${logo.name}`}
                  width={logo.width}
                  height={logo.height}
                  className="h-12 w-auto max-w-full object-contain"
                />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="shell py-20 lg:py-24">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="eyebrow eyebrow-dot">Univers de marque</p>
            <h2 className="mt-3 text-title font-semibold">Les terrains sur lesquels nous jouons.</h2>
            <p className="mt-3 max-w-lg text-[0.88rem] leading-relaxed text-ink-mute">
              Des secteurs où nos offres prennent tout leur sens — et où nous avons déjà accompagné des marques.
            </p>
          </div>
          <Button href="/contact#formulaire" variant="outline" size="sm">Discuter de votre secteur</Button>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SECTORS.map((sector) => (
            <article key={sector.name} className="group overflow-hidden rounded-[1.3rem] border border-ink/12 bg-paper">
              <div className="relative overflow-hidden">
                <SectorArt sector={sector} className="aspect-[16/9] w-full transition-transform duration-700 group-hover:scale-[1.03]" />
                <span
                  className="absolute left-4 top-4 rounded-full border border-current/20 bg-black/10 px-2.5 py-1 text-[0.55rem] font-semibold uppercase tracking-[0.14em] backdrop-blur-sm"
                  style={{ color: sector.palette.ink }}
                >
                  Univers
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-display text-[1.15rem] font-semibold tracking-[-0.02em]">{sector.name}</h3>
                <p className="mt-1.5 text-[0.8rem] leading-relaxed text-ink-mute">{sector.description}</p>
                <div className="mt-4 flex items-center justify-between border-t border-ink/10 pt-3">
                  <span className="text-[0.65rem] text-muted">{sector.services.join(" · ")}</span>
                  <span className="grid size-7 place-items-center rounded-full border border-ink/15 transition-colors group-hover:border-violet group-hover:bg-violet group-hover:text-white">
                    <ArrowUpRight className="size-3" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <ContactCTA
        title="Votre marque pourrait être la prochaine étude de cas."
        text="Parlons de votre marque, de vos objectifs et de ce que vous souhaitez construire. Nous vous dirons franchement ce que nous pouvons faire — et comment le mesurer."
      />
    </>
  );
}