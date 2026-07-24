import Hero from "@/components/sections/Hero";
import Solutions from "@/components/sections/Solutions";
import Brands from "@/components/sections/Brands";
import WhyChooseUs from "@/components/sections/WhyChooseUs";
import Industries from "@/components/sections/Industries";
import DigitalExperience from "@/components/sections/DigitalExperience";
import Process from "@/components/sections/Process";
import SuccessStories from "@/components/sections/SuccessStories";
import ConsultationCTA from "@/components/sections/ConsultationCTA";
import ContactPreview from "@/components/sections/ContactPreview";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

export default function Home() {
  return (
    <>
      <main>
        <Hero />
        <Solutions />
        <Brands />
        <WhyChooseUs />
        <Industries />
        <DigitalExperience />
        <Process />
        <SuccessStories />
        <ConsultationCTA />
        <ContactPreview />
      </main>
      <WhatsAppButton />
    </>
  );
}
