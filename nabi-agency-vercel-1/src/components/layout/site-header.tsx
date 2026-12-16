"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Mail, Menu, MessageCircle, X } from "lucide-react";
import { Logo } from "@/components/ui/logo";
import { SocialIcon } from "@/components/ui/social-icon";
import { NAV_LINKS, SITE, SOCIAL_HANDLES, SOCIAL_LABELS, whatsappDisplay, whatsappHref, type SocialKey } from "@/content/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const focusFirstRef = useRef(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const panel = menuRef.current;
    const links = panel
      ? Array.from(panel.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"))
      : [];
    if (focusFirstRef.current) {
      links[0]?.focus();
      focusFirstRef.current = false;
    }
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;
      const focusables = [menuButtonRef.current, ...links].filter((node): node is HTMLElement => Boolean(node));
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const wa = whatsappHref("Bonjour Nabi Agency, je souhaite discuter de mon projet.");
  const waNumber = whatsappDisplay();
  const socials = (Object.keys(SITE.socials) as SocialKey[]).filter((key) => SITE.socials[key]);
  const onDarkHero = pathname === "/" && !scrolled;
  const light = open || onDarkHero;

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          open
            ? "border-b border-paper/10 bg-ink"
            : scrolled
              ? "border-b border-ink/10 bg-paper/90 backdrop-blur-xl"
              : "border-b border-transparent bg-transparent",
        )}
      >
        <div className="shell flex h-[4.5rem] items-center justify-between gap-6 lg:h-[5.5rem]">
          <Link href="/" className="relative z-10 shrink-0" aria-label="NABI AGENCY — accueil">
            <Logo tone={light ? "paper" : "ink"} compact />
          </Link>

          <nav aria-label="Navigation principale" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {NAV_LINKS.map((link) => {
                const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative rounded-full whitespace-nowrap px-2.5 py-2 text-[0.82rem] font-medium tracking-[-0.005em] transition-colors duration-300 xl:px-4",
                        light
                          ? active
                            ? "text-paper"
                            : "text-paper/60 hover:text-paper"
                          : active
                            ? "text-ink"
                            : "text-ink-mute hover:text-ink",
                      )}
                    >
                      {link.label}
                      {active ? (
                        <span className={cn("absolute inset-x-2.5 -bottom-0.5 h-px xl:inset-x-4", light ? "bg-lilac" : "bg-violet")} aria-hidden="true" />
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            {socials.length && (scrolled || pathname !== "/") ? (
              <div className={cn("mr-1 hidden items-center gap-1 border-r pr-3 xl:flex", light ? "border-paper/20" : "border-ink/12")}>
                {socials.map((key) => (
                  <a
                    key={key}
                    href={SITE.socials[key]}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${SOCIAL_LABELS[key]} — ${SOCIAL_HANDLES[key]}`}
                    className={cn(
                      "grid size-8 place-items-center rounded-full transition-colors",
                      light ? "text-paper/60 hover:bg-paper/10 hover:text-paper" : "text-ink-mute hover:bg-ink/5 hover:text-violet",
                    )}
                  >
                    <SocialIcon name={key} className="size-[0.95rem]" />
                  </a>
                ))}
              </div>
            ) : null}
            {wa ? (
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`WhatsApp — ${waNumber}`}
                className={cn(
                  "inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-3.5 py-2 text-[0.78rem] font-medium transition-colors",
                  light
                    ? "border-paper/25 text-paper/75 hover:border-paper hover:text-paper"
                    : "border-ink/15 text-ink-mute hover:border-ink hover:text-ink",
                )}
              >
                <MessageCircle aria-hidden="true" className="size-3.5" strokeWidth={1.8} />
                WhatsApp
              </a>
            ) : null}
            <Link
              href="/contact#formulaire"
              className={cn(
                "group inline-flex items-center gap-2 whitespace-nowrap rounded-full px-5 py-2.5 text-[0.8rem] font-semibold transition-colors duration-300",
                light ? "bg-paper text-ink hover:bg-lilac" : "bg-ink text-paper hover:bg-violet",
              )}
            >
              Parlons de votre projet
              <ArrowUpRight aria-hidden="true" className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={(event) => {
              if (!open) focusFirstRef.current = event.detail === 0;
              setOpen((value) => !value);
            }}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
            className={cn(
              "relative z-10 grid size-10 place-items-center rounded-full border transition-colors lg:hidden",
              light ? "border-paper/25 text-paper" : "border-ink/15 text-ink",
            )}
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </header>

      <div
        ref={menuRef}
        id="mobile-menu"
        hidden={!open}
        className="fixed inset-0 z-40 flex flex-col bg-ink pt-[4.5rem] text-paper lg:hidden"
      >
        <div className="shell flex flex-1 flex-col justify-between overflow-y-auto py-8">
          <nav aria-label="Navigation mobile">
            <ul className="divide-y divide-paper/10">
              {NAV_LINKS.map((link, index) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="group flex items-baseline justify-between gap-4 py-5"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-sans text-[0.65rem] font-medium tracking-[0.2em] text-paper/55">
                        0{index + 1}
                      </span>
                      <span className="font-display text-[1.9rem] font-medium tracking-[-0.03em] transition-colors group-hover:text-lilac">
                        {link.label}
                      </span>
                    </span>
                    <ArrowUpRight aria-hidden="true" className="size-5 shrink-0 text-paper/30 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-lilac" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-10 space-y-4 border-t border-paper/10 pt-6">
            <p className="eyebrow text-paper/55">Contact direct</p>
            <div className="flex flex-col gap-2 text-[0.95rem]">
              {wa ? (
                <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-lilac">
                  <MessageCircle aria-hidden="true" className="size-4" strokeWidth={1.7} />
                  WhatsApp{waNumber ? ` · ${waNumber}` : ""}
                </a>
              ) : null}
              {SITE.email ? (
                <a href={`mailto:${SITE.email}`} className="inline-flex items-center gap-2 break-all hover:text-lilac">
                  <Mail aria-hidden="true" className="size-4 shrink-0" strokeWidth={1.7} />
                  {SITE.email}
                </a>
              ) : (
                <Link href="/contact#formulaire" onClick={() => setOpen(false)} className="hover:text-lilac">
                  Formulaire de contact
                </Link>
              )}
            </div>
            {socials.length ? (
              <div className="flex flex-wrap items-center gap-2 pt-1">
                {socials.map((key) => (
                  <a
                    key={key}
                    href={SITE.socials[key]}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${SOCIAL_LABELS[key]} — ${SOCIAL_HANDLES[key]}`}
                    className="inline-flex items-center gap-2 rounded-full border border-paper/20 px-3.5 py-2 text-[0.74rem] text-paper/75 transition-colors hover:border-lilac hover:text-lilac"
                  >
                    <SocialIcon name={key} className="size-3.5" />
                    {SOCIAL_LABELS[key]}
                  </a>
                ))}
              </div>
            ) : null}
            <Link
              href="/contact#formulaire"
              onClick={() => {
                setOpen(false);
                window.setTimeout(() => menuButtonRef.current?.focus(), 0);
              }}
              className="mt-2 inline-flex items-center gap-2 rounded-full bg-paper px-5 py-3 text-[0.85rem] font-semibold text-ink"
            >
              Parlons de votre projet
              <ArrowUpRight className="size-4" />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
