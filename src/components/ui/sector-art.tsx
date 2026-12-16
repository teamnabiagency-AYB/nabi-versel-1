import Image from "next/image";
import { cn } from "@/lib/utils";
import type { Sector } from "@/content/sectors";

export function SectorArt({
  sector,
  className,
}: {
  sector: Sector;
  className?: string;
}) {
  const { from, to, ink } = sector.palette;

  /* Photo réelle disponible : elle remplace le motif graphique, sans changer le cadre. */
  if (sector.photo) {
    return (
      <div className={cn("relative isolate overflow-hidden bg-ink", className)}>
        <Image
          src={sector.photo.src}
          alt={sector.photo.alt}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
          style={{ objectPosition: sector.photo.position ?? "50% 50%" }}
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/45 via-transparent to-transparent" aria-hidden="true" />
      </div>
    );
  }

  return (
    <div
      className={cn("relative isolate overflow-hidden", className)}
      style={{ background: `linear-gradient(145deg, ${from} 0%, ${to} 100%)`, color: ink }}
      aria-hidden="true"
    >
      <div className="absolute inset-0 opacity-[0.16] mix-blend-overlay hairline-grid" />
      {sector.motif === "arc" && (
        <>
          <div className="absolute -right-24 -top-24 size-[26rem] rounded-full border border-current/25" />
          <div className="absolute -right-10 -top-10 size-[17rem] rounded-full border border-current/30" />
          <div className="absolute right-16 top-16 size-3 rounded-full bg-current/70" />
          <div className="absolute -bottom-28 left-10 h-56 w-[34rem] -rotate-12 rounded-[100%] border border-current/20" />
        </>
      )}
      {sector.motif === "orbit" && (
        <>
          <div className="absolute left-1/2 top-1/2 size-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-current/25" />
          <div className="absolute left-1/2 top-1/2 size-[19rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-current/30" />
          <div className="absolute left-1/2 top-1/2 size-[8rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-current/10 blur-xl" />
          <div className="absolute left-[62%] top-[26%] size-4 rounded-full bg-current/80" />
        </>
      )}
      {sector.motif === "stack" && (
        <>
          <div className="absolute left-[16%] top-[18%] h-[58%] w-[46%] -rotate-6 rounded-2xl border border-current/30 bg-current/[0.04]" />
          <div className="absolute left-[26%] top-[24%] h-[58%] w-[46%] rotate-3 rounded-2xl border border-current/25 bg-current/[0.06]" />
          <div className="absolute left-[36%] top-[30%] h-[58%] w-[46%] rotate-[10deg] rounded-2xl border border-current/20 bg-current/[0.08]" />
        </>
      )}
      {sector.motif === "grid" && (
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, ${ink} 1px, transparent 0)`,
            backgroundSize: "22px 22px",
          }}
        />
      )}
      {sector.motif === "rings" && (
        <>
          <div className="absolute -left-20 top-1/2 size-[22rem] -translate-y-1/2 rounded-full border-[28px] border-current/10" />
          <div className="absolute -left-6 top-1/2 size-[13rem] -translate-y-1/2 rounded-full border-[18px] border-current/15" />
          <div className="absolute right-[22%] top-[20%] size-2.5 rounded-full bg-current/70" />
        </>
      )}
      {sector.motif === "dots" && (
        <div
          className="absolute inset-0 opacity-50"
          style={{
            backgroundImage: `radial-gradient(circle, ${ink} 0.9px, transparent 1px)`,
            backgroundSize: "14px 14px",
          }}
        />
      )}
    </div>
  );
}
