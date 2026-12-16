import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Instrument_Serif, Montserrat } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { FloatingContact } from "@/components/layout/floating-contact";
import { RevealObserver } from "@/components/ui/reveal";
import { SITE } from "@/content/site";
import { organizationJsonLd } from "@/lib/seo";

const displayFont = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-bricolage",
  display: "swap",
  preload: true,
});

const sansFont = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  display: "swap",
  preload: true,
});

const serifFont = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  variable: "--font-instrument",
  display: "swap",
  preload: false,
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: {
    default: "NABI AGENCY — Agence de développement marketing au Maroc",
    template: "%s — NABI AGENCY",
  },
  description: SITE.shortDescription,
  applicationName: SITE.name,
  keywords: [
    "agence marketing digital Maroc",
    "agence de communication Maroc",
    "social media management Maroc",
    "création de contenu réseaux sociaux",
    "couverture événementielle Maroc",
    "print et supports visuels",
    "Nabi Agency",
  ],
  authors: [{ name: "NABI AGENCY" }],
  creator: "NABI AGENCY",
  publisher: "NABI AGENCY",
  category: "marketing",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "fr_MA",
    siteName: SITE.name,
    url: SITE.url,
    title: "NABI AGENCY — Le marketing qui fait avancer votre business",
    description: SITE.shortDescription,
  },
  twitter: { card: "summary_large_image", title: "NABI AGENCY", description: SITE.shortDescription },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },
  formatDetection: { telephone: false, address: false, email: false },
};

export const viewport: Viewport = {
  themeColor: "#f2f1ed",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={`${displayFont.variable} ${sansFont.variable} ${serifFont.variable}`}>
      <body className="min-h-screen bg-paper text-ink">
        <a
          href="#contenu"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-paper"
        >
          Aller au contenu principal
        </a>
        <RevealObserver />
        <SiteHeader />
        <main id="contenu">{children}</main>
        <SiteFooter />
        <FloatingContact />
        <script
          type="application/ld+json"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
        />
      </body>
    </html>
  );
}
