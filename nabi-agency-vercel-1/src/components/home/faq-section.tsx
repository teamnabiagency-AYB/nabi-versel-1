import { Accordion } from "@/components/ui/accordion";
import { TextLink } from "@/components/ui/button";
import { HOME_FAQ } from "@/content/faq";

export function FaqSection() {
  return (
    <section className="shell border-t border-ink/10 py-20 lg:py-28">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <p className="eyebrow eyebrow-dot">11 — Questions fréquentes</p>
            <h2 className="mt-6 text-display font-semibold">
              Vous vous posez sûrement
              <span className="block text-ink/55">ces questions.</span>
            </h2>
            <p className="mt-6 max-w-sm text-[0.9rem] leading-relaxed text-ink-mute">
              Une situation particulière, un budget, un délai ? La meilleure réponse est un échange direct.
            </p>
            <div className="mt-6">
              <TextLink href="/contact#formulaire">Poser ma question</TextLink>
            </div>
          </div>
        </div>
        <div className="lg:col-span-8">
          <Accordion items={HOME_FAQ} />
        </div>
      </div>
    </section>
  );
}
