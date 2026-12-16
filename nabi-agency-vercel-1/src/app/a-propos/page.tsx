import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Minus, Plus } from "lucide-react";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { Button } from "@/components/ui/button";
import { ContactCTA } from "@/components/layout/contact-cta";
import { PILLARS, METHOD } from "@/content/method";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "À propos — Une agence de développement marketing au Maroc",
  description: "Nabi Agency relie stratégie, contenu, social media, événementiel et print pour faire avancer les entreprises marocaines. Découvrez notre conviction, notre méthode et nos engagements.",
  path: "/a-propos",
});

const CONVICTIONS = [
  {
    title: "Comprendre avant de produire",
    text: "Nous prenons le temps de comprendre votre activité, vos clients et vos contraintes avant de proposer un contenu. Un bon visuel ne sauve pas un mauvais positionnement.",
  },
  {
    title: "La cohérence avant le volume",
    text: "Publier beaucoup ne sert à rien si chaque publication raconte une histoire différente. Nous construisons une ligne claire, reconnaissable, tenable dans le temps.",
  },
  {
    title: "La transparence comme standard",
    text: "Des prix affichés, un périmètre écrit, des délais annoncés. Vous devez pouvoir décider en connaissance de cause, sans mauvaise surprise.",
  },
  {
    title: "Le business comme boussole",
    text: "Une communication réussie doit servir un objectif : être trouvé, être choisi, être recommandé. Nous gardons cette finalité en tête à chaque étape.",
  },
];

const WHAT_WE_DO = [
  "Clarifier votre positionnement et vos messages",
  "Construire une présence sociale régulière et cohérente",
  "Produire des contenus photo et vidéo prêts à publier",
  "Couvrir vos événements et prolonger leur impact",
  "Concevoir vos supports print et votre identité visuelle",
];

const WHAT_WE_DONT = [
  "Promettre un nombre de clients ou un chiffre d’affaires garanti",
  "Publier de faux avis, de faux logos ou des résultats inventés",
  "Vendre une prestation que nous ne pouvons pas assurer",
  "Appliquer un modèle identique à toutes les entreprises",
  "Vous noyer sous des rapports sans décision concrète",
];

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden pb-16 pt-32 lg:pb-24 lg:pt-40">
        <div className="pointer-events-none absolute -right-40 -top-40 size-[40rem] rounded-full bg-lilac/20 blur-[140px]" aria-hidden="true" />
        <div className="shell relative">
          <Breadcrumb items={[{ label: "Accueil", href: "/" }, { label: "À propos" }]} />
          <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-8">
            <div className="lg:col-span-8">
              <p className="eyebrow eyebrow-dot">L’agence</p>
              <h1 className="mt-6 text-hero font-semibold">
                Une agence née d’une idée simple :
                <span className="block">le marketing doit <em className="serif-accent text-violet">servir</em> le business.</span>
              </h1>
              <p className="mt-7 max-w-2xl text-[1.02rem] leading-relaxed text-ink-mute">
                Nabi Agency accompagne les entrepreneurs et les entreprises qui veulent structurer leur communication, gagner en visibilité et transformer leur audience en opportunités concrètes.
              </p>
            </div>
            <div className="lg:col-span-4 lg:pt-3">
              <div className="rounded-2xl border border-ink/12 bg-paper-soft p-6">
                <p className="eyebrow text-muted">En bref</p>
                <dl className="mt-4 space-y-3 text-[0.82rem]">
                  {[
                    { term: "Marché", value: "Maroc" },
                    { term: "Offres", value: "5 expertises intégrées" },
                    { term: "Approche", value: "Stratégie puis exécution" },
                  ].map((row, index, rows) => (
                    <div
                      key={row.term}
                      className={"flex justify-between gap-4 " + (index < rows.length - 1 ? "border-b border-ink/10 pb-3" : "")}
                    >
                      <dt className="text-muted">{row.term}</dt>
                      <dd className="text-right font-medium">{row.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-5 text-[0.7rem] leading-relaxed text-muted">
                  Interventions à distance partout au Maroc, sur site pour les événements et productions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-ink py-20 text-paper lg:py-28">
        <div className="absolute inset-0 dark-grid opacity-40" aria-hidden="true" />
        <div className="absolute -right-20 top-1/3 size-[26rem] rounded-full bg-violet/25 blur-[120px]" aria-hidden="true" />
        <div className="shell relative">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <p className="eyebrow eyebrow-dot text-paper/50">Notre conviction</p>
              <p className="mt-7 font-display text-[clamp(1.9rem,3.4vw,2.9rem)] font-semibold leading-[1.05] tracking-[-0.03em]">
                Le marketing n’est pas un concours de jolis visuels.
                <span className="block text-paper/50">C’est un levier de développement.</span>
              </p>
            </div>
            <div className="lg:col-span-7 lg:pt-3">
              <div className="space-y-5 text-[0.95rem] leading-relaxed text-paper/65">
                <p>
                  Beaucoup d’entreprises investissent dans des publications sans savoir ce qu’elles cherchent à obtenir. Résultat : de l’activité, peu de résultats, et une image qui ne se construit pas vraiment.
                </p>
                <p>
                  Notre rôle est de remettre de l’ordre dans cette chaîne. Comprendre votre marché, définir un cap, produire des contenus qui ont du sens, puis mesurer ce qui fonctionne. Pas pour faire du bruit, mais pour créer un mouvement utile à votre activité.
                </p>
                <p>
                  C’est pourquoi nous avons construit cinq offres complémentaires, du diagnostic au print, en passant par le contenu et l’événementiel. Vous pouvez commencer par un seul besoin — nous construisons le reste avec vous, à votre rythme.
                </p>
              </div>
              <div className="mt-8">
                <Button href="/services" variant="outlineLight" size="sm">Découvrir nos offres</Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="shell py-20 lg:py-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow eyebrow-dot">Nos engagements</p>
            <h2 className="mt-5 text-title font-semibold">Quatre principes, appliqués à chaque mission.</h2>
            <p className="mt-5 max-w-sm text-[0.9rem] leading-relaxed text-ink-mute">
              Ils ne changent pas selon la taille du projet ni selon le budget. Ils définissent notre façon de travailler.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {CONVICTIONS.map((item, index) => (
              <div
                key={item.title}
                data-reveal
                style={{ "--reveal-delay": `${index * 80}ms` } as React.CSSProperties}
                className="rounded-2xl border border-ink/12 bg-paper-soft p-6"
              >
                <span className="font-display text-[0.8rem] font-semibold tracking-[0.08em] text-violet">0{index + 1}</span>
                <h3 className="mt-4 font-display text-[1.15rem] font-semibold tracking-[-0.02em]">{item.title}</h3>
                <p className="mt-2 text-[0.84rem] leading-relaxed text-ink-mute">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-ink/10 bg-paper-soft py-20 lg:py-24">
        <div className="shell">
          <div className="grid gap-5 lg:grid-cols-2">
            <div className="rounded-[1.5rem] border border-ink/12 bg-paper p-7 lg:p-9">
              <p className="eyebrow text-violet">Ce que nous faisons</p>
              <h2 className="mt-4 font-display text-[1.6rem] font-semibold leading-tight tracking-[-0.025em]">Une communication utile, du diagnostic à l’exécution.</h2>
              <ul className="mt-6 space-y-3">
                {WHAT_WE_DO.map((item) => (
                  <li key={item} className="flex gap-3 text-[0.87rem] leading-relaxed text-ink-mute">
                    <Plus className="mt-0.5 size-3.5 shrink-0 text-violet" strokeWidth={2} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[1.5rem] bg-ink p-7 text-paper lg:p-9">
              <p className="eyebrow text-lilac">Ce que nous ne faisons pas</p>
              <h2 className="mt-4 font-display text-[1.6rem] font-semibold leading-tight tracking-[-0.025em] text-paper">Des limites claires, pour une collaboration saine.</h2>
              <ul className="mt-6 space-y-3">
                {WHAT_WE_DONT.map((item) => (
                  <li key={item} className="flex gap-3 text-[0.87rem] leading-relaxed text-paper/60">
                    <Minus className="mt-0.5 size-3.5 shrink-0 text-paper/30" strokeWidth={2} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="shell py-20 lg:py-28">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow eyebrow-dot">Notre façon de travailler</p>
            <h2 className="mt-5 text-title font-semibold">Une méthode qui ne laisse rien au hasard.</h2>
            <p className="mt-5 max-w-sm text-[0.9rem] leading-relaxed text-ink-mute">
              Quatre étapes, les mêmes pour toutes les missions. Elles garantissent que chaque action part d’un objectif clair.
            </p>
            <div className="mt-6">
              <Button href="/contact#formulaire" size="sm">Démarrer un projet</Button>
            </div>
          </div>
          <div className="lg:col-span-8">
            <ol className="divide-y divide-ink/12 border-y border-ink/12">
              {METHOD.map((step, index) => (
                <li key={step.step} className="group grid gap-4 py-6 sm:grid-cols-12">
                  <span
                    aria-hidden="true"
                    className="font-display text-[1.6rem] font-semibold leading-none text-muted transition-colors group-hover:text-violet sm:col-span-2"
                  >
                    {step.step}
                  </span>
                  <div className="sm:col-span-10">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-[1.2rem] font-semibold tracking-[-0.02em]">{step.title}</h3>
                      <span className="text-[0.65rem] font-medium uppercase tracking-[0.14em] text-muted">{step.lead}</span>
                    </div>
                    <p className="mt-2 max-w-xl text-[0.85rem] leading-relaxed text-ink-mute">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="shell pb-20 lg:pb-28">
        <div className="grid gap-4 sm:grid-cols-3">
          {PILLARS.map((pillar) => (
            <div key={pillar.title} className="rounded-2xl border border-ink/12 bg-paper-soft p-6">
              <p className="font-display text-[1.02rem] font-semibold">{pillar.title}</p>
              <p className="mt-2 text-[0.82rem] leading-relaxed text-ink-mute">{pillar.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-10 flex flex-wrap items-center gap-3 text-[0.78rem] text-muted">
          Une question sur notre façon de travailler ?
          <Link href="/contact#formulaire" className="inline-flex items-center gap-1 font-semibold text-ink hover:text-violet">
            Écrivez-nous
            <ArrowUpRight className="size-3.5" />
          </Link>
        </p>
      </section>

      <ContactCTA />
    </>
  );
}