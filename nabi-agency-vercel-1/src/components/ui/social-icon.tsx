import type { SocialKey } from "@/content/site";

/** Icônes des réseaux officiels, tracées sur mesure pour rester alignées sur la charte. */
export function SocialIcon({ name, className }: { name: SocialKey; className?: string }) {
  if (name === "instagram") {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7} aria-hidden="true" className={className}>
        <rect x="3" y="3" width="18" height="18" rx="5.2" />
        <circle cx="12" cy="12" r="4.1" />
        <circle cx="17.2" cy="6.9" r="0.95" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (name === "linkedin") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
        <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 1 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7a1.9 1.9 0 0 1 1.6-1c1.9 0 3.1 1.2 3.1 3.5v6.8h-4v-6c0-.9-.3-1.4-1.1-1.4-.8 0-1.1.5-1.1 1.4v6H9z" />
      </svg>
    );
  }
  if (name === "tiktok") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
        <path d="M12.53.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-2.28 1.42-4.42 3.39-5.61 1.54-.94 3.4-1.28 5.18-1.02v4.12c-.99-.32-2.12-.2-2.99.34-.6.37-1.09.92-1.34 1.58-.16.41-.22.85-.23 1.29.01 1.44 1.18 2.75 2.59 2.98 1.2.21 2.48-.26 3.18-1.25.28-.39.46-.85.53-1.32.06-.42.04-.85.04-1.27V.02h.05z" />
      </svg>
    );
  }
  if (name === "facebook") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
        <path d="M14.5 8.5h2.2V5.4c-.4-.05-1.6-.15-3-.15-3 0-4.4 1.8-4.4 4.4v2.2H7v3.2h2.3V22h3.5v-7.9h2.6l.4-3.2h-3V9.5c0-.9.2-1 1.2-1z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17 3h-2.6C11.4 3 10 4.8 10 7.6v2H7.6v3.2H10V21h3.4v-8.2h2.5l.4-3.2h-2.9V7.9c0-.9.3-1.3 1.2-1.3H17V3z" />
    </svg>
  );
}
