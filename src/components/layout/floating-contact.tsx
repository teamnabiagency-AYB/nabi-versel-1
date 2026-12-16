"use client";

import { MessageCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { whatsappHref } from "@/content/site";
import { cn } from "@/lib/utils";

/** Bouton WhatsApp discret — apparaît après le premier écran. */
export function FloatingContact() {
  const href = whatsappHref("Bonjour Nabi Agency, je souhaite discuter de mon projet.");
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const [nearContact, setNearContact] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 520);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setNearContact(false);
    if (pathname.startsWith("/contact")) return;
    const section = document.getElementById("contact");
    if (!section) return;
    const observer = new IntersectionObserver(
      ([entry]) => setNearContact(entry.isIntersecting),
      { rootMargin: "0px 0px -35% 0px" },
    );
    observer.observe(section);
    return () => observer.disconnect();
  }, [pathname]);

  if (!href) return null;
  const shown = visible && !nearContact && !pathname.startsWith("/contact");

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Nous écrire sur WhatsApp"
      aria-hidden={!shown}
      tabIndex={shown ? 0 : -1}
      className={cn(
        "group fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full border border-paper/15 bg-ink px-4 py-3 text-[0.78rem] font-semibold text-paper shadow-[0_10px_40px_-12px_rgba(0,0,0,0.45)] transition-all duration-300 hover:bg-violet",
        shown ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0",
      )}
    >
      <MessageCircle className="size-4" strokeWidth={1.8} />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
