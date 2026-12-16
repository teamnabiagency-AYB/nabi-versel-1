"use client";

import { ArrowUpRight, Check } from "lucide-react";
import { useState } from "react";
import { SectionHeading } from "@/components/ui/section-heading";
import { METHOD } from "@/content/method";
import { cn } from "@/lib/utils";

export function MethodSection() {
  const [active, setActive] = useState(0);
  const step = METHOD[active];

  const onKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let next: number | null = null;
    if (event.key === "ArrowDown") next = (index + 1) % METHOD.length;
    else if (event.key === "ArrowUp") next = (index - 1 + METHOD.length) % METHOD.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = METHOD.length - 1;
    if (next === null) return;
    event.preventDefault();
    setActive(next);
    document.getElementById(`method-tab-${next}`)?.focus();
  };

  return (
    <section id="methode" className="relative overflow-hidden bg-ink py-20 text-paper lg:py-28">
      <div className="absolute inset-0 dark-grid opacity-35" aria-hidden="true" />
      <div className="pointer-events-none absolute -left-40 bottom-0 size-[30rem] rounded-full bg-violet/20 blur-[130px]" aria-hidden="true" />
      <div className="shell relative">
        <SectionHeading
          index="08"
          eyebrow="Notre méthode"
          tone="paper"
          title={
            <>
              Quatre temps.
              <span className="block text-paper/55">Un cap tenu.</span>
            </>
          }
          intro="Une méthode simple, partagée dès le premier échange : comprendre, décider, produire, mesurer. Vous savez toujours où nous en sommes."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div data-reveal className="lg:col-span-5">
            <div role="tablist" aria-orientation="vertical" aria-label="Étapes de la méthode" className="border-t border-paper/15">
              {METHOD.map((item, index) => (
                <button
                  key={item.step}
                  type="button"
                  role="tab"
                  id={`method-tab-${index}`}
                  aria-selected={active === index}
                  aria-controls="method-panel"
                  onClick={() => setActive(index)}
                  onKeyDown={(event) => onKeyDown(event, index)}
                  className={cn(
                    "group flex w-full items-center gap-5 border-b border-paper/15 py-5 text-left transition-colors duration-300",
                    active === index ? "text-paper" : "text-paper/55 hover:text-paper/80",
                  )}
                >
                  <span className={cn("font-display text-[0.7rem] font-semibold tracking-[0.12em] transition-colors", active === index ? "text-lilac" : "text-paper/45")}>
                    {item.step}
                  </span>
                  <span className="font-display text-[1.35rem] font-semibold tracking-[-0.025em] sm:text-[1.5rem]">
                    {item.title}
                  </span>
                  <span
                    className={cn(
                      "ml-auto grid size-8 shrink-0 place-items-center rounded-full border transition-all duration-300",
                      active === index ? "border-lilac bg-lilac text-ink" : "border-paper/15 text-paper/30 group-hover:border-paper/40",
                    )}
                    aria-hidden="true"
                  >
                    <ArrowUpRight className="size-3.5" />
                  </span>
                </button>
              ))}
            </div>
            <p className="mt-6 max-w-sm text-[0.8rem] leading-relaxed text-paper/60">
              La méthode s’adapte à votre étape : un lancement ne se pilote pas comme une activité déjà installée.
            </p>
          </div>

          <div data-reveal style={{ "--reveal-delay": "100ms" } as React.CSSProperties} className="lg:col-span-7">
            <div
              id="method-panel"
              role="tabpanel"
              aria-labelledby={`method-tab-${active}`}
              className="relative overflow-hidden rounded-[1.6rem] border border-paper/15 bg-paper/[0.04] p-6 backdrop-blur-sm sm:p-9 lg:min-h-[27rem]"
            >
              <div className="pointer-events-none absolute -right-6 -top-8 font-display text-[8rem] font-semibold leading-none tracking-[-0.06em] text-paper/[0.05] sm:text-[11rem]" aria-hidden="true">
                {step.step}
              </div>
              <div key={step.step} className="panel-swap relative">
                <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-lilac">Étape {step.step} / 04</p>
                <h3 className="mt-4 font-display text-[clamp(1.7rem,3.4vw,2.6rem)] font-semibold leading-[1.02] tracking-[-0.035em] text-paper">
                  {step.title}
                </h3>
                <p className="mt-2 text-[0.95rem] font-medium text-paper/70">{step.lead}</p>
                <p className="mt-5 max-w-xl text-[0.86rem] leading-relaxed text-paper/55">{step.text}</p>

                <ul className="mt-7 grid gap-3 border-t border-paper/12 pt-6 sm:grid-cols-3">
                  {step.points.map((point) => (
                    <li key={point} className="flex gap-2.5 text-[0.78rem] leading-relaxed text-paper/65">
                      <Check className="mt-0.5 size-3.5 shrink-0 text-lilac" strokeWidth={2.2} aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-paper/12 pt-5">
                  <div className="flex gap-1.5" aria-hidden="true">
                    {METHOD.map((item, index) => (
                      <span
                        key={item.step}
                        className={cn("h-0.5 w-8 rounded-full transition-colors duration-300", index <= active ? "bg-lilac" : "bg-paper/15")}
                      />
                    ))}
                  </div>
                  <a href="/contact?sujet=lancer#formulaire" className="group inline-flex items-center gap-2 text-[0.78rem] font-semibold text-paper/80 transition-colors hover:text-paper">
                    Démarrer par un diagnostic
                    <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
