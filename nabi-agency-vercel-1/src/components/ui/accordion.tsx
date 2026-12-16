"use client";

import { useId, useState } from "react";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import type { FaqItem } from "@/content/faq";

export function Accordion({
  items,
  tone = "ink",
  defaultOpen = 0,
  className,
}: {
  items: FaqItem[];
  tone?: "ink" | "paper";
  defaultOpen?: number | null;
  className?: string;
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const baseId = useId();
  const dark = tone === "paper";

  return (
    <div className={cn("divide-y", dark ? "divide-paper/15" : "divide-ink/12", className)}>
      {items.map((item, index) => {
        const isOpen = open === index;
        const panelId = `${baseId}-panel-${index}`;
        const buttonId = `${baseId}-button-${index}`;
        return (
          <div key={item.q} className="">
            <h3>
              <button
                type="button"
                id={buttonId}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : index)}
                className={cn(
                  "group flex w-full items-start justify-between gap-4 py-5 text-left transition-colors sm:gap-6 sm:py-6",
                  dark ? "text-paper hover:text-lilac" : "text-ink hover:text-violet",
                )}
              >
                <span
                  className={cn(
                    "mt-1 hidden font-display text-[0.62rem] font-semibold tracking-[0.12em] sm:block",
                    dark ? "text-paper/55" : "text-muted",
                  )}
                  aria-hidden="true"
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="flex-1 font-display text-[1.02rem] font-medium leading-snug tracking-[-0.01em] sm:text-[1.12rem]">
                  {item.q}
                </span>
                <span
                  className={cn(
                    "mt-0.5 grid size-7 shrink-0 place-items-center rounded-full border transition-all duration-300",
                    dark ? "border-paper/25" : "border-ink/20",
                    isOpen && (dark ? "rotate-45 border-lilac bg-lilac/10" : "rotate-45 border-violet bg-violet/5"),
                  )}
                  aria-hidden="true"
                >
                  <Plus className="size-3.5" strokeWidth={1.8} />
                </span>
              </button>
            </h3>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
              className={cn(
                "grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.33,1,0.68,1)]",
                isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className={cn("overflow-hidden transition-opacity duration-300", isOpen ? "opacity-100" : "opacity-0")}>
                <p
                  className={cn(
                    "max-w-2xl pb-6 text-[0.92rem] leading-relaxed sm:pl-10",
                    dark ? "text-paper/65" : "text-ink-mute",
                  )}
                >
                  {item.a}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
