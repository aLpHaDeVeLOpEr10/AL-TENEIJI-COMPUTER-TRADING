import type { Metadata } from "next";
import ContactHero from "@/components/sections/contact/ContactHero";
import ContactInfoCards from "@/components/sections/contact/ContactInfoCards";
import ContactMain from "@/components/sections/contact/ContactMain";
import ContactMap from "@/components/sections/contact/ContactMap";
import BusinessEnquiry from "@/components/sections/contact/BusinessEnquiry";
import ContactFAQ from "@/components/sections/contact/ContactFAQ";
import EmergencyCTA from "@/components/sections/contact/EmergencyCTA";
import FloatingContactButtons from "@/components/sections/contact/FloatingContactButtons";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact AL TENEIJI COMPUTER TRADING LLC for product enquiries, enterprise IT solutions, quotations, and business consultations in Dubai and across the UAE.",
  alternates: {
    canonical: "https://alteneiji.ae/contact",
  },
  openGraph: {
    title: "Contact AL TENEIJI COMPUTER TRADING LLC",
    description:
      "Connect with our technology experts for enquiries, quotations, and enterprise IT consultations across the UAE.",
    url: "https://alteneiji.ae/contact",
    type: "website",
  },
};

export default function ContactPage() {
  return (
    <>
      <main>
        <ContactHero />
        <ContactInfoCards />
        <ContactMain />
        <ContactMap />
        <BusinessEnquiry />
        <ContactFAQ />
        <EmergencyCTA />
      </main>
      <FloatingContactButtons />
    </>
  );
}
