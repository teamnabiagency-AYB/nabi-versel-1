import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { SocialIcon } from "@/components/ui/social-icon";
import { NAV_LINKS, SITE, SOCIAL_HANDLES, SOCIAL_LABELS, whatsappDisplay, whatsappHref, type SocialKey } from "@/content/site";
import { OFFERS } from "@/content/offers";

export function SiteFooter() {
  const year = new Date().getFullYear();
  const wa = whatsappHref("Bonjour Nabi Agency, je souhaite discuter de mon projet.");
  const waNumber = whatsappDisplay();
  const socials = (Object.keys(SITE.socials) as SocialKey[]).filter((key) => SITE.socials[key]);

  return (
    <footer className="relative overflow-hidden bg-ink text-paper">
      <div className="shell relative pb-8 pt-16 lg:pt-20">
        <div className="grid gap-12 border-b border-paper/12 pb-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo tone="paper" />
            <p className="mt-6 max-w-sm font-display text-[1.35rem] leading-snug tracking-[-0.02em] text-paper/90">
              Le marketing ne doit pas seulement faire parler de votre marque. Il doit faire avancer votre business.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {socials.map((key) => (
                <a
                  key={key}
                  href={SITE.socials[key]}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${SOCIAL_LABELS[key]} — ${SOCIAL_HANDLES[key]}`}
                  className="group inline-flex items-center gap-2 rounded-full border border-paper/20 px-3.5 py-2 text-[0.72rem] font-medium tracking-wide transition-colors hover:border-lilac hover:text-lilac"
                >
                  <SocialIcon name={key} className="size-3.5" />
                  <span>{SOCIAL_HANDLES[key]}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 lg:col-start-7">
            <p className="eyebrow text-paper/55">Navigation</p>
            <ul className="mt-5 space-y-3 text-[0.9rem] text-paper/75">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="transition-colors hover:text-paper">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="eyebrow text-paper/55">Offres</p>
            <ul className="mt-5 space-y-3 text-[0.9rem] text-paper/75">
              {OFFERS.map((offer) => (
                <li key={offer.slug}>
                  <Link href={`/services/${offer.slug}`} className="transition-colors hover:text-paper">
                    {offer.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <p className="eyebrow text-paper/55">Contact</p>
            <ul className="mt-5 space-y-3 text-[0.9rem] text-paper/75">
              <li>
                <Link href="/contact#formulaire" className="transition-colors hover:text-paper">
                  Démarrer un projet
                </Link>
              </li>
              {wa ? (
                <li>
                  <a href={wa} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-paper">
                    WhatsApp{waNumber ? ` · ${waNumber}` : ""}
                  </a>
                </li>
              ) : null}
              {SITE.email ? (
                <li>
                  <a href={`mailto:${SITE.email}`} className="break-all transition-colors hover:text-paper">
                    {SITE.email}
                  </a>
                </li>
              ) : null}

              <li className="text-paper/60">{SITE.areaServed}</li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-6 pt-8 sm:flex-row sm:items-end sm:justify-between">
          <p className="text-[0.72rem] leading-relaxed text-paper/55">
            © {year} NABI AGENCY. Tous droits réservés.
          </p>
          <Link
            href="/contact#formulaire"
            className="group inline-flex items-center gap-2 text-[0.78rem] font-medium text-paper/70 transition-colors hover:text-paper"
          >
            Construisons votre prochain chapitre
            <ArrowUpRight className="size-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="pointer-events-none mt-10 select-none overflow-hidden" aria-hidden="true">
          <p aria-hidden="true" className="whitespace-nowrap text-center font-display text-[min(13vw,14rem)] font-extrabold leading-[0.78] tracking-[-0.05em] text-paper/35">
            NABI AGENCY
          </p>
        </div>
      </div>
    </footer>
  );
}
