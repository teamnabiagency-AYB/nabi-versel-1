import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check, CircleAlert, Clock3, Sparkles } from "lucide-react";
import { Accordion } from "@/components/ui/accordion";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { ContactCTA } from "@/components/layout/contact-cta";
import { OfferCard } from "@/components/offers/offer-card";
import { ServiceMedia } from "@/components/services/service-media";
import { OFFERS, getOffer } from "@/content/offers";
import { SITE } from "@/content/site";
import { buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";

export function generateStaticParams() {
  return OFFERS.map((offer) => ({ slug: offer.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const offer = getOffer(slug);
  if (!offer) return { title: "Offre introuvable" };
  return buildMetadata({
    title: offer.name,
    description: `${offer.promise} ${offer.priceLabel}. ${offer.delay ?? ""}`.trim(),
    path: `/services/${offer.slug}`,
  });
}

function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={cn("text-[0.62rem] font-semibold uppercase tracking-[0.18em]", light ? "text-paper/60" : "text-muted")}>
      {children}
    </p>
  );
}

function CheckItem({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <li className="flex gap-3 text-[0.86rem] leading-relaxed">
      <Check
        aria-hidden="true"
        className={cn("mt-0.5 size-3.5 shrink-0", light ? "text-lilac" : "text-violet")}
        strokeWidth={2.2}
      />
      <span className={light ? "text-paper/70" : "text-ink-mute"}>{children}</span>
    </li>
  );
}

export default async function OfferPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const offer = getOffer(slug);
  if (!offer) notFound();

  const others = OFFERS.filter((item) => item.slug !== offer.slug).slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: offer.name,
    serviceType: offer.familyName,
    description: offer.summary,
    provider: { "@type": "Organization", name: "NABI AGENCY", url: SITE.url },
    areaServed: { "@type": "Country", name: "Maroc" },
    offers: {
      "@type": "Offer",
      priceCurrency: "MAD",
      description: offer.priceLabel,
    },
  };

  return (
    <>
      <article>
        <section className="relative overflow-hidden pb-16 pt-32 lg:pb-24 lg:pt-40">
          <div className="pointer-events-none absolute -right-48 -top-40 size-[42rem] rounded-full bg-lilac/20 blur-[130px]" aria-hidden="true" />
          <div className="shell relative">
            <Breadcrumb
              items={[
                { label: "Accueil", href: "/" },
                { label: "Services", href: "/services" },
                { label: offer.shortName },
              ]}
            />

            <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-8">
              <div className="lg:col-span-7">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="rounded-full border border-ink/12 px-3 py-1.5 text-[0.6rem] font-semibold uppercase tracking-[0.16em] text-ink-mute">
                    {offer.familyName}
                  </span>
                  <span className="font-display text-[0.75rem] font-semibold tracking-[0.1em] text-muted">
                    / {offer.number}
                  </span>
                </div>

                <h1 className="mt-7 text-display font-semibold">{offer.name}</h1>
                <p className="mt-6 max-w-xl font-display text-[1.35rem] leading-snug tracking-[-0.02em] text-ink-mute">
                  {offer.promise}
                </p>
                {offer.secondPromise ? (
                  <p className="mt-2 max-w-xl font-display text-[1.35rem] leading-snug tracking-[-0.02em] text-ink-mute">
                    {offer.secondPromise}
                  </p>
                ) : null}
                <p className="mt-6 max-w-xl text-[0.92rem] leading-relaxed text-ink-mute">{offer.summary}</p>

                <div className="mt-8 flex flex-wrap gap-2">
                  {offer.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-ink/12 bg-paper-soft px-3 py-1.5 text-[0.68rem] font-medium text-ink-mute">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <Button href={`/contact?offre=${offer.slug}#formulaire`} size="lg">{offer.cta.label}</Button>
                  <Button href="#tarifs" variant="outline" size="lg" icon={false}>
                    <span className="flex items-center gap-2">Voir les tarifs <ArrowUpRight className="size-4" strokeWidth={1.6} /></span>
                  </Button>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative overflow-hidden rounded-[1.5rem] bg-ink p-7 text-paper lg:p-8">
                  <div className="grain absolute inset-0" aria-hidden="true" />
                  <div className="absolute -right-16 -top-16 size-48 rounded-full bg-violet/40 blur-3xl" aria-hidden="true" />
                  <div className="relative">
                    <Eyebrow light>Tarif de référence</Eyebrow>
                    <p className="mt-4 font-display text-[2.1rem] font-semibold leading-none tracking-[-0.04em]">
                      {offer.priceLabel}
                    </p>
                    {offer.priceNote ? (
                      <p className="mt-3 text-[0.78rem] leading-relaxed text-paper/55">{offer.priceNote}</p>
                    ) : null}
                    <div className="mt-6 space-y-3 border-t border-paper/12 pt-5 text-[0.8rem] text-paper/70">
                      {offer.delay ? (
                        <p className="flex items-start gap-3"><Clock3 className="mt-0.5 size-4 shrink-0 text-lilac" strokeWidth={1.6} />{offer.delay}</p>
                      ) : null}
                      <p className="flex items-start gap-3"><Sparkles className="mt-0.5 size-4 shrink-0 text-lilac" strokeWidth={1.6} />{offer.cta.hint}</p>
                    </div>
                    <Button href={`/contact?offre=${offer.slug}#formulaire`} variant="light" size="md" className="mt-7 w-full justify-center">
                      Demander cette offre
                    </Button>
                    <p className="mt-3 text-center text-[0.66rem] text-paper/55">Sans engagement — réponse personnalisée</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <ServiceMedia slug={offer.slug} />

        <section className="shell pb-20 lg:pb-24">
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-[1.5rem] border border-ink/12 bg-paper-soft p-7 lg:p-9">
              <Eyebrow>{offer.headline ? offer.headline : "Le constat"}</Eyebrow>
              <h2 className="mt-4 font-display text-[1.55rem] font-semibold leading-tight tracking-[-0.025em]">
                {offer.problem.title}
              </h2>
              <p className="mt-4 text-[0.9rem] leading-relaxed text-ink-mute">{offer.problem.text}</p>
              <ul className="mt-6 space-y-3 border-t border-ink/10 pt-5">
                {offer.problem.points.map((point) => (
                  <li key={point} className="flex gap-3 text-[0.85rem] leading-relaxed text-ink-mute">
                    <CircleAlert aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-ink/30" strokeWidth={1.8} />
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative overflow-hidden rounded-[1.5rem] bg-ink p-7 text-paper lg:p-9">
              <div className="grain pointer-events-none absolute inset-0" aria-hidden="true" />
              <div className="absolute -left-10 bottom-0 size-40 rounded-full bg-violet/30 blur-3xl" aria-hidden="true" />
              <div className="relative">
                <Eyebrow light>La réponse Nabi</Eyebrow>
                <h2 className="mt-4 font-display text-[1.55rem] font-semibold leading-tight tracking-[-0.025em]">
                  {offer.solution.title}
                </h2>
                <p className="mt-4 text-[0.9rem] leading-relaxed text-paper/65">{offer.solution.text}</p>
                <ul className="mt-6 space-y-3 border-t border-paper/12 pt-5">
                  {offer.solution.points.map((point) => (
                    <CheckItem key={point} light>{point}</CheckItem>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-ink/10 bg-paper-soft py-20 lg:py-24">
          <div className="shell">
            <div className="grid gap-8 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <Eyebrow>Ce que comprend l’offre</Eyebrow>
                <h2 className="mt-4 text-title font-semibold">Un périmètre clair, dès le départ.</h2>
                <p className="mt-4 max-w-sm text-[0.88rem] leading-relaxed text-ink-mute">
                  Chaque mission est cadrée. Voici précisément ce qui est inclus — et ce sur quoi nous nous engageons.
                </p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
                {offer.includes.map((group, index) => (
                  <div key={group.title} data-reveal className="rounded-2xl border border-ink/12 bg-paper p-6">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-[1.05rem] font-semibold tracking-[-0.015em]">{group.title}</h3>
                      <span className="font-sans text-[0.6rem] font-semibold tracking-[0.14em] text-ink/25">0{index + 1}</span>
                    </div>
                    <ul className="mt-4 space-y-2.5">
                      {group.items.map((item) => (
                        <li key={item} className="flex gap-2.5 text-[0.8rem] leading-relaxed text-ink-mute">
                          <span className="mt-[0.42rem] size-1 shrink-0 rounded-full bg-violet/70" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {offer.packs && offer.packs.length > 0 ? (
          <section id="tarifs" className="shell scroll-mt-28 py-20 lg:py-24">
            <div className="max-w-2xl">
              <Eyebrow>Tarifs</Eyebrow>
              <h2 className="mt-4 text-title font-semibold">
                {offer.packs.length} formules.
                <span className="text-ink-mute"> Un seul niveau d’exigence.</span>
              </h2>
              {offer.pricingNote ? (
                <p className="mt-4 text-[0.88rem] leading-relaxed text-ink-mute">{offer.pricingNote}</p>
              ) : null}
            </div>

            <div className={cn("mt-10 grid gap-4", offer.packs.length >= 3 ? "lg:grid-cols-3" : "md:grid-cols-2")}>
              {offer.packs.map((pack) => (
                <div
                  key={pack.name}
                  data-reveal
                  className={cn(
                    "relative flex flex-col overflow-hidden rounded-[1.4rem] border p-7",
                    pack.featured ? "border-transparent bg-ink text-paper" : "border-ink/12 bg-paper-soft",
                  )}
                >
                  {pack.featured ? (
                    <div className="grain pointer-events-none absolute inset-0" aria-hidden="true" />
                  ) : null}
                  <div className="relative flex items-center justify-between gap-3">
                    <span className={cn("text-[0.62rem] font-semibold uppercase tracking-[0.16em]", pack.featured ? "text-paper/60" : "text-muted")}>
                      {pack.name}
                    </span>
                    {pack.featured ? (
                      <span className="rounded-full bg-lilac px-2.5 py-1 text-[0.55rem] font-bold uppercase tracking-[0.12em] text-ink">Recommandé</span>
                    ) : null}
                  </div>
                  <div className="relative mt-5">
                    <p className="font-display text-[2rem] font-semibold leading-none tracking-[-0.04em]">
                      {pack.price}
                    </p>
                    {pack.unit ? (
                      <p className={cn("mt-1 text-[0.7rem]", pack.featured ? "text-paper/60" : "text-muted")}>{pack.unit}</p>
                    ) : null}
                    {pack.tagline ? (
                      <p className={cn("mt-4 text-[0.8rem] leading-relaxed", pack.featured ? "text-paper/60" : "text-ink-mute")}>{pack.tagline}</p>
                    ) : null}
                  </div>
                  <ul className={cn("relative mt-5 flex-1 space-y-2.5 border-t pt-5", pack.featured ? "border-paper/12" : "border-ink/10")}>
                    {pack.features.map((feature) => (
                      <CheckItem key={feature} light={pack.featured}>{feature}</CheckItem>
                    ))}
                  </ul>
                  {pack.note ? (
                    <p className={cn("relative mt-4 text-[0.66rem] leading-snug", pack.featured ? "text-paper/55" : "text-muted")}>{pack.note}</p>
                  ) : null}
                  <div className="relative mt-6">
                    <Button
                      href={`/contact?offre=${offer.slug}&pack=${encodeURIComponent(pack.name)}#formulaire`}
                      variant={pack.featured ? "light" : "outline"}
                      size="sm"
                      className="w-full justify-center"
                    >
                      Choisir cette formule
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ) : null}

        {offer.designPrices || offer.printPrices ? (
          <section id="tarifs" className="shell scroll-mt-28 py-20 lg:py-24">
            <div className="max-w-2xl">
              <Eyebrow>Tarifs</Eyebrow>
              <h2 className="mt-4 text-title font-semibold">Des prix lisibles, sans surprise.</h2>
              {offer.pricingNote ? (
                <p className="mt-4 text-[0.88rem] leading-relaxed text-ink-mute">{offer.pricingNote}</p>
              ) : null}
            </div>

            <div className="mt-10 grid gap-6 lg:grid-cols-2">
              {offer.designPrices ? (
                <div className="overflow-hidden rounded-2xl border border-ink/12 bg-paper-soft">
                  <div className="border-b border-ink/10 p-6">
                    <h3 className="font-display text-[1.2rem] font-semibold tracking-[-0.02em]">Conception graphique</h3>
                    <p className="mt-1 text-[0.72rem] text-muted">Création des supports, hors impression.</p>
                  </div>
                  <dl className="divide-y divide-ink/10">
                    {offer.designPrices.map((row) => (
                      <div key={row.label} className="flex items-baseline justify-between gap-6 px-6 py-4">
                        <dt>
                          <span className="block text-[0.84rem] font-medium">{row.label}</span>
                          {row.note ? (
                            <span className="mt-0.5 block text-[0.68rem] text-muted">{row.note}</span>
                          ) : null}
                        </dt>
                        <dd className="shrink-0 font-display text-[0.95rem] font-semibold">{row.price}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ) : null}

              {offer.printPrices ? (
                <div className="overflow-hidden rounded-2xl border border-ink/12 bg-paper-soft">
                  <div className="border-b border-ink/10 p-6">
                    <h3 className="font-display text-[1.2rem] font-semibold tracking-[-0.02em]">Impression</h3>
                    <p className="mt-1 text-[0.72rem] text-muted">Tarifs indicatifs, confirmés au devis selon les quantités.</p>
                  </div>
                  <dl className="divide-y divide-ink/10">
                    {offer.printPrices.map((row) => (
                      <div key={row.label} className="flex items-baseline justify-between gap-6 px-6 py-4">
                        <dt>
                          <span className="block text-[0.84rem] font-medium">{row.label}</span>
                          {row.note ? (
                            <span className="mt-0.5 block text-[0.68rem] text-muted">{row.note}</span>
                          ) : null}
                        </dt>
                        <dd className="shrink-0 font-display text-[0.95rem] font-semibold">{row.price}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              ) : null}
            </div>

            {offer.printPacks ? (
              <div className="mt-6 overflow-hidden rounded-2xl border border-ink/12">
                <div className="hidden grid-cols-12 gap-4 border-b border-ink/10 bg-paper-soft px-6 py-3 text-[0.6rem] font-semibold uppercase tracking-[0.14em] text-muted sm:grid">
                  <span className="col-span-3">Pack</span>
                  <span className="col-span-3">Composition</span>
                  <span className="col-span-2">Conception</span>
                  <span className="col-span-2">Prêt à imprimer</span>
                  <span className="col-span-2 text-right">Condition</span>
                </div>
                {offer.printPacks.map((pack) => (
                  <div
                    key={pack.name}
                    className="grid gap-2 border-b border-ink/10 px-6 py-5 last:border-0 sm:grid-cols-12 sm:items-center sm:gap-4"
                  >
                    <p className="font-display text-[0.95rem] font-semibold sm:col-span-3">{pack.name}</p>
                    <p className="text-[0.78rem] text-ink-mute sm:col-span-3">{pack.composition}</p>
                    <p className="text-[0.78rem] font-medium sm:col-span-2">{pack.design}</p>
                    <p className="text-[0.78rem] font-medium sm:col-span-2">{pack.ready}</p>
                    <p className="text-[0.68rem] text-muted sm:col-span-2 sm:text-right">{pack.note ?? "—"}</p>
                  </div>
                ))}
              </div>
            ) : null}
          </section>
        ) : null}

        <section className="shell pb-20 lg:pb-24">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Eyebrow>Livrables</Eyebrow>
              <h2 className="mt-4 text-title font-semibold">Ce que vous recevez.</h2>
              <p className="mt-4 max-w-sm text-[0.88rem] leading-relaxed text-ink-mute">
                Des livrables concrets, utilisables immédiatement, qui restent votre propriété.
              </p>
            </div>
            <div className="lg:col-span-8">
              <ul className="grid gap-3 sm:grid-cols-2">
                {offer.deliverables.map((item, index) => (
                  <li key={item} className="flex gap-4 rounded-xl border border-ink/10 bg-paper-soft p-4">
                    <span className="font-sans text-[0.6rem] font-semibold tracking-[0.12em] text-violet">0{index + 1}</span>
                    <span className="text-[0.83rem] leading-relaxed text-ink-mute">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="border-y border-ink/10 bg-ink py-20 text-paper lg:py-24">
          <div className="shell">
            <div className="grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-4">
                <Eyebrow light>Le déroulé</Eyebrow>
                <h2 className="mt-4 text-title font-semibold text-paper">Comment nous travaillons ensemble.</h2>
              </div>
              <div className="lg:col-span-8">
                <ol className="divide-y divide-paper/12 border-y border-paper/12">
                  {offer.process.map((step) => (
                    <li key={step.step} className="group grid gap-4 py-6 sm:grid-cols-12">
                      <span className="font-display text-[1.5rem] font-semibold leading-none text-paper/45 transition-colors group-hover:text-lilac sm:col-span-2">
                        {step.step}
                      </span>
                      <div className="sm:col-span-10">
                        <h3 className="font-display text-[1.15rem] font-semibold text-paper">{step.title}</h3>
                        <p className="mt-2 max-w-xl text-[0.85rem] leading-relaxed text-paper/55">{step.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        <section className="shell py-20 lg:py-24">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <Eyebrow>Questions fréquentes</Eyebrow>
              <h2 className="mt-4 text-title font-semibold">Tout ce qu’il faut savoir avant de démarrer.</h2>
              <p className="mt-5 max-w-sm text-[0.88rem] leading-relaxed text-ink-mute">
                Une question qui n’apparaît pas ici ? Écrivez-nous, nous répondons directement.
              </p>
              <div className="mt-6">
                <Button href={`/contact?offre=${offer.slug}#formulaire`} variant="outline" size="sm">Poser ma question</Button>
              </div>
            </div>
            <div className="lg:col-span-8">
              <Accordion items={offer.faq} />
            </div>
          </div>
        </section>

        <section className="shell pb-20 lg:pb-24">
          <div className="border-t border-ink/12 pt-10">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <Eyebrow>À découvrir aussi</Eyebrow>
                <h2 className="mt-3 text-title font-semibold">Nos autres offres.</h2>
              </div>
              <Button href="/services" variant="outline" size="sm">Toutes les offres</Button>
            </div>
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {others.map((item, index) => (
                <OfferCard key={item.slug} offer={item} tone={index === 0 ? "dark" : "light"} delay={index * 80} />
              ))}
            </div>
          </div>
        </section>
      </article>

      <ContactCTA
        title={offer.cta.label + " ?"}
        text={offer.cta.hint + " Nous vous répondons avec une proposition claire, sans engagement."}
      />

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </>
  );
}
