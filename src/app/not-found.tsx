import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Page introuvable",
  description: "La page demandée n’existe pas ou a été déplacée. Retrouvez l’accueil, les offres et les réalisations de Nabi Agency.",
};

export default function NotFound() {
  return (
    <section className="relative flex min-h-[80vh] items-center overflow-hidden pt-24">
      <div className="pointer-events-none absolute -right-32 top-10 size-[34rem] rounded-full bg-lilac/25 blur-[130px]" aria-hidden="true" />
      <div className="shell relative py-16 lg:py-24">
        <p className="eyebrow eyebrow-dot">Erreur 404</p>
        <p className="mt-4 font-display text-[clamp(6rem,20vw,15rem)] font-extrabold leading-[0.8] tracking-[-0.06em] text-ink">
          4<span className="text-violet">0</span>4
        </p>
        <h1 className="mt-8 max-w-2xl text-display font-semibold">
          Cette page a pris une autre direction.
        </h1>
        <p className="mt-5 max-w-lg text-[0.95rem] leading-relaxed text-ink-mute">
          Le lien est peut-être ancien, ou la page a été déplacée. Pas de panique : le reste du site est toujours là.
        </p>
        <div className="mt-9 flex flex-col gap-3 sm:flex-row">
          <Link href="/" className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-[0.85rem] font-semibold text-paper transition-colors hover:bg-violet">
            <ArrowLeft className="size-4" />
            Retour à l’accueil
          </Link>
          <Link href="/services" className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/20 px-6 py-3.5 text-[0.85rem] font-semibold text-ink transition-colors hover:border-ink hover:bg-ink hover:text-paper">
            Voir nos offres
            <ArrowUpRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
