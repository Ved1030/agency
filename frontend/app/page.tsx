import Hero from '@/sections/Hero';
import ServicesSection from '@/sections/Services';
import PortfolioSection from '@/sections/Portfolio';
import WhyChooseUs from '@/sections/WhyChooseUs';
import ProcessSection from '@/sections/Process';
import TechStackSection from '@/sections/TechStack';
import PricingSection from '@/sections/Pricing';
import TestimonialsSection from '@/sections/Testimonials';
import FAQSection from '@/sections/FAQ';
import CTASection from '@/sections/CTA';
import ContactSection from '@/sections/Contact';

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesSection />
      <PortfolioSection />
      <WhyChooseUs />
      <ProcessSection />
      <TechStackSection />
      <PricingSection />
      <TestimonialsSection />
      <FAQSection />
      <CTASection />
      <ContactSection />
    </>
  );
}
