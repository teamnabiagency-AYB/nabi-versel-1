import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Offer } from "@/content/offers";
import { cn } from "@/lib/utils";

const TONE = {
  light: {
    card: "border-ink/12 bg-paper-soft text-ink hover:border-violet/50",
    muted: "text-muted",
    chip: "border-ink/12 text-ink-mute",
    arrow: "border-ink/15 text-ink group-hover:bg-ink group-hover:text-paper",
    divider: "border-ink/10",
  },
  dark: {
    card: "border-paper/10 bg-ink text-paper hover:border-lilac/40",
    muted: "text-paper/55",
    chip: "border-paper/15 text-paper/70",
    arrow: "border-paper/20 text-paper group-hover:bg-paper group-hover:text-ink",
    divider: "border-paper/12",
  },
  gradient: {
    card: "border-transparent bg-[linear-gradient(150deg,#8c19b9_0%,#6d108f_65%,#4a0b64_100%)] text-paper hover:border-lilac/40",
    muted: "text-paper/65",
    chip: "border-paper/25 text-paper/80",
    arrow: "border-paper/30 text-paper group-hover:bg-paper group-hover:text-ink",
    divider: "border-paper/20",
  },
} as const;

export function OfferCard({
  offer,
  tone = "light",
  className,
  delay = 0,
}: {
  offer: Offer;
  tone?: "light" | "dark" | "gradient";
  className?: string;
  delay?: number;
}) {
  const t = TONE[tone];

  return (
    <Link
      href={`/services/${offer.slug}`}
      data-reveal
      style={{ "--reveal-delay": `${delay}ms` } as React.CSSProperties}
      className={cn(
        "group relative flex flex-col justify-between overflow-hidden rounded-[1.6rem] border p-7 transition-colors duration-500 lg:p-9",
        t.card,
        className,
      )}
    >
      <div className="grain pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="pointer-events-none absolute -right-16 -top-16 size-56 rounded-full border border-current opacity-[0.07] transition-transform duration-700 group-hover:scale-110" aria-hidden="true" />
      <span className="pointer-events-none absolute -bottom-10 right-3 font-display text-[7rem] font-extrabold leading-none tracking-[-0.06em] opacity-[0.05]" aria-hidden="true">
        {offer.number}
      </span>

      <div className="relative">
        <div className="flex items-center justify-between gap-4">
          <span className={cn("font-sans text-[0.62rem] font-semibold uppercase tracking-[0.16em]", t.muted)}>
            {offer.familyName}
          </span>
          <span className={cn("font-display text-[0.78rem] font-semibold tracking-[0.08em]", t.muted)}>
            / {offer.number}
          </span>
        </div>

        <h3 className="mt-8 max-w-[18ch] font-display text-[clamp(1.45rem,2.4vw,2rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
          {offer.shortName}
        </h3>
        <p className={cn("mt-3 max-w-[40ch] text-[0.88rem] leading-relaxed", t.muted)}>
          {offer.promise}
        </p>
      </div>

      <div className="relative mt-8">
        <div className={cn("flex flex-wrap gap-1.5 border-t pt-4", t.divider)}>
          {offer.tags.map((tag) => (
            <span
              key={tag}
              className={cn(
                "rounded-full border px-2.5 py-1 text-[0.6rem] font-medium tracking-wide",
                t.chip,
              )}
            >
              {tag}
            </span>
          ))}
        </div>
        <div className="mt-5 flex items-end justify-between gap-4">
          <div>
            <p className="text-[0.95rem] font-semibold tracking-[-0.01em]">{offer.priceLabel}</p>
            {offer.priceNote ? (
              <p className={cn("mt-1 text-[0.68rem] leading-snug", t.muted)}>{offer.priceNote}</p>
            ) : null}
          </div>
          <span
            className={cn(
              "grid size-10 shrink-0 place-items-center rounded-full border transition-colors duration-300",
              t.arrow,
            )}
            aria-hidden="true"
          >
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={1.8} />
          </span>
        </div>
      </div>
    </Link>
  );
}
