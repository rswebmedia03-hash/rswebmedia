import Hero from "@/components/home/Hero";
import ClientLogos from "@/components/home/ClientLogos";
import Services from "@/components/home/Services";
import FeaturedPortfolio from "@/components/home/FeaturedPortfolio";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import { ProcessTimeline } from "@/components/shared/ProcessTimeline";
import { TestimonialsSlider } from "@/components/shared/TestimonialsSlider";
import { PricingSection } from "@/components/shared/PricingSection";
import { FAQSection } from "@/components/shared/FAQSection";
import ContactCTA from "@/components/home/ContactCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ClientLogos />
      <Services />
      <FeaturedPortfolio />
      <WhyChooseUs />
      <ProcessTimeline />
      <TestimonialsSlider />
      <PricingSection />
      <FAQSection />
      <ContactCTA />
    </>
  );
}
