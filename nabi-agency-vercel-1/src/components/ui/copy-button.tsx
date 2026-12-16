"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";

/** Bouton de copie avec retour visuel court ; ne prétend jamais avoir copié si le navigateur refuse. */
export function CopyButton({
  value,
  label,
  className,
}: {
  value: string;
  label: string;
  className?: string;
}) {
  const [status, setStatus] = useState<"idle" | "done" | "failed">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const copy = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(value);
      setStatus("done");
    } catch {
      setStatus("failed");
    }
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("idle"), 2400);
  }, [value]);

  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`Copier ${label}`}
      className={`inline-flex size-9 items-center justify-center rounded-full border border-paper/20 text-paper/65 transition-colors hover:border-lilac hover:text-lilac ${className ?? ""}`}
    >
      {status === "done" ? <Check className="size-3.5" strokeWidth={2} aria-hidden="true" /> : <Copy className="size-3.5" strokeWidth={1.7} aria-hidden="true" />}
      <span className="sr-only" role="status">
        {status === "done" ? `${label} copié` : status === "failed" ? `Copie impossible — sélectionnez ${label} manuellement` : ""}
      </span>
    </button>
  );
}
