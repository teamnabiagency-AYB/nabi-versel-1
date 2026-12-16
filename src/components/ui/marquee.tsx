import { cn } from "@/lib/utils";

export function Marquee({
  items,
  className,
  repeat = 2,
}: {
  items: string[];
  className?: string;
  repeat?: number;
}) {
  const sequence = Array.from({ length: repeat }, () => items).flat();
  return (
    <div className={cn("relative flex overflow-hidden", className)} aria-hidden="true">
      <div className="marquee-track items-center">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex items-center">
            {sequence.map((item, index) => (
              <span key={`${copy}-${item}-${index}`} className="flex items-center">
                <span className="whitespace-nowrap px-5 font-display text-[0.95rem] font-medium tracking-[-0.01em] sm:text-[1.05rem]">
                  {item}
                </span>
                <span className="size-1 shrink-0 rounded-full bg-violet" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
