import { useEffect } from 'react';

import ContactHero from '../../components/contact/ContactHero';
import ContactInfo from '../../components/contact/ContactInfo';
import ContactLocation from '../../components/contact/ContactLocation';
import ContactCTA from '../../components/contact/ContactCTA';

export default function Contact() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <ContactHero />
      <ContactInfo />
      <ContactLocation />
      <ContactCTA />
    </>
  );
}
