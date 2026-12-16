import type { Metadata } from "next";
import { ArrowDown, ArrowUpRight, CheckCircle2, Clock3, Mail, MapPin, MessageCircle, MessageSquare } from "lucide-react";
import { Accordion } from "@/components/ui/accordion";
import { Breadcrumb } from "@/components/ui/breadcrumb";
import { ContactForm } from "@/components/contact/contact-form";
import { SocialIcon } from "@/components/ui/social-icon";
import { SITE, SOCIAL_HANDLES, SOCIAL_LABELS, whatsappDisplay, whatsappHref, type SocialKey } from "@/content/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Contact — Parlons de votre projet",
  description: "Décrivez votre projet à Nabi Agency : lancement, développement, contenu, social media, événementiel ou print. Une réponse personnalisée, sans engagement.",
  path: "/contact",
});

const STEPS = [
  {
    title: "Vous nous écrivez",
    text: "Quelques lignes sur votre activité, votre besoin et votre échéance. Pas besoin d’un brief parfait.",
  },
  {
    title: "Nous analysons",
    text: "Nous regardons votre situation, vos canaux existants et ce qui peut réellement vous aider.",
  },
  {
    title: "Nous revenons vers vous",
    text: "Avec une proposition claire : offre adaptée, périmètre, tarif et prochaines étapes.",
  },
];

const CONTACT_FAQ = [
  {
    q: "Intervenez-vous en dehors de votre ville ?",
    a: "Oui. Les missions de stratégie, de contenu et de social media peuvent être menées à distance partout au Maroc. Les événements et les productions sur site font l’objet d’un devis incluant les déplacements.",
  },
  {
    q: "Faut-il un budget minimum pour travailler ensemble ?",
    a: "Nos offres démarrent à 1 290 MAD pour le Diagnostic et à 1 490 MAD pour la Content Session. Le Social Media Management commence à 2 000 MAD par mois. Nous vous dirons honnêtement si votre budget permet de faire ce que vous souhaitez.",
  },
  {
    q: "Que se passe-t-il après l’envoi du formulaire ?",
    a: "Nous lisons chaque demande et revenons vers vous pour préciser le besoin. Si nous ne sommes pas la bonne solution, nous vous le dirons.",
  },
];

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ offre?: string; pack?: string; sujet?: string }>;
}) {
  const params = await searchParams;
  const wa = whatsappHref("Bonjour Nabi Agency, je souhaite discuter de mon projet.");
  const waNumber = whatsappDisplay();
  const socials = (Object.keys(SITE.socials) as SocialKey[]).filter((key) => SITE.socials[key]);

  return (
    <>
      <section className="relative overflow-hidden pb-12 pt-32 lg:pb-16 lg:pt-40">
        <div className="pointer-events-none absolute -right-40 -top-32 size-[36rem] rounded-full bg-lilac/25 blur-[130px]" aria-hidden="true" />
        <div className="shell relative">
          <Breadcrumb items={[{ label: "Accueil", href: "/" }, { label: "Contact" }]} />
          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-10">
            <div className="min-w-0 lg:col-span-7">
              <p className="eyebrow eyebrow-dot">Contact</p>
              <h1 className="mt-6 text-hero font-semibold">
                Parlons de
                <span className="block">votre <em className="serif-accent text-violet">projet</em>.</span>
              </h1>
              <p className="mt-7 max-w-xl text-[1rem] leading-relaxed text-ink-mute">
                Un lancement, un repositionnement, une présence à structurer ou un événement à couvrir : dites-nous où vous en êtes. Nous vous répondrons avec une proposition concrète, pas un discours.
              </p>
              <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-[0.75rem] text-ink-mute">
                <span className="flex items-center gap-2"><MapPin className="size-3.5 text-violet" strokeWidth={1.8} /> Maroc · à distance ou sur site</span>
                <span className="flex items-center gap-2"><Clock3 className="size-3.5 text-violet" strokeWidth={1.8} /> Réponse personnalisée</span>
                <span className="flex items-center gap-2"><MessageSquare className="size-3.5 text-violet" strokeWidth={1.8} /> Sans engagement</span>
              </div>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href="#formulaire"
                  className="group inline-flex items-center justify-center gap-3 rounded-full bg-ink px-6 py-3.5 text-[0.88rem] font-semibold text-paper transition-colors hover:bg-violet"
                >
                  Remplir le formulaire
                  <ArrowDown aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:translate-y-0.5" strokeWidth={1.8} />
                </a>
                {wa ? (
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2.5 rounded-full border border-ink/20 px-6 py-3.5 text-[0.88rem] font-semibold text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper"
                  >
                    <MessageCircle aria-hidden="true" className="size-4" strokeWidth={1.8} />
                    WhatsApp{waNumber ? ` · ${waNumber}` : ""}
                  </a>
                ) : null}
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-ink/12 bg-paper-soft p-6">
                <p className="eyebrow text-muted">Ce qui se passe ensuite</p>
                <ol className="mt-4 divide-y divide-ink/10">
                  {STEPS.map((step, index) => (
                    <li key={step.title} className="flex gap-4 py-4 first:pt-1 last:pb-1">
                      <span className="grid size-7 shrink-0 place-items-center rounded-full border border-violet/25 font-sans text-[0.62rem] font-semibold text-violet">
                        0{index + 1}
                      </span>
                      <div>
                        <p className="font-display text-[0.95rem] font-semibold">{step.title}</p>
                        <p className="mt-1 text-[0.78rem] leading-relaxed text-ink-mute">{step.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="shell pb-20 lg:pb-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-10">
          <div className="min-w-0 lg:col-span-5 lg:sticky lg:top-32">
            <div className="relative overflow-hidden rounded-[1.4rem] bg-ink p-7 text-paper lg:p-8">
              <div className="grain pointer-events-none absolute inset-0" aria-hidden="true" />
              <p className="eyebrow text-paper/55">Écrivez-nous</p>
              <p className="mt-4 font-display text-[1.55rem] font-semibold leading-tight tracking-[-0.025em]">
                Un échange direct, sans intermédiaire.
              </p>
              <p className="mt-3 text-[0.85rem] leading-relaxed text-paper/55">
                Votre message est lu par l’équipe. Nous revenons vers vous pour comprendre votre besoin avant de parler de tarif.
              </p>

              {(SITE.email || wa) ? (
                <div className="mt-6 space-y-2 border-t border-paper/12 pt-5 text-[0.85rem]">
                  {SITE.email ? (
                    <a href={`mailto:${SITE.email}`} className="flex items-center justify-between gap-4 text-paper/75 transition-colors hover:text-paper">
                      <span className="flex items-center gap-2.5 break-all">
                        <Mail aria-hidden="true" className="size-4 shrink-0 text-lilac" strokeWidth={1.7} />
                        {SITE.email}
                      </span>
                      <ArrowUpRight className="size-4 shrink-0 text-paper/30" />
                    </a>
                  ) : null}
                  {wa ? (
                    <a href={wa} target="_blank" rel="noopener noreferrer" className="flex items-center justify-between gap-4 text-paper/75 transition-colors hover:text-paper">
                      <span className="flex items-center gap-2.5">
                        <MessageCircle aria-hidden="true" className="size-4 text-lilac" strokeWidth={1.7} />
                        WhatsApp{waNumber ? ` · ${waNumber}` : ""}
                      </span>
                      <ArrowUpRight className="size-4 shrink-0 text-paper/30" />
                    </a>
                  ) : null}
                </div>
              ) : null}

              {socials.length ? (
                <div className="mt-5 flex flex-wrap gap-2">
                  {socials.map((key) => (
                    <a
                      key={key}
                      href={SITE.socials[key]}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${SOCIAL_LABELS[key]} — ${SOCIAL_HANDLES[key]}`}
                      className="inline-flex items-center gap-2 rounded-full border border-paper/20 px-3 py-1.5 text-[0.7rem] text-paper/70 transition-colors hover:border-lilac hover:text-lilac"
                    >
                      <SocialIcon name={key} className="size-3.5" />
                      {SOCIAL_LABELS[key]}
                    </a>
                  ))}
                </div>
              ) : null}

              <div className="mt-6 space-y-2 border-t border-paper/12 pt-5">
                {[
                  "Aucune promesse de résultat inventée",
                  "Des tarifs et un périmètre annoncés",
                  "Une réponse adaptée à votre situation",
                ].map((item) => (
                  <p key={item} className="flex items-start gap-2.5 text-[0.78rem] text-paper/55">
                    <CheckCircle2 className="mt-0.5 size-3.5 shrink-0 text-lilac" strokeWidth={1.8} />
                    {item}
                  </p>
                ))}
              </div>
            </div>

            <div className="mt-4 rounded-2xl border border-ink/12 p-5">
              <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted">Déjà client ?</p>
              <p className="mt-2 text-[0.8rem] leading-relaxed text-ink-mute">
                Pour une demande liée à une mission en cours, précisez-le dans votre message : nous vous orientons vers le bon interlocuteur.
              </p>
            </div>
          </div>

          <div id="formulaire" className="min-w-0 scroll-mt-28 lg:col-span-7">
            <div className="min-w-0 rounded-[1.4rem] border border-ink/12 bg-white/60 p-6 sm:p-8">
              <ContactForm
                defaults={{
                  offer: params.offre,
                  pack: params.pack,
                  situation: params.sujet,
                }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-ink/10 bg-paper-soft py-16 lg:py-20">
        <div className="shell grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="eyebrow eyebrow-dot">Avant de nous écrire</p>
            <h2 className="mt-4 text-title font-semibold">Trois réponses rapides.</h2>
          </div>
          <div className="lg:col-span-8">
            <Accordion items={CONTACT_FAQ} />
          </div>
        </div>
      </section>
    </>
  );
}
