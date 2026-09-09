import HeroSection from '../../components/landing/HeroSection';
import BenefitsSection from '../../components/landing/BenefitsSection';
import AboutSection from '../../components/landing/AboutSection';
import FeaturedSection from '../../components/landing/FeaturedSection';
import SimpleProcess from '../../components/landing/SimpleProcess';
import ImpactSection from '../../components/landing/ImpactSection';
import TestimonialsSection from '../../components/landing/TestimonialsSection';
import PartnersSection from '../../components/landing/PartnersSection';
import FAQSection from '../../components/landing/FAQSection';
import WaterVendingMap from '../../components/landing/WaterVendingMap/waterVendingMap';
import CTASection from '../../components/landing/CTASection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <BenefitsSection />
      <AboutSection />
      <FeaturedSection />
      <SimpleProcess />
      <ImpactSection />
      <TestimonialsSection />
      <PartnersSection />
      <FAQSection />
      <WaterVendingMap />
      <CTASection />
    </>
  );
}
