import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function SectionHeading({
  index,
  eyebrow,
  title,
  intro,
  tone = "ink",
  align = "left",
  className,
  action,
}: {
  index?: string;
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "ink" | "paper";
  align?: "left" | "center";
  className?: string;
  action?: ReactNode;
}) {
  const dark = tone === "paper";
  return (
    <div
      className={cn(
        "grid gap-8 lg:grid-cols-12 lg:items-end",
        align === "center" && "text-center lg:block",
        className,
      )}
    >
      <div className={cn("lg:col-span-7", align === "center" && "mx-auto max-w-3xl")}>
        <p
          className={cn(
            "eyebrow eyebrow-dot",
            dark ? "text-paper/60" : "text-ink-mute",
          )}
        >
          {index ? <span aria-hidden="true">{index} —</span> : null}
          <span>{eyebrow}</span>
        </p>
        <h2
          className={cn(
            "mt-5 text-display font-semibold",
            dark ? "text-paper" : "text-ink",
          )}
        >
          {title}
        </h2>
      </div>
      {(intro || action) && (
        <div className={cn("lg:col-span-5", align === "center" && "mx-auto mt-6 max-w-2xl")}>
          {intro ? (
            <p
              className={cn(
                "text-[0.95rem] leading-relaxed",
                dark ? "text-paper/65" : "text-ink-mute",
              )}
            >
              {intro}
            </p>
          ) : null}
          {action ? <div className="mt-6">{action}</div> : null}
        </div>
      )}
    </div>
  );
}
