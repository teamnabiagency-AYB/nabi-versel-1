import { ArrowUpRight, Mail, MessageCircle, type LucideIcon } from "lucide-react";
import { CopyButton } from "@/components/ui/copy-button";
import { SocialIcon } from "@/components/ui/social-icon";
import { SITE, SOCIAL_HANDLES, whatsappDisplay, whatsappHref } from "@/content/site";

type Channel = {
  key: string;
  label: string;
  value: string;
  hint: string;
  href: string;
  copyValue: string;
  icon: LucideIcon | ((props: { className?: string }) => React.JSX.Element);
  index: string;
};

const MESSAGE = "Bonjour Nabi Agency, je souhaite discuter de mon projet.";

/**
 * Les quatre canaux directs de l’agence. Aucune donnée n’est inventée :
 * un canal dont la valeur est absente n’est simplement pas rendu.
 */
function buildChannels(): Channel[] {
  const wa = whatsappHref(MESSAGE);
  const waNumber = whatsappDisplay();
  const candidates: (Channel | null)[] = [
    SITE.email
      ? {
          key: "email",
          label: "Email",
          value: SITE.email,
          hint: "Écrire à l’agence",
          href: `mailto:${SITE.email}?subject=${encodeURIComponent("Projet — demande via le site NABI AGENCY")}`,
          copyValue: SITE.email,
          icon: Mail,
          index: "01",
        }
      : null,
    wa && waNumber
      ? {
          key: "whatsapp",
          label: "WhatsApp",
          value: waNumber,
          hint: "La réponse la plus rapide",
          href: wa,
          copyValue: waNumber,
          icon: MessageCircle,
          index: "02",
        }
      : null,
    SITE.socials.instagram
      ? {
          key: "instagram",
          label: "Instagram",
          value: SOCIAL_HANDLES.instagram ?? "Instagram",
          hint: "Coulisses et contenus",
          href: SITE.socials.instagram,
          copyValue: SITE.socials.instagram,
          icon: (props: { className?: string }) => <SocialIcon name="instagram" {...props} />,
          index: "03",
        }
      : null,
    SITE.socials.linkedin
      ? {
          key: "linkedin",
          label: "LinkedIn",
          value: SOCIAL_HANDLES.linkedin ?? "LinkedIn",
          hint: "L’agence côté professionnel",
          href: SITE.socials.linkedin,
          copyValue: SITE.socials.linkedin,
          icon: (props: { className?: string }) => <SocialIcon name="linkedin" {...props} />,
          index: "04",
        }
      : null,
  ];
  return candidates.filter((channel): channel is Channel => Boolean(channel));
}

export function ContactChannels() {
  const channels = buildChannels();

  return (
    <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {channels.map((channel, position) => {
        const Icon = channel.icon;
        return (
          <div
            key={channel.key}
            data-reveal
            style={{ "--reveal-delay": `${position * 80}ms` } as React.CSSProperties}
            className="group relative flex min-h-[13rem] flex-col justify-between overflow-hidden rounded-[1.4rem] border border-paper/12 bg-paper/[0.04] p-6 text-paper transition-[background-color,border-color,transform] duration-500 hover:-translate-y-1 hover:border-lilac/50 hover:bg-paper/[0.07] sm:p-7"
          >
            <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(184,124,226,0.55),transparent)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true" />
            <div className="flex items-start justify-between gap-4">
              <span className="flex size-11 items-center justify-center rounded-full border border-paper/15 bg-paper/[0.04] text-lilac transition-colors duration-500 group-hover:border-lilac/50 group-hover:bg-lilac/10">
                <Icon className="size-[1.15rem]" />
              </span>
              <span className="font-display text-[0.72rem] font-semibold tracking-[0.12em] text-paper/30">{channel.index}</span>
            </div>

            <div className="mt-6">
              <p className="text-[0.62rem] font-semibold uppercase tracking-[0.18em] text-paper/60">{channel.label}</p>
              <a
                href={channel.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-start gap-2 break-words font-display text-[clamp(0.98rem,1.5vw,1.22rem)] font-semibold leading-tight tracking-[-0.02em] text-paper transition-colors hover:text-lilac"
              >
                <span>{channel.value}</span>
                <ArrowUpRight className="mt-0.5 size-3.5 shrink-0 opacity-40 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-80" strokeWidth={1.9} aria-hidden="true" />
              </a>
              <div className="mt-3 flex items-center justify-between gap-2">
                <p className="text-[0.74rem] leading-relaxed text-paper/55">{channel.hint}</p>
                <CopyButton value={channel.copyValue} label={channel.label} />
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}