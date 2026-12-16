import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function Breadcrumb({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav aria-label="Fil d’Ariane">
      <ol className="flex flex-wrap items-center gap-2 text-[0.7rem] font-medium text-ink/70">
        {items.map((item, index) => (
          <li key={item.label} className="flex items-center gap-2">
            {item.href ? (
              <Link href={item.href} className="transition-colors hover:text-ink">
                {item.label}
              </Link>
            ) : (
              <span className="text-ink" aria-current="page">{item.label}</span>
            )}
            {index < items.length - 1 ? (
              <ChevronRight aria-hidden="true" className="size-3 text-ink/25" />
            ) : null}
          </li>
        ))}
      </ol>
    </nav>
  );
}
