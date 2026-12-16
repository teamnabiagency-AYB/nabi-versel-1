import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Logo officiel NABI AGENCY.
 * Deux déclinaisons transparentes sont fournies dans /public/brand :
 * - nabi-logo.png       : violet, pour les fonds clairs
 * - nabi-logo-cream.png : blanc cassé, pour les fonds sombres
 * Remplacer les fichiers suffit à mettre le logo à jour.
 */
const SOURCES = {
  ink: "/brand/nabi-logo.png",
  paper: "/brand/nabi-logo-cream.png",
} as const;

export function Logo({
  tone = "ink",
  className,
  compact = false,
}: {
  tone?: "ink" | "paper";
  className?: string;
  compact?: boolean;
}) {
  return (
    <Image
      src={SOURCES[tone]}
      alt="NABI AGENCY"
      width={415}
      height={312}
      priority={compact}
      className={cn(
        "w-auto select-none",
        compact ? "h-12 sm:h-14 lg:h-16" : "h-16 lg:h-20",
        className,
      )}
    />
  );
}
