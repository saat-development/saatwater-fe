import HeroSection from '../../components/landing/HeroSection';
import BenefitsSection from '../../components/landing/BenefitsSection';
import AboutSection from '../../components/landing/AboutSection';
import FeaturedProducts from '../../components/landing/FeaturedSection';
import SimpleProcess from '../../components/landing/SimpleProcess';
import FAQSection from '../../components/landing/FAQSection';
import CTASection from '../../components/landing/CTASection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <BenefitsSection />
      <AboutSection />
      <FeaturedProducts />
      <SimpleProcess />
      <FAQSection />
      <CTASection />
    </>
  );
}
