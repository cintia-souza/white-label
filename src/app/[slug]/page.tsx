import { notFound } from "next/navigation";
import { getLandingPageBySlug } from "@/services/landing-page.service";
import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { ImpactCounters } from "@/components/sections/ImpactCounters";
import { Services } from "@/components/sections/Services";
import { TaxCalculator } from "@/components/sections/TaxCalculator";
import { Features } from "@/components/sections/Features";
import { Testimonials } from "@/components/sections/Testimonials";
import { Faq } from "@/components/sections/Faq";
import { ContactForm } from "@/components/sections/ContactForm";
import { Footer } from "@/components/sections/Footer";
import { SmartCta } from "@/components/sections/SmartCta";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export default async function LandingPage({ params }: PageProps) {
  const { slug } = await params;
  const page = await getLandingPageBySlug(slug);
  if (!page) notFound();

  const { hero, services, features, contactForm, impactCounters, testimonials, faq, calculator } = page.content;

  return (
    <>
      <Header title={page.pwaSettings.shortName} />
      <main>
        <Hero content={hero} />
        {impactCounters && <ImpactCounters content={impactCounters} />}
        {services && <Services content={services} />}
        {calculator && <TaxCalculator content={calculator} whatsApp={page.contactWhatsApp} slug={slug} />}
        <Features content={features} />
        {testimonials && <Testimonials content={testimonials} />}
        {faq && <Faq content={faq} />}
        <ContactForm content={contactForm} whatsApp={page.contactWhatsApp} slug={slug} />
      </main>
      <Footer title={page.title} whatsApp={page.contactWhatsApp} />
      <SmartCta phone={page.contactWhatsApp} slug={slug} />
    </>
  );
}
