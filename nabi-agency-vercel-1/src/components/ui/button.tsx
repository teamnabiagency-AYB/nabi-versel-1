import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "light" | "outline" | "outlineLight" | "violet";
type Size = "sm" | "md" | "lg";

const VARIANTS: Record<Variant, string> = {
  primary: "bg-ink text-paper hover:bg-violet",
  light: "bg-paper text-ink hover:bg-lilac",
  outline: "border border-ink/25 text-ink hover:border-ink hover:bg-ink hover:text-paper",
  outlineLight: "border border-paper/30 text-paper hover:bg-paper hover:text-ink",
  violet: "bg-violet text-white hover:bg-violet-deep",
};

const SIZES: Record<Size, string> = {
  sm: "px-4 py-2 text-[0.78rem]",
  md: "px-5 py-3 text-[0.85rem]",
  lg: "px-6 py-3.5 text-[0.9rem] sm:px-7 sm:py-4",
};

type Props = {
  href?: string;
  variant?: Variant;
  size?: Size;
  icon?: boolean;
  className?: string;
  children: ReactNode;
} & ButtonHTMLAttributes<HTMLButtonElement>;

export function Button({
  href,
  variant = "primary",
  size = "md",
  icon = true,
  className,
  children,
  ...rest
}: Props) {
  const classes = cn(
    "group inline-flex items-center justify-center gap-3 rounded-full font-semibold tracking-[-0.01em] transition-colors duration-300 disabled:cursor-not-allowed disabled:opacity-55",
    VARIANTS[variant],
    SIZES[size],
    className,
  );

  const content = (
    <>
      <span>{children}</span>
      {icon ? (
        <ArrowUpRight
          aria-hidden="true"
          className="size-4 shrink-0 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          strokeWidth={1.8}
        />
      ) : null}
    </>
  );

  if (href) {
    const external = /^(https?:|mailto:|tel:)/.test(href);
    if (external) {
      return (
        <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
          {content}
        </a>
      );
    }
    return <Link href={href} className={classes}>{content}</Link>;
  }

  return (
    <button className={classes} {...rest}>
      {content}
    </button>
  );
}

export function TextLink({
  href,
  children,
  className,
  tone = "ink",
}: {
  href: string;
  children: ReactNode;
  className?: string;
  tone?: "ink" | "paper";
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex items-center gap-2 text-[0.82rem] font-semibold tracking-[0.02em]",
        tone === "paper" ? "text-paper" : "text-ink",
        className,
      )}
    >
      <span className="link-underline">{children}</span>
      <ArrowUpRight aria-hidden="true" className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" strokeWidth={2} />
    </Link>
  );
}
