import { NextResponse } from "next/server";
import {
  BUDGET_OPTIONS,
  GOALS_OPTIONS,
  NEEDS_OPTIONS,
  TIMELINE_OPTIONS,
  contactSchema,
  fieldErrors,
  labelOf,
  labelsOf,
} from "@/lib/contact";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Bucket = { count: number; reset: number };
const buckets = new Map<string, Bucket>();

function isRateLimited(key: string) {
  const now = Date.now();
  const windowMs = 10 * 60 * 1000;
  const max = 5;
  const bucket = buckets.get(key);
  if (!bucket || bucket.reset < now) {
    buckets.set(key, { count: 1, reset: now + windowMs });
    return false;
  }
  bucket.count += 1;
  return bucket.count > max;
}

function normalizeWhatsAppNumber(value: string | undefined) {
  const digits = (value ?? "").replace(/\D/g, "");
  return digits.length >= 8 && digits.length <= 15 ? `+${digits}` : "";
}

function buildLines(data: ReturnType<typeof contactSchema.parse>) {
  return [
    "Nouvelle demande depuis le site NABI AGENCY",
    "",
    `Nom : ${data.name}`,
    `Entreprise : ${data.company || "—"}`,
    `Secteur d’activité : ${data.sector || "—"}`,
    `Email : ${data.email}`,
    `Téléphone : ${data.phone || "—"}`,
    `Besoins : ${labelsOf(NEEDS_OPTIONS, data.needs).join(" · ")}`,
    `Objectifs : ${labelsOf(GOALS_OPTIONS, data.goals).join(" · ")}`,
    `Échéance : ${data.timeline ? labelOf(TIMELINE_OPTIONS, data.timeline) : "Non précisée"}`,
    `Budget : ${labelOf(BUDGET_OPTIONS, data.budget)}`,
    "",
    "Précisions :",
    data.message || "—",
  ];
}

async function sendEmail(params: {
  apiKey: string;
  to: string;
  from: string;
  replyTo: string;
  subject: string;
  text: string;
}) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${params.apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: params.from,
      to: [params.to],
      reply_to: params.replyTo,
      subject: params.subject,
      text: params.text,
    }),
    signal: AbortSignal.timeout(12_000),
  });
  if (!response.ok) throw new Error(`Resend ${response.status}`);
}

async function sendWhatsApp(params: { apiKey: string; to: string; text: string }) {
  const url = new URL("https://api.callmebot.com/whatsapp.php");
  url.searchParams.set("phone", params.to);
  url.searchParams.set("text", params.text);
  url.searchParams.set("apikey", params.apiKey);

  const response = await fetch(url, {
    method: "GET",
    cache: "no-store",
    signal: AbortSignal.timeout(12_000),
  });
  const body = (await response.text()).toLowerCase();
  if (!response.ok || /apikey is invalid|invalid apikey|not allowed|error/i.test(body)) {
    throw new Error(`CallMeBot ${response.status}`);
  }
}

async function sendWebhook(url: string, payload: Record<string, unknown>) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    signal: AbortSignal.timeout(12_000),
  });
  if (!response.ok) throw new Error(`Webhook ${response.status}`);
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";

  if (isRateLimited(ip)) {
    return NextResponse.json(
      { ok: false, message: "Trop de demandes envoyées. Merci de réessayer dans quelques minutes." },
      { status: 429 },
    );
  }

  let json: unknown;
  try {
    const raw = await request.text();
    if (raw.length > 100_000) {
      return NextResponse.json({ ok: false, message: "Requête trop volumineuse." }, { status: 413 });
    }
    json = JSON.parse(raw);
  } catch {
    return NextResponse.json({ ok: false, message: "Requête invalide." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, message: "Certains champs doivent être corrigés.", errors: fieldErrors(parsed.error) },
      { status: 422 },
    );
  }

  const data = parsed.data;

  // Honeypot : un bot remplit ce champ caché. On répond « ok » sans rien envoyer.
  if (data.website) {
    return NextResponse.json({ ok: true });
  }

  const webhook = process.env.CONTACT_WEBHOOK_URL;
  const apiKey = process.env.RESEND_API_KEY;
  const emailTo = process.env.CONTACT_EMAIL_TO || process.env.NEXT_PUBLIC_CONTACT_EMAIL || "";
  const emailFrom = process.env.CONTACT_EMAIL_FROM || "NABI AGENCY <onboarding@resend.dev>";
  const emailConfigured = Boolean(apiKey && emailTo);

  const whatsappKey = process.env.WHATSAPP_CALLMEBOT_API_KEY;
  const whatsappTo = normalizeWhatsAppNumber(
    process.env.CONTACT_WHATSAPP_TO || process.env.NEXT_PUBLIC_WHATSAPP_NUMBER,
  );
  const whatsappConfigured = Boolean(whatsappKey && whatsappTo);

  if (!webhook && !emailConfigured && !whatsappConfigured) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        message:
          "Le formulaire n’est pas encore connecté sur cet environnement. Vos informations n’ont pas été envoyées.",
      },
      { status: 503 },
    );
  }

  const summary = {
    source: "site-nabi-agency",
    submittedAt: new Date().toISOString(),
    name: data.name,
    company: data.company,
    sector: data.sector,
    email: data.email,
    phone: data.phone,
    needs: labelsOf(NEEDS_OPTIONS, data.needs),
    goals: labelsOf(GOALS_OPTIONS, data.goals),
    timeline: data.timeline ? labelOf(TIMELINE_OPTIONS, data.timeline) : "Non précisée",
    budget: labelOf(BUDGET_OPTIONS, data.budget),
    message: data.message,
  };

  const lines = buildLines(data);
  const fullText = lines.join("\n");
  const whatsappText =
    fullText.length > 1800
      ? `${fullText.slice(0, 1800)}\n\n[…] Message raccourci pour WhatsApp.`
      : fullText;

  const tasks: { channel: "webhook" | "email" | "whatsapp"; run: () => Promise<void> }[] = [];

  if (webhook) {
    tasks.push({ channel: "webhook", run: () => sendWebhook(webhook, summary) });
  }
  if (emailConfigured) {
    tasks.push({
      channel: "email",
      run: () =>
        sendEmail({
          apiKey: apiKey!,
          to: emailTo,
          from: emailFrom,
          replyTo: data.email,
          subject: `Nouvelle demande — ${data.name.replace(/[\r\n]+/g, " ")}${data.company ? ` (${data.company})` : ""}`,
          text: fullText,
        }),
    });
  }
  if (whatsappConfigured) {
    tasks.push({
      channel: "whatsapp",
      run: () => sendWhatsApp({ apiKey: whatsappKey!, to: whatsappTo, text: whatsappText }),
    });
  }

  const delivered = { email: false, whatsapp: false, webhook: false };
  const failures: string[] = [];

  await Promise.all(
    tasks.map(async (task) => {
      try {
        await task.run();
        delivered[task.channel] = true;
      } catch (error) {
        failures.push(task.channel);
        console.error(`[contact] Échec du canal ${task.channel} :`, error);
      }
    }),
  );

  if (!delivered.email && !delivered.whatsapp && !delivered.webhook) {
    return NextResponse.json(
      {
        ok: false,
        configured: true,
        message: "L’envoi a échoué. Merci de réessayer ou de nous contacter directement.",
      },
      { status: 502 },
    );
  }

  return NextResponse.json({
    ok: true,
    delivery: {
      email: { configured: emailConfigured, sent: delivered.email },
      whatsapp: { configured: whatsappConfigured, sent: delivered.whatsapp },
      webhook: delivered.webhook,
    },
    partial: failures.length > 0,
  });
}
