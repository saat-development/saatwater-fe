import AboutHero from '../../components/about/AboutHero';
import WhoWeAre from '../../components/about/WhoWeAre';
import AboutPurpose from '../../components/about/AboutPurpose';
import MissionVision from '../../components/about/MissionVision';
import CoreValues from '../../components/about/CoreValues';
import AboutSolution from '../../components/about/AboutSolution';
import AboutGallery from '../../components/about/AboutGallery';
import PartnersSection from '../../components/landing/PartnersSection';
import AboutCTA from '../../components/about/AboutCTA';

export default function About() {
  return (
    <>
      <AboutHero />
      <WhoWeAre />
      <AboutPurpose />
      <MissionVision />
      <CoreValues />
      <AboutSolution />
      <AboutGallery />
      <PartnersSection aboutSectionKey="about-partner" />
      <AboutCTA />
    </>
  );
}
