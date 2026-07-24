import type { Metadata } from "next";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import AboutHero from "@/components/sections/about/AboutHero";
import WhoWeAre from "@/components/sections/about/WhoWeAre";
import Journey from "@/components/sections/about/Journey";
import MissionVision from "@/components/sections/about/MissionVision";
import CoreValues from "@/components/sections/about/CoreValues";
import AboutWhyChooseUs from "@/components/sections/about/AboutWhyChooseUs";
import Expertise from "@/components/sections/about/Expertise";
import Strengths from "@/components/sections/about/Strengths";
import Workplace from "@/components/sections/about/Workplace";
import Commitment from "@/components/sections/about/Commitment";
import Certifications from "@/components/sections/about/Certifications";
import AboutCTA from "@/components/sections/about/AboutCTA";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about AL TENEIJI COMPUTER TRADING LLC — a trusted Dubai-based supplier of computers, servers, networking, and enterprise IT solutions helping businesses across the UAE succeed.",
  alternates: {
    canonical: "https://alteneiji.ae/about",
  },
  openGraph: {
    title: "About AL TENEIJI COMPUTER TRADING LLC",
    description:
      "A trusted UAE technology partner delivering reliable IT products, enterprise solutions, and professional support.",
    url: "https://alteneiji.ae/about",
    type: "website",
  },
};

export default function AboutPage() {
  return (
    <>
      <main>
        <AboutHero />
        <WhoWeAre />
        <Journey />
        <MissionVision />
        <CoreValues />
        <AboutWhyChooseUs />
        <Expertise />
        <Strengths />
        <Workplace />
        <Commitment />
        <Certifications />
        <AboutCTA />
      </main>
      <WhatsAppButton />
    </>
  );
}
