import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Info, Play, Quote } from "lucide-react";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { CoverPlate } from "@/components/realisations/cover-plate";
import { VideoLightbox } from "@/components/media/video-lightbox";
import { Button } from "@/components/ui/button";
import { ContactCTA } from "@/components/layout/contact-cta";
import { PROJECTS, getProject } from "@/content/projects";
import { getOffer } from "@/content/offers";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return { title: "Étude de cas introuvable" };
  return buildMetadata({
    title: project.status === "modele" ? `${project.title} — ${project.tagline ?? "NABI Agency"}` : `${project.client} — ${project.title}`,
    description: project.summary,
    path: `/realisations/${project.slug}`,
    noindex: project.status === "modele",
  });
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const offer = getOffer(project.offerSlug);
  const index = PROJECTS.findIndex((item) => item.slug === project.slug);
  const next = PROJECTS[(index + 1) % PROJECTS.length];
  const isModel = project.status === "modele";
  const gallery = project.gallery;

  return (
    <>
      <article className="pt-28 lg:pt-36">
        <div className="shell">
          <Breadcrumb
            items={[
              { label: "Accueil", href: "/" },
              { label: "Réalisations", href: "/realisations" },
              { label: isModel ? project.title : project.client },
            ]}
          />

          <div className="mt-10 grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-8">
              {project.logo ? (
                <div className="inline-flex rounded-xl border border-ink/12 bg-white px-4 py-3">
                  <Image
                    src={project.logo.src}
                    alt={project.logo.alt}
                    width={project.logo.width}
                    height={project.logo.height}
                    className="h-9 w-auto max-w-[12rem] object-contain"
                  />
                </div>
              ) : null}
              <p className={project.logo ? "eyebrow eyebrow-dot mt-6" : "eyebrow eyebrow-dot"}>{project.sector}</p>
              <h1 className="mt-5 text-display font-semibold">{project.title}</h1>
              {project.tagline && isModel ? (
                <p className="mt-3 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-violet">{project.tagline}</p>
              ) : null}
              <p className="mt-6 max-w-2xl text-[1rem] leading-relaxed text-ink-mute">{project.lead ?? project.summary}</p>
            </div>
            <div className="lg:col-span-4 lg:pt-2">
              <dl className="divide-y divide-ink/10 border-y border-ink/10 text-[0.82rem]">
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-muted">Client</dt>
                  <dd className="text-right font-medium">{project.client}</dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-muted">Secteur</dt>
                  <dd className="text-right font-medium">{project.sector}</dd>
                </div>
                {project.period ? (
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-muted">Période</dt>
                    <dd className="text-right font-medium">{project.period}</dd>
                  </div>
                ) : null}
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-muted">Offre liée</dt>
                  <dd className="text-right font-medium">
                    <Link href={`/services/${project.offerSlug}`} className="hover:text-violet">{project.offer}</Link>
                  </dd>
                </div>
                <div className="flex justify-between gap-4 py-3">
                  <dt className="text-muted">Catégories</dt>
                  <dd className="text-right font-medium">{project.categories.join(" · ")}</dd>
                </div>
                {isModel ? (
                  <div className="flex justify-between gap-4 py-3">
                    <dt className="text-muted">Statut</dt>
                    <dd className="text-right font-medium text-violet">Modèle de structure</dd>
                  </div>
                ) : null}
              </dl>
            </div>
          </div>
        </div>

        {project.modelNote ? (
          <div className="shell mt-10">
            <p className="flex items-start gap-3 rounded-xl border border-violet/25 bg-violet/[0.045] px-4 py-3 text-[0.78rem] leading-relaxed text-ink-mute">
              <Info className="mt-0.5 size-4 shrink-0 text-violet" strokeWidth={1.7} aria-hidden="true" />
              <span>{project.modelNote}</span>
            </p>
          </div>
        ) : null}

        <div className="shell mt-8 lg:mt-10">
          {project.cover ? (
            <CoverPlate
              project={project}
              variant="hero"
              className="mx-auto aspect-[4/5] w-full max-w-[34rem] rounded-[1.6rem] border border-ink/10 sm:aspect-[3/4]"
            />
          ) : (
            <CoverPlate
              project={project}
              variant="hero"
              className="aspect-[16/11] rounded-[1.6rem] border border-ink/10 sm:aspect-[16/9] lg:aspect-[16/6]"
            />
          )}
        </div>

        {gallery ? (
          <section className="shell mt-16 border-t border-ink/12 pt-10 lg:mt-20">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="eyebrow">{isModel ? "Galerie de couverture" : "Extrait de production"}</p>
                <h2 className="mt-3 text-title font-semibold">{gallery.title ?? "L’événement, en images."}</h2>
              </div>
              {gallery.video?.duration ? (
                <p className="text-[0.68rem] font-medium uppercase tracking-[0.12em] text-muted">
                  Extrait vidéo — {gallery.video.duration}
                </p>
              ) : null}
            </div>

            <div className={gallery.images.length === 0 ? "mt-8" : "mt-8 grid gap-3 sm:gap-4 md:grid-cols-2"}>
              {gallery.video ? (
                <figure className="group relative isolate overflow-hidden rounded-2xl border border-ink/12 bg-ink">
                  <div
                    className={
                      gallery.images.length === 0
                        ? "relative aspect-[4/5] w-full max-w-[34rem] mx-auto sm:aspect-[16/9] sm:max-w-none"
                        : "relative aspect-[4/5] sm:aspect-[3/2] md:aspect-[4/5]"
                    }
                  >
                    <Image
                      src={gallery.video.poster}
                      alt={gallery.video.title}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-[50%_30%] opacity-85 transition-transform duration-[1.6s] ease-out group-hover:scale-[1.02]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-ink/15" aria-hidden="true" />
                    <span className="absolute left-4 top-4 inline-flex items-center gap-2 rounded-full border border-paper/25 bg-ink/40 px-3 py-1.5 text-[0.55rem] font-semibold uppercase tracking-[0.16em] text-paper/80 backdrop-blur-sm">
                      <span className="size-1.5 rounded-full bg-lilac" aria-hidden="true" />
                      Vidéo
                    </span>
                    <div className="absolute inset-0 grid place-items-center">
                      <VideoLightbox
                        src={gallery.video.src}
                        poster={gallery.video.poster}
                        title={gallery.video.title}
                        label="Lire l’extrait"
                        variant="poster"
                        aspect="vertical"
                      />
                    </div>
                    <figcaption className="absolute inset-x-0 bottom-0 p-5">
                      <p className="font-display text-[1.02rem] font-semibold tracking-[-0.015em] text-paper">{gallery.video.label}</p>
                      <p className="mt-1 flex items-center gap-2 text-[0.66rem] uppercase tracking-[0.14em] text-paper/55">
                        <Play className="size-2.5" fill="currentColor" strokeWidth={0} aria-hidden="true" />
                        {gallery.video.duration ?? "Extrait"}
                      </p>
                    </figcaption>
                  </div>
                </figure>
              ) : null}

              {gallery.images.map((image) => (
                <figure key={image.src} className="overflow-hidden rounded-2xl border border-ink/12 bg-paper-soft">
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="h-auto w-full object-cover"
                  />
                  {image.caption ? (
                    <figcaption className="border-t border-ink/10 px-5 py-3 text-[0.68rem] leading-relaxed text-muted">{image.caption}</figcaption>
                  ) : null}
                </figure>
              ))}
            </div>
          </section>
        ) : null}

        {project.eventTypes ? (
          <section className="shell mt-16 border-t border-ink/12 pt-10 lg:mt-20">
            <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
              <div className="lg:col-span-4">
                <p className="eyebrow">Types d’événements</p>
                <h2 className="mt-3 text-title font-semibold">Un même niveau d’exigence, quel que soit l’événement.</h2>
              </div>
              <ul className="grid gap-px overflow-hidden rounded-2xl border border-ink/12 bg-ink/10 sm:grid-cols-2 lg:col-span-8">
                {project.eventTypes.map((type, i, types) => (
                  <li
                    key={type}
                    className={`flex items-baseline gap-4 bg-paper-soft px-5 py-4 text-[0.85rem] leading-relaxed text-ink-mute ${
                      types.length % 2 === 1 && i === types.length - 1 ? "sm:col-span-2" : ""
                    }`}
                  >
                    <span className="text-[0.62rem] font-semibold tracking-[0.12em] text-violet">0{i + 1}</span>
                    {type}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ) : null}

        {project.metrics && project.metrics.length > 0 ? (
          <div className="shell mt-12">
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-muted">Indicateurs relevés</p>
            <dl className="mt-4 grid gap-px overflow-hidden rounded-2xl border border-ink/12 bg-ink/10 sm:grid-cols-2 lg:grid-cols-4">
              {(project.metrics ?? []).map((metric) => (
                <div key={metric.label} className="bg-paper-soft p-5">
                  <dt className="text-[0.68rem] font-semibold uppercase tracking-[0.1em] text-ink-mute">{metric.label}</dt>
                  <dd className={`mt-3 font-display text-[clamp(1.6rem,3vw,2.2rem)] font-semibold leading-none tracking-[-0.04em] tabular-nums ${metric.delta ? "text-violet" : "text-ink"}`}>
                    <span>{metric.value}</span>
                    {metric.detail ? <span className="mt-1.5 block text-[0.68rem] font-normal leading-snug tracking-normal text-muted">{metric.detail}</span> : null}
                  </dd>
                </div>
              ))}
            </dl>
            {project.source ? <p className="mt-dock mt-4 text-[0.7rem] leading-relaxed text-muted">{project.source}</p> : null}
          </div>
        ) : null}

        <div className="shell py-16 lg:py-24">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <div>
                <p className="eyebrow">{isModel ? "Étude de cas — Nabi Event Session" : "Situation initiale"}</p>
                {isModel ? (
                  <p className="mt-4 font-display text-[clamp(1.3rem,2.4vw,1.8rem)] font-semibold leading-[1.15] tracking-[-0.03em]">
                    L’événement mérite de continuer à vivre après sa clôture.
                  </p>
                ) : null}
                <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-mute">{project.context}</p>
              </div>

              <div className="mt-10">
                <p className="eyebrow">Objectif</p>
                <p className="mt-4 text-[0.95rem] leading-relaxed text-ink-mute">{project.objective}</p>
              </div>

              <div className="mt-10">
                <p className="eyebrow">Travail créatif & stratégique</p>
                <div className="mt-4 space-y-4">
                  {project.creative.map((item, i) => (
                    <div key={item.title} className="rounded-xl border border-ink/10 bg-paper-soft p-5">
                      <p className="flex items-baseline gap-3 font-display text-[1rem] font-semibold tracking-[-0.02em]">
                        <span className="text-[0.62rem] font-semibold tracking-[0.12em] text-violet">0{i + 1}</span>
                        {item.title}
                      </p>
                      <p className="mt-2 text-[0.85rem] leading-relaxed text-ink-mute">{item.text}</p>
                    </div>
                  ))}
                </div>
              </div>

              {project.insight ? (
                <div className="mt-10 rounded-2xl bg-ink p-6 text-paper">
                  <Quote className="size-5 text-lilac" strokeWidth={1.5} aria-hidden="true" />
                  <p className="mt-3 font-display text-[1.05rem] font-semibold leading-snug tracking-[-0.015em]">{project.insight}</p>
                  <p className="mt-3 text-[0.68rem] uppercase tracking-[0.14em] text-paper/50">Lecture du reporting</p>
                </div>
              ) : null}
            </div>

            <aside className="lg:col-span-5">
              <div className="rounded-2xl border border-ink/12 bg-paper-soft p-6">
                <p className="eyebrow">Prestations NABI</p>
                <ul className="mt-4 space-y-3">
                  {project.services.map((item) => (
                    <li key={item} className="flex gap-3 text-[0.85rem] leading-relaxed text-ink-mute">
                      <span className="mt-[0.4rem] size-1 shrink-0 rounded-full bg-violet/70" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              {project.deliverables && project.deliverables.length > 0 ? (
                <div className="mt-4 rounded-2xl border border-ink/12 p-6">
                  <p className="eyebrow">Livrables</p>
                  <ul className="mt-4 space-y-3">
                    {project.deliverables.map((item) => (
                      <li key={item} className="flex gap-3 text-[0.85rem] leading-relaxed text-ink-mute">
                        <span className="mt-[0.4rem] size-1 shrink-0 rounded-full bg-violet/70" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {project.assets ? (
                <div className="mt-4 rounded-2xl border border-ink/12 p-6">
                  <p className="eyebrow">Éléments du client</p>
                  <ul className="mt-4 space-y-3">
                    {project.assets.map((item) => (
                      <li key={item} className="flex gap-3 text-[0.85rem] leading-relaxed text-ink-mute">
                        <span className="mt-[0.4rem] size-1 shrink-0 rounded-full bg-violet/70" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}

              {offer ? (
                <div className="mt-4 rounded-2xl bg-ink p-6 text-paper">
                  <p className="eyebrow text-paper/55">Offre associée</p>
                  <p className="mt-2 font-display text-[1.2rem] font-semibold">{offer.name}</p>
                  <p className="mt-1 text-[0.78rem] text-paper/50">{offer.priceLabel}</p>
                  <Button href={`/services/${offer.slug}`} variant="outlineLight" size="sm" className="mt-4 w-full justify-center">
                    Découvrir l’offre
                  </Button>
                </div>
              ) : null}
            </aside>
          </div>
        </div>

        <div className="shell border-t border-ink/12 py-10">
          <div className="flex flex-wrap items-center justify-between gap-6">
            <Link href="/realisations" className="group inline-flex items-center gap-2 text-[0.8rem] font-medium text-ink-mute hover:text-ink">
              <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-0.5" />
              Toutes les réalisations
            </Link>
            <Link href={`/realisations/${next.slug}`} className="group text-right">
              <span className="block text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-muted">Étude suivante</span>
              <span className="mt-1 flex items-center justify-end gap-2 font-display text-[1.05rem] font-semibold group-hover:text-violet">
                {next.client}
                <ArrowUpRight className="size-4" />
              </span>
            </Link>
          </div>
        </div>
      </article>

      <ContactCTA />
    </>
  );
}