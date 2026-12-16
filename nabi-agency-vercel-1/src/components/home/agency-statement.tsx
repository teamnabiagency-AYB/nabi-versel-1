import { TextLink } from "@/components/ui/button";
import { PILLARS } from "@/content/method";

export function AgencyStatement() {
  return (
    <section className="relative overflow-hidden border-y border-ink/10 bg-paper-soft py-20 lg:py-28">
      <div className="shell grid gap-14 lg:grid-cols-12 lg:gap-8">
        <div data-reveal className="lg:col-span-7">
          <p className="eyebrow eyebrow-dot">02 — Notre conviction</p>
          <p className="mt-7 max-w-[22ch] font-display text-[clamp(2rem,4.2vw,3.7rem)] font-semibold leading-[1.03] tracking-[-0.035em]">
            <span className="block text-ink/55">
              Le marketing ne doit pas seulement faire parler de votre marque.
            </span>
            <span className="mt-2 block">
              Il doit faire avancer votre <em className="serif-accent text-violet">business</em>.
            </span>
          </p>
        </div>

        <div
          data-reveal
          style={{ "--reveal-delay": "120ms" } as React.CSSProperties}
          className="flex flex-col justify-end lg:col-span-5 lg:pb-2"
        >
          <p className="max-w-md text-[0.95rem] leading-relaxed text-ink-mute">
            Nabi Agency relie réflexion stratégique et exécution opérationnelle. Nous comprenons votre business, analysons votre marché et vos clients, construisons une stratégie personnalisée, puis nous la traduisons en contenus, en campagnes et en supports.
          </p>

          <ul className="mt-8 divide-y divide-ink/10 border-y border-ink/10">
            {PILLARS.map((pillar, index) => (
              <li key={pillar.title} className="group flex gap-5 py-4">
                <span className="pt-1 font-sans text-[0.62rem] font-semibold tracking-[0.16em] text-violet">
                  0{index + 1}
                </span>
                <div>
                  <p className="font-display text-[1.02rem] font-semibold tracking-[-0.01em]">{pillar.title}</p>
                  <p className="mt-1 max-w-sm text-[0.82rem] leading-relaxed text-ink-mute">{pillar.text}</p>
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-7">
            <TextLink href="/a-propos">Découvrir l’agence</TextLink>
          </div>
        </div>
      </div>
    </section>
  );
}
