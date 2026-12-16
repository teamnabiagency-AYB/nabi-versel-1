"use client";

import Link from "next/link";
import { ArrowUpRight, Check, Sparkles } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { getOffer } from "@/content/offers";
import { cn } from "@/lib/utils";

type Tab = "social" | "content" | "other";

const TABS: { id: Tab; label: string }[] = [
  { id: "social", label: "Social media" },
  { id: "content", label: "Content Session" },
  { id: "other", label: "Autres offres" },
];

const social = getOffer("social-media-management")!;
const content = getOffer("nabi-content-session")!;
const diagnostic = getOffer("nabi-diagnostic-strategy")!;
const event = getOffer("nabi-event-session")!;
const print = getOffer("nabi-print-visuals")!;

export function Pricing() {
  const [tab, setTab] = useState<Tab>("social");
  const offer = tab === "social" ? social : tab === "content" ? content : null;
  const packs = offer?.packs ?? [];

  const onTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next: number | null = null;
    if (event.key === "ArrowRight") next = (index + 1) % TABS.length;
    else if (event.key === "ArrowLeft") next = (index - 1 + TABS.length) % TABS.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = TABS.length - 1;
    if (next === null) return;
    event.preventDefault();
    setTab(TABS[next].id);
    document.getElementById(`tab-${TABS[next].id}`)?.focus();
  };

  return (
    <section id="tarifs" className="relative border-t border-ink/10 bg-paper-soft py-20 lg:py-28">
      <div className="shell">
        <SectionHeading
          index="07"
          eyebrow="Tarifs"
          title={
            <>
              Des offres claires.
              <span className="block text-ink/55">Des prix affichés.</span>
            </>
          }
          intro="Pas de devis surprise pour commencer. Choisissez le rythme qui correspond à votre étape, puis affinons ensemble le périmètre exact."
        />

        <div className="mt-10 flex flex-col gap-5 border-b border-ink/10 pb-5 lg:flex-row lg:items-center lg:justify-between">
          <div role="tablist" aria-label="Catégories de tarifs" className="flex flex-wrap gap-1.5 sm:gap-2">
            {TABS.map((item, index) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={tab === item.id}
                aria-controls={`panel-${item.id}`}
                id={`tab-${item.id}`}
                tabIndex={tab === item.id ? 0 : -1}
                onClick={() => setTab(item.id)}
                onKeyDown={(event) => onTabKeyDown(event, index)}
                className={cn(
                  "rounded-full border px-3 py-2 text-[0.7rem] font-semibold transition-colors sm:px-5 sm:py-2.5 sm:text-[0.78rem]",
                  tab === item.id
                    ? "border-ink bg-ink text-paper"
                    : "border-ink/15 text-ink-mute hover:border-ink/40 hover:text-ink",
                )}
              >
                {item.label}
              </button>
            ))}
          </div>
          <p className="text-[0.7rem] font-medium uppercase tracking-[0.12em] text-muted lg:text-right">
            Prix en MAD · devis confirmé avant démarrage
          </p>
        </div>

        {offer ? (
          <div
            key={tab}
            role="tabpanel"
            id={`panel-${tab}`}
            aria-labelledby={`tab-${tab}`}
            className="panel-swap mt-10"
          >
            <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-muted">
                  {offer.familyName} · {offer.number}
                </p>
                <h3 className="mt-2 font-display text-[1.5rem] font-semibold tracking-[-0.03em]">{offer.name}</h3>
                <p className="mt-1 max-w-xl text-[0.84rem] leading-relaxed text-ink-mute">{offer.promise}</p>
              </div>
              <Link
                href={`/services/${offer.slug}`}
                className="group inline-flex shrink-0 items-center gap-2 text-[0.75rem] font-semibold text-ink transition-colors hover:text-violet"
              >
                Détail de l’offre
                <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
            </div>

            <div className="grid gap-4 lg:grid-cols-3">
              {packs.map((pack) => (
                <article
                  key={pack.name}
                  className={cn(
                    "relative flex flex-col rounded-[1.4rem] border p-6 sm:p-7",
                    pack.featured
                      ? "border-ink bg-ink text-paper shadow-[0_30px_80px_-40px_rgba(22,22,22,0.55)]"
                      : "border-ink/12 bg-paper text-ink",
                  )}
                >
                  {pack.featured ? (
                    <span className="absolute -top-3 left-6 inline-flex items-center gap-1.5 rounded-full bg-lilac px-3 py-1 text-[0.58rem] font-bold uppercase tracking-[0.16em] text-ink">
                      <Sparkles className="size-3" aria-hidden="true" /> Recommandé
                    </span>
                  ) : null}
                  <div className="flex items-center justify-between gap-3">
                    <p className={cn("text-[0.66rem] font-semibold uppercase tracking-[0.18em]", pack.featured ? "text-paper/50" : "text-muted")}>
                      {offer.shortName}
                    </p>
                    {!pack.featured ? <span className="font-display text-[0.7rem] text-muted">0{packs.indexOf(pack) + 1}</span> : null}
                  </div>
                  <h4 className="mt-0.5 font-display text-[1.35rem] font-semibold tracking-[-0.02em]">{pack.name}</h4>
                  <p className="mt-5 font-display text-[2.15rem] font-semibold leading-none tracking-[-0.045em]">
                    {pack.price}
                    {pack.unit ? <span className={cn("ml-1 text-[0.8rem] font-medium tracking-normal", pack.featured ? "text-paper/50" : "text-muted")}>{pack.unit}</span> : null}
                  </p>
                  <p className={cn("mt-3 text-[0.82rem] leading-relaxed", pack.featured ? "text-paper/65" : "text-ink-mute")}>
                    {pack.tagline}
                  </p>

                  <p className={cn("mt-6 text-[0.58rem] font-semibold uppercase tracking-[0.16em]", pack.featured ? "text-paper/65" : "text-muted")}>
                    Inclus dans la formule
                  </p>
                  <ul className={cn("mt-3 space-y-2.5 border-t pt-5", pack.featured ? "border-paper/15" : "border-ink/10")}>
                    {pack.features.map((feature) => (
                      <li key={feature} className="flex gap-2.5 text-[0.8rem] leading-relaxed">
                        <Check
                          className={cn("mt-0.5 size-3.5 shrink-0", pack.featured ? "text-lilac" : "text-violet")}
                          strokeWidth={2.2}
                          aria-hidden="true"
                        />
                        <span className={pack.featured ? "text-paper/70" : "text-ink-mute"}>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {pack.note ? (
                    <p className={cn("mt-3 text-[0.68rem] leading-relaxed", pack.featured ? "text-paper/60" : "text-muted")}>{pack.note}</p>
                  ) : null}

                  <div className="mt-auto pt-7">
                    <Button
                      href={`/contact?offre=${offer.slug}&pack=${encodeURIComponent(pack.name)}#formulaire`}
                      variant={pack.featured ? "light" : "primary"}
                      size="md"
                      className="w-full"
                    >
                      Choisir {pack.name}
                    </Button>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-6 flex flex-col gap-3 rounded-xl border border-ink/10 bg-paper px-5 py-4 text-[0.72rem] leading-relaxed text-ink-mute sm:flex-row sm:items-center sm:justify-between">
              <p>{offer.pricingNote}</p>
              <Link href={`/services/${offer.slug}`} className="shrink-0 font-semibold text-ink underline decoration-ink/25 underline-offset-4 hover:decoration-ink">
                Voir le détail
              </Link>
            </div>
          </div>
        ) : (
          <div
            key={tab}
            role="tabpanel"
            id={`panel-${tab}`}
            aria-labelledby={`tab-${tab}`}
            className="panel-swap mt-10"
          >
            <div className="grid gap-4 lg:grid-cols-3">
              {[diagnostic, event, print].map((item) => (
                <article key={item.slug} className="flex flex-col rounded-[1.4rem] border border-ink/12 bg-paper p-6 sm:p-7">
                  <div className="flex items-center justify-between">
                    <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-muted">{item.familyName}</p>
                    <span className="font-display text-[0.7rem] text-ink/25">/{item.number}</span>
                  </div>
                  <h4 className="mt-2 font-display text-[1.3rem] font-semibold tracking-[-0.02em]">{item.name}</h4>
                  <p className="mt-4 font-display text-[1.6rem] font-semibold leading-none tracking-[-0.035em]">{item.priceLabel}</p>
                  <p className="mt-3 flex-1 text-[0.82rem] leading-relaxed text-ink-mute">{item.promise}</p>
                  <div className="mt-6">
                    <Button href={`/contact?offre=${item.slug}#formulaire`} variant="outline" size="md" className="w-full">
                      Demander un devis
                    </Button>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-6 grid gap-4 rounded-[1.4rem] border border-ink/12 bg-paper p-6 sm:grid-cols-2 sm:p-7">
              <div>
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-muted">Print & Visuals</p>
                <p className="mt-2 font-display text-[1.2rem] font-semibold tracking-[-0.02em]">Conception graphique · impression</p>
                <p className="mt-2 text-[0.8rem] leading-relaxed text-ink-mute">
                  Carte de visite, flyer, affiche, menu, packaging : le design démarre à 150 MAD. L’impression est chiffrée selon les quantités, matières et finitions.
                </p>
              </div>
              <ul className="flex flex-wrap content-start gap-2 sm:justify-end">
                {["Carte de visite", "Flyer", "Affiche", "Menu", "Packaging", "Roll-up"].map((label) => (
                  <li key={label} className="rounded-full border border-ink/12 px-3 py-1.5 text-[0.68rem] font-medium text-ink-mute">{label}</li>
                ))}
              </ul>
            </div>
          </div>
        )}

        <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-violet/20 bg-violet/[0.04] p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
          <div>
            <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-violet">Sur-mesure</p>
            <p className="mt-2 font-display text-[1.15rem] font-semibold tracking-[-0.02em]">Deux services combinés ? Le devis s’adapte.</p>
            <p className="mt-1 text-[0.78rem] leading-relaxed text-ink-mute">
              −10 % dès deux services combinés, −15 % à partir de trois. Le périmètre et les tarifs sont confirmés noir sur blanc avant le démarrage.
            </p>
          </div>
          <Button href="/contact?sujet=developper#formulaire" variant="primary" size="md" className="shrink-0">
            Construire mon devis
          </Button>
        </div>
      </div>
    </section>
  );
}
