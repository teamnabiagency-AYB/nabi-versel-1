"use client";

import { useMemo, useState } from "react";
import { AlertTriangle, Check, Copy, Loader2, Mail, MessageCircle, Send } from "lucide-react";
import { SITE, whatsappHref } from "@/content/site";
import {
  BUDGET_OPTIONS,
  GOALS_OPTIONS,
  NEEDS_OPTIONS,
  OFFER_OPTIONS,
  TIMELINE_OPTIONS,
  contactSchema,
  fieldErrors,
  labelOf,
  labelsOf,
} from "@/lib/contact";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "error" | "unconfigured";

type DeliveryReport = {
  email: { configured: boolean; sent: boolean };
  whatsapp: { configured: boolean; sent: boolean };
  webhook: boolean;
};

type Values = {
  name: string;
  company: string;
  email: string;
  phone: string;
  sector: string;
  needs: string[];
  goals: string[];
  timeline: string;
  budget: string;
  message: string;
  consent: boolean;
  website: string;
};

const inputClass =
  "w-full min-w-0 rounded-xl border border-ink/15 bg-paper px-4 py-3 text-[0.95rem] text-ink outline-none transition-colors placeholder:text-ink/45 focus:border-violet focus:ring-4 focus:ring-violet/10";

/** 02 — Le secteur reste un champ libre : on propose juste des exemples. */
const SECTOR_SUGGESTIONS = ["Retail", "Food & restauration", "Sport & lifestyle", "Beauté", "Services B2B", "Événementiel"];

export function ContactForm({
  defaults,
}: {
  defaults: { situation?: string; offer?: string; pack?: string };
}) {
  const presetNeeds = useMemo(() => {
    const offerNeeds: Record<string, string> = {
      "social-media-management": "social-media",
      "nabi-content-session": "contenu-photo-video",
      "nabi-event-session": "couverture-evenement",
      "nabi-print-visuals": "communication-digitale",
      "nabi-diagnostic-strategy": "communication-digitale",
    };
    const fromOffer = defaults.offer ? offerNeeds[defaults.offer] : "";
    return fromOffer ? [fromOffer] : [];
  }, [defaults.offer]);

  const presetGoals = useMemo(() => {
    if (defaults.situation === "lancer") return ["notoriete"];
    if (defaults.situation === "developper") return ["clients", "communaute"];
    return [];
  }, [defaults.situation]);

  const [values, setValues] = useState<Values>({
    name: "",
    company: "",
    email: "",
    phone: "",
    sector: "",
    needs: presetNeeds,
    goals: presetGoals,
    timeline: "",
    budget: "",
    message: defaults.pack ? `Bonjour, je souhaite recevoir des informations sur la formule « ${defaults.pack} ».` : "",
    consent: false,
    website: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState("");
  const [delivery, setDelivery] = useState<DeliveryReport | null>(null);
  const [copied, setCopied] = useState(false);

  const offerLabel = defaults.offer ? OFFER_OPTIONS.find((option) => option.value === defaults.offer)?.label : "";

  const setField = (key: "name" | "company" | "email" | "phone" | "sector" | "timeline" | "budget" | "message" | "website") =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const { value } = event.target;
      setValues((current) => ({ ...current, [key]: value }));
      setErrors((current) => ({ ...current, [key]: "" }));
    };

  const toggle = (key: "needs" | "goals", value: string) => {
    setValues((current) => {
      const list = current[key];
      const next = list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
      return { ...current, [key]: next };
    });
    setErrors((current) => ({ ...current, [key]: "" }));
  };

  const summaryText = useMemo(
    () =>
      [
        "Demande envoyée depuis le site NABI AGENCY",
        "",
        "— Vos coordonnées",
        `Nom et prénom : ${values.name}`,
        `Entreprise / marque : ${values.company || "—"}`,
        `E-mail : ${values.email}`,
        `Téléphone / WhatsApp : ${values.phone || "—"}`,
        "",
        `— Secteur d’activité`,
        values.sector || "—",
        "",
        "— Besoins actuels",
        labelsOf(NEEDS_OPTIONS, values.needs).join("\n") || "—",
        "",
        "— Objectifs principaux",
        labelsOf(GOALS_OPTIONS, values.goals).join("\n") || "—",
        "",
        `— Échéance : ${values.timeline ? labelOf(TIMELINE_OPTIONS, values.timeline) : "Non précisée"}`,
        `— Budget : ${values.budget ? labelOf(BUDGET_OPTIONS, values.budget) : "Non précisé"}`,
        "",
        "— Autres informations",
        values.message || "—",
        offerLabel ? `\nOffre consultée : ${offerLabel}` : "",
      ]
        .filter((line) => line !== undefined)
        .join("\n"),
    [values, offerLabel],
  );

  const focusFirstError = (next: Record<string, string>) => {
    const first = Object.keys(next)[0];
    if (!first) return;
    const element = document.getElementById(`field-${first}`);
    if (element instanceof HTMLElement) element.focus();
  };

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "submitting") return;

    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next = fieldErrors(parsed.error);
      setErrors(next);
      focusFirstError(next);
      return;
    }

    setErrors({});
    setDelivery(null);
    setStatus("submitting");
    setServerMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const result = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        configured?: boolean;
        message?: string;
        errors?: Record<string, string>;
        delivery?: DeliveryReport;
      };

      if (result.ok) {
        setDelivery(result.delivery ?? null);
        setStatus("success");
        return;
      }
      if (result.configured === false) {
        setServerMessage(result.message || "Le formulaire n’est pas encore connecté.");
        setStatus("unconfigured");
        return;
      }
      if (result.errors) setErrors(result.errors);
      setServerMessage(result.message || "L’envoi a échoué. Merci de réessayer.");
      setStatus("error");
    } catch {
      setServerMessage("Connexion impossible. Vérifiez votre réseau et réessayez.");
      setStatus("error");
    }
  }

  async function copySummary() {
    try {
      await navigator.clipboard.writeText(summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  }

  const mailHref = SITE.email
    ? `mailto:${SITE.email}?subject=${encodeURIComponent("Demande de devis — site NABI AGENCY")}&body=${encodeURIComponent(summaryText)}`
    : "";
  const waHref = whatsappHref(summaryText);

  if (status === "success") {
    const whatsappSent = delivery?.whatsapp.sent ?? false;

    return (
      <div role="status" className="rounded-[1.4rem] border border-violet/25 bg-paper p-8">
        <span className="grid size-12 place-items-center rounded-full bg-violet text-white">
          <Check className="size-5" strokeWidth={2.2} />
        </span>
        <h2 className="mt-6 font-display text-[1.7rem] font-semibold tracking-[-0.03em]">Demande reçue.</h2>
        <p className="mt-3 max-w-md text-[0.9rem] leading-relaxed text-ink-mute">
          Merci {values.name.split(" ")[0]}. Votre demande de devis est arrivée chez NABI Agency : nous revenons vers vous personnellement avec une proposition adaptée.
        </p>

        {!whatsappSent && waHref ? (
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full border border-ink/20 px-4 py-2.5 text-[0.78rem] font-semibold text-ink transition-colors hover:border-ink"
          >
            <MessageCircle className="size-4" /> Accélérer sur WhatsApp
          </a>
        ) : null}

        <button
          type="button"
          onClick={() => {
            setStatus("idle");
            setDelivery(null);
            setValues((current) => ({ ...current, message: "" }));
          }}
          className="mt-6 inline-flex items-center gap-2 text-[0.8rem] font-semibold text-violet hover:underline"
        >
          Envoyer une autre demande
        </button>
      </div>
    );
  }

  if (status === "unconfigured") {
    return (
      <div className="rounded-[1.4rem] border border-amber-500/30 bg-amber-50/60 p-7 sm:p-8">
        <span className="grid size-11 place-items-center rounded-full bg-amber-500/15 text-amber-700">
          <AlertTriangle className="size-5" strokeWidth={1.9} />
        </span>
        <h2 className="mt-5 font-display text-[1.45rem] font-semibold tracking-[-0.025em]">L’envoi automatique n’est pas encore activé.</h2>
        <p className="mt-3 text-[0.86rem] leading-relaxed text-ink-mute">
          {serverMessage} <span className="font-semibold text-ink">Vos informations n’ont pas été transmises.</span> Vous pouvez copier votre demande ci-dessous et nous l’envoyer directement.
        </p>
        <pre className="mt-5 max-h-56 overflow-auto whitespace-pre-wrap rounded-xl border border-ink/10 bg-paper p-4 font-sans text-[0.74rem] leading-relaxed text-ink-mute">
          {summaryText}
        </pre>
        <div className="mt-4 flex flex-wrap gap-2">
          <button
            type="button"
            onClick={copySummary}
            className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-2.5 text-[0.78rem] font-semibold text-paper transition-colors hover:bg-violet"
          >
            {copied ? <Check className="size-4" /> : <Copy className="size-4" />}
            {copied ? "Demande copiée" : "Copier ma demande"}
          </button>
          {mailHref ? (
            <a
              href={mailHref}
              className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-4 py-2.5 text-[0.78rem] font-semibold text-ink transition-colors hover:border-ink"
            >
              <Mail className="size-4" /> Ouvrir ma messagerie
            </a>
          ) : null}
          {waHref ? (
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-ink/20 px-4 py-2.5 text-[0.78rem] font-semibold text-ink transition-colors hover:border-ink"
            >
              WhatsApp
            </a>
          ) : null}
        </div>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-5 text-[0.75rem] font-medium text-muted underline-offset-4 hover:text-ink hover:underline"
        >
          Revenir au formulaire
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate>
      <div className="mb-7">
        <p className="text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-violet">Formulaire — Demande de devis</p>
        {offerLabel ? (
          <p className="mt-2 text-[0.72rem] text-muted">Offre consultée : <span className="font-semibold text-ink">{offerLabel}</span></p>
        ) : null}
        <p className="mt-2 text-[0.72rem] text-muted">Les champs marqués d’un astérisque sont nécessaires pour vous répondre.</p>
      </div>

      {/* Honeypot anti-spam, invisible pour les humains */}
      <div className="absolute h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="field-website">Site web</label>
        <input id="field-website" name="website" tabIndex={-1} autoComplete="off" value={values.website} onChange={setField("website")} />
      </div>

      {/* 01 — Coordonnées */}
      <Step number="01" title="Vos coordonnées" required>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Nom et prénom" required error={errors.name} htmlFor="field-name">
            <input
              id="field-name"
              name="name"
              required
              autoComplete="name"
              value={values.name}
              onChange={setField("name")}
              placeholder="Votre nom et prénom"
              className={cn(inputClass, "mt-2")}
aria-invalid={Boolean(errors.name)}
              aria-describedby={errors.name ? "error-name" : undefined}
            />
          </Field>
          <Field label="Nom de l’entreprise ou de la marque" error={errors.company} htmlFor="field-company">
            <input
              id="field-company"
              name="company"
              autoComplete="organization"
              value={values.company}
              onChange={setField("company")}
              placeholder="Facultatif"
              className={inputClass}
            />
          </Field>
          <Field label="Adresse e-mail" required error={errors.email} htmlFor="field-email">
            <input
              id="field-email"
              name="email"
              type="email"
              required
              inputMode="email"
              autoComplete="email"
              value={values.email}
              onChange={setField("email")}
              placeholder="vous@exemple.com"
              className={cn(inputClass, "mt-2")}
aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? "error-email" : undefined}
            />
          </Field>
          <Field label="Téléphone / WhatsApp" error={errors.phone} htmlFor="field-phone">
            <input
              id="field-phone"
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              value={values.phone}
              onChange={setField("phone")}
              placeholder="+212 …"
              className={inputClass}
            />
          </Field>
        </div>
      </Step>

      {/* 02 — Secteur */}
      <Step number="02" title="Dans quel secteur d’activité évoluez-vous ?" required error={errors.sector}>
        <Field label="Secteur d’activité" required error={errors.sector} htmlFor="field-sector">
          <input
            id="field-sector"
            name="sector"
            required
            value={values.sector}
            onChange={setField("sector")}
            placeholder="Réponse libre — ex. retail, restauration, sport, services"
            className={cn(inputClass, "mt-2")}
            aria-invalid={Boolean(errors.sector)}
            aria-describedby={errors.sector ? "error-sector" : undefined}
          />
        </Field>
        <div className="mt-3 flex flex-wrap gap-1.5">
          {SECTOR_SUGGESTIONS.map((suggestion) => (
            <button
              key={suggestion}
              type="button"
              onClick={() => {
                setValues((current) => ({ ...current, sector: suggestion }));
                setErrors((current) => ({ ...current, sector: "" }));
              }}
              className="rounded-full border border-ink/12 px-2.5 py-1 text-[0.68rem] text-muted transition-colors hover:border-ink/40 hover:text-ink"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </Step>

      {/* 03 — Besoins */}
      <Step number="03" title="Quels sont vos besoins actuels ?" required hint="Plusieurs réponses possibles." error={errors.needs}>
        <Chips
          name="needs"
          options={NEEDS_OPTIONS}
          selected={values.needs}
          onToggle={(value) => toggle("needs", value)}
        />
      </Step>

      {/* 04 — Objectifs */}
      <Step number="04" title="Quels sont vos principaux objectifs ?" required hint="Plusieurs réponses possibles." error={errors.goals}>
        <Chips
          name="goals"
          options={GOALS_OPTIONS}
          selected={values.goals}
          onToggle={(value) => toggle("goals", value)}
        />
      </Step>

      {/* 05 — Échéance */}
      <Step number="05" title="Quand souhaitez-vous commencer ?" hint="Facultatif — une seule réponse." error={errors.timeline}>
        <Radios
          name="timeline"
          options={TIMELINE_OPTIONS}
          selected={values.timeline}
          onSelect={(value) => {
            setValues((current) => ({ ...current, timeline: value }));
            setErrors((current) => ({ ...current, timeline: "" }));
          }}
        />
      </Step>

      {/* 06 — Budget */}
      <Step number="06" title="Quel budget envisagez-vous ?" required hint="Une seule réponse." error={errors.budget}>
        <Radios
          name="budget"
          options={BUDGET_OPTIONS}
          selected={values.budget}
          onSelect={(value) => {
            setValues((current) => ({ ...current, budget: value }));
            setErrors((current) => ({ ...current, budget: "" }));
          }}
        />
      </Step>

      {/* 07 — Précisions */}
      <Step
        number="07"
        title="Y a-t-il d’autres informations que vous souhaitez nous partager ?"
        hint="Facultatif."
        error={errors.message}
      >
        <label htmlFor="field-message" className="sr-only">
          Précisions, attentes particulières, contraintes
        </label>
        <textarea
          id="field-message"
          name="message"
          rows={5}
          value={values.message}
          onChange={setField("message")}
          placeholder="Précisions, attentes particulières, contraintes ou toute information utile à la compréhension de votre demande."
          className={cn(inputClass, "mt-2 resize-none")}
          aria-describedby={errors.message ? "error-message" : undefined}
        />
        <p className="mt-1 text-right text-[0.65rem] text-muted">{values.message.length} / 4000</p>
      </Step>

      <label className="mt-5 flex cursor-pointer items-start gap-3 text-[0.78rem] leading-relaxed text-ink-mute">
        <input
          id="field-consent"
          type="checkbox"
          required
          checked={values.consent}
          onChange={(event) => {
            const checked = event.target.checked;
            setValues((current) => ({ ...current, consent: checked }));
            setErrors((current) => ({ ...current, consent: "" }));
          }}
          className="mt-0.5 size-4 shrink-0 rounded border-ink/25 accent-violet"
          aria-invalid={Boolean(errors.consent)}
          aria-describedby={errors.consent ? "error-consent" : undefined}
        />
        <span>
          J’accepte que Nabi Agency utilise ces informations pour répondre à ma demande. Voir la{" "}
          <a href="/mentions-legales" className="font-medium text-ink underline underline-offset-2">politique de confidentialité</a>.
        </span>
      </label>
      {errors.consent ? (
        <p id="error-consent" role="alert" className="mt-1 text-[0.72rem] font-medium text-red-700">
          {errors.consent}
        </p>
      ) : null}

      {status === "error" ? (
        <p role="alert" className="mt-4 rounded-xl border border-red-500/25 bg-red-50 px-4 py-3 text-[0.8rem] text-red-700">
          {serverMessage}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="group mt-6 inline-flex w-full items-center justify-center gap-3 rounded-full bg-ink px-6 py-4 text-[0.88rem] font-semibold text-paper transition-colors duration-300 hover:bg-violet disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "submitting" ? (
          <><Loader2 className="size-4 animate-spin" /> Envoi en cours…</>
        ) : (
          <><Send className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" /> Envoyer ma demande de devis</>
        )}
      </button>
      <p className="mt-3 text-center text-[0.68rem] leading-relaxed text-muted">
        Vos informations servent uniquement à répondre à votre demande. Elles ne sont ni revendues ni utilisées à des fins publicitaires.
      </p>
    </form>
  );
}

function Step({
  number,
  title,
  required = false,
  hint,
  error,
  children,
}: {
  number: string;
  title: string;
  required?: boolean;
  hint?: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <fieldset className="mt-6 border-t border-ink/10 pt-5">
      <legend className="mb-3">
        <span className="flex items-baseline gap-3">
          <span className="text-[0.62rem] font-semibold tracking-[0.12em] text-violet">{number}</span>
          <span className="font-display text-[0.95rem] font-semibold tracking-[-0.015em] text-ink">
            {title} {required ? <span className="text-violet" aria-hidden="true">*</span> : null}
          </span>
        </span>
        {hint ? <span className="mt-1 block text-[0.68rem] text-muted">{hint}</span> : null}
      </legend>
      {children}
      {error ? (
        <p id={`error-${number}`} className="mt-2 text-[0.7rem] font-medium text-red-600">
          {error}
        </p>
      ) : null}
    </fieldset>
  );
}

function Chips({
  name,
  options,
  selected,
  onToggle,
}: {
  name: string;
  options: { value: string; label: string }[];
  selected: string[];
  onToggle: (value: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => {
        const active = selected.includes(option.value);
        return (
          <label
            key={option.value}
            className={cn(
              "cursor-pointer rounded-full border px-3.5 py-2 text-[0.75rem] font-medium transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-violet/40",
              active ? "border-violet bg-violet text-white" : "border-ink/15 text-ink-mute hover:border-ink/40",
            )}
          >
            <input
              type="checkbox"
              name={name}
              value={option.value}
              checked={active}
              onChange={() => onToggle(option.value)}
              className="sr-only"
            />
            {option.label}
          </label>
        );
      })}
    </div>
  );
}

function Radios({
  name,
  options,
  selected,
  onSelect,
}: {
  name: string;
  options: { value: string; label: string }[];
  selected: string;
  onSelect: (value: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((option) => {
        const active = selected === option.value;
        return (
          <label
            key={option.value}
            className={cn(
              "cursor-pointer rounded-full border px-3.5 py-2 text-[0.75rem] font-medium transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-violet/40",
              active ? "border-ink bg-ink text-paper" : "border-ink/15 text-ink-mute hover:border-ink/40",
            )}
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              checked={active}
              onChange={() => onSelect(option.value)}
              className="sr-only"
            />
            {option.label}
          </label>
        );
      })}
    </div>
  );
}

function Field({
  label,
  required = false,
  error,
  htmlFor,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  htmlFor: string;
  children: React.ReactNode;
}) {
  return (
    <div className="min-w-0">
      <label htmlFor={htmlFor} className="flex items-baseline justify-between text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-muted">
        <span>
          {label} {required ? <span className="text-violet" aria-hidden="true">*</span> : null}
        </span>
      </label>
      {children}
      {error ? (
        <p id={`error-${htmlFor.replace("field-", "")}`} className="mt-1.5 text-[0.7rem] font-medium text-red-600">
          {error}
        </p>
      ) : null}
    </div>
  );
}
