import type { Metadata } from "next";
import { SITE } from "@/content/site";

export function buildMetadata({
  title,
  description,
  path,
  noindex = false,
}: {
  title: string;
  description: string;
  path: string;
  noindex?: boolean;
}): Metadata {
  const url = `${SITE.url}${path}`;
  const image = {
    url: `${SITE.url}/opengraph-image`,
    width: 1200,
    height: 630,
    alt: "NABI AGENCY — Le marketing qui fait avancer votre business",
    type: "image/png",
  };
  return {
    title,
    description,
    alternates: { canonical: path },
    robots: noindex ? { index: false, follow: true } : { index: true, follow: true },
    openGraph: {
      type: "website",
      locale: "fr_MA",
      url,
      siteName: SITE.name,
      title,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image.url] },
  };
}

export function organizationJsonLd() {
  const sameAs = Object.values(SITE.socials).filter(Boolean);
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "NABI AGENCY",
    description: SITE.shortDescription,
    url: SITE.url,
    areaServed: { "@type": "Country", name: "Maroc" },
    serviceType: ["Marketing digital", "Stratégie de contenu", "Social Media Management", "Production vidéo", "Communication événementielle", "Print et supports visuels"],
    ...(SITE.email ? { email: SITE.email } : {}),
    ...(SITE.whatsapp ? { telephone: SITE.whatsapp } : {}),
    ...(sameAs.length ? { sameAs } : {}),
  };
}
