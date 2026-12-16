import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, Eye, Gauge, Quote, ShieldCheck } from "lucide-react";
import { CLIENT_LOGOS, PUBLISHED_TESTIMONIALS, getClientLogo, type Testimonial } from "@/content/testimonials";
import { PROJECTS } from "@/content/projects";

const COMMITMENTS = [
  {
    icon: Eye,
    title: "Transparence",
    text: "Des tarifs affichés, un périmètre explicite et des délais annoncés. Vous savez ce que vous achetez et ce que vous recevez.",
  },
  {
    icon: ShieldCheck,
    title: "Cohérence",
    text: "Une direction créative unique, déclinée de vos réseaux sociaux à vos supports imprimés, sans rupture d’image.",
  },
  {
    icon: Gauge,
    title: "Mesure",
    text: "Nous suivons les indicateurs disponibles et ajustons les actions à partir de ce qui fonctionne réellement.",
  },
  {
    icon: BadgeCheck,
    title: "Honnêteté",
    text: "Pas de promesse de clients garantis, pas de chiffres inventés. Les résultats communiqués sont ceux que nous pouvons vérifier.",
  },
];

function initials(name: string) {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

function TestimonialMark({ item }: { item: Testimonial }) {
  const logo = getClientLogo(item.company);

  return (
    <figure className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-paper/12 bg-paper/[0.04] p-6 transition-colors duration-500 hover:border-lilac/40 hover:bg-paper/[0.06]">
      <div>
        <div className="flex items-center justify-between gap-4">
          <Quote className="size-5 text-lilac" strokeWidth={1.4} aria-hidden="true" />
          {logo ? (
            <span className="flex h-12 w-24 items-center justify-center rounded-lg bg-white px-2">
              <Image
                src={logo.src}
                alt={`Logo ${logo.name}`}
                width={logo.width}
                height={logo.height}
                className="h-7 w-auto max-w-full object-contain"
              />
            </span>
          ) : null}
        </div>
        <blockquote className="mt-5">
          <p className="font-display text-[1.12rem] leading-[1.45] tracking-[-0.015em] text-paper">
            {item.proofread ? item.quote : `“${item.quote}”`}
          </p>
        </blockquote>
      </div>
      <figcaption className="mt-6 border-t border-paper/10 pt-4">
        <span className="text-[0.62rem] uppercase tracking-[0.14em] text-paper/45">{item.service}</span>
        <div className="mt-3 flex items-center gap-3">
          {item.photo ? (
            <Image
              src={item.photo}
              alt={`Portrait de ${item.name}`}
              width={40}
              height={40}
              className="size-10 shrink-0 rounded-full object-cover"
            />
          ) : (
            <span
              aria-hidden="true"
              className="grid size-10 shrink-0 place-items-center rounded-full border border-lilac/35 bg-lilac/10 font-display text-[0.8rem] font-semibold text-lilac"
            >
              {initials(item.name)}
            </span>
          )}
          <div className="min-w-0">
            <p className="text-[0.8rem] font-semibold text-paper">{item.name}</p>
            <p className="text-[0.72rem] text-paper/55">{[item.role, item.company].filter(Boolean).join(" · ")}</p>
          </div>
        </div>
      </figcaption>
    </figure>
  );
}

export function Trust() {
  const published = PROJECTS.filter((project) => project.status === "publie");
  const testimonials = PUBLISHED_TESTIMONIALS;
  const hasTestimonials = testimonials.length > 0;

  return (
    <section id="references" className="relative overflow-hidden bg-ink py-20 text-paper lg:py-28">
      <div className="absolute inset-0 dark-grid opacity-30" aria-hidden="true" />
      <div className="absolute -left-40 bottom-0 size-[30rem] rounded-full bg-violet/20 blur-[130px]" aria-hidden="true" />

      <div className="shell relative">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow eyebrow-dot text-paper/60">10 — Confiance & témoignages</p>
            <h2 className="mt-5 text-display font-semibold text-paper">
              Des marques réelles.
              <span className="block text-paper/55">Pas des références empruntées.</span>
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[0.92rem] leading-relaxed text-paper/60">
              Chaque logo ci-dessous correspond à un client pour lequel nous avons réellement travaillé, et chaque étude de cas est adossée à un reporting remis à ce client.
            </p>
          </div>
        </div>

        <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {CLIENT_LOGOS.map((logo, index) => (
            <li
              key={logo.name}
              data-reveal
              style={{ "--reveal-delay": `${index * 60}ms` } as React.CSSProperties}
              className="group flex h-[7rem] items-center justify-center rounded-xl border border-paper/20 bg-white px-4 transition-colors duration-500 hover:border-lilac/50"
            >
              <Image
                src={logo.src}
                alt={`Logo ${logo.name}`}
                width={logo.width}
                height={logo.height}
                className="h-12 w-auto max-w-full object-contain opacity-80 transition-opacity duration-500 group-hover:opacity-100"
              />
            </li>
          ))}
        </ul>

        <div className="mt-16 grid gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-paper/55">Témoignages clients</p>
              {hasTestimonials ? (
                <p className="text-[0.68rem] text-paper/45">
                  {testimonials.length} avis publiés · texte validé par chaque client
                </p>
              ) : null}
            </div>

            {hasTestimonials ? (
              <div className="mt-5 grid gap-3 sm:grid-cols-2">
                {testimonials.map((item, index) => (
                  <div
                    key={item.id}
                    data-reveal
                    style={{ "--reveal-delay": `${index * 70}ms` } as React.CSSProperties}
                    className={index === 0 && testimonials.length % 2 === 1 ? "sm:col-span-2" : undefined}
                  >
                    <TestimonialMark item={item} />
                  </div>
                ))}
              </div>
            ) : (
              <div className="mt-5 rounded-2xl border border-paper/12 bg-paper/[0.04] p-6 lg:p-7">
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-full border border-lilac/35 text-lilac">
                    <Quote className="size-4" strokeWidth={1.5} aria-hidden="true" />
                  </span>
                  <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-paper/55">En cours de validation</p>
                </div>
                <p className="mt-5 max-w-md font-display text-[1.4rem] font-semibold leading-snug tracking-[-0.02em] text-paper">
                  Des retours réels, jamais inventés.
                </p>
                <p className="mt-2 max-w-md text-[0.84rem] leading-relaxed text-paper/55">
                  Nous ne publions une recommandation que si son auteur a validé le texte exact affiché. Les formulaires de validation sont partis chez nos clients : leurs mots apparaîtront ici, tels qu’ils les ont écrits — jamais reformulés sans leur accord.
                </p>
              </div>
            )}

            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[0.7rem] text-paper/55">
              <span>{published.length} études de cas documentées</span>
              <span>0 témoignage inventé</span>
              <span>{CLIENT_LOGOS.length} marques accompagnées</span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-paper/55">Nos engagements</p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {COMMITMENTS.map((item, index) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    data-reveal
                    style={{ "--reveal-delay": `${index * 70}ms` } as React.CSSProperties}
                    className="group rounded-2xl border border-paper/12 bg-paper/[0.04] p-5 transition-colors duration-500 hover:border-lilac/40"
                  >
                    <span className="grid size-9 place-items-center rounded-full border border-paper/15 text-paper/75 transition-colors duration-500 group-hover:border-lilac/40 group-hover:text-lilac">
                      <Icon className="size-3.5" strokeWidth={1.6} aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-[1rem] font-semibold tracking-[-0.015em] text-paper">{item.title}</h3>
                    <p className="mt-1.5 text-[0.78rem] leading-relaxed text-paper/55">{item.text}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}