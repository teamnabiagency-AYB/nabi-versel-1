import { Button } from "@/components/ui/button";
import { ContactChannels } from "@/components/layout/contact-channels";

/**
 * Section de contact direct : les quatre canaux de l’agence, sans détour.
 * Utilisée en fin de page sur tout le site.
 */
export function ContactCTA({
  title = "Votre prochaine étape commence ici.",
  text = "Dites-nous où vous en êtes. Nous revenons vers vous avec une proposition claire, adaptée à votre situation et à votre budget.",
  primaryLabel = "Parlons de votre projet",
}: {
  title?: string;
  text?: string;
  primaryLabel?: string;
}) {
  return (
    <section id="contact" className="relative overflow-hidden bg-ink text-paper">
      <div className="absolute inset-0 dark-grid opacity-50" aria-hidden="true" />
      <div className="absolute -right-24 top-0 size-[34rem] rounded-full bg-violet/25 blur-[120px]" aria-hidden="true" />
      <div className="absolute -left-32 bottom-0 size-[26rem] rounded-full bg-lilac/10 blur-[120px]" aria-hidden="true" />

      <div className="shell relative py-16 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="eyebrow eyebrow-dot text-paper/50">Contact</p>
            <h2 className="mt-5 max-w-[24ch] text-display font-semibold text-paper">{title}</h2>
            <p className="mt-6 max-w-xl text-[0.95rem] leading-relaxed text-paper/65">{text}</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <Button href="#channels" variant="light" size="lg">{primaryLabel}</Button>
              <Button href="/contact" variant="outlineLight" size="lg">Formulaire détaillé</Button>
            </div>
          </div>
          <div className="lg:col-span-4">
            <div className="border-t border-paper/15 pt-6">
              <p className="text-[0.68rem] font-semibold uppercase tracking-[0.18em] text-paper/45">Quatre façons de nous joindre</p>
              <p className="mt-3 text-[0.8rem] leading-relaxed text-paper/55">
                Une réponse personnelle, sans engagement. Choisissez le canal qui vous arrange.
              </p>
            </div>
          </div>
        </div>

        <div id="channels" className="mt-14 scroll-mt-28 border-t border-paper/12 pt-8">
          <ContactChannels />
        </div>
      </div>
    </section>
  );
}
