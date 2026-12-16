import { Hero } from "@/components/home/hero";
import { Personas } from "@/components/home/personas";
import { AgencyStatement } from "@/components/home/agency-statement";
import { Expertise } from "@/components/home/expertise";
import { Showreel } from "@/components/home/showreel";
import { PortfolioPreview } from "@/components/home/portfolio-preview";
import { Results } from "@/components/home/results";
import { Pricing } from "@/components/home/pricing";
import { MethodSection } from "@/components/home/method-section";
import { WhyUs } from "@/components/home/why-us";
import { Trust } from "@/components/home/trust";
import { FaqSection } from "@/components/home/faq-section";
import { ContactCTA } from "@/components/layout/contact-cta";
import { HOME_FAQ } from "@/content/faq";

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: HOME_FAQ.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export default function Home() {
  return (
    <>
      <Hero />
      <Personas />
      <AgencyStatement />
      <Expertise />
      <Showreel />
      <PortfolioPreview />
      <Results />
      <Pricing />
      <MethodSection />
      <WhyUs />
      <Trust />
      <FaqSection />
      <ContactCTA />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
    </>
  );
}
